/* Compi! Runtime Configuration
 * In production, set SUPABASE_URL and SUPABASE_ANON_KEY either here,
 * via GitHub Actions Secrets during APK build, or in Settings -> Cloud Server.
 */
(function (global) {
  "use strict";

  const STORAGE_OVERRIDE_KEY = "compi_supabase_cfg_v1";

  const BUILD_DEFAULTS = {
    supabaseUrl: "__COMPI_SUPABASE_URL__",
    supabaseAnonKey: "__COMPI_SUPABASE_ANON_KEY__",
    appVersion: "2.0.0",
    appId: "com.compi.app"
  };

  function cleanPlaceholder(val) {
    if (!val || typeof val !== "string") return "";
    if (val.startsWith("__COMPI_") && val.endsWith("__")) return "";
    return val.trim();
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
    const url = (ov.supabaseUrl || cleanPlaceholder(BUILD_DEFAULTS.supabaseUrl) || "").replace(/\/+$/, "");
    const anonKey = (ov.supabaseAnonKey || cleanPlaceholder(BUILD_DEFAULTS.supabaseAnonKey) || "").trim();
    return {
      url,
      anonKey,
      configured: Boolean(url && anonKey && /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url))
    };
  }

  function setSupabaseConfig(url, anonKey) {
    const cleanUrl = String(url || "").trim().replace(/\/+$/, "");
    const cleanKey = String(anonKey || "").trim();
    if (!cleanUrl && !cleanKey) {
      try { global.localStorage.removeItem(STORAGE_OVERRIDE_KEY); } catch (_) {}
      return getSupabaseConfig();
    }
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(cleanUrl)) {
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
    getSupabaseConfig,
    setSupabaseConfig
  };

  global.CompiConfig = CompiConfig;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiConfig;
  }
})(typeof window !== "undefined" ? window : globalThis);
