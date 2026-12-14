/* Compi! End-to-End Encryption Engine (AES-256-GCM + PBKDF2-SHA256)
 * Protects:
 *  1) Local device state (using Android Keystore via CompiNative or IndexedDB non-extractable CryptoKey on Web)
 *  2) Cloud synced vaults (encrypted with user's E2EE passphrase before upload to Supabase)
 *  3) Duo shared rooms (encrypted with 60-bit CSPRNG room code; server only sees SHA-256 hash + ciphertext)
 *  4) Encrypted backup files (.compi.enc.json)
 */
(function (global) {
  "use strict";

  const Sec = global.CompiSecurity || (typeof require === "function" ? require("../utils/security.js") : null);
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  const PBKDF2_ITERATIONS = 210000;
  const DUO_PBKDF2_ITERATIONS = 120000;
  const PIN_PBKDF2_ITERATIONS = 180000;
  const IDB_NAME = "compi_keystore_v1";
  const IDB_STORE = "keys";
  const LOCAL_KEY_ID = "device_aes_key_v1";

  let cachedDeviceKey = null;

  async function sha256Hex(text) {
    const c = Sec.getWebCrypto();
    const digest = await c.subtle.digest("SHA-256", enc.encode(String(text)));
    return Sec.bytesToHex(new Uint8Array(digest));
  }

  async function deriveAesKeyFromPassphrase(passphrase, saltBytes, iterations = PBKDF2_ITERATIONS) {
    const c = Sec.getWebCrypto();
    const keyMaterial = await c.subtle.importKey(
      "raw",
      enc.encode(String(passphrase)),
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    return c.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: saltBytes,
        iterations,
        hash: "SHA-256"
      },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function encryptWithKey(plaintextObj, aesKey, aadText = "") {
    const c = Sec.getWebCrypto();
    const iv = Sec.randomBytes(12);
    const data = enc.encode(JSON.stringify(plaintextObj));
    const params = { name: "AES-GCM", iv };
    if (aadText) params.additionalData = enc.encode(aadText);
    const ctBuf = await c.subtle.encrypt(params, aesKey, data);
    return {
      v: 1,
      alg: "AES-256-GCM",
      iv: Sec.bytesToBase64(iv),
      ct: Sec.bytesToBase64(new Uint8Array(ctBuf))
    };
  }

  async function decryptWithKey(envelope, aesKey, aadText = "") {
    if (!envelope || typeof envelope !== "object" || !envelope.iv || !envelope.ct) {
      throw new Error("INVALID_ENVELOPE");
    }
    const c = Sec.getWebCrypto();
    const iv = Sec.base64ToBytes(envelope.iv);
    const ct = Sec.base64ToBytes(envelope.ct);
    const params = { name: "AES-GCM", iv };
    if (aadText) params.additionalData = enc.encode(aadText);
    const plainBuf = await c.subtle.decrypt(params, aesKey, ct);
    return JSON.parse(dec.decode(plainBuf));
  }

  async function encryptJSON(obj, passphrase, options = {}) {
    if (!passphrase || String(passphrase).length < 4) {
      throw new Error("PASSPHRASE_TOO_SHORT");
    }
    const iterations = options.iterations || PBKDF2_ITERATIONS;
    const aad = options.aad || "compi-vault-v1";
    const salt = Sec.randomBytes(16);
    const key = await deriveAesKeyFromPassphrase(passphrase, salt, iterations);
    const inner = await encryptWithKey(obj, key, aad);
    return {
      v: 1,
      type: options.type || "compi-e2ee-vault",
      alg: "AES-256-GCM",
      kdf: "PBKDF2-SHA256",
      iter: iterations,
      salt: Sec.bytesToBase64(salt),
      iv: inner.iv,
      ct: inner.ct
    };
  }

  async function decryptJSON(envelope, passphrase, options = {}) {
    if (!envelope || typeof envelope !== "object" || !envelope.salt || !envelope.iv || !envelope.ct) {
      throw new Error("INVALID_ENVELOPE");
    }
    const iterations = Number(envelope.iter) || PBKDF2_ITERATIONS;
    const aad = options.aad || "compi-vault-v1";
    const salt = Sec.base64ToBytes(envelope.salt);
    const key = await deriveAesKeyFromPassphrase(passphrase, salt, iterations);
    return decryptWithKey(envelope, key, aad);
  }

  /* High-entropy Duo code: CP-XXXX-XXXX-XXXX (~60 bits of CSPRNG entropy) */
  function generateSecureDuoCode() {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 chars = 5 bits each
    const bytes = Sec.randomBytes(12);
    let chars = "";
    for (let i = 0; i < 12; i++) {
      chars += alphabet[bytes[i] & 31];
    }
    return `CP-${chars.slice(0, 4)}-${chars.slice(4, 8)}-${chars.slice(8, 12)}`;
  }

  async function deriveDuoRoomHash(code) {
    const normalized = Sec.normalizeDuoCode(code);
    if (!normalized) throw new Error("INVALID_DUO_CODE");
    return sha256Hex("compi-duo-room-id-v2:" + normalized);
  }

  async function encryptDuoPayload(payload, code) {
    const normalized = Sec.normalizeDuoCode(code);
    if (!normalized) throw new Error("INVALID_DUO_CODE");
    return encryptJSON(payload, "compi-duo-e2ee-key-v2:" + normalized, {
      iterations: DUO_PBKDF2_ITERATIONS,
      aad: "compi-duo-v2",
      type: "compi-duo-e2ee"
    });
  }

  async function decryptDuoPayload(envelope, code) {
    const normalized = Sec.normalizeDuoCode(code);
    if (!normalized) throw new Error("INVALID_DUO_CODE");
    return decryptJSON(envelope, "compi-duo-e2ee-key-v2:" + normalized, {
      aad: "compi-duo-v2"
    });
  }

  /* Salted PBKDF2 PIN hash */
  async function hashPin(pin, existingSaltB64 = null) {
    const cleanPin = String(pin || "").trim();
    if (!/^\d{4,6}$/.test(cleanPin)) {
      throw new Error("INVALID_PIN_FORMAT");
    }
    const c = Sec.getWebCrypto();
    const salt = existingSaltB64 ? Sec.base64ToBytes(existingSaltB64) : Sec.randomBytes(16);
    const keyMaterial = await c.subtle.importKey("raw", enc.encode("compi-pin-v1:" + cleanPin), "PBKDF2", false, ["deriveBits"]);
    const bits = await c.subtle.deriveBits(
      { name: "PBKDF2", salt, iterations: PIN_PBKDF2_ITERATIONS, hash: "SHA-256" },
      keyMaterial,
      256
    );
    return {
      v: 1,
      alg: "PBKDF2-SHA256",
      iter: PIN_PBKDF2_ITERATIONS,
      salt: Sec.bytesToBase64(salt),
      hash: Sec.bytesToBase64(new Uint8Array(bits))
    };
  }

  async function verifyPin(pin, storedRecord) {
    if (!storedRecord || !storedRecord.salt || !storedRecord.hash) return false;
    try {
      const check = await hashPin(pin, storedRecord.salt);
      return Sec.constantTimeEqual(check.hash, storedRecord.hash);
    } catch (_) {
      return false;
    }
  }

  /* Device-level local encryption key:
   * - On Android APK: backed by Android Keystore EncryptedSharedPreferences via CompiNative
   * - On Web: stored as a non-extractable CryptoKey in IndexedDB
   */
  function openKeyDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("NO_INDEXEDDB"));
        return;
      }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function getOrCreateDeviceKey() {
    if (cachedDeviceKey) return cachedDeviceKey;
    const c = Sec.getWebCrypto();

    // 1. Native Android Keystore path (EncryptedSharedPreferences)
    if (global.CompiNative && typeof global.CompiNative.secureGet === "function") {
      let rawB64 = "";
      try { rawB64 = global.CompiNative.secureGet(LOCAL_KEY_ID) || ""; } catch (_) {}
      if (!rawB64) {
        const rawBytes = Sec.randomBytes(32);
        rawB64 = Sec.bytesToBase64(rawBytes);
        try { global.CompiNative.secureSet(LOCAL_KEY_ID, rawB64); } catch (_) {}
      }
      const keyBytes = Sec.base64ToBytes(rawB64);
      cachedDeviceKey = await c.subtle.importKey("raw", keyBytes, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
      return cachedDeviceKey;
    }

    // 2. Web IndexedDB non-extractable CryptoKey path
    try {
      const db = await openKeyDb();
      const existing = await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(LOCAL_KEY_ID);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      if (existing) {
        cachedDeviceKey = existing;
        return cachedDeviceKey;
      }
      const generated = await c.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        const req = tx.objectStore(IDB_STORE).put(generated, LOCAL_KEY_ID);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
      cachedDeviceKey = generated;
      return cachedDeviceKey;
    } catch (_) {
      // 3. Fallback for Node tests or restricted environments
      const generated = await c.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
      cachedDeviceKey = generated;
      return cachedDeviceKey;
    }
  }

  async function encryptLocalState(stateObj) {
    const key = await getOrCreateDeviceKey();
    const env = await encryptWithKey(stateObj, key, "compi-local-v1");
    env.type = "compi-local-enc-v1";
    return env;
  }

  async function decryptLocalState(envelope) {
    const key = await getOrCreateDeviceKey();
    return decryptWithKey(envelope, key, "compi-local-v1");
  }

  const CompiCrypto = {
    PBKDF2_ITERATIONS,
    sha256Hex,
    deriveAesKeyFromPassphrase,
    encryptJSON,
    decryptJSON,
    generateSecureDuoCode,
    deriveDuoRoomHash,
    encryptDuoPayload,
    decryptDuoPayload,
    hashPin,
    verifyPin,
    encryptLocalState,
    decryptLocalState
  };

  global.CompiCrypto = CompiCrypto;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiCrypto;
  }
})(typeof window !== "undefined" ? window : globalThis);
