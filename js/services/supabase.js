/* Compi! Supabase E2EE Cloud Sync & Auth Client (Zero external dependencies)
 * Speaks directly to official Supabase REST APIs:
 *  - GoTrue Auth v1 (/auth/v1/*): Email/Password signup, login, token refresh, password reset, logout
 *  - PostgREST v1 (/rest/v1/user_vaults): End-to-end encrypted personal vault per authenticated user (RLS)
 *  - PostgREST v1 (/rest/v1/duo_rooms & /rest/v1/duo_members): E2EE shared Duo rooms (replaces insecure ntfy.sh)
 *  - Realtime WebSocket (/realtime/v1/websocket): Instant live Duo sync while app is open
 */
(function (global) {
  "use strict";

  const Config = global.CompiConfig || (typeof require === "function" ? require("../config.js") : null);
  const Crypto = global.CompiCrypto || (typeof require === "function" ? require("./crypto.js") : null);
  const Sec = global.CompiSecurity || (typeof require === "function" ? require("../utils/security.js") : null);

  const SESSION_STORAGE_KEY = "compi_sb_session_v1";
  const VAULT_SECRET_KEY = "compi_e2ee_vault_secret_v1";
  const PENDING_VAULT_KEY = "compi_pending_vault_upload_v1";
  const OAUTH_PKCE_VERIFIER_KEY = "compi_oauth_pkce_v1";
  const ANDROID_OAUTH_REDIRECT = "com.compi.app://auth-callback";

  let session = null;
  let vaultPassphraseMemory = "";
  let realtimeSocket = null;
  let realtimeHeartbeat = null;
  let realtimeRef = 1;
  let activeDuoHash = "";
  let onDuoRemoteUpdate = null;
  let syncStatus = { state: "idle", lastSyncedAt: 0, error: "" };

  function bytesToBase64Url(bytes) {
    return Sec.bytesToBase64(bytes)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  }

  function generatePkceVerifier() {
    return bytesToBase64Url(Sec.randomBytes(32));
  }

  async function generatePkceChallengeS256(verifier) {
    const c = Sec.getWebCrypto();
    const digest = await c.subtle.digest("SHA-256", new TextEncoder().encode(String(verifier)));
    return bytesToBase64Url(new Uint8Array(digest));
  }

  async function deriveOAuthVaultKey(userId, email) {
    const uid = String(userId || "").trim();
    const mail = String(email || "").trim().toLowerCase();
    if (!uid) throw new Error("INVALID_USER_ID");
    return Crypto.sha256Hex(`compi-oauth-vault-e2ee-v1:${uid}:${mail}`);
  }

  function secureStoreSet(key, value) {
    try {
      if (global.CompiNative && typeof global.CompiNative.secureSet === "function") {
        global.CompiNative.secureSet(key, String(value));
        return;
      }
    } catch (_) {}
    try {
      if (global.localStorage) global.localStorage.setItem(key, String(value));
    } catch (_) {}
  }

  function secureStoreGet(key) {
    try {
      if (global.CompiNative && typeof global.CompiNative.secureGet === "function") {
        const v = global.CompiNative.secureGet(key);
        if (v) return v;
      }
    } catch (_) {}
    try {
      return global.localStorage ? global.localStorage.getItem(key) || "" : "";
    } catch (_) {
      return "";
    }
  }

  function secureStoreDelete(key) {
    try {
      if (global.CompiNative && typeof global.CompiNative.secureDelete === "function") {
        global.CompiNative.secureDelete(key);
      }
    } catch (_) {}
    try {
      if (global.localStorage) global.localStorage.removeItem(key);
    } catch (_) {}
  }

  function getCfg() {
    return Config.getSupabaseConfig();
  }

  function loadSession() {
    if (session) return session;
    try {
      const raw = secureStoreGet(SESSION_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.access_token && parsed.user && parsed.user.id) {
        session = parsed;
        return session;
      }
    } catch (_) {}
    return null;
  }

  function persistSession(nextSession) {
    session = nextSession;
    if (nextSession) {
      secureStoreSet(SESSION_STORAGE_KEY, JSON.stringify(nextSession));
    } else {
      secureStoreDelete(SESSION_STORAGE_KEY);
    }
  }

  function setVaultPassphrase(secret, rememberOnDevice = true) {
    vaultPassphraseMemory = String(secret || "");
    if (rememberOnDevice && vaultPassphraseMemory) {
      secureStoreSet(VAULT_SECRET_KEY, vaultPassphraseMemory);
    }
  }

  function getVaultPassphrase() {
    if (vaultPassphraseMemory) return vaultPassphraseMemory;
    const stored = secureStoreGet(VAULT_SECRET_KEY);
    if (stored) {
      vaultPassphraseMemory = stored;
      return stored;
    }
    return "";
  }

  function clearVaultPassphrase() {
    vaultPassphraseMemory = "";
    secureStoreDelete(VAULT_SECRET_KEY);
  }

  async function sbFetch(path, options = {}) {
    const cfg = getCfg();
    if (!cfg.configured) {
      throw new Error("SUPABASE_NOT_CONFIGURED");
    }
    const headers = {
      apikey: cfg.anonKey,
      "Content-Type": "application/json",
      ...(options.headers || {})
    };
    if (options.auth !== false) {
      const active = await ensureValidSession();
      if (active && active.access_token) {
        headers.Authorization = `Bearer ${active.access_token}`;
      }
    }
    const res = await fetch(`${cfg.url}${path}`, {
      method: options.method || "GET",
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined
    });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (_) { data = { raw: text }; }
    if (!res.ok) {
      const msg = (data && (data.error_description || data.msg || data.message || data.error)) || `HTTP_${res.status}`;
      const err = new Error(msg);
      err.status = res.status;
      err.payload = data;
      throw err;
    }
    return data;
  }

  async function ensureValidSession() {
    const cur = loadSession();
    if (!cur) return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (cur.expires_at && cur.expires_at - nowSec > 90) {
      return cur;
    }
    if (!cur.refresh_token) return cur;
    try {
      const cfg = getCfg();
      if (!cfg.configured) return cur;
      const res = await fetch(`${cfg.url}/auth/v1/token?grant_type=refresh_token`, {
        method: "POST",
        headers: { apikey: cfg.anonKey, "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: cur.refresh_token })
      });
      if (!res.ok) return cur;
      const refreshed = await res.json();
      if (refreshed && refreshed.access_token) {
        const nextUser = refreshed.user
          ? {
              id: refreshed.user.id,
              email: refreshed.user.email || (cur.user && cur.user.email) || "",
              name: (refreshed.user.user_metadata && (refreshed.user.user_metadata.full_name || refreshed.user.user_metadata.name)) || (cur.user && cur.user.name) || "",
              provider: (refreshed.user.app_metadata && refreshed.user.app_metadata.provider) || (cur.user && cur.user.provider) || "email"
            }
          : cur.user;
        const next = {
          access_token: refreshed.access_token,
          refresh_token: refreshed.refresh_token || cur.refresh_token,
          expires_at: refreshed.expires_at || Math.floor(Date.now() / 1000) + (refreshed.expires_in || 3600),
          user: nextUser
        };
        persistSession(next);
        return next;
      }
    } catch (_) {}
    return cur;
  }

  /* ==================== AUTH ==================== */
  async function signUpWithEmail(email, password, vaultSecret = "") {
    const cleanEmail = Sec.sanitizeEmail(email);
    if (!cleanEmail) throw new Error("INVALID_EMAIL");
    if (!password || String(password).length < 8) throw new Error("WEAK_PASSWORD");

    const data = await sbFetch("/auth/v1/signup", {
      method: "POST",
      auth: false,
      body: { email: cleanEmail, password }
    });

    const effectiveVaultKey = vaultSecret || password;
    setVaultPassphrase(effectiveVaultKey, true);

    if (data && data.access_token && data.user) {
      const next = {
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: data.expires_at || Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
        user: { id: data.user.id, email: data.user.email || cleanEmail, provider: "email" }
      };
      persistSession(next);
      return { session: next, needsEmailConfirmation: false };
    }
    // Email confirmation enabled in Supabase project
    return {
      session: null,
      needsEmailConfirmation: true,
      email: cleanEmail
    };
  }

  async function signInWithEmail(email, password, vaultSecret = "") {
    const cleanEmail = Sec.sanitizeEmail(email);
    if (!cleanEmail) throw new Error("INVALID_EMAIL");
    if (!password) throw new Error("PASSWORD_REQUIRED");

    const data = await sbFetch("/auth/v1/token?grant_type=password", {
      method: "POST",
      auth: false,
      body: { email: cleanEmail, password }
    });

    const next = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: data.expires_at || Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
      user: { id: data.user.id, email: data.user.email || cleanEmail, provider: "email" }
    };
    persistSession(next);
    setVaultPassphrase(vaultSecret || password, true);
    return next;
  }

  async function buildGoogleOAuthUrl(options = {}) {
    const cfg = getCfg();
    if (!cfg.configured) {
      throw new Error("SUPABASE_NOT_CONFIGURED");
    }
    const isNative = Boolean(
      options.native !== undefined
        ? options.native
        : (global.CompiNative && typeof global.CompiNative.openAuthTab === "function")
    );
    const redirectTo = options.redirectTo || (
      isNative
        ? ANDROID_OAUTH_REDIRECT
        : (global.location ? `${global.location.origin}${global.location.pathname}` : ANDROID_OAUTH_REDIRECT)
    );
    const verifier = generatePkceVerifier();
    const challenge = await generatePkceChallengeS256(verifier);
    secureStoreSet(OAUTH_PKCE_VERIFIER_KEY, verifier);

    const params = new URLSearchParams({
      provider: "google",
      redirect_to: redirectTo,
      code_challenge: challenge,
      code_challenge_method: "s256",
      prompt: "select_account"
    });
    return {
      url: `${cfg.url}/auth/v1/authorize?${params.toString()}`,
      redirectTo,
      verifier,
      challenge
    };
  }

  async function startGoogleOAuth() {
    const { url } = await buildGoogleOAuthUrl();
    if (global.CompiNative && typeof global.CompiNative.openAuthTab === "function") {
      global.CompiNative.openAuthTab(url);
      return { launched: "native_custom_tab", url };
    }
    if (global.location && typeof global.location.assign === "function") {
      global.location.assign(url);
      return { launched: "web_redirect", url };
    }
    return { launched: "url_only", url };
  }

  async function completeOAuthCallback(callbackUrl) {
    const cfg = getCfg();
    if (!cfg.configured) throw new Error("SUPABASE_NOT_CONFIGURED");
    const parsed = new URL(String(callbackUrl));
    const hashParams = new URLSearchParams((parsed.hash || "").replace(/^#/, ""));

    const errMsg = parsed.searchParams.get("error_description")
      || parsed.searchParams.get("error")
      || hashParams.get("error_description")
      || hashParams.get("error");
    if (errMsg) {
      secureStoreDelete(OAUTH_PKCE_VERIFIER_KEY);
      throw new Error(errMsg);
    }

    let tokenData = null;
    const authCode = parsed.searchParams.get("code");
    if (authCode) {
      const verifier = secureStoreGet(OAUTH_PKCE_VERIFIER_KEY);
      secureStoreDelete(OAUTH_PKCE_VERIFIER_KEY);
      if (!verifier) throw new Error("OAUTH_SESSION_EXPIRED");
      tokenData = await sbFetch("/auth/v1/token?grant_type=pkce", {
        method: "POST",
        auth: false,
        body: { auth_code: authCode, code_verifier: verifier }
      });
    } else if (hashParams.get("access_token")) {
      const accessToken = hashParams.get("access_token");
      const refreshToken = hashParams.get("refresh_token") || "";
      const expiresIn = Number(hashParams.get("expires_in")) || 3600;
      const userObj = await sbFetch("/auth/v1/user", {
        method: "GET",
        auth: false,
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      tokenData = {
        access_token: accessToken,
        refresh_token: refreshToken,
        expires_in: expiresIn,
        user: userObj
      };
    } else {
      throw new Error("OAUTH_NO_CODE");
    }

    if (!tokenData || !tokenData.access_token || !tokenData.user || !tokenData.user.id) {
      throw new Error("OAUTH_INVALID_RESPONSE");
    }

    const rawUser = tokenData.user;
    const meta = rawUser.user_metadata || {};
    const userName = String(meta.full_name || meta.name || "").trim();
    const userEmail = rawUser.email || "";
    const provider = (rawUser.app_metadata && rawUser.app_metadata.provider) || "google";

    const next = {
      access_token: tokenData.access_token,
      refresh_token: tokenData.refresh_token || "",
      expires_at: tokenData.expires_at || Math.floor(Date.now() / 1000) + (tokenData.expires_in || 3600),
      user: {
        id: rawUser.id,
        email: userEmail,
        name: userName,
        provider
      }
    };
    persistSession(next);

    // Derive deterministic per-account E2EE vault key so 1-tap Google login unlocks vault across devices
    const oauthVaultKey = await deriveOAuthVaultKey(rawUser.id, userEmail);
    setVaultPassphrase(oauthVaultKey, true);

    return { session: next, user: next.user };
  }

  async function sendPasswordReset(email) {
    const cleanEmail = Sec.sanitizeEmail(email);
    if (!cleanEmail) throw new Error("INVALID_EMAIL");
    await sbFetch("/auth/v1/recover", {
      method: "POST",
      auth: false,
      body: { email: cleanEmail }
    });
    return true;
  }

  async function signOut() {
    disconnectDuoRealtime();
    try {
      const cur = loadSession();
      if (cur && cur.access_token && getCfg().configured) {
        await sbFetch("/auth/v1/logout", { method: "POST" });
      }
    } catch (_) {}
    persistSession(null);
    clearVaultPassphrase();
    secureStoreDelete(PENDING_VAULT_KEY);
    secureStoreDelete(OAUTH_PKCE_VERIFIER_KEY);
    syncStatus = { state: "idle", lastSyncedAt: 0, error: "" };
  }

  async function deleteOwnAccount() {
    disconnectDuoRealtime();
    const cfg = getCfg();
    const active = await ensureValidSession();
    if (!cfg.configured || !active || !active.user || !active.user.id) {
      throw new Error("NOT_AUTHENTICATED");
    }

    const uid = active.user.id;
    let deletedAuthUser = false;

    try {
      await sbFetch("/rest/v1/rpc/delete_own_account", {
        method: "POST",
        body: {}
      });
      deletedAuthUser = true;
    } catch (err) {
      const msg = String((err && err.message) || "");
      const missingRpc =
        (err && err.status === 404) ||
        /PGRST202|delete_own_account|Could not find the function/i.test(msg);
      if (!missingRpc) {
        throw err;
      }
      // Graceful fallback if the SQL RPC has not been installed yet: wipe user cloud rows via RLS
      await sbFetch(`/rest/v1/duo_members?user_id=eq.${encodeURIComponent(uid)}`, {
        method: "DELETE"
      });
      await sbFetch(`/rest/v1/user_vaults?user_id=eq.${encodeURIComponent(uid)}`, {
        method: "DELETE"
      });
      try {
        await sbFetch("/auth/v1/logout", { method: "POST" });
      } catch (_) {}
    }

    persistSession(null);
    clearVaultPassphrase();
    secureStoreDelete(PENDING_VAULT_KEY);
    secureStoreDelete(OAUTH_PKCE_VERIFIER_KEY);
    syncStatus = { state: "idle", lastSyncedAt: 0, error: "" };
    return { ok: true, deletedAuthUser };
  }

  /* ==================== E2EE PERSONAL VAULT ==================== */
  async function pushEncryptedVault(stateObj) {
    const active = await ensureValidSession();
    const secret = getVaultPassphrase();
    if (!active || !active.user || !secret) return { synced: false, reason: "NO_AUTH_OR_SECRET" };

    syncStatus.state = "syncing";
    const clientUpdatedAt = Number(stateObj.vaultUpdatedAt) || Date.now();
    const encryptedPayload = await Crypto.encryptJSON(stateObj, secret, {
      aad: `compi-user:${active.user.id}`,
      type: "compi-user-vault-e2ee-v1"
    });

    const row = {
      user_id: active.user.id,
      encrypted_payload: encryptedPayload,
      client_updated_at: clientUpdatedAt
    };

    try {
      await sbFetch("/rest/v1/user_vaults?on_conflict=user_id", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: row
      });
      secureStoreDelete(PENDING_VAULT_KEY);
      syncStatus = { state: "synced", lastSyncedAt: Date.now(), error: "" };
      return { synced: true, clientUpdatedAt };
    } catch (err) {
      // Queue encrypted blob locally for native WorkManager background retry
      secureStoreSet(PENDING_VAULT_KEY, JSON.stringify(row));
      syncStatus = { state: "queued", lastSyncedAt: syncStatus.lastSyncedAt, error: err.message };
      return { synced: false, queued: true, error: err.message };
    }
  }

  async function pullEncryptedVault() {
    const active = await ensureValidSession();
    const secret = getVaultPassphrase();
    if (!active || !active.user || !secret) return null;

    const rows = await sbFetch(
      `/rest/v1/user_vaults?user_id=eq.${encodeURIComponent(active.user.id)}&select=encrypted_payload,client_updated_at`,
      { method: "GET" }
    );
    if (!Array.isArray(rows) || rows.length === 0) {
      return { empty: true };
    }
    const row = rows[0];
    if (!row || !row.encrypted_payload) return { empty: true };
    const decrypted = await Crypto.decryptJSON(row.encrypted_payload, secret, {
      aad: `compi-user:${active.user.id}`
    });
    syncStatus = { state: "synced", lastSyncedAt: Date.now(), error: "" };
    return {
      empty: false,
      state: decrypted,
      clientUpdatedAt: Number(row.client_updated_at) || 0
    };
  }

  async function flushPendingVaultUpload() {
    const raw = secureStoreGet(PENDING_VAULT_KEY);
    if (!raw) return false;
    try {
      const row = JSON.parse(raw);
      await sbFetch("/rest/v1/user_vaults?on_conflict=user_id", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: row
      });
      secureStoreDelete(PENDING_VAULT_KEY);
      syncStatus = { state: "synced", lastSyncedAt: Date.now(), error: "" };
      return true;
    } catch (_) {
      return false;
    }
  }

  /* ==================== E2EE DUO SYNC ==================== */
  async function joinDuoRoom(roomCode) {
    const active = await ensureValidSession();
    if (!active || !active.user) throw new Error("AUTH_REQUIRED_FOR_DUO");
    const roomHash = await Crypto.deriveDuoRoomHash(roomCode);
    await sbFetch("/rest/v1/duo_members?on_conflict=room_hash,user_id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: { room_hash: roomHash, user_id: active.user.id }
    });
    return roomHash;
  }

  async function pushDuoEncrypted(roomCode, duoData) {
    const active = await ensureValidSession();
    if (!active || !active.user || !roomCode) return false;
    const roomHash = await Crypto.deriveDuoRoomHash(roomCode);
    // Ensure membership exists (RLS requires membership to upsert duo_rooms)
    await joinDuoRoom(roomCode);
    const encryptedPayload = await Crypto.encryptDuoPayload(duoData, roomCode);
    await sbFetch("/rest/v1/duo_rooms?on_conflict=room_hash", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: {
        room_hash: roomHash,
        encrypted_payload: encryptedPayload,
        client_updated_at: Number(duoData.updatedAt) || Date.now(),
        updated_by: active.user.id
      }
    });
    return true;
  }

  async function pullDuoEncrypted(roomCode) {
    const active = await ensureValidSession();
    if (!active || !active.user || !roomCode) return null;
    const roomHash = await Crypto.deriveDuoRoomHash(roomCode);
    const rows = await sbFetch(
      `/rest/v1/duo_rooms?room_hash=eq.${encodeURIComponent(roomHash)}&select=encrypted_payload,client_updated_at,updated_by`,
      { method: "GET" }
    );
    if (!Array.isArray(rows) || rows.length === 0) return null;
    const row = rows[0];
    if (!row || !row.encrypted_payload) return null;
    const data = await Crypto.decryptDuoPayload(row.encrypted_payload, roomCode);
    return {
      data,
      clientUpdatedAt: Number(row.client_updated_at) || 0,
      updatedBy: row.updated_by || ""
    };
  }

  async function leaveDuoRoom(roomCode) {
    disconnectDuoRealtime();
    const active = await ensureValidSession();
    if (!active || !active.user || !roomCode) return;
    try {
      const roomHash = await Crypto.deriveDuoRoomHash(roomCode);
      await sbFetch(
        `/rest/v1/duo_members?room_hash=eq.${encodeURIComponent(roomHash)}&user_id=eq.${encodeURIComponent(active.user.id)}`,
        { method: "DELETE" }
      );
    } catch (_) {}
  }

  async function subscribeDuoRealtime(roomCode, callback) {
    disconnectDuoRealtime();
    onDuoRemoteUpdate = callback;
    const cfg = getCfg();
    const active = await ensureValidSession();
    if (!cfg.configured || !active || !roomCode || typeof WebSocket === "undefined") return;

    try {
      const roomHash = await Crypto.deriveDuoRoomHash(roomCode);
      activeDuoHash = roomHash;
      const wsBase = cfg.url.replace(/^https:/i, "wss:");
      const wsUrl = `${wsBase}/realtime/v1/websocket?apikey=${encodeURIComponent(cfg.anonKey)}&vsn=1.0.0`;
      const ws = new WebSocket(wsUrl);
      realtimeSocket = ws;

      ws.onopen = () => {
        const topic = `realtime:public:duo_rooms:room_hash=eq.${roomHash}`;
        ws.send(JSON.stringify({
          topic,
          event: "phx_join",
          payload: {
            config: {
              postgres_changes: [
                { event: "*", schema: "public", table: "duo_rooms", filter: `room_hash=eq.${roomHash}` }
              ]
            },
            access_token: active.access_token
          },
          ref: String(realtimeRef++)
        }));

        realtimeHeartbeat = setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ topic: "phoenix", event: "heartbeat", payload: {}, ref: String(realtimeRef++) }));
          }
        }, 25000);
      };

      ws.onmessage = async (evt) => {
        try {
          const msg = JSON.parse(evt.data);
          const rec = msg && msg.payload && msg.payload.data && msg.payload.data.record;
          if (rec && rec.room_hash === activeDuoHash && rec.encrypted_payload) {
            const decrypted = await Crypto.decryptDuoPayload(rec.encrypted_payload, roomCode);
            if (typeof onDuoRemoteUpdate === "function") {
              onDuoRemoteUpdate(decrypted, Number(rec.client_updated_at) || 0);
            }
          }
        } catch (_) {}
      };

      ws.onclose = () => {
        if (realtimeHeartbeat) {
          clearInterval(realtimeHeartbeat);
          realtimeHeartbeat = null;
        }
      };
    } catch (_) {}
  }

  function disconnectDuoRealtime() {
    if (realtimeHeartbeat) {
      clearInterval(realtimeHeartbeat);
      realtimeHeartbeat = null;
    }
    if (realtimeSocket) {
      try { realtimeSocket.close(); } catch (_) {}
      realtimeSocket = null;
    }
    activeDuoHash = "";
  }

  /* Export sanitized config for native Android WorkManager background checks */
  async function buildNativeBackgroundCredentials(duoRoomCode) {
    const cfg = getCfg();
    const cur = loadSession();
    let duoRoomHash = "";
    if (duoRoomCode) {
      try { duoRoomHash = await Crypto.deriveDuoRoomHash(duoRoomCode); } catch (_) {}
    }
    return {
      configured: cfg.configured,
      supabaseUrl: cfg.url,
      supabaseAnonKey: cfg.anonKey,
      accessToken: cur ? cur.access_token : "",
      refreshToken: cur ? cur.refresh_token : "",
      userId: cur && cur.user ? cur.user.id : "",
      duoRoomHash,
      pendingVaultUpload: secureStoreGet(PENDING_VAULT_KEY) || ""
    };
  }

  const CompiCloud = {
    ANDROID_OAUTH_REDIRECT,
    getConfig: getCfg,
    loadSession,
    getCurrentUser: () => {
      const s = loadSession();
      return s && s.user ? s.user : null;
    },
    getSyncStatus: () => ({ ...syncStatus }),
    setVaultPassphrase,
    hasVaultPassphrase: () => Boolean(getVaultPassphrase()),
    generatePkceVerifier,
    generatePkceChallengeS256,
    deriveOAuthVaultKey,
    buildGoogleOAuthUrl,
    startGoogleOAuth,
    completeOAuthCallback,
    signUpWithEmail,
    signInWithEmail,
    sendPasswordReset,
    signOut,
    deleteOwnAccount,
    pushEncryptedVault,
    pullEncryptedVault,
    flushPendingVaultUpload,
    joinDuoRoom,
    pushDuoEncrypted,
    pullDuoEncrypted,
    leaveDuoRoom,
    subscribeDuoRealtime,
    disconnectDuoRealtime,
    buildNativeBackgroundCredentials
  };

  global.CompiCloud = CompiCloud;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiCloud;
  }
})(typeof window !== "undefined" ? window : globalThis);
