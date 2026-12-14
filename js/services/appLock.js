/* Compi! Local App Lock (PIN + Native Android Biometrics)
 * - PIN is stored only as a salted PBKDF2-SHA256 hash
 * - Supports Android BiometricPrompt via window.CompiNative
 * - Auto-locks on launch and on return from background
 * - Progressive cooldown after repeated failed PIN attempts
 */
(function (global) {
  "use strict";

  const Crypto = global.CompiCrypto || (typeof require === "function" ? require("./crypto.js") : null);
  const Sec = global.CompiSecurity || (typeof require === "function" ? require("../utils/security.js") : null);

  const LOCK_STORAGE_KEY = "compi_lock_cfg_v1";
  const MAX_FREE_ATTEMPTS = 5;

  const LOCK_I18N = {
    es: {
      title: "Compi! protegido",
      subtitle: "Ingresa tu PIN o usa biometría para continuar",
      wrong_pin: "PIN incorrecto",
      cooldown: "Demasiados intentos. Espera {s}s",
      bio_btn: "Desbloquear con huella / rostro",
      bio_prompt_title: "Desbloquear Compi!",
      bio_prompt_sub: "Confirma tu identidad para acceder a tus finanzas",
      erase_hint: "Borrar"
    },
    en: {
      title: "Compi! Locked",
      subtitle: "Enter your PIN or use biometrics to continue",
      wrong_pin: "Incorrect PIN",
      cooldown: "Too many attempts. Wait {s}s",
      bio_btn: "Unlock with fingerprint / face",
      bio_prompt_title: "Unlock Compi!",
      bio_prompt_sub: "Verify your identity to access your finances",
      erase_hint: "Delete"
    },
    pt: {
      title: "Compi! protegido",
      subtitle: "Digite seu PIN ou use biometria para continuar",
      wrong_pin: "PIN incorreto",
      cooldown: "Muitas tentativas. Aguarde {s}s",
      bio_btn: "Desbloquear com digital / rosto",
      bio_prompt_title: "Desbloquear Compi!",
      bio_prompt_sub: "Confirme sua identidade para acessar suas finanças",
      erase_hint: "Apagar"
    },
    ja: {
      title: "Compi! ロック中",
      subtitle: "PINまたは生体認証でロック解除してください",
      wrong_pin: "PINが正しくありません",
      cooldown: "試行回数が多すぎます。{s}秒待ってください",
      bio_btn: "指紋 / 顔認証で解除",
      bio_prompt_title: "Compi! のロック解除",
      bio_prompt_sub: "本人確認をして家計データにアクセスします",
      erase_hint: "削除"
    }
  };

  let locked = false;
  let enteredPin = "";
  let lastHiddenAt = 0;
  let errorMsg = "";
  let cooldownTimer = null;
  let pendingBioResolve = null;

  function loadConfig() {
    try {
      const raw = global.localStorage ? global.localStorage.getItem(LOCK_STORAGE_KEY) : null;
      if (!raw) return defaultConfig();
      return { ...defaultConfig(), ...JSON.parse(raw) };
    } catch (_) {
      return defaultConfig();
    }
  }

  function defaultConfig() {
    return {
      enabled: false,
      pinLength: 4,
      pinRecord: null,
      biometricEnabled: false,
      autoLockSeconds: 30,
      failedAttempts: 0,
      lockedUntil: 0
    };
  }

  function saveConfig(cfg) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(LOCK_STORAGE_KEY, JSON.stringify(cfg));
      }
    } catch (_) {}
  }

  function isNativeBiometricAvailable() {
    try {
      return Boolean(
        global.CompiNative &&
          typeof global.CompiNative.isBiometricAvailable === "function" &&
          global.CompiNative.isBiometricAvailable()
      );
    } catch (_) {
      return false;
    }
  }

  function getLangPack() {
    const lang = global.__compiLang || (typeof document !== "undefined" && document.documentElement.lang) || "es";
    return LOCK_I18N[lang] || LOCK_I18N.es;
  }

  async function enablePin(pin, options = {}) {
    const clean = String(pin || "").trim();
    if (!/^\d{4,6}$/.test(clean)) {
      throw new Error("INVALID_PIN_FORMAT");
    }
    const pinRecord = await Crypto.hashPin(clean);
    const cfg = loadConfig();
    cfg.enabled = true;
    cfg.pinLength = clean.length;
    cfg.pinRecord = pinRecord;
    cfg.biometricEnabled = Boolean(options.biometricEnabled) && isNativeBiometricAvailable();
    cfg.autoLockSeconds = Number.isFinite(options.autoLockSeconds) ? options.autoLockSeconds : cfg.autoLockSeconds;
    cfg.failedAttempts = 0;
    cfg.lockedUntil = 0;
    saveConfig(cfg);
    return cfg;
  }

  async function disableLock(currentPin) {
    const cfg = loadConfig();
    if (cfg.enabled && cfg.pinRecord) {
      const ok = await Crypto.verifyPin(currentPin, cfg.pinRecord);
      if (!ok) return false;
    }
    saveConfig(defaultConfig());
    unlockInternal();
    return true;
  }

  async function changePin(currentPin, newPin) {
    const cfg = loadConfig();
    if (!cfg.enabled || !cfg.pinRecord) return false;
    const ok = await Crypto.verifyPin(currentPin, cfg.pinRecord);
    if (!ok) return false;
    const cleanNew = String(newPin || "").trim();
    if (!/^\d{4,6}$/.test(cleanNew)) {
      throw new Error("INVALID_PIN_FORMAT");
    }
    cfg.pinRecord = await Crypto.hashPin(cleanNew);
    cfg.pinLength = cleanNew.length;
    cfg.failedAttempts = 0;
    cfg.lockedUntil = 0;
    saveConfig(cfg);
    return true;
  }

  function updateOptions(opts = {}) {
    const cfg = loadConfig();
    if (typeof opts.biometricEnabled === "boolean") {
      cfg.biometricEnabled = opts.biometricEnabled && isNativeBiometricAvailable();
    }
    if (typeof opts.autoLockSeconds === "number" && opts.autoLockSeconds >= 0) {
      cfg.autoLockSeconds = opts.autoLockSeconds;
    }
    saveConfig(cfg);
    return cfg;
  }

  async function verifyPinAttempt(pin) {
    const cfg = loadConfig();
    const now = Date.now();
    if (cfg.lockedUntil && now < cfg.lockedUntil) {
      return { ok: false, cooldownSec: Math.ceil((cfg.lockedUntil - now) / 1000) };
    }
    const ok = await Crypto.verifyPin(pin, cfg.pinRecord);
    if (ok) {
      cfg.failedAttempts = 0;
      cfg.lockedUntil = 0;
      saveConfig(cfg);
      return { ok: true, cooldownSec: 0 };
    }
    cfg.failedAttempts = (cfg.failedAttempts || 0) + 1;
    let cooldownSec = 0;
    if (cfg.failedAttempts >= MAX_FREE_ATTEMPTS) {
      const exponent = Math.min(cfg.failedAttempts - MAX_FREE_ATTEMPTS, 5);
      cooldownSec = 15 * Math.pow(2, exponent); // 15s, 30s, 60s, 120s, 240s, 480s
      cfg.lockedUntil = now + cooldownSec * 1000;
    }
    saveConfig(cfg);
    return { ok: false, cooldownSec };
  }

  function unlockInternal() {
    locked = false;
    enteredPin = "";
    errorMsg = "";
    if (cooldownTimer) {
      clearInterval(cooldownTimer);
      cooldownTimer = null;
    }
    const el = typeof document !== "undefined" ? document.getElementById("appLockOverlay") : null;
    if (el) {
      el.classList.add("hidden");
      el.innerHTML = "";
    }
  }

  function triggerBiometricPrompt() {
    if (!isNativeBiometricAvailable()) return Promise.resolve(false);
    const L = getLangPack();
    return new Promise((resolve) => {
      pendingBioResolve = resolve;
      try {
        global.CompiNative.authenticateBiometric(L.bio_prompt_title, L.bio_prompt_sub);
      } catch (_) {
        pendingBioResolve = null;
        resolve(false);
      }
    });
  }

  // Called by Android MainActivity / CompiBridge when BiometricPrompt completes
  function handleNativeBiometricResult(success) {
    const res = pendingBioResolve;
    pendingBioResolve = null;
    if (success) {
      const cfg = loadConfig();
      cfg.failedAttempts = 0;
      cfg.lockedUntil = 0;
      saveConfig(cfg);
      unlockInternal();
    }
    if (typeof res === "function") res(Boolean(success));
  }

  function lockNow(autoTriggerBio = true) {
    const cfg = loadConfig();
    if (!cfg.enabled || !cfg.pinRecord) return false;
    locked = true;
    enteredPin = "";
    errorMsg = "";
    renderLockScreen();
    if (autoTriggerBio && cfg.biometricEnabled && isNativeBiometricAvailable()) {
      setTimeout(() => {
        if (locked) triggerBiometricPrompt();
      }, 260);
    }
    return true;
  }

  function renderLockScreen() {
    if (typeof document === "undefined") return;
    const el = document.getElementById("appLockOverlay");
    if (!el) return;
    const cfg = loadConfig();
    const L = getLangPack();
    const len = cfg.pinLength || 4;
    const now = Date.now();
    const waitSec = cfg.lockedUntil && cfg.lockedUntil > now ? Math.ceil((cfg.lockedUntil - now) / 1000) : 0;

    if (waitSec > 0) {
      errorMsg = L.cooldown.replace("{s}", String(waitSec));
      if (!cooldownTimer) {
        cooldownTimer = setInterval(() => {
          const c2 = loadConfig();
          if (!locked || !c2.lockedUntil || Date.now() >= c2.lockedUntil) {
            clearInterval(cooldownTimer);
            cooldownTimer = null;
            errorMsg = "";
            if (locked) renderLockScreen();
          } else {
            renderLockScreen();
          }
        }, 1000);
      }
    }

    let dots = "";
    for (let i = 0; i < len; i++) {
      dots += `<span class="lock-dot ${i < enteredPin.length ? "filled" : ""}"></span>`;
    }

    const canBio = cfg.biometricEnabled && isNativeBiometricAvailable();
    const isLight = global.__compiTheme === "light" || (typeof document !== "undefined" && document.body.classList.contains("light-theme"));
    el.classList.toggle("light-theme", Boolean(isLight));
    el.innerHTML = `
      <div class="lock-card">
        <div class="lock-brand-badge">C!</div>
        <h2 class="lock-title">${Sec.escapeHtml(L.title)}</h2>
        <p class="lock-sub">${Sec.escapeHtml(L.subtitle)}</p>
        <div class="lock-dots">${dots}</div>
        <div class="lock-error">${Sec.escapeHtml(errorMsg)}</div>
        <div class="lock-keypad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" class="lock-key" data-digit="${n}">${n}</button>`).join("")}
          <button type="button" class="lock-key lock-key-alt" data-action="bio" ${canBio ? "" : 'style="visibility:hidden;"'} aria-label="Biometrics"><svg class="ui-svg lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"></path><path d="M14 13.12c0 2.38 0 6.38-1 8.88"></path><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"></path><path d="M2 12a10 10 0 0 1 18-6"></path><path d="M2 16h.01"></path><path d="M21.8 16c.2-2 .131-5.354 0-6"></path><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"></path><path d="M8.65 22c.21-.66.45-1.32.57-2"></path><path d="M9 6.8a6 6 0 0 1 9 5.2v2"></path></svg></button>
          <button type="button" class="lock-key" data-digit="0">0</button>
          <button type="button" class="lock-key lock-key-alt" data-action="back" aria-label="${Sec.escapeAttr(L.erase_hint)}"><svg class="ui-svg lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"></path><line x1="18" y1="9" x2="12" y2="15"></line><line x1="12" y1="9" x2="18" y2="15"></line></svg></button>
        </div>
        ${canBio ? `<button type="button" class="btn-outline block lock-bio-btn" data-action="bio">${Sec.escapeHtml(L.bio_btn)}</button>` : ""}
      </div>
    `;
    el.classList.remove("hidden");

    el.querySelectorAll("[data-digit]").forEach((btn) => {
      btn.addEventListener("click", () => onDigitPress(btn.getAttribute("data-digit")));
    });
    el.querySelectorAll('[data-action="back"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        enteredPin = enteredPin.slice(0, -1);
        errorMsg = "";
        renderLockScreen();
      });
    });
    el.querySelectorAll('[data-action="bio"]').forEach((btn) => {
      btn.addEventListener("click", () => triggerBiometricPrompt());
    });
  }

  async function onDigitPress(digit) {
    const cfg = loadConfig();
    if (cfg.lockedUntil && Date.now() < cfg.lockedUntil) {
      renderLockScreen();
      return;
    }
    const len = cfg.pinLength || 4;
    if (enteredPin.length >= len) return;
    enteredPin += String(digit);
    errorMsg = "";
    renderLockScreen();

    if (enteredPin.length === len) {
      const attempt = enteredPin;
      const result = await verifyPinAttempt(attempt);
      if (result.ok) {
        unlockInternal();
      } else {
        enteredPin = "";
        const L = getLangPack();
        errorMsg = result.cooldownSec > 0 ? L.cooldown.replace("{s}", String(result.cooldownSec)) : L.wrong_pin;
        if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
          try { navigator.vibrate([80, 40, 80]); } catch (_) {}
        }
        renderLockScreen();
        if (typeof document !== "undefined") {
          const dotsEl = document.querySelector("#appLockOverlay .lock-dots");
          if (dotsEl) {
            dotsEl.classList.remove("shake");
            void dotsEl.offsetWidth;
            dotsEl.classList.add("shake");
          }
        }
      }
    }
  }

  function checkAutoLockOnResume() {
    const c = loadConfig();
    if (!c.enabled || !c.pinRecord || locked) return;
    if (lastHiddenAt > 0) {
      const elapsedSec = (Date.now() - lastHiddenAt) / 1000;
      if (elapsedSec >= (c.autoLockSeconds ?? 30)) {
        lockNow(true);
      }
      lastHiddenAt = 0;
    }
  }

  function initLifecycleHooks() {
    if (typeof document === "undefined") return;
    const cfg = loadConfig();
    if (cfg.enabled && cfg.pinRecord) {
      lockNow(true);
    }
    document.addEventListener("visibilitychange", () => {
      const c = loadConfig();
      if (!c.enabled || !c.pinRecord) return;
      if (document.hidden) {
        lastHiddenAt = Date.now();
      } else {
        checkAutoLockOnResume();
      }
    });
  }

  const CompiLock = {
    loadConfig,
    enablePin,
    disableLock,
    changePin,
    updateOptions,
    verifyPinAttempt,
    isNativeBiometricAvailable,
    triggerBiometricPrompt,
    handleNativeBiometricResult,
    lockNow,
    checkAutoLockOnResume,
    isLocked: () => locked,
    initLifecycleHooks
  };

  global.CompiLock = CompiLock;
  global.__compiOnBiometricResult = handleNativeBiometricResult;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiLock;
  }
})(typeof window !== "undefined" ? window : globalThis);
