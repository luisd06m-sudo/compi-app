/**
 * Compi! Affordability Simulator Engine ("¿Me alcanza?")
 * - Evaluates whether a planned purchase (cash or installments) fits safely
 *   without straining the user's next payday or next month.
 * - Cross-checks liquid accounts, unpaid fixed bills, active debt quotas,
 *   Wants budget remaining, Savings target, and exact days until next payday.
 * - Zero external dependencies; works offline in Android WebView, Web, and Node tests.
 */
(function (global) {
  "use strict";

  const AFFORD_I18N = {
    es: {
      months_short: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
      verdict_green: "Sí te alcanza tranquilo",
      verdict_yellow: "Te alcanza, pero quedarías justo",
      verdict_red: "Mejor esperar",
      badge_green: "Ya te alcanza",
      badge_yellow: "Justo",
      badge_red: "Esperar",
      cycle_unit_biweekly: "quincenas",
      cycle_unit_biweekly_one: "quincena",
      cycle_unit_monthly: "meses",
      cycle_unit_monthly_one: "mes",
      cycle_next_biweekly: "tu próxima quincena",
      cycle_next_monthly: "tu próximo mes",
      reason_no_funds: "Aún no tienes saldo suficiente registrado para cubrir esta compra sin quedarte en ceros.",
      reason_red_cash: "Esta compra supera tu dinero disponible después de tus gastos fijos y cuotas ({avail}). Te dejaría alcanzado antes de tu pago del {date}.",
      reason_red_inst: "Sumar una cuota de {quota}/mes elevaría tus deudas al {debtPct}% de tu ingreso y apretaría {nextCycle}.",
      reason_yellow_savings: "Puedes cubrirla hoy, pero usarías parte de tu meta de ahorro ({savRem} pendientes) antes del pago del {date}.",
      reason_yellow_wants: "Te alcanza sin tocar gastos fijos, pero supera lo que te queda del presupuesto de Deseos ({wantsRem}).",
      reason_yellow_tight: "Te alcanza hoy, pero tu margen diario bajaría a {daily}/día durante los próximos {days} días hasta el {date}.",
      reason_yellow_inst: "La cuota de {quota}/mes es manejable hoy, pero compromete parte del margen de {nextCycle}.",
      reason_green_cash: "Tus gastos fijos y tu meta de ahorro siguen 100% protegidos. Te quedarían {daily}/día hasta tu pago del {date}.",
      reason_green_inst: "La cuota de {quota}/mes encaja bien en tu flujo ({debtPct}% de deudas) sin apretar {nextCycle}.",
      plan_wait: "Plan sugerido: apartando {perCycle} por {cycleSing}, lo compras sin estrés en {cycles} {cycleUnit}.",
      plan_cash_tip: "Consejo: si prefieres no tocar tu ahorro, espera {days} días hasta tu pago del {date} o guárdalo en tus deseos.",
      plan_green_tip: "Luz verde: puedes comprarlo hoy o guardarlo 48 horas en tus deseos para confirmar que de verdad lo quieres."
    },
    en: {
      months_short: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      verdict_green: "You can afford it comfortably",
      verdict_yellow: "Affordable, but tight",
      verdict_red: "Better wait",
      badge_green: "Affordable",
      badge_yellow: "Tight",
      badge_red: "Wait",
      cycle_unit_biweekly: "paychecks",
      cycle_unit_biweekly_one: "paycheck",
      cycle_unit_monthly: "months",
      cycle_unit_monthly_one: "month",
      cycle_next_biweekly: "your next paycheck",
      cycle_next_monthly: "next month",
      reason_no_funds: "You don't have enough recorded balance yet to cover this purchase safely.",
      reason_red_cash: "This exceeds your safe cash after fixed bills and debt payments ({avail}), leaving you short before your {date} payday.",
      reason_red_inst: "Adding {quota}/mo raises your debt load to {debtPct}% of income and strains {nextCycle}.",
      reason_yellow_savings: "You can cover it today, but it dips into your remaining savings target ({savRem}) before {date}.",
      reason_yellow_wants: "Fixed bills stay safe, but this goes over your remaining Wants budget ({wantsRem}).",
      reason_yellow_tight: "You can cover it, though your daily cushion drops to {daily}/day for the next {days} days until {date}.",
      reason_yellow_inst: "The {quota}/mo payment works now, but narrows your breathing room in {nextCycle}.",
      reason_green_cash: "Fixed bills and your savings goal stay 100% protected. You'll still have {daily}/day until {date}.",
      reason_green_inst: "A {quota}/mo payment fits cleanly ({debtPct}% debt load) without squeezing {nextCycle}.",
      plan_wait: "Suggested plan: setting aside {perCycle} per {cycleSing}, you can buy it stress-free in {cycles} {cycleUnit}.",
      plan_cash_tip: "Tip: to keep savings untouched, wait {days} days until {date} or save it to your wish list.",
      plan_green_tip: "Green light: buy it today or pause 48 hours in your wish list to be 100% sure."
    },
    pt: {
      months_short: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
      verdict_green: "Cabe no seu bolso tranquilo",
      verdict_yellow: "Dá para comprar, mas fica apertado",
      verdict_red: "Melhor esperar",
      badge_green: "Já cabe",
      badge_yellow: "Apertado",
      badge_red: "Esperar",
      cycle_unit_biweekly: "quinzenas",
      cycle_unit_biweekly_one: "quinzena",
      cycle_unit_monthly: "meses",
      cycle_unit_monthly_one: "mês",
      cycle_next_biweekly: "sua próxima quinzena",
      cycle_next_monthly: "seu próximo mês",
      reason_no_funds: "Você ainda não tem saldo suficiente registrado para cobrir esta compra com tranquilidade.",
      reason_red_cash: "Esta compra ultrapassa seu dinheiro livre após contas fixas e parcelas ({avail}), apertando até o pagamento de {date}.",
      reason_red_inst: "Somar {quota}/mês elevaria suas dívidas para {debtPct}% da renda e comprometeria {nextCycle}.",
      reason_yellow_savings: "Você consegue pagar hoje, mas usaria parte da sua meta de poupança ({savRem}) antes de {date}.",
      reason_yellow_wants: "Suas contas fixas ficam protegidas, mas passa do saldo livre de Desejos ({wantsRem}).",
      reason_yellow_tight: "Dá para comprar, mas sua margem diária cairia para {daily}/dia pelos próximos {days} dias até {date}.",
      reason_yellow_inst: "A parcela de {quota}/mês cabe hoje, mas reduz sua folga em {nextCycle}.",
      reason_green_cash: "Contas fixas e meta de poupança seguem 100% protegidas. Sobram {daily}/dia até o pagamento de {date}.",
      reason_green_inst: "A parcela de {quota}/mês encaixa bem ({debtPct}% de dívidas) sem apertar {nextCycle}.",
      plan_wait: "Plano sugerido: guardando {perCycle} por {cycleSing}, você compra sem aperto em {cycles} {cycleUnit}.",
      plan_cash_tip: "Dica: para preservar sua poupança, espere {days} dias até {date} ou salve na sua lista de desejos.",
      plan_green_tip: "Sinal verde: você pode comprar hoje ou deixar 48h nos desejos para ter certeza."
    },
    ja: {
      months_short: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
      verdict_green: "余裕をもって買えます",
      verdict_yellow: "買えますが少しギリギリです",
      verdict_red: "今は待つのがおすすめです",
      badge_green: "購入OK",
      badge_yellow: "注意",
      badge_red: "待機",
      cycle_unit_biweekly: "回分の給料",
      cycle_unit_biweekly_one: "回分の給料",
      cycle_unit_monthly: "か月",
      cycle_unit_monthly_one: "か月",
      cycle_next_biweekly: "次の給料サイクル",
      cycle_next_monthly: "来月",
      reason_no_funds: "この購入を安全にカバーできる残高がまだ登録されていません。",
      reason_red_cash: "固定費と返済を差し引いた残高（{avail}）を超えるため、{date}の給料日まで厳しくなります。",
      reason_red_inst: "月{quota}の分割が増えると返済比率が収入の{debtPct}%になり、{nextCycle}を圧迫します。",
      reason_yellow_savings: "今買えますが、{date}までの貯蓄目標（残り{savRem}）の一部を使うことになります。",
      reason_yellow_wants: "固定費は守れますが、ゆとり予算の残り（{wantsRem}）を超過します。",
      reason_yellow_tight: "買えますが、{date}までの{days}日間は1日あたり{daily}の余裕に減ります。",
      reason_yellow_inst: "月{quota}の支払いは可能ですが、{nextCycle}の余力が狭くなります。",
      reason_green_cash: "固定費も貯蓄目標も100%守れます。{date}まで1日あたり{daily}の余裕が残ります。",
      reason_green_inst: "月{quota}の分割でも返済比率は{debtPct}%で、{nextCycle}を圧迫しません。",
      plan_wait: "おすすめプラン：{cycleSing}ごとに{perCycle}ずつ貯めると、{cycles}{cycleUnit}で無理なく買えます。",
      plan_cash_tip: "ヒント：貯蓄を守るなら{date}まで{days}日待つか、ほしい物リストに保存しましょう。",
      plan_green_tip: "青信号です：今買っても大丈夫ですし、48時間リストに置いて確認するのもおすすめです。"
    }
  };

  function at(lang, key, vars) {
    const pack = AFFORD_I18N[lang] || AFFORD_I18N.es;
    let str = pack[key] !== undefined ? pack[key] : (AFFORD_I18N.es[key] || key);
    if (vars && typeof str === "string") {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k]));
      });
    }
    return str;
  }

  function clampDay(year, month, day) {
    const maxDay = new Date(year, month + 1, 0).getDate();
    return Math.min(Math.max(1, Number(day) || 1), maxDay);
  }

  function formatShortDate(dateObj, lang) {
    const months = at(lang, "months_short");
    const mName = months[dateObj.getMonth()] || "";
    return lang === "ja" ? `${mName}${dateObj.getDate()}日` : `${dateObj.getDate()} ${mName}`;
  }

  function computeNextPayday(stateObj, nowDate = new Date()) {
    const st = stateObj || {};
    const lang = AFFORD_I18N[st.language] ? st.language : "es";
    const today = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate());
    const candidates = [];

    if (st.periodFrequency === "monthly") {
      const pDay = Number(st.monthlyStartDay) || 1;
      for (let mOff = 0; mOff <= 2; mOff++) {
        const y = today.getFullYear() + Math.floor((today.getMonth() + mOff) / 12);
        const m = (today.getMonth() + mOff) % 12;
        candidates.push(new Date(y, m, clampDay(y, m, pDay)));
      }
    } else {
      const p1 = Number(st.payday1) || 15;
      const p2 = Number(st.payday2) || 30;
      for (let mOff = 0; mOff <= 2; mOff++) {
        const y = today.getFullYear() + Math.floor((today.getMonth() + mOff) / 12);
        const m = (today.getMonth() + mOff) % 12;
        candidates.push(new Date(y, m, clampDay(y, m, p1)));
        candidates.push(new Date(y, m, clampDay(y, m, p2)));
      }
    }

    candidates.sort((a, b) => a.getTime() - b.getTime());
    const nextDate = candidates.find((d) => d.getTime() > today.getTime()) ||
      new Date(today.getFullYear(), today.getMonth(), today.getDate() + 15);
    const diffDays = Math.max(1, Math.round((nextDate.getTime() - today.getTime()) / 86400000));

    return {
      nextDate,
      daysUntilNextPay: diffDays,
      nextPayDateLabel: formatShortDate(nextDate, lang)
    };
  }

  function evaluatePurchase(stateObj, input, nowDate = new Date(), formatMoneyFn = null) {
    const st = stateObj || {};
    const lang = AFFORD_I18N[st.language] ? st.language : "es";
    const currency = st.currency || "COP";
    const fmt = typeof formatMoneyFn === "function"
      ? formatMoneyFn
      : (v) => (global.CompiReports && global.CompiReports.formatMoney ? global.CompiReports.formatMoney(v, currency) : `$${Math.round(Number(v) || 0)}`);

    const price = Math.max(0, Number(input && input.price) || 0);
    const payMode = input && input.payMode === "installments" ? "installments" : "cash";
    const installments = payMode === "installments"
      ? Math.max(2, Math.min(60, Math.round(Number(input && input.installments) || 3)))
      : 1;
    const isMonthly = st.periodFrequency === "monthly";

    const year = Number(st.year) || nowDate.getFullYear();
    const month = typeof st.selectedMonth === "number" ? st.selectedMonth : nowDate.getMonth();
    const activePeriod = st.period === "q2" ? "q2" : "q1";
    const fixedPaidKey = isMonthly ? `${year}-${month}-monthly` : `${year}-${month}-${activePeriod}`;

    const accounts = Array.isArray(st.accounts) ? st.accounts : [];
    const categories = Array.isArray(st.categories) ? st.categories : [];
    const movements = Array.isArray(st.movements) ? st.movements : [];
    const debts = Array.isArray(st.debts) ? st.debts : [];

    const isSavingsAcc = (a) => {
      if (!a) return false;
      if (a.isSavings === true) return true;
      const tp = String(a.type || "").toLowerCase().trim();
      return tp === "ahorro" || tp === "ahorros" || tp === "dúo" || tp === "duo" || tp === "ahorro dúo" || tp === "ahorro duo" || tp === "savings";
    };

    const isCatActive = (cat) => {
      if (!cat) return false;
      if (!isMonthly) {
        const scope = cat.payrollScope || "both";
        if (scope !== "both" && scope !== activePeriod) return false;
      }
      if (cat.repeatNextMonths === false && Number.isInteger(cat.createdYear) && Number.isInteger(cat.createdMonth)) {
        return cat.createdYear === year && cat.createdMonth === month;
      }
      return true;
    };

    const cardPurchaseDebtIds = new Set(
      movements.filter((m) => m && m.isCardPurchase && m.debtId).map((m) => m.debtId)
    );
    const isDupCardPayment = (m) => Boolean(m && m.isCardPayment && m.debtId && cardPurchaseDebtIds.has(m.debtId));

    const periodMovs = movements.filter((m) => {
      const my = Number(m.year) || year;
      if (my !== year || m.month !== month) return false;
      if (isMonthly) return true;
      return (m.period || "q1") === activePeriod;
    });
    const monthMovs = movements.filter((m) => (Number(m.year) || year) === year && m.month === month);

    const periodIncome = periodMovs.filter((m) => m.type === "income").reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const periodOutflows = periodMovs
      .filter((m) => (m.type === "expense" && !isDupCardPayment(m)) || m.type === "saving")
      .reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const monthIncome = monthMovs.filter((m) => m.type === "income").reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const monthlyIncomeEstimate = Math.max(monthIncome, isMonthly ? periodIncome : periodIncome * 2);

    // Match Resumen's "Disponible total": operational accounts only (exclude Ahorro/Dúo accounts)
    const opAccounts = accounts.filter((a) => !isSavingsAcc(a));
    const totalLiquid = accounts.length > 0
      ? opAccounts.reduce((s, a) => s + (Number(a.balance) || 0), 0)
      : Math.max(0, periodIncome - periodOutflows);

    // Unpaid active fixed categories remaining in the selected cycle (excluding savings bucket)
    const unpaidFixed = categories
      .filter((c) => c.isFixed && c.bucket !== "ahorros" && isCatActive(c) && (!c.paidMonths || (!c.paidMonths[fixedPaidKey] && !c.paidMonths[`${year}-${month}`])))
      .reduce((s, c) => s + (Number(c.budget) || 0), 0);

    // Active owed debts (excluding money lent to others)
    const activeOwedDebts = debts.filter((d) => d.debtType !== "lent" && (Number(d.balance) || 0) > 0);
    const activeDebtMonthlyQuota = activeOwedDebts.reduce((s, d) => s + (Number(d.quota) || 0), 0);
    const cycleDebtQuota = isMonthly ? activeDebtMonthlyQuota : Math.round(activeDebtMonthlyQuota / 2);

    // Wants (Deseos) budget remaining in this period
    const wantsCats = categories.filter((c) => c.bucket === "deseos" || c.bucket === "gustos");
    const wantsCatIds = new Set(wantsCats.map((c) => c.id));
    const wantsCatsSum = wantsCats.reduce((s, c) => s + (Number(c.budget) || 0), 0);
    const splitWants = Number(st.splitWants) || 30;
    const splitSavings = Number(st.splitSavings) || 20;
    const wantsBudget = wantsCatsSum > 0 ? wantsCatsSum : Math.round(periodIncome * (splitWants / 100));
    const wantsSpent = periodMovs
      .filter((m) => m.type === "expense" && m.categoryId && wantsCatIds.has(m.categoryId))
      .reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const wantsRemaining = Math.max(0, wantsBudget - wantsSpent);

    // Savings target remaining in this period
    const savingsTarget = Math.round(periodIncome * (splitSavings / 100));
    const savingsDone = periodMovs.filter((m) => m.type === "saving").reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const savingsRemaining = Math.max(0, savingsTarget - savingsDone);

    const { daysUntilNextPay, nextPayDateLabel } = computeNextPayday(st, nowDate);

    // Available cash after fixed bills & current cycle debt share
    const obligationsBeforeNextPay = unpaidFixed + cycleDebtQuota;
    const cashAfterObligations = totalLiquid - obligationsBeforeNextPay;
    const safeCashProtectingSavings = cashAfterObligations - savingsRemaining;

    const monthlyInstallment = payMode === "installments" ? Math.round(price / installments) : 0;
    const cycleInstallment = payMode === "installments"
      ? (isMonthly ? monthlyInstallment : Math.round(monthlyInstallment / 2))
      : 0;
    const immediateImpact = payMode === "installments" ? cycleInstallment : price;

    const remainingAfterPurchase = cashAfterObligations - immediateImpact;
    const remainingProtectingSavings = safeCashProtectingSavings - immediateImpact;
    const dailyBudgetBefore = Math.round(cashAfterObligations / Math.max(1, daysUntilNextPay));
    const dailyBudgetAfter = Math.round(remainingAfterPurchase / Math.max(1, daysUntilNextPay));

    const projectedMonthlyDebtTotal = activeDebtMonthlyQuota + monthlyInstallment;
    const projectedDebtToIncomePct = monthlyIncomeEstimate > 0
      ? Math.round((projectedMonthlyDebtTotal / monthlyIncomeEstimate) * 100)
      : (projectedMonthlyDebtTotal > 0 ? 100 : 0);

    const nextCycleIncomeBase = periodIncome > 0 ? periodIncome : Math.max(0, totalLiquid);
    const nextCycleObligations = unpaidFixed + cycleDebtQuota + cycleInstallment + savingsTarget;
    const nextCycleMarginAfter = nextCycleIncomeBase - nextCycleObligations;

    const cycleSing = at(lang, isMonthly ? "cycle_unit_monthly_one" : "cycle_unit_biweekly_one");
    const nextCycle = at(lang, isMonthly ? "cycle_next_monthly" : "cycle_next_biweekly");

    let status = "green";
    let reason = "";
    let planTip = "";

    const noFinancialBase = totalLiquid <= 0 && periodIncome <= 0;

    if (price <= 0) {
      status = "green";
      reason = "";
      planTip = "";
    } else if (noFinancialBase) {
      status = "red";
      reason = at(lang, "reason_no_funds");
    } else if (payMode === "cash") {
      if (remainingAfterPurchase < 0) {
        status = "red";
        reason = at(lang, "reason_red_cash", {
          avail: fmt(Math.max(0, cashAfterObligations)),
          date: nextPayDateLabel
        });
      } else if (remainingProtectingSavings < 0) {
        status = "yellow";
        reason = at(lang, "reason_yellow_savings", {
          savRem: fmt(savingsRemaining),
          date: nextPayDateLabel
        });
      } else if (wantsBudget > 0 && price > wantsRemaining) {
        status = "yellow";
        reason = at(lang, "reason_yellow_wants", {
          wantsRem: fmt(wantsRemaining)
        });
      } else if (cashAfterObligations > 0 && remainingAfterPurchase < cashAfterObligations * 0.15) {
        status = "yellow";
        reason = at(lang, "reason_yellow_tight", {
          daily: fmt(Math.max(0, dailyBudgetAfter)),
          days: daysUntilNextPay,
          date: nextPayDateLabel
        });
      } else {
        status = "green";
        reason = at(lang, "reason_green_cash", {
          daily: fmt(Math.max(0, dailyBudgetAfter)),
          date: nextPayDateLabel
        });
      }
    } else {
      // Installments mode — checks both current cycle AND projected next cycle / month debt load
      if (remainingAfterPurchase < 0 || projectedDebtToIncomePct > 35 || (periodIncome > 0 && nextCycleMarginAfter < 0)) {
        status = "red";
        reason = at(lang, "reason_red_inst", {
          quota: fmt(monthlyInstallment),
          debtPct: projectedDebtToIncomePct,
          nextCycle
        });
      } else if (
        remainingProtectingSavings < 0 ||
        projectedDebtToIncomePct > 25 ||
        (wantsBudget > 0 && cycleInstallment > wantsRemaining)
      ) {
        status = "yellow";
        reason = at(lang, "reason_yellow_inst", {
          quota: fmt(monthlyInstallment),
          nextCycle
        });
      } else {
        status = "green";
        reason = at(lang, "reason_green_inst", {
          quota: fmt(monthlyInstallment),
          debtPct: projectedDebtToIncomePct,
          nextCycle
        });
      }
    }

    // Build concrete saving plan for wait / caution verdicts
    const referenceSavePerCycle = Math.max(
      1,
      Math.round(
        Math.max(
          wantsRemaining * 0.5,
          periodIncome * 0.12,
          Math.max(0, safeCashProtectingSavings) * 0.35,
          price / 4
        )
      )
    );
    const shortfall = Math.max(0, price - Math.max(0, safeCashProtectingSavings));
    const cyclesNeeded = price > 0 ? Math.max(1, Math.min(24, Math.ceil((shortfall > 0 ? shortfall : price) / referenceSavePerCycle))) : 0;
    const perCycleSave = cyclesNeeded > 0 ? Math.ceil((shortfall > 0 ? shortfall : price) / cyclesNeeded) : 0;

    if (price > 0) {
      if (status === "red") {
        const unit = cyclesNeeded === 1
          ? at(lang, isMonthly ? "cycle_unit_monthly_one" : "cycle_unit_biweekly_one")
          : at(lang, isMonthly ? "cycle_unit_monthly" : "cycle_unit_biweekly");
        planTip = at(lang, "plan_wait", {
          perCycle: fmt(perCycleSave),
          cycleSing,
          cycles: cyclesNeeded,
          cycleUnit: unit
        });
      } else if (status === "yellow") {
        planTip = at(lang, "plan_cash_tip", {
          days: daysUntilNextPay,
          date: nextPayDateLabel
        });
      } else {
        planTip = at(lang, "plan_green_tip");
      }
    }

    return {
      status, // "green" | "yellow" | "red"
      verdictLabel: at(lang, `verdict_${status}`),
      badgeLabel: at(lang, `badge_${status}`),
      reason,
      planTip,
      price,
      payMode,
      installments,
      monthlyInstallment,
      cycleInstallment,
      immediateImpact,
      totalLiquid,
      unpaidFixed,
      cycleDebtQuota,
      wantsBudget,
      wantsRemaining,
      savingsRemaining,
      cashAfterObligations,
      safeCashProtectingSavings,
      remainingAfterPurchase,
      remainingProtectingSavings,
      dailyBudgetBefore,
      dailyBudgetAfter,
      daysUntilNextPay,
      nextPayDateLabel,
      projectedDebtToIncomePct,
      nextCycleMarginAfter,
      cyclesNeeded,
      perCycleSave
    };
  }

  const CompiAffordability = {
    computeNextPayday,
    evaluatePurchase,
    at
  };

  global.CompiAffordability = CompiAffordability;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiAffordability;
  }
})(typeof window !== "undefined" ? window : globalThis);
