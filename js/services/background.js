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
      budget_rem_title: "💬 {cat}",
      budget_rem_body: "Te quedan {rem} en {cat}.",
      budget80_title: "⚠️ Presupuesto al {pct}%",
      budget80_body: "Llevas el {pct}% de {cat}. Te quedan {rem}.",
      budget100_exact_title: "📌 Presupuesto completo",
      budget100_exact_body: "Usaste el 100% de {cat} en este período.",
      budget100_title: "🚨 Presupuesto superado",
      budget100_body: "Te pasaste en {cat} por {extra}.",
      saving100_title: "🎉 Ahorro cumplido",
      saving100_body: "Completaste tu ahorro de {cat} en este período.",
      saving_extra_title: "🚀 ¡Ahorro extra logrado!",
      saving_extra_body: "Ahorraste {extra} de más en {cat}. ¡Bien hecho!",
      fixed_paid_title: "✅ Pagado",
      fixed_paid_body: "Ya pagaste {cat} ({amt}).",
      fixed_over_title: "⚠️ Pago mayor al previsto",
      fixed_over_body: "{cat} superó lo presupuestado por {extra}.",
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
      duo_body: "Tu pareja actualizó la lista de mercado o una meta compartida.",
      duo_contrib_title: "💑 Nuevo aporte en {goal}",
      duo_contrib_body: "{author} aportó {amt}: “{note}”",
      duo_contrib_body_no_note: "{author} aportó {amt} a la meta.",
      morning_title: "☀️ Buenos días · Tu día en Compi!",
      morning_body_budget: "Hoy puedes gastar hasta {amt} tranquilo.",
      morning_body_budget_bills: "Hoy puedes gastar hasta {amt}. Próximo pago: {bill}.",
      morning_body_zero: "Hoy conviene frenar gastos para cuidar tu quincena.",
      morning_body_zero_bills: "Hoy conviene frenar gastos. Próximo pago: {bill}.",
      morning_body_discreet: "Tu resumen diario está listo en Compi!.",
      morning_body_discreet_bills: "Tu resumen diario está listo y tienes pagos próximos en Compi!.",
      night_title: "🌙 Cierre del día en Compi!",
      night_body_pending_bank: "Tienes {n} movimiento(s) del banco por confirmar antes de cerrar el día.",
      night_body_pending_bills: "Te queda pendiente registrar: {bill}.",
      night_body_pending_both: "Tienes {n} movimiento(s) del banco por confirmar y pago pendiente: {bill}.",
      night_body_no_activity: "Aún no registras actividad hoy. Toma 20 segundos para cerrar el día al día.",
      night_body_discreet: "Tienes pendientes por revisar antes de cerrar el día en Compi!."
    },
    en: {
      budget_rem_title: "💬 {cat}",
      budget_rem_body: "You have {rem} left in {cat}.",
      budget80_title: "⚠️ Budget at {pct}%",
      budget80_body: "You're at {pct}% of {cat}. {rem} left.",
      budget100_exact_title: "📌 Budget full",
      budget100_exact_body: "You used 100% of {cat} this period.",
      budget100_title: "🚨 Budget exceeded",
      budget100_body: "You went over {cat} by {extra}.",
      saving100_title: "🎉 Savings goal met",
      saving100_body: "You completed your {cat} savings this period.",
      saving_extra_title: "🚀 Extra savings achieved!",
      saving_extra_body: "You saved {extra} extra in {cat}. Great job!",
      fixed_paid_title: "✅ Paid",
      fixed_paid_body: "You paid {cat} ({amt}).",
      fixed_over_title: "⚠️ Higher than planned",
      fixed_over_body: "{cat} exceeded its planned amount by {extra}.",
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
      duo_body: "Your partner updated the market list or shared goals.",
      duo_contrib_title: "💑 New contribution to {goal}",
      duo_contrib_body: "{author} added {amt}: “{note}”",
      duo_contrib_body_no_note: "{author} added {amt} to the goal.",
      morning_title: "☀️ Good morning · Your Compi! day",
      morning_body_budget: "You can safely spend up to {amt} today.",
      morning_body_budget_bills: "You can safely spend up to {amt} today. Upcoming: {bill}.",
      morning_body_zero: "Take it easy on spending today to protect your balance.",
      morning_body_zero_bills: "Take it easy on spending today. Upcoming: {bill}.",
      morning_body_discreet: "Your daily summary is ready in Compi!.",
      morning_body_discreet_bills: "Your daily summary is ready and you have upcoming bills in Compi!.",
      night_title: "🌙 End-of-day check in Compi!",
      night_body_pending_bank: "You have {n} bank movement(s) waiting to confirm before ending the day.",
      night_body_pending_bills: "Still pending today: {bill}.",
      night_body_pending_both: "You have {n} bank movement(s) to confirm and pending bill: {bill}.",
      night_body_no_activity: "No activity logged today yet. Take 20 seconds to wrap up your day.",
      night_body_discreet: "You have items waiting to review before ending the day in Compi!."
    },
    pt: {
      budget_rem_title: "💬 {cat}",
      budget_rem_body: "Restam {rem} em {cat}.",
      budget80_title: "⚠️ Orçamento em {pct}%",
      budget80_body: "Você usou {pct}% de {cat}. Restam {rem}.",
      budget100_exact_title: "📌 Orçamento completo",
      budget100_exact_body: "Você usou 100% de {cat} neste período.",
      budget100_title: "🚨 Orçamento excedido",
      budget100_body: "Você passou em {cat} por {extra}.",
      saving100_title: "🎉 Poupança cumprida",
      saving100_body: "Você completou sua poupança de {cat} neste período.",
      saving_extra_title: "🚀 Poupança extra alcançada!",
      saving_extra_body: "Você guardou {extra} a mais em {cat}. Parabéns!",
      fixed_paid_title: "✅ Pago",
      fixed_paid_body: "Você já pagou {cat} ({amt}).",
      fixed_over_title: "⚠️ Pagamento maior que o previsto",
      fixed_over_body: "{cat} passou do previsto em {extra}.",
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
      duo_body: "Seu par atualizou a lista de mercado ou metas compartilhadas.",
      duo_contrib_title: "💑 Novo aporte em {goal}",
      duo_contrib_body: "{author} adicionou {amt}: “{note}”",
      duo_contrib_body_no_note: "{author} adicionou {amt} à meta.",
      morning_title: "☀️ Bom dia · Seu dia no Compi!",
      morning_body_budget: "Hoje você pode gastar até {amt} com tranquilidade.",
      morning_body_budget_bills: "Hoje você pode gastar até {amt}. Próximo pagamento: {bill}.",
      morning_body_zero: "Hoje vale segurar os gastos para cuidar do seu saldo.",
      morning_body_zero_bills: "Hoje vale segurar os gastos. Próximo pagamento: {bill}.",
      morning_body_discreet: "Seu resumo diário está pronto no Compi!.",
      morning_body_discreet_bills: "Seu resumo diário está pronto e há pagamentos próximos no Compi!.",
      night_title: "🌙 Fechamento do dia no Compi!",
      night_body_pending_bank: "Você tem {n} movimentação(ões) do banco para confirmar hoje.",
      night_body_pending_bills: "Falta registrar hoje: {bill}.",
      night_body_pending_both: "Você tem {n} movimentação(ões) do banco e pagamento pendente: {bill}.",
      night_body_no_activity: "Ainda não há registros hoje. Leva 20 segundos para fechar o dia em paz.",
      night_body_discreet: "Há pendências para revisar antes de encerrar o dia no Compi!."
    },
    ja: {
      budget_rem_title: "💬 {cat}",
      budget_rem_body: "{cat} の残りは {rem} です。",
      budget80_title: "⚠️ 予算の{pct}%に到達",
      budget80_body: "{cat} は予算の{pct}%です。残り {rem}。",
      budget100_exact_title: "📌 予算を使い切りました",
      budget100_exact_body: "今期の {cat} の予算を100%使用しました。",
      budget100_title: "🚨 予算オーバー",
      budget100_body: "{cat} が予算を {extra} 超過しました。",
      saving100_title: "🎉 貯蓄達成",
      saving100_body: "今期の {cat} の貯蓄目標を達成しました。",
      saving_extra_title: "🚀 追加貯蓄を達成！",
      saving_extra_body: "{cat} で目標より {extra} 多く貯蓄しました！",
      fixed_paid_title: "✅ 支払済み",
      fixed_paid_body: "{cat} ({amt}) の支払いを記録しました。",
      fixed_over_title: "⚠️ 予定より高額な支払い",
      fixed_over_body: "{cat} が予定額を {extra} 上回りました。",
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
      duo_body: "パートナーが買い物リストまたは共有目標を更新しました。",
      duo_contrib_title: "💑 {goal} に新しい貯蓄",
      duo_contrib_body: "{author} が {amt} を追加：「{note}」",
      duo_contrib_body_no_note: "{author} が目標に {amt} を追加しました。",
      morning_title: "☀️ おはようございます · Compi!",
      morning_body_budget: "今日の安心予算は {amt} です。",
      morning_body_budget_bills: "今日の安心予算は {amt} です。予定の支払い: {bill}。",
      morning_body_zero: "今日は支出を控えめにして残高を守りましょう。",
      morning_body_zero_bills: "今日は支出を控えめにしましょう。予定の支払い: {bill}。",
      morning_body_discreet: "今日のサマリーが Compi! で確認できます。",
      morning_body_discreet_bills: "今日のサマリーと今後の支払い予定が Compi! にあります。",
      night_title: "🌙 今日のふりかえり · Compi!",
      night_body_pending_bank: "未確認の銀行通知が {n} 件あります。",
      night_body_pending_bills: "今日の未記録の支払い: {bill}。",
      night_body_pending_both: "未確認の銀行通知 {n} 件と未記録の支払い（{bill}）があります。",
      night_body_no_activity: "今日の記録がまだありません。20秒で1日を振り返りましょう。",
      night_body_discreet: "1日の終わりに確認待ちの項目が Compi! にあります。"
    }
  };

  function getLangPack(lang) {
    return BG_I18N[lang] || BG_I18N.es;
  }

  function formatAlertMoney(val, currency = "COP") {
    if (global.CompiReports && typeof global.CompiReports.formatMoney === "function") {
      return global.CompiReports.formatMoney(val, currency);
    }
    const n = Math.round(Math.abs(Number(val) || 0));
    const sym = currency === "EUR" ? "€" : (currency === "BRL" ? "R$" : (currency === "JPY" ? "¥" : "$"));
    return `${sym}${n.toLocaleString("es-CO")}`;
  }

  function isNativeAndroid() {
    return Boolean(global.CompiNative && typeof global.CompiNative.isNative === "function" && global.CompiNative.isNative());
  }

  function isAppInForeground() {
    return typeof global.document !== "undefined" && global.document.hidden === false;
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

  function clearSentAlerts() {
    try {
      if (global.localStorage) global.localStorage.removeItem(ALERT_DEDUP_KEY);
    } catch (_) {}
  }

  function buildCategoryAlertInfo(stateObj, cat, spent, budget) {
    const L = getLangPack(stateObj.language);
    const cur = stateObj.currency || "COP";
    const pct = Math.round((spent / budget) * 100);
    const rem = Math.max(0, budget - spent);
    const extra = Math.max(0, spent - budget);
    const fmtRem = formatAlertMoney(rem, cur);
    const fmtExtra = formatAlertMoney(extra, cur);
    const fmtAmt = formatAlertMoney(spent, cur);

    if (cat.bucket === "ahorros") {
      if (spent > budget) {
        return {
          level: "100",
          sublevel: "saving_extra",
          pct,
          title: L.saving_extra_title,
          body: L.saving_extra_body.replace("{cat}", cat.name).replace("{extra}", fmtExtra)
        };
      }
      if (spent >= budget) {
        return {
          level: "100",
          sublevel: "saving_100",
          pct,
          title: L.saving100_title,
          body: L.saving100_body.replace("{cat}", cat.name)
        };
      }
      return null;
    }

    if (cat.isFixed) {
      if (spent > budget) {
        return {
          level: "100",
          sublevel: "fixed_over",
          pct,
          title: L.fixed_over_title,
          body: L.fixed_over_body.replace("{cat}", cat.name).replace("{extra}", fmtExtra)
        };
      }
      if (spent >= budget) {
        return {
          level: "100",
          sublevel: "fixed_paid",
          pct,
          title: L.fixed_paid_title,
          body: L.fixed_paid_body.replace("{cat}", cat.name).replace("{amt}", fmtAmt)
        };
      }
      return null;
    }

    // Deseos / variable expenses
    if (spent > budget) {
      return {
        level: "100",
        sublevel: "over",
        pct,
        title: L.budget100_title,
        body: L.budget100_body.replace("{cat}", cat.name).replace("{extra}", fmtExtra)
      };
    }
    if (spent === budget) {
      return {
        level: "100",
        sublevel: "exact",
        pct: 100,
        title: L.budget100_exact_title,
        body: L.budget100_exact_body.replace("{cat}", cat.name)
      };
    }
    if (pct >= 80) {
      return {
        level: "80",
        sublevel: "80",
        pct,
        title: L.budget80_title.replace("{pct}", String(pct)),
        body: L.budget80_body.replace("{cat}", cat.name).replace("{pct}", String(pct)).replace("{rem}", fmtRem)
      };
    }
    return {
      level: "rem",
      sublevel: "rem",
      pct,
      title: L.budget_rem_title.replace("{cat}", cat.name),
      body: L.budget_rem_body.replace("{cat}", cat.name).replace("{rem}", fmtRem)
    };
  }

  /* Feature 4: Smart category-aware alerts (only pushes OS notifications when outside app or from external capture) */
  function evaluateBudgetAlerts(stateObj, periodMovs, options = {}) {
    if (!stateObj || !stateObj.alert80) return [];
    const periodTag = `${stateObj.year}-${stateObj.selectedMonth}-${stateObj.period}`;
    const sent = loadSentAlertMap();
    const triggered = [];
    const allowOsPush = !isAppInForeground() || Boolean(options && options.fromExternal);

    const cats = Array.isArray(stateObj.categories) ? stateObj.categories : [];
    const movs = Array.isArray(periodMovs) ? periodMovs : [];

    for (const cat of cats) {
      const budget = Number(cat.budget) || 0;
      if (budget <= 0) continue;
      const spent = movs
        .filter((m) => m.categoryId === cat.id && (m.type === "expense" || m.type === "saving"))
        .reduce((sum, m) => sum + (Number(m.amount) || 0), 0);
      if (spent <= 0) continue;

      const info = buildCategoryAlertInfo(stateObj, cat, spent, budget);
      if (!info) continue;

      // For variable remaining (<80%), only emit when explicitly triggered for a single movement from external capture
      if (info.level === "rem") {
        if (options && options.fromExternal && options.lastCategoryId === cat.id) {
          const notifId = 4000 + Math.abs(hashSimple(`${periodTag}:${cat.id}:rem:${Date.now()}`) % 5000);
          if (allowOsPush) showNotification(notifId, "compi_alerts", info.title, info.body);
          triggered.push({ catId: cat.id, name: cat.name, ...info });
        }
        continue;
      }

      const dedupKey = `${periodTag}:${cat.id}:${info.sublevel}`;
      if (sent[dedupKey]) continue;

      sent[dedupKey] = Date.now();
      const notifId = 4000 + Math.abs(hashSimple(dedupKey) % 5000);
      if (allowOsPush) {
        showNotification(notifId, "compi_alerts", info.title, info.body);
      }
      triggered.push({ catId: cat.id, name: cat.name, ...info });
    }

    if (triggered.length > 0) {
      const keys = Object.keys(sent);
      if (keys.length > 100) {
        keys.slice(0, keys.length - 100).forEach((k) => delete sent[k]);
      }
      saveSentAlertMap(sent);
    }
    return triggered;
  }

  function evaluateMovementFeedback(stateObj, periodMovs, mov) {
    if (!stateObj || !mov || !mov.categoryId) return null;
    const cat = (stateObj.categories || []).find((c) => c && c.id === mov.categoryId);
    if (!cat) return null;
    let budget = Number(cat.budget) || 0;
    if (cat.bucket === "ahorros") {
      const periodIncome = (periodMovs || [])
        .filter((m) => m && m.type === "income")
        .reduce((s, m) => s + (Number(m.amount) || 0), 0);
      const splitSavPct = Math.max(0, Number(stateObj.splitSavings) || 20) / 100;
      const periodSavTarget = periodIncome > 0 ? Math.round(periodIncome * splitSavPct) : 0;
      if (periodSavTarget > budget) budget = periodSavTarget;
    }
    if (budget <= 0) return null;
    const spent = (periodMovs || [])
      .filter((m) => m.categoryId === cat.id && (m.type === "expense" || m.type === "saving"))
      .reduce((sum, m) => sum + (Number(m.amount) || 0), 0);
    if (spent <= 0) return null;
    return buildCategoryAlertInfo(stateObj, cat, spent, budget);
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
    const todayDay = now.getDate();
    const maxDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const streakRecordedToday = Array.isArray(stateObj.streakDays) && stateObj.streakDays.includes(todayKey);

    const activeDebts = (Array.isArray(stateObj.debts) ? stateObj.debts : [])
      .filter((d) => (Number(d.balance) || 0) > 0 && d.debtType !== "lent")
      .map((d) => ({
        id: d.id,
        name: d.name,
        cutDay: Number(d.cutDay) || 0,
        dueDay: Number(d.dueDay) || 0
      }));

    // Compute Morning summary (safe daily spend + upcoming fixed bills/debts due today or within 2 days)
    let dailySafeValue = 0;
    try {
      if (global.CompiInsightsV3 && typeof global.CompiInsightsV3.computeSaldoLibre === "function") {
        const sl = global.CompiInsightsV3.computeSaldoLibre(stateObj, now);
        dailySafeValue = Math.max(0, Number(sl && sl.dailySafeBudget) || 0);
      }
    } catch (_) {}
    const dailySafeFormatted = formatAlertMoney(dailySafeValue, stateObj.currency || "COP");

    const upcomingBills = [];
    const pendingTodayBills = [];
    const curMonth = now.getMonth();
    const curYear = now.getFullYear();
    const movsThisMonth = (Array.isArray(stateObj.movements) ? stateObj.movements : [])
      .filter((m) => m && (m.year || curYear) === curYear && m.month === curMonth);

    // Fixed categories with dueDay
    (Array.isArray(stateObj.categories) ? stateObj.categories : []).forEach((c) => {
      if (!c || !c.isFixed) return;
      const due = Number(c.dueDay) || 0;
      if (due < 1 || due > 31) return;
      const clampedDue = Math.min(due, maxDay);
      const alreadyPaid = movsThisMonth.some((m) => m.type === "expense" && m.categoryId === c.id);
      if (alreadyPaid) return;
      const diff = clampedDue - todayDay;
      if (diff >= 0 && diff <= 2) {
        upcomingBills.push({ name: c.name, daysLeft: diff, dueDay: clampedDue });
      }
      if (diff === 0) {
        pendingTodayBills.push(c.name);
      }
    });

    // Active debts with dueDay
    (Array.isArray(stateObj.debts) ? stateObj.debts : []).forEach((d) => {
      if (!d || (Number(d.balance) || 0) <= 0 || d.debtType === "lent") return;
      const due = Number(d.dueDay) || 0;
      if (due < 1 || due > 31) return;
      const clampedDue = Math.min(due, maxDay);
      const alreadyPaid = (d.paidHistory || []).some((h) => h && h.month === curMonth && (Number(h.amount) || 0) > 0);
      if (alreadyPaid) return;
      const diff = clampedDue - todayDay;
      if (diff >= 0 && diff <= 2) {
        upcomingBills.push({ name: d.name, daysLeft: diff, dueDay: clampedDue });
      }
      if (diff === 0) {
        pendingTodayBills.push(d.name);
      }
    });
    upcomingBills.sort((a, b) => a.daysLeft - b.daysLeft);

    const pendingBankArr = Array.isArray(stateObj.pendingBankExpenses)
      ? stateObj.pendingBankExpenses
      : (Array.isArray(stateObj.bankPushInbox) ? stateObj.bankPushInbox : []);
    const pendingBankCount = pendingBankArr.filter((it) => it && !it.dismissed).length;

    const bgPrefs = {
      paydayReminders: stateObj.bgPaydayReminders !== false,
      debtReminders: stateObj.bgDebtReminders !== false,
      dailyStreakReminder: stateObj.bgDailyStreakReminder !== false,
      streakReminderHour: Number.isFinite(stateObj.bgStreakHour) ? stateObj.bgStreakHour : 20,
      streakReminderMinute: Number.isFinite(stateObj.bgStreakMinute) ? stateObj.bgStreakMinute : 0,
      morningBriefEnabled: stateObj.bgMorningBrief !== false,
      morningBriefHour: Number.isFinite(stateObj.bgMorningHour) ? stateObj.bgMorningHour : 8,
      morningBriefMinute: Number.isFinite(stateObj.bgMorningMinute) ? stateObj.bgMorningMinute : 0,
      nightReviewEnabled: stateObj.bgNightReview !== false,
      nightReviewHour: Number.isFinite(stateObj.bgNightHour) ? stateObj.bgNightHour : 20,
      nightReviewMinute: Number.isFinite(stateObj.bgNightMinute) ? stateObj.bgNightMinute : 30,
      discreetMode: Boolean(stateObj.discreetMode),
      backgroundSyncEnabled: stateObj.bgAutoSync !== false
    };

    const paydays =
      stateObj.periodFrequency === "monthly"
        ? [Number(stateObj.monthlyStartDay) || 1]
        : [Number(stateObj.payday1) || 15, Number(stateObj.payday2) || 30];

    const cloudCreds = Cloud ? await Cloud.buildNativeBackgroundCredentials(stateObj.duoRoomCode || "") : {};

    return {
      version: 2,
      language: lang,
      strings: L,
      prefs: bgPrefs,
      paydays,
      debts: activeDebts,
      todayKey,
      streakRecordedToday,
      morningSummary: {
        dailySafeValue,
        dailySafeFormatted,
        upcomingBills: upcomingBills.slice(0, 3)
      },
      nightSummary: {
        pendingBankCount,
        pendingTodayBillsCount: pendingTodayBills.length,
        pendingTodayBillName: pendingTodayBills[0] || ""
      },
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
    showNotification,
    evaluateBudgetAlerts,
    evaluateMovementFeedback,
    clearSentAlerts,
    getLangPack,
    buildNativeSyncPayload,
    syncWithNativeBackground
  };

  global.CompiBackground = CompiBackground;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiBackground;
  }
})(typeof window !== "undefined" ? window : globalThis);
