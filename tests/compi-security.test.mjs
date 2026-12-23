import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import { createRequire } from "node:module";

if (!globalThis.crypto) {
  globalThis.crypto = webcrypto;
}

const require = createRequire(import.meta.url);
const CompiConfig = require("../js/config.js");
const CompiSecurity = require("../js/utils/security.js");
const CompiCrypto = require("../js/services/crypto.js");
const CompiLock = require("../js/services/appLock.js");
const CompiCloud = require("../js/services/supabase.js");
const CompiBackground = require("../js/services/background.js");
const CompiReports = require("../js/services/reports.js");
const CompiAffordability = require("../js/services/affordability.js");
const CompiSmartCapture = require("../js/services/smartCapture.js");
const CompiAntExpenses = require("../js/services/antExpenses.js");
const CompiInsightsV3 = require("../js/services/insightsV3.js");
const CompiMoneyParser = require("../js/services/moneyParser.js");

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear()
  };
}

globalThis.localStorage = createMemoryStorage();

test("Security: escapeHtml neutralizes XSS payloads", () => {
  const payload = `<img src=x onerror="alert('xss')">&\`test\``;
  const escaped = CompiSecurity.escapeHtml(payload);
  assert.equal(escaped.includes("<"), false);
  assert.equal(escaped.includes(">"), false);
  assert.equal(escaped.includes('"'), false);
  assert.equal(escaped.includes("'"), false);
  assert.equal(escaped, "&lt;img src=x onerror=&quot;alert(&#39;xss&#39;)&quot;&gt;&amp;&#96;test&#96;");
});

test("Security: normalizeDuoCode formats and cleans codes", () => {
  assert.equal(CompiSecurity.normalizeDuoCode("cp 84k2-9m3p 7x4q"), "CP-84K2-9M3P-7X4Q");
  assert.equal(CompiSecurity.normalizeDuoCode("ab"), "");
});

test("Crypto: AES-256-GCM vault round-trip & tamper/wrong-passphrase rejection", async () => {
  const sampleVault = {
    userName: "Ana",
    accounts: [{ id: "a1", name: "Nequi", balance: 1500000 }],
    movements: [{ id: "m1", title: "Nómina", amount: 2500000 }]
  };
  const pass = "MiClaveSuperSegura2026!";
  const env = await CompiCrypto.encryptJSON(sampleVault, pass, { aad: "compi-user:u1" });

  assert.equal(env.alg, "AES-256-GCM");
  assert.equal(env.kdf, "PBKDF2-SHA256");
  assert.ok(env.ct && env.iv && env.salt);
  assert.equal(JSON.stringify(env).includes("Nequi"), false, "Ciphertext must not leak plaintext");

  const decrypted = await CompiCrypto.decryptJSON(env, pass, { aad: "compi-user:u1" });
  assert.deepEqual(decrypted, sampleVault);

  await assert.rejects(
    () => CompiCrypto.decryptJSON(env, "ClaveIncorrecta", { aad: "compi-user:u1" }),
    "Wrong passphrase must fail decryption"
  );

  await assert.rejects(
    () => CompiCrypto.decryptJSON(env, pass, { aad: "compi-user:other" }),
    "Mismatched AAD must fail authentication tag check"
  );
});

