/* Compi! Runtime Configuration
 * SUPABASE_URL and SUPABASE_ANON_KEY are injected automatically during APK build
 * from GitHub Actions Secrets (scripts/sync-android-assets.sh).
 */
(function (global) {
  "use strict";

  const STORAGE_OVERRIDE_KEY = "compi_supabase_cfg_v1";

  const BUILD_DEFAULTS = {
    supabaseUrl: "__COMPI_SUPABASE_URL__",
    supabaseAnonKey: "__COMPI_SUPABASE_ANON_KEY__",
    appVersion: "2.0.1",
    appId: "com.compi.app"
  };

  function cleanValue(val) {
    if (!val || typeof val !== "string") return "";
    const trimmed = val.trim().replace(/^["'`]+|["'`]+$/g, "").trim();
    if (!trimmed || (trimmed.startsWith("__COMPI_") && trimmed.endsWith("__"))) return "";
    return trimmed;
  }

  function looksLikeKey(val) {
    return /^(sb_publishable_|eyJ)/i.test(val);
  }

  function normalizeSupabaseUrl(raw) {
    let s = cleanValue(raw);
    if (!s) return "";

    // Convert Supabase dashboard link (https://supabase.com/dashboard/project/<ref>/...)
    const dashMatch = s.match(/supabase\.com\/dashboard\/project\/([a-z0-9_-]+)/i);
    if (dashMatch && dashMatch[1]) {
      return `https://${dashMatch[1].toLowerCase()}.supabase.co`;
    }

    // Add https:// if protocol was omitted (e.g. abcdefgh.supabase.co)
    if (!/^https?:\/\//i.test(s)) {
      if (/^[a-z0-9-]+\.supabase\.(co|in)(\/.*)?$/i.test(s)) {
        s = "https://" + s;
      } else {
        return "";
      }
    }

    try {
      const parsed = new URL(s);
      if (parsed.protocol !== "https:") return "";
      const host = parsed.hostname.toLowerCase();
      if (!host || !host.includes(".")) return "";
      return `https://${host}`;
    } catch (_) {
      return "";
    }
  }

  function loadRuntimeOverride() {
    try {
      const raw = global.localStorage ? global.localStorage.getItem(STORAGE_OVERRIDE_KEY) : null;
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function getSupabaseConfig() {
    const ov = loadRuntimeOverride();
    let rawUrl = cleanValue(ov.supabaseUrl) || cleanValue(BUILD_DEFAULTS.supabaseUrl);
    let rawKey = cleanValue(ov.supabaseAnonKey) || cleanValue(BUILD_DEFAULTS.supabaseAnonKey);

    // Defensive guard in case URL and key were accidentally swapped in secrets
    if (looksLikeKey(rawUrl) && /supabase\.(co|in|com)/i.test(rawKey)) {
      const tmp = rawUrl;
      rawUrl = rawKey;
      rawKey = tmp;
    }

    const url = normalizeSupabaseUrl(rawUrl);
    const anonKey = cleanValue(rawKey);
    return {
      url,
      anonKey,
      configured: Boolean(url && anonKey && anonKey.length >= 20)
    };
  }

  function setSupabaseConfig(url, anonKey) {
    const cleanUrl = normalizeSupabaseUrl(url);
    const cleanKey = cleanValue(anonKey);
    if (!url && !anonKey) {
      try { global.localStorage.removeItem(STORAGE_OVERRIDE_KEY); } catch (_) {}
      return getSupabaseConfig();
    }
    if (!cleanUrl) {
      throw new Error("INVALID_SUPABASE_URL");
    }
    if (cleanKey.length < 20) {
      throw new Error("INVALID_SUPABASE_KEY");
    }
    try {
      global.localStorage.setItem(
        STORAGE_OVERRIDE_KEY,
        JSON.stringify({ supabaseUrl: cleanUrl, supabaseAnonKey: cleanKey })
      );
    } catch (_) {}
    return getSupabaseConfig();
  }

  const CompiConfig = {
    appVersion: BUILD_DEFAULTS.appVersion,
    appId: BUILD_DEFAULTS.appId,
    normalizeSupabaseUrl,
    getSupabaseConfig,
    setSupabaseConfig
  };

  global.CompiConfig = CompiConfig;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiConfig;
  }
})(typeof window !== "undefined" ? window : globalThis);
