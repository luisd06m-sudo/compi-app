/* Compi! Security & Encoding Utilities */
(function (global) {
  "use strict";

  const HTML_ESCAPE_MAP = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
    "`": "&#96;"
  };

  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value).replace(/[&<>"'`]/g, (ch) => HTML_ESCAPE_MAP[ch]);
  }

  function escapeAttr(value) {
    return escapeHtml(value);
  }

  function sanitizeEmail(email) {
    const s = String(email || "").trim().toLowerCase();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s : "";
  }

  function normalizeDuoCode(code) {
    const cleaned = String(code || "")
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
    if (!cleaned) return "";
    const body = cleaned.startsWith("CP") ? cleaned.slice(2) : cleaned;
    if (body.length < 4) return "";
    const groups = body.match(/.{1,4}/g) || [];
    return "CP-" + groups.join("-");
  }

  function constantTimeEqual(a, b) {
    if (typeof a !== "string" || typeof b !== "string") return false;
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
      diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return diff === 0;
  }

  function getWebCrypto() {
    const c = (global && global.crypto) || (typeof crypto !== "undefined" ? crypto : null);
    if (!c || !c.subtle) {
      throw new Error("WEB_CRYPTO_UNAVAILABLE");
    }
    return c;
  }

  function randomBytes(length) {
    const buf = new Uint8Array(length);
    getWebCrypto().getRandomValues(buf);
    return buf;
  }

  function bytesToBase64(bytes) {
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    if (typeof Buffer !== "undefined") {
      return Buffer.from(arr).toString("base64");
    }
    let binary = "";
    const chunkSize = 0x8000;
    for (let i = 0; i < arr.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, arr.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  }

  function base64ToBytes(b64) {
    if (typeof Buffer !== "undefined") {
      return new Uint8Array(Buffer.from(b64, "base64"));
    }
    const binary = atob(b64);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  }

  function bytesToHex(bytes) {
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
  }

  const CompiSecurity = {
    escapeHtml,
    escapeAttr,
    sanitizeEmail,
    normalizeDuoCode,
    constantTimeEqual,
    getWebCrypto,
    randomBytes,
    bytesToBase64,
    base64ToBytes,
    bytesToHex
  };

  global.CompiSecurity = CompiSecurity;
  global.escapeHtml = escapeHtml;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiSecurity;
  }
})(typeof window !== "undefined" ? window : globalThis);