test("Crypto: Duo E2EE high-entropy code, SHA-256 room hash & round-trip", async () => {
  const code = CompiCrypto.generateSecureDuoCode();
  assert.match(code, /^CP-[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/);

  const hash1 = await CompiCrypto.deriveDuoRoomHash(code);
  const hash2 = await CompiCrypto.deriveDuoRoomHash(code.toLowerCase());
  assert.equal(hash1, hash2);
  assert.equal(hash1.length, 64);

  const duoData = {
    marketItems: [{ id: "1", name: "Aguacate", checked: false }],
    duoGoals: [{ id: "g1", title: "Viaje", target: 2000000 }],
    updatedAt: 1700000000000
  };
  const enc = await CompiCrypto.encryptDuoPayload(duoData, code);
  assert.equal(JSON.stringify(enc).includes("Aguacate"), false);

  const dec = await CompiCrypto.decryptDuoPayload(enc, code);
  assert.deepEqual(dec, duoData);

  await assert.rejects(() => CompiCrypto.decryptDuoPayload(enc, "CP-AAAA-BBBB-CCCC"));
});

test("Crypto: local device AES-GCM encryption round-trip", async () => {
  const payload = { userName: "Carlos", currency: "COP", total: 980000 };
  const enc = await CompiCrypto.encryptLocalState(payload);
  assert.equal(enc.type, "compi-local-enc-v1");
  const dec = await CompiCrypto.decryptLocalState(enc);
  assert.deepEqual(dec, payload);
});

test("AppLock: salted PIN hashing, verification, and progressive cooldown", async () => {
  globalThis.localStorage.clear();
  await CompiLock.enablePin("2580", { autoLockSeconds: 30 });
  const cfg = CompiLock.loadConfig();
  assert.equal(cfg.enabled, true);
  assert.equal(JSON.stringify(cfg).includes("2580"), false, "Raw PIN must never be stored");

  const okAttempt = await CompiLock.verifyPinAttempt("2580");
  assert.equal(okAttempt.ok, true);

  for (let i = 0; i < 4; i++) {
    const bad = await CompiLock.verifyPinAttempt("9999");
    assert.equal(bad.ok, false);
    assert.equal(bad.cooldownSec, 0);
  }
  const fifthBad = await CompiLock.verifyPinAttempt("9999");
  assert.equal(fifthBad.ok, false);
  assert.ok(fifthBad.cooldownSec >= 15, "5th failed attempt must enforce cooldown");

  // Change PIN fails with wrong current PIN and succeeds with correct current PIN
  assert.equal(await CompiLock.changePin("1111", "4321"), false);
  assert.equal(await CompiLock.changePin("2580", "4321"), true);
  assert.equal((await CompiLock.verifyPinAttempt("4321")).ok, true);

  // Disable fails with wrong PIN
  assert.equal(await CompiLock.disableLock("1111"), false);
  // Disable succeeds with updated PIN
  assert.equal(await CompiLock.disableLock("4321"), true);
  assert.equal(CompiLock.loadConfig().enabled, false);
});

test("Config: validates and normalizes all Supabase URL formats cleanly", () => {
  globalThis.localStorage.clear();
  assert.equal(CompiConfig.getSupabaseConfig().configured, false);
  assert.throws(() => CompiConfig.setSupabaseConfig("http://insecure.example.com", "short"));

  assert.equal(
    CompiConfig.normalizeSupabaseUrl("https://demo-project.supabase.co/rest/v1/"),
    "https://demo-project.supabase.co"
  );
  assert.equal(
    CompiConfig.normalizeSupabaseUrl("https://supabase.com/dashboard/project/abc123xyz/settings/api"),
    "https://abc123xyz.supabase.co"
  );
  assert.equal(
    CompiConfig.normalizeSupabaseUrl("  \"abc123xyz.supabase.co\"  "),
    "https://abc123xyz.supabase.co"
  );

  const updated = CompiConfig.setSupabaseConfig(
    "https://demo-project.supabase.co/rest/v1",
    "sb_publishable_abcdefghijklmnopqrstuvwxyz123456"
  );
  assert.equal(updated.configured, true);
  assert.equal(updated.url, "https://demo-project.supabase.co");
});

test("Background: 80%/100% budget alert detection, deduplication & native sync payload", async () => {
  globalThis.localStorage.clear();
  const sampleState = {
    year: 2026,
    selectedMonth: 11,
    period: "q1",
    language: "es",
    alert80: true,
    periodFrequency: "biweekly",
    payday1: 15,
    payday2: 30,
    bgStreakHour: 20,
    bgStreakMinute: 30,
    categories: [{ id: "cat_mer", name: "Mercado", budget: 100000 }],
    debts: [{ id: "d1", name: "Nu", balance: 300000, cutDay: 18, dueDay: 4, debtType: "card" }],
    streakDays: [],
    duoRoomCode: "CP-ABCD-EFGH-2345"
  };

  const movs85 = [{ type: "expense", categoryId: "cat_mer", amount: 85000 }];
  const alerts1 = CompiBackground.evaluateBudgetAlerts(sampleState, movs85);
  assert.equal(alerts1.length, 1);
  assert.equal(alerts1[0].level, "80");

  // Same 80% level in same period should be deduplicated
  const alertsDup = CompiBackground.evaluateBudgetAlerts(sampleState, movs85);
  assert.equal(alertsDup.length, 0);

  // Crossing 100% triggers the 100% alert
  const movs105 = [{ type: "expense", categoryId: "cat_mer", amount: 105000 }];
  const alerts100 = CompiBackground.evaluateBudgetAlerts(sampleState, movs105);
  assert.equal(alerts100.length, 1);
  assert.equal(alerts100[0].level, "100");

  const payload = await CompiBackground.buildNativeSyncPayload(sampleState);
  assert.deepEqual(payload.paydays, [15, 30]);
  assert.equal(payload.debts.length, 1);
  assert.equal(payload.prefs.streakReminderHour, 20);
  assert.equal(payload.prefs.streakReminderMinute, 30);
  assert.equal(payload.cloud.duoRoomHash.length, 64);

  // Verify post-tutorial notification-only permission helper delegates to native Android bridge
  let notifCalled = false;
  const prevNative = globalThis.CompiNative;
  globalThis.CompiNative = {
    isNative: () => true,
    requestNotificationPermission: () => { notifCalled = true; }
  };
  const permRes = await CompiBackground.requestPermissions();
  globalThis.CompiNative = prevNative;
  assert.equal(permRes, "requested");
  assert.equal(notifCalled, true);
});

test("Cloud OAuth: PKCE verifier/challenge, Android & Web Google authorize URLs, and E2EE vault key", async () => {
  globalThis.localStorage.clear();
  CompiConfig.setSupabaseConfig(
    "https://demo-project.supabase.co",
    "sb_publishable_abcdefghijklmnopqrstuvwxyz123456"
  );

  const verifier = CompiCloud.generatePkceVerifier();
  assert.match(verifier, /^[A-Za-z0-9_-]{43}$/, "PKCE verifier must be 43-char base64url");
  const challenge1 = await CompiCloud.generatePkceChallengeS256(verifier);
  const challenge2 = await CompiCloud.generatePkceChallengeS256(verifier);
  assert.equal(challenge1, challenge2);
  assert.match(challenge1, /^[A-Za-z0-9_-]{43}$/, "S256 challenge must be 43-char base64url");
  assert.notEqual(challenge1, verifier);

  const androidAuth = await CompiCloud.buildGoogleOAuthUrl({ native: true });
  const parsedAndroid = new URL(androidAuth.url);
  assert.equal(parsedAndroid.origin, "https://demo-project.supabase.co");
  assert.equal(parsedAndroid.pathname, "/auth/v1/authorize");
  assert.equal(parsedAndroid.searchParams.get("provider"), "google");
  assert.equal(parsedAndroid.searchParams.get("redirect_to"), "com.compi.app://auth-callback");
  assert.equal(parsedAndroid.searchParams.get("code_challenge_method"), "s256");
  assert.equal(parsedAndroid.searchParams.get("prompt"), "select_account");
  assert.equal(globalThis.localStorage.getItem("compi_oauth_pkce_v1"), androidAuth.verifier);

  const webAuth = await CompiCloud.buildGoogleOAuthUrl({
    native: false,
    redirectTo: "https://luisd06m-sudo.github.io/compi-app/"
  });
  assert.equal(
    new URL(webAuth.url).searchParams.get("redirect_to"),
    "https://luisd06m-sudo.github.io/compi-app/"
  );

  // Deterministic OAuth E2EE vault key unlocks across devices regardless of email casing
  const keyA = await CompiCloud.deriveOAuthVaultKey("user-uuid-123", "User@Gmail.com");
  const keyB = await CompiCloud.deriveOAuthVaultKey("user-uuid-123", "user@gmail.com");
  const keyOther = await CompiCloud.deriveOAuthVaultKey("user-uuid-999", "user@gmail.com");
  assert.equal(keyA, keyB);
  assert.notEqual(keyA, keyOther);
  assert.equal(keyA.length, 64);

  const vault = { userName: "Luis", accounts: [{ id: "1", name: "Bancolombia", balance: 450000 }] };
  const enc = await CompiCrypto.encryptJSON(vault, keyA, { aad: "compi-user:user-uuid-123" });
  const dec = await CompiCrypto.decryptJSON(enc, keyB, { aad: "compi-user:user-uuid-123" });
  assert.deepEqual(dec, vault);
});

test("Cloud Account Deletion: deletes via RPC and gracefully falls back to RLS wipe if RPC missing", async () => {
  const originalFetch = globalThis.fetch;
  try {
    globalThis.localStorage.clear();
    CompiConfig.setSupabaseConfig(
      "https://demo-project.supabase.co",
      "sb_publishable_abcdefghijklmnopqrstuvwxyz123456"
    );

    // 1. Unauthenticated call rejects cleanly
    await assert.rejects(() => CompiCloud.deleteOwnAccount(), /NOT_AUTHENTICATED/);

    const seedSession = () => {
      const futureExp = Math.floor(Date.now() / 1000) + 3600;
      globalThis.localStorage.setItem(
        "compi_sb_session_v1",
        JSON.stringify({
          access_token: "test-jwt-token",
          refresh_token: "test-refresh",
          expires_at: futureExp,
          user: { id: "user-del-1", email: "delete.me@example.com", provider: "google" }
        })
      );
      CompiCloud.setVaultPassphrase("secret-vault-key", true);
    };

    // 2. Primary RPC path (/rest/v1/rpc/delete_own_account)
    seedSession();
    const rpcCalls = [];
    globalThis.fetch = async (url, init = {}) => {
      rpcCalls.push({ url: String(url), method: init.method || "GET", auth: init.headers?.Authorization });
      return new Response(null, { status: 204 });
    };
    const rpcRes = await CompiCloud.deleteOwnAccount();
    assert.deepEqual(rpcRes, { ok: true, deletedAuthUser: true });
    assert.equal(rpcCalls.length, 1);
    assert.equal(rpcCalls[0].url, "https://demo-project.supabase.co/rest/v1/rpc/delete_own_account");
    assert.equal(rpcCalls[0].method, "POST");
    assert.equal(rpcCalls[0].auth, "Bearer test-jwt-token");
    assert.equal(CompiCloud.getCurrentUser(), null);
    assert.equal(CompiCloud.hasVaultPassphrase(), false);

    // 3. Fallback path when RPC returns 404 PGRST202
    seedSession();
    const fallbackCalls = [];
    globalThis.fetch = async (url, init = {}) => {
      const u = String(url);
      fallbackCalls.push({ url: u, method: init.method || "GET" });
      if (u.endsWith("/rest/v1/rpc/delete_own_account")) {
        return new Response(JSON.stringify({ code: "PGRST202", message: "Could not find the function" }), {
          status: 404,
          headers: { "Content-Type": "application/json" }
        });
      }
      return new Response(null, { status: 204 });
    };
    const fbRes = await CompiCloud.deleteOwnAccount();
    assert.deepEqual(fbRes, { ok: true, deletedAuthUser: false });
    assert.equal(fallbackCalls.some(c => c.method === "DELETE" && c.url.includes("/rest/v1/duo_members?user_id=eq.user-del-1")), true);
    assert.equal(fallbackCalls.some(c => c.method === "DELETE" && c.url.includes("/rest/v1/user_vaults?user_id=eq.user-del-1")), true);
    assert.equal(CompiCloud.getCurrentUser(), null);
    assert.equal(CompiCloud.hasVaultPassphrase(), false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Financial Reports: weekly/biweekly/monthly/annual analytics, recommendations, SVG PDF HTML & valid XLSX", () => {
  const sampleState = {
    userName: "Luis <script>alert(1)</script>",
    language: "es",
    currency: "COP",
    year: 2026,
    selectedMonth: 11,
    period: "q1",
    splitNeeds: 50,
    splitWants: 30,
    splitSavings: 20,
    accounts: [{ id: "acc1", name: "Nequi", type: "Débito", balance: 1200000 }],
    categories: [
      { id: "c_rent", name: "Arriendo", bucket: "necesidades", budget: 800000 },
      { id: "c_fun", name: "Salidas", bucket: "gustos", budget: 200000 }
    ],
    debts: [
      { id: "d1", name: "Tarjeta Nu", debtType: "card", balance: 900000, quota: 450000 }
    ],
    movements: [
      { id: "m1", type: "income", title: "Nómina Q1", amount: 2000000, year: 2026, month: 11, period: "q1", day: 15, accountId: "acc1" },
      { id: "m2", type: "expense", title: "Arriendo", amount: 900000, year: 2026, month: 11, period: "q1", day: 14, accountId: "acc1", categoryId: "c_rent" },
      { id: "m3", type: "expense", title: "Restaurante", amount: 750000, year: 2026, month: 11, period: "q1", day: 15, accountId: "acc1", categoryId: "c_fun" },
      { id: "m4", type: "saving", title: "Fondo", amount: 150000, year: 2026, month: 11, period: "q1", day: 15, accountId: "acc1" }
    ]
  };

  for (const period of ["weekly", "biweekly", "monthly", "annual"]) {
    const rep = CompiReports.buildReportData(sampleState, period, new Date(2026, 11, 15));
    assert.equal(rep.periodType, period);
    assert.equal(rep.totalIncome, 2000000);
    assert.equal(rep.totalExpense, 1650000);
    assert.equal(rep.totalSaving, 150000);
    assert.equal(rep.netBalance, 200000);
    assert.ok(rep.recommendations.length >= 3, `Expected >=3 recommendations for ${period}`);
    assert.ok(rep.healthScore >= 10 && rep.healthScore <= 100);
  }

  const monthly = CompiReports.buildReportData(sampleState, "monthly", new Date(2026, 11, 15));
  const html = CompiReports.generateReportHtml(monthly);
  assert.equal(html.includes("<script>alert(1)</script>"), false, "HTML report must escape XSS payloads");
  assert.equal(html.includes("<svg"), true, "HTML PDF report must contain inline SVG charts");
  assert.equal(html.includes("Restaurante"), true);

  const xlsxBytes = CompiReports.generateReportXlsxBytes(monthly);
  assert.ok(xlsxBytes instanceof Uint8Array && xlsxBytes.length > 1000);
  // PKZIP signature PK\x03\x04
  assert.equal(xlsxBytes[0], 0x50);
  assert.equal(xlsxBytes[1], 0x4b);
  assert.equal(xlsxBytes[2], 0x03);
  assert.equal(xlsxBytes[3], 0x04);

  const b64 = CompiReports.generateReportXlsxBase64(monthly);
  assert.ok(b64.length > 500);
});

test("Affordability Simulator (¿Me alcanza?): next payday math and green/yellow/red cash & installment verdicts", () => {
  const baseState = {
    language: "es",
    currency: "COP",
    year: 2026,
    selectedMonth: 11,
    periodFrequency: "biweekly",
    period: "q1",
    payday1: 15,
    payday2: 30,
    splitNeeds: 50,
    splitWants: 30,
    splitSavings: 20,
    accounts: [{ id: "a1", name: "Nequi", balance: 1500000 }],
    categories: [
      { id: "c_fix", name: "Arriendo", bucket: "necesidades", budget: 600000, isFixed: true, paidMonths: {} },
      { id: "c_fun", name: "Salidas", bucket: "deseos", budget: 400000 }
    ],
    debts: [
      { id: "d1", name: "Nu", debtType: "card", balance: 500000, quota: 200000 }
    ],
    movements: [
      { id: "m1", type: "income", title: "Quincena 1", amount: 2000000, year: 2026, month: 11, period: "q1", day: 15 },
      { id: "m2", type: "saving", title: "Ahorro", amount: 400000, year: 2026, month: 11, period: "q1", day: 15 }
    ]
  };
  const dec15 = new Date(2026, 11, 15);

  // Next payday from Dec 15 (biweekly 15/30) is Dec 30 -> 15 days
  const nextPay = CompiAffordability.computeNextPayday(baseState, dec15);
  assert.equal(nextPay.daysUntilNextPay, 15);
  assert.equal(nextPay.nextPayDateLabel, "30 dic");

  // Obligations = 600k unpaid fixed + 100k biweekly debt quota = 700k -> cashAfterObligations = 800k, savings already met (400k)
  // 1. Small purchase (200k cash) -> GREEN
  const greenRes = CompiAffordability.evaluatePurchase(baseState, { price: 200000, payMode: "cash" }, dec15);
  assert.equal(greenRes.status, "green");
  assert.equal(greenRes.remainingAfterPurchase, 600000);
  assert.equal(greenRes.dailyBudgetAfter, 40000);

  // 2. Purchase exceeding Wants budget (550k cash, still below 800k cashAfterObligations) -> YELLOW
  const yellowRes = CompiAffordability.evaluatePurchase(baseState, { price: 550000, payMode: "cash" }, dec15);
  assert.equal(yellowRes.status, "yellow");

  // 3. Purchase exceeding safe cash after bills (950k cash > 800k) -> RED with savings plan
  const redCash = CompiAffordability.evaluatePurchase(baseState, { price: 950000, payMode: "cash" }, dec15);
  assert.equal(redCash.status, "red");
  assert.ok(redCash.cyclesNeeded >= 1 && redCash.perCycleSave > 0);
  assert.ok(redCash.planTip.length > 10);

  // 4. Heavy installments (4,500,000 in 3x = 1,500,000/mo + 200k debt = 1,700,000 / 4,000,000 = 43% > 35%) -> RED
  const redInst = CompiAffordability.evaluatePurchase(baseState, { price: 4500000, payMode: "installments", installments: 3 }, dec15);
  assert.equal(redInst.status, "red");
  assert.equal(redInst.monthlyInstallment, 1500000);
  assert.ok(redInst.projectedDebtToIncomePct > 35);
  assert.equal(redInst.reason.includes("tu próxima quincena"), true);

  // 5. Fallback when user logs income without creating a bank account yet
  const noAccState = { ...baseState, accounts: [], categories: [], debts: [] };
  const noAccGreen = CompiAffordability.evaluatePurchase(noAccState, { price: 350000, payMode: "cash" }, dec15);
  assert.equal(noAccGreen.status, "green");
  assert.equal(noAccGreen.totalLiquid, 1600000); // 2M income - 400k saving
});

test("Smart Capture: voice dictation, receipt OCR, and Colombia bank push (expenses only, anti-error & anti-duplicate)", () => {
  const sampleState = {
    currency: "COP",
    accounts: [
      { id: "acc_bc", name: "Bancolombia", balance: 1500000 },
      { id: "acc_nq", name: "Nequi", balance: 400000 }
    ],
    categories: [
      { id: "c_mer", name: "Mercado", bucket: "necesidades", budget: 600000 },
      { id: "c_com", name: "Comida y restaurantes", bucket: "deseos", budget: 300000 },
      { id: "c_trn", name: "Transporte", bucket: "necesidades", budget: 200000 },
      { id: "c_aho", name: "Fondo de emergencia", bucket: "ahorros", budget: 400000 }
    ],
    movements: []
  };

  // 1. Voice dictation parsing (spoken words + Colombian scales)
  const vExp = CompiSmartCapture.parseVoiceTranscript("Gasté treinta y cinco mil en almuerzo", sampleState);
  assert.equal(vExp.type, "expense");
  assert.equal(vExp.amount, 35000);
  assert.equal(vExp.categoryId, "c_com");

  const vInc = CompiSmartCapture.parseVoiceTranscript("Me pagaron 2 millones de nómina", sampleState);
  assert.equal(vInc.type, "income");
  assert.equal(vInc.amount, 2000000);

  const vSav = CompiSmartCapture.parseVoiceTranscript("Ahorré 250 mil para emergencia", sampleState);
  assert.equal(vSav.type, "saving");
  assert.equal(vSav.amount, 250000);

  // 2. Receipt OCR parsing (Colombian supermarket ticket)
  const receiptOcr = [
    "TIENDAS D1 S.A.S.",
    "NIT 900.276.962-1",
    "FACTURA POS 88412",
    "LECHE ENTERA     4.500",
    "ARROZ 1KG        5.200",
    "SUBTOTAL        41.092",
    "IVA 19%          7.808",
    "TOTAL A PAGAR  $48.900",
    "EFECTIVO        50.000",
    "CAMBIO           1.100"
  ].join("\n");
  const parsedReceipt = CompiSmartCapture.parseReceiptText(receiptOcr, sampleState);
  assert.equal(parsedReceipt.amount, 48900);
  assert.equal(parsedReceipt.title, "Tiendas D1");
  assert.equal(parsedReceipt.categoryId, "c_mer");

  // 3. Bank push notification: Bancolombia valid expense -> accepted + matched account & category
  const t0 = 1765800000000;
  const pending = [];
  const bcPush = CompiSmartCapture.parseBankPushNotification({
    pkg: "co.com.bancolombia.personas.superapp",
    appName: "Bancolombia",
    title: "Bancolombia",
    text: "Compraste $45.000 en TIENDAS D1 con tu T.Deb *4321",
    timestamp: t0
  }, sampleState, pending);
  assert.equal(bcPush.accepted, true);
  assert.equal(bcPush.expense.amount, 45000);
  assert.equal(bcPush.expense.bankName, "Bancolombia");
  assert.equal(bcPush.expense.accountId, "acc_bc");
  assert.equal(bcPush.expense.categoryId, "c_mer");
  pending.push(bcPush.expense);

  // 4. Duplicate push (Google Wallet 8s later for same $45.000 tap) -> rejected as DUPLICATE
  const walletDup = CompiSmartCapture.parseBankPushNotification({
    pkg: "com.google.android.apps.walletnfcrel",
    appName: "Google Wallet",
    title: "Google Wallet",
    text: "Pagaste COP 45.000 en D1 BOGOTA",
    timestamp: t0 + 8000
  }, sampleState, pending);
  assert.equal(walletDup.accepted, false);
  assert.equal(walletDup.reason, "DUPLICATE");

  // 5. Declined / failed transaction -> rejected as ERROR_OR_IGNORED
  const declined = CompiSmartCapture.parseBankPushNotification({
    pkg: "co.com.bancolombia.personas.superapp",
    appName: "Bancolombia",
    title: "Compra rechazada",
    text: "Tu compra por $120.000 en EXITO fue rechazada por fondos insuficientes",
    timestamp: t0 + 30000
  }, sampleState, pending);
  assert.equal(declined.accepted, false);
  assert.equal(declined.reason, "ERROR_OR_IGNORED");

  // 6. Incoming transfer (Nequi) -> rejected as INCOME_IGNORED (expenses only)
  const incomePush = CompiSmartCapture.parseBankPushNotification({
    pkg: "com.nequi.MobileApp",
    appName: "Nequi",
    title: "Nequi",
    text: "Recibiste $500.000 de Carlos Pérez",
    timestamp: t0 + 40000
  }, sampleState, pending);
  assert.equal(incomePush.accepted, false);
  assert.equal(incomePush.reason, "INCOME_IGNORED");

  // 7. Distinct Nequi expense at Juan Valdez -> accepted + matched Nequi account & Comida category
  const nequiCoffee = CompiSmartCapture.parseBankPushNotification({
    pkg: "com.nequi.MobileApp",
    appName: "Nequi",
    title: "Nequi",
    text: "Pagaste $18.500 en JUAN VALDEZ CAFE",
    timestamp: t0 + 60000
  }, sampleState, pending);
  assert.equal(nequiCoffee.accepted, true);
  assert.equal(nequiCoffee.expense.amount, 18500);
  assert.equal(nequiCoffee.expense.accountId, "acc_nq");
  assert.equal(nequiCoffee.expense.categoryId, "c_com");
});

test("Smart Intelligence v2.8: Bre-B, self-transfer pairing, merchant learning, recurring hikes & double-charge alert", () => {
  const t0 = new Date(2026, 11, 15, 14, 0, 0).getTime();
  const state = {
    userName: "Luis",
    currency: "COP",
    accounts: [
      { id: "acc_bc", name: "Bancolombia", balance: 1500000 },
      { id: "acc_nq", name: "Nequi", balance: 300000 }
    ],
    categories: [
      { id: "c_mer", name: "Mercado", bucket: "necesidades", budget: 600000 },
      { id: "c_com", name: "Comida", bucket: "deseos", budget: 300000 },
      { id: "c_srv", name: "Servicios", bucket: "necesidades", budget: 300000 }
    ],
    movements: [
      { id: "prev1", type: "expense", title: "Netflix", amount: 44900, year: 2026, month: 10, day: 15 }
    ],
    merchantCategoryMap: {}
  };

  // 1. Bre-B payment to third-party merchant -> accepted as expense with isBreB = true
  const brebMeal = CompiSmartCapture.parseBankPushNotification({
    pkg: "co.com.bancolombia.personas.superapp",
    appName: "Bancolombia",
    title: "Bancolombia Bre-B",
    text: "Envío Bre-B exitoso por $38.000 a Panadería El Trigo",
    timestamp: t0
  }, state, []);
  assert.equal(brebMeal.accepted, true);
  assert.equal(brebMeal.expense.kind, "expense");
  assert.equal(brebMeal.expense.isBreB, true);
  assert.equal(brebMeal.expense.amount, 38000);
  assert.equal(brebMeal.expense.categoryId, "c_com");

  // 2. Cross-bank Bre-B self-transfer (Bancolombia -> Nequi within 15s) -> detected as self_transfer (NOT expense!)
  const batchRes = CompiSmartCapture.processBankPushBatch([
    {
      pkg: "co.com.bancolombia.personas.superapp",
      appName: "Bancolombia",
      title: "Bancolombia",
      text: "Envío Bre-B por $200.000 a llave 3001234567",
      timestamp: t0 + 10000
    },
    {
      kind: "income_hint",
      pkg: "com.nequi.MobileApp",
      appName: "Nequi",
      title: "Nequi",
      text: "Recibiste $200.000 por Bre-B",
      timestamp: t0 + 22000
    }
  ], state, []);
  assert.equal(batchRes.acceptedItems.length, 1);
  assert.equal(batchRes.acceptedItems[0].kind, "self_transfer");
  assert.equal(batchRes.acceptedItems[0].title, "Bancolombia → Nequi");
  assert.equal(batchRes.acceptedItems[0].accountId, "acc_bc");
  assert.equal(batchRes.acceptedItems[0].toAccountId, "acc_nq");

  // 3. Merchant category learning remembers custom local stores automatically
  state.merchantCategoryMap = CompiSmartCapture.learnMerchantCategory(
    state.merchantCategoryMap,
    "Tienda Don Pedro",
    "c_mer"
  );
  const learnedPush = CompiSmartCapture.parseBankPushNotification({
    pkg: "com.nequi.MobileApp",
    appName: "Nequi",
    title: "Nequi",
    text: "Pagaste $24.000 en TIENDA DON PEDRO NORTE",
    timestamp: t0 + 30000
  }, state, []);
  assert.equal(learnedPush.accepted, true);
  assert.equal(learnedPush.expense.categoryId, "c_mer");
  assert.equal(learnedPush.expense.learnedCategory, true);

  // 4. Recurring subscription + price hike detection (+11% on Netflix)
  const netflixPush = CompiSmartCapture.parseBankPushNotification({
    pkg: "com.nu.colombia",
    appName: "Nu",
    title: "Compra aprobada",
    text: "Compraste $49.900 en NETFLIX.COM",
    timestamp: t0 + 40000
  }, state, []);
  assert.equal(netflixPush.accepted, true);
  assert.equal(netflixPush.expense.isRecurring, true);
  assert.equal(netflixPush.expense.priceIncreasePct, 11);

  // 5. Possible real POS double charge (same bank + merchant + amount 4 minutes later) -> flagged, NOT silently dropped
  const doubleCharge = CompiSmartCapture.parseBankPushNotification({
    pkg: "com.nequi.MobileApp",
    appName: "Nequi",
    title: "Nequi",
    text: "Pagaste $24.000 en TIENDA DON PEDRO NORTE",
    timestamp: t0 + 30000 + 240000 // 4 minutes later
  }, state, [learnedPush.expense]);
  assert.equal(doubleCharge.accepted, true);
  assert.equal(doubleCharge.expense.possibleDoubleCharge, true);
});

test("CompiAntExpenses: adapts to biweekly/monthly cycles and keeps subscriptions unsplit", () => {
  const biweeklyState = {
    year: 2026,
    selectedMonth: 11,
    periodFrequency: "biweekly",
    period: "q1",
    currency: "COP",
    categories: [
      { id: "c_arr", name: "Arriendo", bucket: "necesidades", isFixed: true },
      { id: "c_cafe", name: "Antojos", bucket: "deseos", isFixed: false },
      { id: "c_sub", name: "Suscripciones", bucket: "deseos", isFixed: false }
    ],
    movements: [
      { id: "inc1", type: "income", title: "Nómina 1", amount: 1500000, year: 2026, month: 11, period: "q1", date: "2026-12-01" },
      // Fixed expense should NOT be counted as ant expense
      { id: "fix1", type: "expense", title: "Arriendo", amount: 25000, categoryId: "c_arr", year: 2026, month: 11, period: "q1", date: "2026-12-02" },
      // Small repeated ant expenses in q1 (6 entries totaling 72,000 COP)
      { id: "a1", type: "expense", title: "Café Juan Valdez", amount: 12000, categoryId: "c_cafe", year: 2026, month: 11, period: "q1", date: "2026-12-02" },
      { id: "a2", type: "expense", title: "Café Juan Valdez", amount: 12000, categoryId: "c_cafe", year: 2026, month: 11, period: "q1", date: "2026-12-04" },
      { id: "a3", type: "expense", title: "Café Juan Valdez", amount: 12000, categoryId: "c_cafe", year: 2026, month: 11, period: "q1", date: "2026-12-06" },
      { id: "a4", type: "expense", title: "Domicilio snack", amount: 15000, categoryId: "c_cafe", year: 2026, month: 11, period: "q1", date: "2026-12-07" },
      { id: "a5", type: "expense", title: "Panadería", amount: 9000, categoryId: "c_cafe", year: 2026, month: 11, period: "q1", date: "2026-12-08" },
      { id: "a6", type: "expense", title: "Domicilio snack", amount: 12000, categoryId: "c_cafe", year: 2026, month: 11, period: "q1", date: "2026-12-09" },
      // Subscriptions across two months: Spotify (small amount -> must stay in subscriptions, NOT ant expenses) & Netflix price hike
      { id: "s1_prev", type: "expense", title: "Netflix", amount: 44900, categoryId: "c_sub", year: 2026, month: 10, period: "q1", date: "2026-11-05" },
      { id: "s1_curr", type: "expense", title: "Netflix", amount: 49900, categoryId: "c_sub", year: 2026, month: 11, period: "q1", date: "2026-12-05" },
      { id: "s2_curr", type: "expense", title: "Spotify", amount: 16900, categoryId: "c_sub", year: 2026, month: 11, period: "q1", date: "2026-12-06" }
    ]
  };

  const report = CompiAntExpenses.analyzeAll(biweeklyState);
  assert.equal(report.isBiweekly, true);
  assert.equal(report.ant.count, 6);
  assert.equal(report.ant.cycleTotal, 72000);
  assert.equal(report.ant.monthlyProjection, 144000);
  assert.equal(report.ant.annualProjection, 72000 * 24);
  assert.equal(report.ant.shouldShowSummaryAlert, true);
  assert.equal(report.ant.topItems[0].count, 3);
  assert.equal(report.ant.topItems[0].total, 36000);

  // Subscriptions must keep full monthly amount (49,900 + 16,900 = 66,800), NEVER halved in biweekly mode
  assert.equal(report.subscriptions.count, 2);
  assert.equal(report.subscriptions.monthlyTotal, 66800);
  assert.equal(report.subscriptions.annualTotal, 66800 * 12);
  const netflix = report.subscriptions.items.find((x) => /netflix/i.test(x.label));
  assert.ok(netflix);
  assert.equal(netflix.priceHikePct, 11);
  assert.equal(netflix.lastPeriod, "q1");

  // Monthly mode projects annual as cycleTotal * 12
  const monthlyReport = CompiAntExpenses.analyzeAll({
    ...biweeklyState,
    periodFrequency: "monthly"
  });
  assert.equal(monthlyReport.isBiweekly, false);
  assert.equal(monthlyReport.ant.annualProjection, 72000 * 12);
});

test("CompiInsightsV3: Saldo libre, month comparison, debt payoff simulator, card cutoff & Monthly Wrapped", () => {
  const sampleState = {
    year: 2026,
    selectedMonth: 11,
    periodFrequency: "biweekly",
    period: "q1",
    payday1: 15,
    payday2: 30,
    splitSavings: 20,
    streakDays: ["2026-11-10", "2026-11-11", "2026-11-12"],
    accounts: [{ id: "acc1", name: "Nequi", type: "Billetera", balance: 1200000 }],
    categories: [
      { id: "c_arr", name: "Arriendo", bucket: "necesidades", budget: 400000, isFixed: true, paidMonths: {} },
      { id: "c_food", name: "Comida", bucket: "necesidades", budget: 300000, isFixed: false }
    ],
    debts: [
      { id: "d1", debtType: "card", name: "Tarjeta Nu", balance: 600000, quota: 100000, cutDay: 12, dueDay: 28, paidHistory: [] },
      { id: "d2", debtType: "loan", name: "Préstamo Moto", balance: 1800000, quota: 150000, dueDay: 25, paidHistory: [] },
      { id: "d3", debtType: "lent", name: "Carlos · Cena", balance: 50000, quota: 50000, paidHistory: [] }
    ],
    movements: [
      { id: "m0", type: "expense", title: "Mercado", amount: 500000, categoryId: "c_food", year: 2026, month: 10, period: "q1" },
      { id: "m1", type: "income", title: "Nómina 1", amount: 1500000, year: 2026, month: 11, period: "q1" },
      { id: "m2", type: "expense", title: "Mercado", amount: 350000, categoryId: "c_food", year: 2026, month: 11, period: "q1" },
      { id: "m3", type: "saving", title: "Ahorro", amount: 300000, year: 2026, month: 11, period: "q1" }
    ]
  };

  // 1. Saldo libre (1,200,000 - 400,000 rent - 100,000 card - 150,000 loan = 550,000)
  const saldo = CompiInsightsV3.computeSaldoLibre(sampleState, new Date(2026, 11, 15));
  assert.equal(saldo.availableTotal, 1200000);
  assert.equal(saldo.committedTotal, 650000);
  assert.equal(saldo.saldoLibre, 550000);
  assert.equal(saldo.daysUntilNextPayday, 15);
  assert.equal(saldo.dailySafeBudget, Math.floor(550000 / 15));

  // 2. Month-over-month comparison (350,000 vs 500,000 => -30%)
  const comp = CompiInsightsV3.computeMonthComparison(sampleState);
  assert.equal(comp.hasPrev, true);
  assert.equal(comp.totalDeltaPct, -30);
  assert.equal(comp.bestSavingCategory.name, "Comida");
  assert.equal(comp.bestSavingCategory.pct, 30);

  // 3. Debt payoff planner (Snowball targets smaller balance Tarjeta Nu first, extra saves months)
  const plan = CompiInsightsV3.computeDebtPayoffPlan(sampleState, 150000, "snowball");
  assert.equal(plan.hasDebts, true);
  assert.equal(plan.priorityDebt.name, "Tarjeta Nu");
  assert.ok(plan.newMonths < plan.baseMonths);
  assert.ok(plan.monthsSaved >= 3);

  // 4. Credit card cutoff advisor (cutDay 12: Dec 15 -> "good"; Dec 10 -> "wait")
  const goodCut = CompiInsightsV3.evaluateCardCutoff(sampleState.debts[0], new Date(2026, 11, 15));
  assert.equal(goodCut.status, "good");
  const waitCut = CompiInsightsV3.evaluateCardCutoff(sampleState.debts[0], new Date(2026, 11, 10));
  assert.equal(waitCut.status, "wait");
  assert.equal(waitCut.daysUntilCut, 2);

  // 5. Monthly Wrapped summary
  const wrapped = CompiInsightsV3.computeMonthlyWrapped(sampleState);
  assert.equal(wrapped.saved, 300000);
  assert.equal(wrapped.savingsRate, 20);
  assert.equal(wrapped.streakTotal, 3);
  assert.ok(wrapped.score >= 70);
});

test("Smart Capture v3.1: 10-min cross-bank transfer pairing & ATM withdrawal -> Efectivo", () => {
  const stateObj = {
    currency: "COP",
    userName: "Luis",
    accounts: [
      { id: "acc_bbva", name: "BBVA", type: "Nómina", balance: 1500000 },
      { id: "acc_nequi", name: "Nequi", type: "Billetera", balance: 200000 },
      { id: "acc_cash", name: "Efectivo", type: "Efectivo", balance: 50000 }
    ],
    categories: [],
    movements: []
  };

  const t0 = 1765800000000;
  // 1. Cross-bank transfer arriving 7 minutes apart (420s <= 600s)
  const batch = CompiSmartCapture.processBankPushBatch([
    { id: "n1", pkg: "com.bbva.bbvacolombia", appName: "BBVA", title: "BBVA", text: "Enviaste $250.000 por Bre-B", timestamp: t0 },
    { id: "n2", pkg: "com.nequi.MobileApp", appName: "Nequi", title: "Nequi", text: "Recibiste $250.000 por Bre-B", timestamp: t0 + 420000 }
  ], stateObj, []);
  assert.equal(batch.acceptedItems.length, 1);
  assert.equal(batch.acceptedItems[0].kind, "self_transfer");
  assert.equal(batch.acceptedItems[0].type, "transfer");
  assert.equal(batch.acceptedItems[0].accountId, "acc_bbva");
  assert.equal(batch.acceptedItems[0].toAccountId, "acc_nequi");

  // 2. ATM withdrawal automatically paired as transfer to Efectivo
  const atm = CompiSmartCapture.parseBankPushNotification(
    { id: "n3", pkg: "com.bbva.bbvacolombia", appName: "BBVA", title: "BBVA", text: "Retiraste $120.000 en cajero automatico", timestamp: t0 + 900000 },
    stateObj,
    [],
    []
  );
  assert.equal(atm.accepted, true);
  assert.equal(atm.expense.kind, "self_transfer");
  assert.equal(atm.expense.type, "transfer");
  assert.equal(atm.expense.isAtmWithdrawal, true);
  assert.equal(atm.expense.accountId, "acc_bbva");
  assert.equal(atm.expense.toAccountId, "acc_cash");
});

test("CompiPlanningV31: 1-tap upcoming bills, calendar heavy days, pocket milestones & #project tags", () => {
  const CompiPlanningV31 = require("../js/services/planningV31.js");

  // 1. Inline #tag extraction
  const ex = CompiPlanningV31.extractInlineTag("Hotel playa 320k #Cartagena");
  assert.equal(ex.tag, "Cartagena");
  assert.equal(ex.cleanedText, "Hotel playa 320k");

  const sampleState = {
    year: 2026,
    selectedMonth: 11,
    period: "q2",
    periodFrequency: "biweekly",
    payday1: 15,
    payday2: 30,
    accounts: [{ id: "a1", name: "BBVA", balance: 600000 }],
    categories: [
      { id: "c_rent", name: "Arriendo", bucket: "necesidades", budget: 500000, isFixed: true, dueDay: 26, paidMonths: {} },
      { id: "c_net", name: "Internet", bucket: "necesidades", budget: 90000, isFixed: true, dueDay: 28, paidMonths: {} },
      { id: "c_paid", name: "Celular", bucket: "necesidades", budget: 50000, isFixed: true, dueDay: 16, paidMonths: { "2026-11-q2": "mov_done" } }
    ],
    debts: [
      { id: "d1", name: "Tarjeta Nu", debtType: "card", balance: 800000, quota: 250000, cutDay: 18, dueDay: 27 }
    ],
    movements: [
      { id: "m1", type: "expense", title: "Hotel", amount: 320000, year: 2026, month: 11, period: "q2", day: 16, tag: "Cartagena" },
      { id: "m2", type: "expense", title: "Vuelos", amount: 480000, year: 2026, month: 11, period: "q2", day: 17, tag: "cartagena" },
      { id: "m3", type: "transfer", title: "BBVA -> Nequi", amount: 200000, year: 2026, month: 11, period: "q2", day: 16, tag: "Cartagena" }
    ],
    tagBudgets: { cartagena: 1000000 }
  };

  // 2. Upcoming unpaid bills (skips Celular which is paid, includes Arriendo & Internet)
  const bills = CompiPlanningV31.computeUpcomingBills(sampleState, new Date(2026, 11, 25));
  assert.equal(bills.length, 2);
  assert.equal(bills[0].name, "Arriendo");
  assert.equal(bills[0].status, "soon");

  // 3. Financial Calendar & Heavy Days (days 26-28 bundle Arriendo 500k + Nu 250k + Internet 90k = 840k > 600k balance)
  const cal = CompiPlanningV31.buildFinancialCalendar(sampleState, 2026, 11);
  assert.equal(cal.daysInMonth, 31);
  assert.equal(cal.days[14].hasPayday, true); // day 15
  assert.equal(cal.days[17].hasDebt, true);   // day 18 cutoff
  assert.ok(cal.heavyCluster);
  assert.equal(cal.heavyCluster.startDay, 26);
  assert.equal(cal.heavyCluster.endDay, 28);
  assert.equal(cal.heavyCluster.count, 3);
  assert.equal(cal.heavyCluster.total, 840000);
  assert.equal(cal.heavyCluster.exceedsBalance, true);
  assert.equal(cal.heavyCluster.shortfall, 240000);

  // 4. Personal Pocket milestones & biweekly quota
  const plan = CompiPlanningV31.computePocketPlan(
    { name: "Viaje", target: 2000000, saved: 1100000, targetDate: "2027-03-16" },
    "biweekly",
    new Date(2026, 11, 16)
  );
  assert.equal(plan.pct, 55);
  assert.equal(plan.completed, false);
  assert.equal(plan.milestones.filter((m) => m.reached).length, 2); // 25% & 50%
  assert.ok(plan.perCycle > 0);
  assert.ok(plan.daysLeft >= 85);

  // 5. Tag summaries exclude transfers and aggregate case-insensitively
  const tags = CompiPlanningV31.buildTagSummaries(sampleState);
  assert.equal(tags.length, 1);
  assert.equal(tags[0].key, "cartagena");
  assert.equal(tags[0].total, 800000);
  assert.equal(tags[0].count, 2);
  assert.equal(tags[0].pct, 80);
  assert.equal(tags[0].overBudget, false);
});

test("Universal Smart Money Parser v3.2.0: formats, apostrophes, colloquial suffixes, spoken words & safe inline math", () => {
  const copCases = [
    ["50000", 50000],
    ["50.000", 50000],
    ["50,000", 50000],
    ["50 000", 50000],
    ["$1.250.000", 1250000],
    ["COP 45.900", 45900],
    ["1'200.000", 1200000],
    ["2’500.000", 2500000],
    ["1'500,000", 1500000],
    ["50k", 50000],
    ["50K", 50000],
    ["50mil", 50000],
    ["1.5m", 1500000],
    ["1,5M", 1500000],
    ["200 lucas", 200000],
    ["2 palos", 2000000],
    ["1 millón 200", 1200000],
    ["1 millon 200 mil", 1200000],
    ["millón y medio", 1500000],
    ["medio millón", 500000],
    ["15 mil 500", 15500],
    ["cincuenta mil", 50000],
    ["treinta y cinco mil", 35000],
    ["15000 + 8500", 23500],
    ["30k + 15k", 45000],
    ["80.000 / 2", 40000],
    ["12k * 3", 36000],
    ["1'000.000 - 250k", 750000]
  ];
  for (const [input, expected] of copCases) {
    assert.equal(CompiMoneyParser.parseAmount(input, "COP"), expected, `Failed parsing COP: ${input}`);
  }

  // Decimal currencies (USD / EUR) preserve cents accurately
  assert.equal(CompiMoneyParser.parseAmount("$1.250.000,50", "EUR"), 1250000.5);
  assert.equal(CompiMoneyParser.parseAmount("$1,250,000.50", "USD"), 1250000.5);
  assert.equal(CompiMoneyParser.parseAmount("45,50", "EUR"), 45.5);

  // Phrase extraction keeps clean description and parses math / apostrophe amounts
  const ex1 = CompiMoneyParser.extractAmountFromPhrase("Almuerzo 30k + 15k", "COP");
  assert.equal(ex1.amount, 45000);
  assert.equal(ex1.cleanedTitle, "Almuerzo");

  const ex2 = CompiMoneyParser.extractAmountFromPhrase("Arriendo 1'200.000", "COP");
  assert.equal(ex2.amount, 1200000);
  assert.equal(ex2.cleanedTitle, "Arriendo");
});

test("Coherence v3.2.0: transfers excluded from Reports & Affordability, and biweekly payrollScope filtering", () => {
  const CompiPlanningV31 = require("../js/services/planningV31.js");
  const state = {
    lang: "es",
    currency: "COP",
    year: 2026,
    selectedMonth: 11,
    period: "q1",
    periodFrequency: "biweekly",
    payday1: 15,
    payday2: 30,
    splitNeeds: 50,
    splitWants: 30,
    splitSavings: 20,
    accounts: [
      { id: "a_bc", name: "Bancolombia", balance: 1200000 },
      { id: "a_nq", name: "Nequi", balance: 300000 }
    ],
    categories: [
      { id: "c_both", name: "Mercado", bucket: "necesidades", budget: 250000, isFixed: true, dueDay: 10, payrollScope: "both", repeatNextMonths: true, createdYear: 2026, createdMonth: 11, createdPeriod: "q1", paidMonths: {} },
      { id: "c_q1", name: "Servicios", bucket: "necesidades", budget: 180000, isFixed: true, dueDay: 12, payrollScope: "q1", repeatNextMonths: true, createdYear: 2026, createdMonth: 11, createdPeriod: "q1", paidMonths: {} },
      { id: "c_q2", name: "Arriendo", bucket: "necesidades", budget: 900000, isFixed: true, dueDay: 28, payrollScope: "q2", repeatNextMonths: true, createdYear: 2026, createdMonth: 11, createdPeriod: "q1", paidMonths: {} },
      { id: "c_once", name: "Regalo único", bucket: "deseos", budget: 100000, isFixed: true, dueDay: 14, payrollScope: "both", repeatNextMonths: false, createdYear: 2026, createdMonth: 11, createdPeriod: "q1", paidMonths: {} }
    ],
    debts: [],
    movements: [
      { id: "m_inc", type: "income", title: "Nómina", amount: 2000000, year: 2026, month: 11, period: "q1", day: 15, accountId: "a_bc" },
      { id: "m_exp", type: "expense", title: "Almuerzo", amount: 50000, year: 2026, month: 11, period: "q1", day: 15, accountId: "a_bc", categoryId: "c_other" },
      { id: "m_xfer", type: "transfer", title: "Bancolombia → Nequi", amount: 700000, year: 2026, month: 11, period: "q1", day: 15, accountId: "a_bc", toAccountId: "a_nq" }
    ]
  };

  // 1. Reports must NOT count the $700.000 transfer as an expense
  const rep = CompiReports.buildReportData(state, "monthly");
  assert.equal(rep.totalIncome, 2000000);
  assert.equal(rep.totalExpense, 50000);
  assert.equal(rep.totalSaving, 0);
  const pdfHtml = CompiReports.generateReportHtml(rep);
  assert.ok(pdfHtml.includes("⇄"), "PDF ledger should render transfers neutrally with ⇄");

  // 2. Affordability must NOT treat the $700.000 transfer as an outflow
  const affordWithXfer = CompiAffordability.evaluatePurchase(state, { title: "Audífonos", price: 200000, payMode: "cash" }, new Date(2026, 11, 16));
  const stateWithoutXfer = { ...state, movements: state.movements.filter((m) => m.type !== "transfer") };
  const affordWithoutXfer = CompiAffordability.evaluatePurchase(stateWithoutXfer, { title: "Audífonos", price: 200000, payMode: "cash" }, new Date(2026, 11, 16));
  assert.equal(affordWithXfer.remainingAfterPurchase, affordWithoutXfer.remainingAfterPurchase);

  // 3. Biweekly payrollScope filtering in computeUpcomingBills
  // In Q1: Mercado (both), Servicios (q1), and Regalo único (created in q1, repeat=false) appear; Arriendo (q2) is hidden!
  const q1Bills = CompiPlanningV31.computeUpcomingBills(state, new Date(2026, 11, 8));
  assert.deepEqual(q1Bills.map((b) => b.name), ["Mercado", "Servicios", "Regalo único"]);

  // In Q2: Mercado (both) and Arriendo (q2) appear; Servicios (q1) and Regalo único (non-repeating from q1) are hidden!
  const q2Bills = CompiPlanningV31.computeUpcomingBills({ ...state, period: "q2" }, new Date(2026, 11, 20));
  assert.deepEqual(q2Bills.map((b) => b.name), ["Mercado", "Arriendo"]);
});

test("v3.3.0: Smart Notifications (savings, fixed bills, variable remaining/80%/100%/>100%)", () => {
  globalThis.localStorage.clear();
  const baseState = {
    year: 2026,
    selectedMonth: 11,
    period: "q1",
    language: "es",
    currency: "COP",
    alert80: true,
    categories: [
      { id: "c_sav", name: "Ahorros", bucket: "ahorros", budget: 200000, isFixed: false },
      { id: "c_fix", name: "Internet", bucket: "necesidades", budget: 85000, isFixed: true },
      { id: "c_var", name: "Restaurantes", bucket: "deseos", budget: 100000, isFixed: false }
    ]
  };

  // Savings at 85% -> no alert; at 100% -> 🎉 Ahorro cumplido; at 120% -> 🚀 Ahorro extra
  assert.equal(CompiBackground.evaluateBudgetAlerts(baseState, [{ type: "saving", categoryId: "c_sav", amount: 170000 }]).length, 0);
  const sav100 = CompiBackground.evaluateBudgetAlerts(baseState, [{ type: "saving", categoryId: "c_sav", amount: 200000 }]);
  assert.equal(sav100.length, 1);
  assert.ok(sav100[0].title.includes("Ahorro cumplido"));

  const savExtra = CompiBackground.evaluateBudgetAlerts(baseState, [{ type: "saving", categoryId: "c_sav", amount: 250000 }]);
  assert.equal(savExtra.length, 1);
  assert.ok(savExtra[0].title.includes("Ahorro extra"));

  // Fixed bill at 100% -> ✅ Pagado; over 100% -> ⚠️ Pago mayor al previsto
  const fix100 = CompiBackground.evaluateBudgetAlerts(baseState, [{ type: "expense", categoryId: "c_fix", amount: 85000 }]);
  assert.equal(fix100.length, 1);
  assert.ok(fix100[0].title.includes("Pagado"));

  const fixOver = CompiBackground.evaluateBudgetAlerts(baseState, [{ type: "expense", categoryId: "c_fix", amount: 95000 }]);
  assert.equal(fixOver.length, 1);
  assert.ok(fixOver[0].title.includes("Pago mayor al previsto"));

  // Variable: <80% remaining feedback, 80-99% warning, exact 100% 📌, >100% 🚨 with excess
  const varRem = CompiBackground.evaluateMovementFeedback(baseState, [{ type: "expense", categoryId: "c_var", amount: 30000 }], { type: "expense", categoryId: "c_var", amount: 30000 });
  assert.ok(varRem && varRem.body.includes("Te quedan") && varRem.body.includes("Restaurantes"));

  const varExact = CompiBackground.evaluateBudgetAlerts(baseState, [{ type: "expense", categoryId: "c_var", amount: 100000 }]);
  assert.equal(varExact.length, 1);
  assert.ok(varExact[0].title.includes("Presupuesto completo"));

  const varOver = CompiBackground.evaluateBudgetAlerts(baseState, [{ type: "expense", categoryId: "c_var", amount: 125000 }]);
  assert.equal(varOver.length, 1);
  assert.ok(varOver[0].title.includes("Presupuesto superado") && varOver[0].body.includes("25.000"));
});

test("v3.3.0: Everyday & History Category Detection + Coherence Fixes (savings accounts, card double-count, paid fixed, discreet reports)", () => {
  const cats = [
    { id: "c_food", name: "Restaurantes", bucket: "deseos", budget: 200000 },
    { id: "c_edu", name: "Educación", bucket: "necesidades", budget: 300000 },
    { id: "c_health", name: "Salud", bucket: "necesidades", budget: 150000 },
    { id: "c_net", name: "Internet", bucket: "necesidades", budget: 85000, isFixed: true, payrollScope: "q1", paidMonths: { "2026-11-q1": "m_paid" } },
    { id: "c_q2", name: "Arriendo", bucket: "necesidades", budget: 900000, isFixed: true, payrollScope: "q2", paidMonths: {} }
  ];

  // Everyday Colombian keywords
  assert.equal(CompiSmartCapture.detectCategoryFromText("Tinto y arepa", cats), "c_food");
  assert.equal(CompiSmartCapture.detectCategoryFromText("Matrícula colegio", cats), "c_edu");
  assert.equal(CompiSmartCapture.detectCategoryFromText("Veterinaria perro", cats), "c_health");

  // History-based amount & day suggestion
  const pastMovs = [
    { type: "expense", title: "Pago mensual", amount: 85000, day: 5, categoryId: "c_net" },
    { type: "expense", title: "Recibo", amount: 86000, day: 6, categoryId: "c_net" }
  ];
  assert.equal(CompiSmartCapture.suggestCategoryByHistory(85000, 5, pastMovs, cats), "c_net");

  // Savings/Duo accounts excluded from spendable Disponible / Saldo Libre & Affordability, paid fixed not double-deducted, card payments not double-counted
  const st = {
    language: "es",
    currency: "COP",
    year: 2026,
    selectedMonth: 11,
    period: "q1",
    periodFrequency: "biweekly",
    payday1: 15,
    payday2: 30,
    discreetMode: true,
    accounts: [
      { id: "a_op", name: "BBVA", type: "Nómina", balance: 1000000 },
      { id: "a_sav", name: "Cuenta Ahorros", type: "Ahorros", balance: 500000, isSavings: true },
      { id: "a_duo", name: "Cuenta Dúo", type: "Ahorro Dúo", balance: 300000, isSavings: true }
    ],
    categories: cats,
    debts: [],
    movements: [
      { id: "m_inc", type: "income", title: "Nómina 1", amount: 2000000, year: 2026, month: 11, period: "q1", day: 15, accountId: "a_op" },
      { id: "m_cc_buy", type: "expense", title: "Zapatos (Visa)", amount: 400000, year: 2026, month: 11, period: "q1", day: 10, accountId: "", debtId: "d_visa", isCardPurchase: true },
      { id: "m_cc_pay", type: "expense", title: "Visa", amount: 400000, year: 2026, month: 11, period: "q1", day: 12, accountId: "a_op", debtId: "d_visa", isCardPayment: true }
    ]
  };

  const libre = CompiInsightsV3.computeSaldoLibre(st, new Date(2026, 11, 10));
  assert.equal(libre.availableTotal, 1000000, "Savings and Duo accounts must NOT be summed into spendable availableTotal");
  assert.equal(libre.committedTotal, 0, "Paid Q1 fixed bill and Q2-only fixed bill must NOT be committed in Q1");

  const aff = CompiAffordability.evaluatePurchase(st, { title: "Cena", price: 100000, payMode: "cash" }, new Date(2026, 11, 10));
  assert.equal(aff.totalLiquid, 1000000);
  assert.equal(aff.unpaidFixed, 0, "Already-paid Q1 fixed bill must NOT be subtracted again");

  const rep = CompiReports.buildReportData(st, "monthly");
  assert.equal(rep.totalExpense, 400000, "Card purchase + card payment must NOT double-count as 800.000");
  assert.equal(rep.totalLiquid, 1000000);
  assert.ok(rep.recommendations.some((r) => r.body.includes("••••")), "Discreet mode must mask amounts in report recommendations");
});

test("v3.4.0: AntExpenses excludes Necesidades & debt payments, and partial savings skips Ahorro cumplido", () => {
  const st = {
    year: 2026,
    selectedMonth: 11,
    period: "q1",
    periodFrequency: "biweekly",
    language: "es",
    currency: "COP",
    splitSavings: 20,
    categories: [
      { id: "c_need", name: "Mercado", bucket: "necesidades", budget: 300000, isFixed: false },
      { id: "c_sav", name: "Ahorros", bucket: "ahorros", budget: 100000, isFixed: false }
    ],
    movements: [
      { id: "m1", type: "income", title: "Nómina 1", amount: 1000000, year: 2026, month: 11, period: "q1", day: 15 },
      { id: "m2", type: "expense", title: "Compra mercado", amount: 15000, categoryId: "c_need", year: 2026, month: 11, period: "q1", day: 16 },
      { id: "m3", type: "expense", title: "Carlos", amount: 10000, categoryId: "", isDebtPayment: true, year: 2026, month: 11, period: "q1", day: 16 },
      { id: "m4", type: "expense", title: "Tinto", amount: 5000, categoryId: "", year: 2026, month: 11, period: "q1", day: 16 },
      { id: "m5", type: "saving", title: "Ahorro parcial", amount: 100000, categoryId: "c_sav", year: 2026, month: 11, period: "q1", day: 16 }
    ]
  };

  const antReport = CompiAntExpenses.analyzeAll(st);
  assert.equal(antReport.ant.count, 1, "Only Tinto should count as ant expense (Mercado/Necesidades and debt payment excluded)");
  assert.equal(antReport.ant.cycleTotal, 5000);

  // Period income is 1.000.000 -> 20% target is 200.000; saving 100.000 (50%) must NOT fire 'Ahorro cumplido'
  const partialFb = CompiBackground.evaluateMovementFeedback(st, st.movements, st.movements[4]);
  assert.equal(partialFb, null, "Partial saving (100k of 200k target) must not trigger Ahorro cumplido");

  // Once total saving reaches 200.000 (100% of period target), it SHOULD fire 'Ahorro cumplido'
  const movsFull = [...st.movements, { id: "m6", type: "saving", title: "Ahorro 2", amount: 100000, categoryId: "c_sav", year: 2026, month: 11, period: "q1", day: 16 }];
  const fullFb = CompiBackground.evaluateMovementFeedback(st, movsFull, movsFull[5]);
  assert.ok(fullFb && fullFb.title.includes("Ahorro cumplido"), "Full 200k saving should trigger Ahorro cumplido");
});

test("Coherence v3.7.1: Excel export renders transfers neutrally with ⇄ so SUM() ignores them", () => {
  const st = {
    lang: "es",
    currency: "COP",
    year: 2026,
    selectedMonth: 11,
    period: "q1",
    periodFrequency: "biweekly",
    accounts: [
      { id: "a1", name: "BBVA", type: "Nómina", balance: 800000 },
      { id: "a2", name: "Nequi", type: "Débito", balance: 200000 }
    ],
    categories: [],
    debts: [],
    movements: [
      { id: "m1", type: "income", title: "Nómina", amount: 1000000, year: 2026, month: 11, period: "q1", day: 15, accountId: "a1" },
      { id: "m2", type: "transfer", title: "BBVA → Nequi", amount: 350000, year: 2026, month: 11, period: "q1", day: 15, accountId: "a1", toAccountId: "a2" }
    ]
  };
  const rep = CompiReports.buildReportData(st, "monthly");
  const xlsxBytes = CompiReports.generateReportXlsxBytes(rep);
  const rawXml = Buffer.from(xlsxBytes).toString("utf8");
  assert.ok(rawXml.includes("⇄"), "XLSX workbook should contain neutral ⇄ transfer string");
  assert.ok(!rawXml.includes("<v>350000</v>"), "Transfer row should not store raw numeric 350000 in amount column");
});

test("v3.9.0: Peso Mexicano (MXN) formatting/parsing & Mexican bank push notifications (SPEI, OXXO, retiro sin tarjeta, NIP/CVV)", () => {
  // 1. MXN money parsing & report formatting preserve 2 decimals
  assert.equal(CompiMoneyParser.parseAmount("$1,250.50 MXN", "MXN"), 1250.5);
  assert.equal(CompiMoneyParser.parseAmount("MX$489.90", "MXN"), 489.9);
  const formatted = CompiReports.formatMoney(1250.5, "MXN");
  assert.ok(formatted.includes("1,250.50") || formatted.includes("1250.50"), `Expected MXN formatted decimal amount, got: ${formatted}`);

  const mxState = {
    currency: "MXN",
    userName: "Luis",
    accounts: [
      { id: "acc_bbva", name: "BBVA", type: "Nómina", balance: 15000 },
      { id: "acc_banorte", name: "Banorte", type: "Débito", balance: 8500 },
      { id: "acc_nu", name: "Nu", type: "Billetera", balance: 3200 },
      { id: "acc_cash", name: "Efectivo", type: "Efectivo", balance: 1000 }
    ],
    categories: [
      { id: "c_mkt", name: "Mercado", bucket: "necesidades", budget: 3000 },
      { id: "c_svc", name: "Servicios", bucket: "necesidades", budget: 1500 }
    ],
    movements: []
  };

  const t0 = 1766400000000;

  // 2. BBVA México purchase at OXXO auto-categorizes into Mercado and parses decimals
  const oxxo = CompiSmartCapture.parseBankPushNotification(
    { id: "mx1", pkg: "com.bancomer.mbanking", appName: "BBVA México", title: "BBVA", text: "Compra autorizada por $189.50 MXN en OXXO Reforma", timestamp: t0 },
    mxState,
    [],
    []
  );
  assert.equal(oxxo.accepted, true);
  assert.equal(oxxo.expense.type, "expense");
  assert.equal(oxxo.expense.amount, 189.5);
  assert.equal(oxxo.expense.bankName, "BBVA");
  assert.equal(oxxo.expense.accountId, "acc_bbva");
  assert.equal(oxxo.expense.categoryId, "c_mkt");

  // 3. Cross-bank SPEI transfer (Banorte -> Nu) within 10 minutes pairs as neutral self_transfer
  const speiBatch = CompiSmartCapture.processBankPushBatch([
    { id: "mx2", pkg: "com.banorte.movil", appName: "Banorte Móvil", title: "Banorte", text: "Envio SPEI por $2,500.00 MN", timestamp: t0 + 60000 },
    { id: "mx3", pkg: "com.nu.mexico", appName: "Nu", title: "Nu México", text: "Abono SPEI recibido por $2,500.00 MXN", timestamp: t0 + 180000 }
  ], mxState, []);
  assert.equal(speiBatch.acceptedItems.length, 1);
  assert.equal(speiBatch.acceptedItems[0].kind, "self_transfer");
  assert.equal(speiBatch.acceptedItems[0].type, "transfer");
  assert.equal(speiBatch.acceptedItems[0].amount, 2500);
  assert.equal(speiBatch.acceptedItems[0].accountId, "acc_banorte");
  assert.equal(speiBatch.acceptedItems[0].toAccountId, "acc_nu");

  // 4. Retiro sin tarjeta (BBVA) automatically maps to Efectivo self_transfer
  const retiro = CompiSmartCapture.parseBankPushNotification(
    { id: "mx4", pkg: "com.bancomer.mbanking", appName: "BBVA México", title: "BBVA", text: "Retiro sin tarjeta exitoso por $600.00 MXN", timestamp: t0 + 300000 },
    mxState,
    [],
    []
  );
  assert.equal(retiro.accepted, true);
  assert.equal(retiro.expense.kind, "self_transfer");
  assert.equal(retiro.expense.isAtmWithdrawal, true);
  assert.equal(retiro.expense.accountId, "acc_bbva");
  assert.equal(retiro.expense.toAccountId, "acc_cash");

  // 5. Security / NIP / CVV dinámico notifications must be ignored
  const cvv = CompiSmartCapture.parseBankPushNotification(
    { id: "mx5", pkg: "com.bancomer.mbanking", appName: "BBVA México", title: "BBVA", text: "Tu CVV dinámico es 482 válido por 5 minutos", timestamp: t0 + 360000 },
    mxState,
    [],
    []
  );
  assert.equal(cvv.accepted, false);
});

test("v3.10.0: Executive Excel/Sheets export (reference navy/pastel palette, native charts, Q1 vs Q2, and continuous annual monthly tabs)", () => {
  const baseState = {
    language: "es",
    currency: "COP",
    year: 2026,
    selectedMonth: 2, // March
    period: "q1",
    periodFrequency: "biweekly",
    payday1: 15,
    payday2: 30,
    userName: "Luis",
    accounts: [
      { id: "a1", name: "BBVA", type: "Nómina", balance: 1800000 },
      { id: "a2", name: "Ahorros", type: "Ahorros", balance: 950000, isSavings: true }
    ],
    categories: [
      { id: "c_arr", name: "Arriendo", bucket: "necesidades", budget: 800000, isFixed: true, dueDay: 30, payrollScope: "q2", paidMonths: { "2026-2-q2": "m2" } },
      { id: "c_mkt", name: "Mercado", bucket: "necesidades", budget: 200000, isFixed: false, payrollScope: "both" },
      { id: "c_rest", name: "Restaurantes", bucket: "gustos", budget: 150000, isFixed: false, payrollScope: "both" },
      { id: "c_sav", name: "Fondo Emergencia", bucket: "ahorros", budget: 300000, isFixed: false, payrollScope: "both" }
    ],
    debts: [
      { id: "d1", name: "Tarjeta Nu", debtType: "card", balance: 450000, quota: 120000 }
    ],
    movements: [
      { id: "m1", type: "income", title: "Nómina Q1", amount: 1900000, year: 2026, month: 2, period: "q1", day: 15, accountId: "a1" },
      { id: "m2", type: "expense", title: "Arriendo", amount: 800000, categoryId: "c_arr", year: 2026, month: 2, period: "q2", day: 30, accountId: "a1" },
      { id: "m3", type: "expense", title: "Mercado", amount: 140000, categoryId: "c_mkt", year: 2026, month: 2, period: "q1", day: 16, accountId: "a1" },
      { id: "m4", type: "saving", title: "Ahorro Q1", amount: 300000, categoryId: "c_sav", year: 2026, month: 2, period: "q1", day: 15, accountId: "a1" }
    ]
  };

  // 1. Biweekly / Monthly Dashboard XLSX
  const biRep = CompiReports.buildReportData(baseState, "monthly", new Date(2026, 2, 18));
  const biXlsx = CompiReports.generateReportXlsxBytes(biRep);
  const biStr = Buffer.from(biXlsx).toString("utf8");
  assert.ok(biStr.includes("FF1A365D"), "Should include reference Navy header color");
  assert.ok(biStr.includes("FFF4CCCC"), "Should include pastel rose color for Fixed Bills");
  assert.ok(biStr.includes("FFDCFBE7"), "Should include bright mint color for Safe to Spend Today");
  assert.ok(biStr.includes('showGridLines="0"'), "Dashboard should hide gridlines");
  assert.ok(biStr.includes("xl/charts/chart1.xml"), "Should embed native Doughnut chart");
  assert.ok(biStr.includes("xl/charts/chart2.xml"), "Should embed native Bar chart");
  assert.ok(biStr.includes("COMPARATIVA QUINCENAL (Q1 vs Q2)"), "Biweekly mode should include Q1 vs Q2 comparison");
  assert.ok(biStr.includes("SEGURO PARA GASTAR HOY"), "Should include Safe to Spend Today block");

  // 2. Annual XLSX with continuous monthly tabs (March 2026 -> only ENE, FEB, MAR, NOT ABR..DIC)
  const annRep = CompiReports.buildReportData(baseState, "annual", new Date(2026, 2, 18));
  assert.equal(annRep.continuousMonthlyReports.length, 3, "March 2026 should generate exactly 3 continuous monthly tabs (ENE, FEB, MAR)");
  const annXlsx = CompiReports.generateReportXlsxBytes(annRep);
  const annStr = Buffer.from(annXlsx).toString("utf8");
  assert.ok(annStr.includes('name="Resumen Anual"'), "Annual workbook should have Resumen Anual tab");
  assert.ok(annStr.includes('name="ENE"') && annStr.includes('name="FEB"') && annStr.includes('name="MAR"'), "Should include ENE, FEB, MAR tabs");
  assert.ok(!annStr.includes('name="ABR"'), "Should NOT include future month ABR tab");
});

test("v3.13.0: Morning Brief & Night Review smart notification payload, Discreet Mode & 4-language parity", async () => {
  const now = new Date();
  const todayDay = now.getDate();
  const maxDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const tomorrowDay = Math.min(maxDay, todayDay + 1);

  for (const lang of ["es", "en", "pt", "ja"]) {
    const L = CompiBackground.getLangPack(lang);
    assert.ok(L.morning_title && L.morning_body_budget && L.morning_body_discreet, `${lang} missing morning keys`);
    assert.ok(L.night_title && L.night_body_pending_bank && L.night_body_no_activity && L.night_body_discreet, `${lang} missing night keys`);
  }

  const sampleState = {
    language: "es",
    currency: "COP",
    year: now.getFullYear(),
    selectedMonth: now.getMonth(),
    period: "q1",
    periodFrequency: "biweekly",
    payday1: 15,
    payday2: 30,
    discreetMode: true,
    bgMorningBrief: true,
    bgMorningHour: 8,
    bgMorningMinute: 0,
    bgNightReview: true,
    bgNightHour: 20,
    bgNightMinute: 30,
    accounts: [{ id: "a1", name: "Nómina", type: "Nómina", balance: 900000 }],
    categories: [
      { id: "c1", name: "Internet", bucket: "necesidades", budget: 100000, isFixed: true, dueDay: todayDay },
      { id: "c2", name: "Arriendo", bucket: "necesidades", budget: 600000, isFixed: true, dueDay: tomorrowDay }
    ],
    debts: [],
    movements: [],
    pendingBankExpenses: [{ id: "pb1", amount: 25000, merchant: "D1" }],
    streakDays: []
  };

  const payload = await CompiBackground.buildNativeSyncPayload(sampleState);
  assert.equal(payload.version, 2);
  assert.equal(payload.prefs.morningBriefEnabled, true);
  assert.equal(payload.prefs.morningBriefHour, 8);
  assert.equal(payload.prefs.morningBriefMinute, 0);
  assert.equal(payload.prefs.nightReviewEnabled, true);
  assert.equal(payload.prefs.nightReviewHour, 20);
  assert.equal(payload.prefs.nightReviewMinute, 30);
  assert.equal(payload.prefs.discreetMode, true);
  assert.ok(payload.morningSummary.upcomingBills.some((b) => b.name === "Internet"), "Today's unpaid fixed bill should be in upcomingBills");
  assert.equal(payload.nightSummary.pendingBankCount, 1);
  assert.equal(payload.nightSummary.pendingTodayBillsCount, 1);
  assert.equal(payload.nightSummary.pendingTodayBillName, "Internet");
});






