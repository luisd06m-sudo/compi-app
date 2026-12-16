/* Compi! Background Scheduler & Notification Engine
 * Powers all 4 background features on Android (native WorkManager + AlarmManager via CompiNative)
 * and gracefully supports Web Notifications API when running as a PWA.
 *
 * 1) Payday reminders (quincena 1 & 2 / monthly start day) + Debt cutDay & dueDay (2 days prior + due day)
 * 2) Daily streak & expense logging reminder (configurable time, default 20:00)
 * 3) Periodic background sync of E2EE cloud vault & Duo room updates
 * 4) Instant 80% / 100% budget category threshold alerts
 */
(function (global) {
  "use strict";

  const Cloud = global.CompiCloud || (typeof require === "function" ? require("./supabase.js") : null);
  const ALERT_DEDUP_KEY = "compi_budget_alerts_sent_v1";

  const BG_I18N = {
    es: {
      budget80_title: "⚠️ Presupuesto al {pct}%",
      budget80_body: "{cat} llegó al {pct}% de su límite en este periodo.",
      budget100_title: "🚨 Presupuesto superado",
      budget100_body: "{cat} alcanzó el {pct}% de su presupuesto asignado.",
      payday_title: "💰 Día de pago en Compi!",
      payday_body: "Registra tu ingreso y aparta primero tu ahorro 50/30/20.",
      debt_soon_title: "📅 Vencimiento próximo: {name}",
      debt_soon_body: "Tu cuota de {name} vence en 2 días (día {day}).",
      debt_due_title: "💳 Hoy vence: {name}",
      debt_due_body: "Recuerda registrar el pago de {name} para mantener tus deudas al día.",
      debt_cut_title: "✂️ Fecha de corte: {name}",
      debt_cut_body: "Hoy es el día de corte de {name}.",
      streak_title: "🔥 ¡Protege tu racha en Compi!",
      streak_body: "Aún no registras actividad hoy. Toma 20 segundos y mantén tu constancia.",
      duo_title: "💑 Compi! Dúo actualizado",
      duo_body: "Tu pareja actualizó la lista de mercado o una meta compartida."
    },
    en: {
      budget80_title: "⚠️ Budget at {pct}%",
      budget80_body: "{cat} reached {pct}% of its limit for this period.",
      budget100_title: "🚨 Budget exceeded",
      budget100_body: "{cat} reached {pct}% of its planned budget.",
      payday_title: "💰 Payday in Compi!",
      payday_body: "Log your income and pay your 50/30/20 savings first.",
      debt_soon_title: "📅 Upcoming due date: {name}",
      debt_soon_body: "Your payment for {name} is due in 2 days (day {day}).",
      debt_due_title: "💳 Due today: {name}",
      debt_due_body: "Remember to log your payment for {name}.",
      debt_cut_title: "✂️ Statement closing day: {name}",
      debt_cut_body: "Today is the closing date for {name}.",
      streak_title: "🔥 Protect your Compi! streak",
      streak_body: "You haven't checked in today. Take 20 seconds to log expenses.",
      duo_title: "💑 Compi! Duo updated",
      duo_body: "Your partner updated the market list or shared goals."
    },
    pt: {
      budget80_title: "⚠️ Orçamento em {pct}%",
      budget80_body: "{cat} atingiu {pct}% do limite neste período.",
      budget100_title: "🚨 Orçamento excedido",
      budget100_body: "{cat} chegou a {pct}% do orçamento planejado.",
      payday_title: "💰 Dia de pagamento no Compi!",
      payday_body: "Registre sua renda e separe sua poupança 50/30/20 primeiro.",
      debt_soon_title: "📅 Vencimento próximo: {name}",
      debt_soon_body: "A parcela de {name} vence em 2 dias (dia {day}).",
      debt_due_title: "💳 Vence hoje: {name}",
      debt_due_body: "Lembre-se de registrar o pagamento de {name}.",
      debt_cut_title: "✂️ Dia de fechamento: {name}",
      debt_cut_body: "Hoje é o dia de fechamento de {name}.",
      streak_title: "🔥 Proteja sua sequência no Compi!",
      streak_body: "Você ainda não registrou hoje. Leva 20 segundos para manter o ritmo.",
      duo_title: "💑 Compi! Duo atualizado",
      duo_body: "Seu par atualizou a lista de mercado ou metas compartilhadas."
    },
    ja: {
      budget80_title: "⚠️ 予算の{pct}%に到達",
      budget80_body: "{cat} が今期の予算の{pct}%に達しました。",
      budget100_title: "🚨 予算オーバー",
      budget100_body: "{cat} が予算の{pct}%に達しました。",
      payday_title: "💰 Compi! 給料日のリマインダー",
      payday_body: "収入を記録して、先取り貯蓄を確保しましょう。",
      debt_soon_title: "📅 支払日まであと2日: {name}",
      debt_soon_body: "{name} の支払日は{day}日です。",
      debt_due_title: "💳 本日が支払日: {name}",
      debt_due_body: "{name} の支払いを忘れずに記録しましょう。",
      debt_cut_title: "✂️ 締め日: {name}",
      debt_cut_body: "本日は {name} の締め日です。",
      streak_title: "🔥 連続記録を守りましょう！",
      streak_body: "今日の記録がまだです。20秒で支出をチェックしましょう。",
      duo_title: "💑 Compi! デュオが更新されました",
      duo_body: "パートナーが買い物リストまたは共有目標を更新しました。"
    }
  };

  function getLangPack(lang) {
    return BG_I18N[lang] || BG_I18N.es;
  }

  function isNativeAndroid() {
    return Boolean(global.CompiNative && typeof global.CompiNative.isNative === "function" && global.CompiNative.isNative());
  }

  async function requestPermissions() {
    if (isNativeAndroid()) {
      try { global.CompiNative.requestNotificationPermission(); } catch (_) {}
      return "requested";
    }
    if (typeof Notification !== "undefined") {
      if (Notification.permission === "granted") return "granted";
      try { return await Notification.requestPermission(); } catch (_) {}
    }
    return "unsupported";
  }

  async function requestAllPermissions() {
    if (isNativeAndroid()) {
      if (typeof global.CompiNative.requestAllAppPermissions === "function") {
        try { global.CompiNative.requestAllAppPermissions(); } catch (_) {}
        return "requested_all";
      }
      try { global.CompiNative.requestNotificationPermission(); } catch (_) {}
      return "requested";
    }
    if (typeof Notification !== "undefined") {
      if (Notification.permission === "granted") return "granted";
      try { return await Notification.requestPermission(); } catch (_) {}
    }
    return "unsupported";
  }

  function showNotification(id, channelId, title, body) {
    if (isNativeAndroid() && typeof global.CompiNative.showNotification === "function") {
      try {
        global.CompiNative.showNotification(Number(id) || Date.now() % 100000, String(channelId), String(title), String(body));
        return true;
      } catch (_) {}
    }
    if (typeof Notification !== "undefined" && Notification.permission === "granted") {
      try {
        new Notification(title, { body, icon: "./icons/icon-192.png", tag: `compi-${channelId}-${id}` });
        return true;
      } catch (_) {}
    }
    return false;
  }

  function loadSentAlertMap() {
    try {
      const raw = global.localStorage ? global.localStorage.getItem(ALERT_DEDUP_KEY) : null;
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function saveSentAlertMap(map) {
    try {
      if (global.localStorage) global.localStorage.setItem(ALERT_DEDUP_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  /* Feature 4: Check 80% / 100% category budget threshold and fire native/web notification */
  function evaluateBudgetAlerts(stateObj, periodMovs) {
    if (!stateObj || !stateObj.alert80) return [];
    const L = getLangPack(stateObj.language);
    const periodTag = `${stateObj.year}-${stateObj.selectedMonth}-${stateObj.period}`;
    const sent = loadSentAlertMap();
    const triggered = [];

    const cats = Array.isArray(stateObj.categories) ? stateObj.categories : [];
    const movs = Array.isArray(periodMovs) ? periodMovs : [];

    for (const cat of cats) {
      const budget = Number(cat.budget) || 0;
      if (budget <= 0) continue;
      const spent = movs
        .filter((m) => m.categoryId === cat.id && (m.type === "expense" || m.type === "saving"))
        .reduce((sum, m) => sum + (Number(m.amount) || 0), 0);
      const pct = Math.round((spent / budget) * 100);
      if (pct < 80) continue;

      const level = pct >= 100 ? "100" : "80";
      const dedupKey = `${periodTag}:${cat.id}:${level}`;
      if (sent[dedupKey]) continue;

      sent[dedupKey] = Date.now();
      const title = (level === "100" ? L.budget100_title : L.budget80_title).replace("{pct}", String(pct));
      const body = (level === "100" ? L.budget100_body : L.budget80_body)
        .replace("{cat}", cat.name)
        .replace("{pct}", String(pct));

      const notifId = 4000 + Math.abs(hashSimple(dedupKey) % 5000);
      showNotification(notifId, "compi_alerts", title, body);
      triggered.push({ catId: cat.id, name: cat.name, pct, level, title, body });
    }

    if (triggered.length > 0) {
      // Keep only last 100 entries
      const keys = Object.keys(sent);
      if (keys.length > 100) {
        keys.slice(0, keys.length - 100).forEach((k) => delete sent[k]);
      }
      saveSentAlertMap(sent);
    }
    return triggered;
  }

  function hashSimple(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = ((h << 5) - h + str.charCodeAt(i)) | 0;
    }
    return h;
  }

  /* Build the complete background schedule payload sent to native Android WorkManager + AlarmManager */
  async function buildNativeSyncPayload(stateObj) {
    const lang = stateObj.language || "es";
    const L = getLangPack(lang);
    const now = new Date();
    const todayKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
    const streakRecordedToday = Array.isArray(stateObj.streakDays) && stateObj.streakDays.includes(todayKey);

    const activeDebts = (Array.isArray(stateObj.debts) ? stateObj.debts : [])
      .filter((d) => (Number(d.balance) || 0) > 0 && d.debtType !== "lent")
      .map((d) => ({
        id: d.id,
        name: d.name,
        cutDay: Number(d.cutDay) || 0,
        dueDay: Number(d.dueDay) || 0
      }));

    const bgPrefs = {
      paydayReminders: stateObj.bgPaydayReminders !== false,
      debtReminders: stateObj.bgDebtReminders !== false,
      dailyStreakReminder: stateObj.bgDailyStreakReminder !== false,
      streakReminderHour: Number.isFinite(stateObj.bgStreakHour) ? stateObj.bgStreakHour : 20,
      streakReminderMinute: Number.isFinite(stateObj.bgStreakMinute) ? stateObj.bgStreakMinute : 0,
      backgroundSyncEnabled: stateObj.bgAutoSync !== false
    };

    const paydays =
      stateObj.periodFrequency === "monthly"
        ? [Number(stateObj.monthlyStartDay) || 1]
        : [Number(stateObj.payday1) || 15, Number(stateObj.payday2) || 30];

    const cloudCreds = Cloud ? await Cloud.buildNativeBackgroundCredentials(stateObj.duoRoomCode || "") : {};

    return {
      version: 1,
      language: lang,
      strings: L,
      prefs: bgPrefs,
      paydays,
      debts: activeDebts,
      todayKey,
      streakRecordedToday,
      duoLastUpdated: Number(stateObj.duoLastUpdated) || 0,
      cloud: cloudCreds
    };
  }

  async function syncWithNativeBackground(stateObj) {
    if (!stateObj) return false;
    const payload = await buildNativeSyncPayload(stateObj);
    if (isNativeAndroid() && typeof global.CompiNative.syncBackgroundConfig === "function") {
      try {
        global.CompiNative.syncBackgroundConfig(JSON.stringify(payload));
        return true;
      } catch (_) {}
    }
    return false;
  }

  const CompiBackground = {
    isNativeAndroid,
    requestPermissions,
    requestAllPermissions,
    showNotification,
    evaluateBudgetAlerts,
    buildNativeSyncPayload,
    syncWithNativeBackground
  };

  global.CompiBackground = CompiBackground;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiBackground;
  }
})(typeof window !== "undefined" ? window : globalThis);
