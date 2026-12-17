/* =========================================================
   Compi! v3.0 Insights & Financial Intelligence Service
   Zero-dependency calculations for:
   - Saldo libre (real free balance + daily safe budget)
   - Month-over-month spending comparison
   - Debt payoff simulator (Snowball / Cashflow-Avalanche)
   - Credit card cutoff traffic-light advisor
   - Monthly Wrapped summary metrics
   ========================================================= */
(function (root) {
  "use strict";

  function getFixedKey(st) {
    return st.periodFrequency === "monthly"
      ? `${st.year}-${st.selectedMonth}-monthly`
      : `${st.year}-${st.selectedMonth}-${st.period || "q1"}`;
  }

  function matchesPeriod(m, st) {
    if (!m || !st) return false;
    const yr = Number(m.year) || Number(st.year);
    if (yr !== Number(st.year) || m.month !== st.selectedMonth) return false;
    if (st.periodFrequency === "monthly") return true;
    return m.period === st.period;
  }

  function getDaysUntilNextPayday(st, now = new Date()) {
    const today = now.getDate();
    const daysInCurrentMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    if (st.periodFrequency === "monthly") {
      const startDay = Math.min(28, Math.max(1, Number(st.monthlyStartDay) || 1));
      if (today < startDay) return Math.max(1, startDay - today);
      return Math.max(1, (daysInCurrentMonth - today) + startDay);
    }
    const p1 = Math.min(28, Math.max(1, Number(st.payday1) || 15));
    const p2 = Math.min(daysInCurrentMonth, Math.max(p1 + 1, Number(st.payday2) || 30));
    if (today < p1) return Math.max(1, p1 - today);
    if (today < p2) return Math.max(1, p2 - today);
    return Math.max(1, (daysInCurrentMonth - today) + p1);
  }

  function isSavingsAccount(a) {
    if (!a) return false;
    if (a.isSavings === true) return true;
    const tp = String(a.type || "").toLowerCase().trim();
    return tp === "ahorro" || tp === "ahorros" || tp === "dúo" || tp === "duo" || tp === "ahorro dúo" || tp === "ahorro duo" || tp === "savings";
  }

  function isCategoryActiveInCycle(cat, st) {
    if (!cat) return false;
    if (st.periodFrequency !== "monthly") {
      const scope = cat.payrollScope || "both";
      const curPeriod = st.period === "q2" ? "q2" : "q1";
      if (scope !== "both" && scope !== curPeriod) return false;
    }
    if (cat.repeatNextMonths === false && Number.isInteger(cat.createdYear) && Number.isInteger(cat.createdMonth)) {
      return cat.createdYear === Number(st.year) && cat.createdMonth === Number(st.selectedMonth);
    }
    return true;
  }

  function getCardPurchaseDebtIds(movements) {
    return new Set((movements || []).filter((m) => m && m.isCardPurchase && m.debtId).map((m) => m.debtId));
  }

  function computeSaldoLibre(stateObj, now = new Date()) {
    const st = stateObj || {};
    const movements = Array.isArray(st.movements) ? st.movements : [];
    const accounts = Array.isArray(st.accounts) ? st.accounts : [];
    const categories = Array.isArray(st.categories) ? st.categories : [];
    const debts = Array.isArray(st.debts) ? st.debts : [];
    const cardPurchaseDebtIds = getCardPurchaseDebtIds(movements);
    const isDupCardPay = (m) => Boolean(m && m.isCardPayment && m.debtId && cardPurchaseDebtIds.has(m.debtId));

    const periodMovs = movements.filter((m) => matchesPeriod(m, st));
    const income = periodMovs.filter((m) => m.type === "income").reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const expense = periodMovs.filter((m) => m.type === "expense" && !isDupCardPay(m)).reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const saved = periodMovs.filter((m) => m.type === "saving").reduce((s, m) => s + (Number(m.amount) || 0), 0);

    const rollKey = st.periodFrequency === "monthly"
      ? `${st.year}-${st.selectedMonth}-monthly`
      : `${st.year}-${st.selectedMonth}-${st.period || "q1"}`;
    const appliedRollover = (st.rollovers && Number(st.rollovers[rollKey])) || 0;

    const opAccounts = accounts.filter((a) => !isSavingsAccount(a));
    const totalAccountsBal = opAccounts.reduce((s, a) => s + (Number(a.balance) || 0), 0);
    const availableTotal = accounts.length > 0
      ? totalAccountsBal
      : Math.max(0, income + appliedRollover - expense - saved);

    const commitments = [];
    const fixedKey = getFixedKey(st);
    const fixedNamesNorm = new Set();

    // 1. Unpaid active fixed categories in current cycle
    for (const cat of categories) {
      if (!cat || !cat.isFixed || cat.bucket === "ahorros") continue;
      if (!isCategoryActiveInCycle(cat, st)) continue;
      if (cat.paidMonths && cat.paidMonths[fixedKey]) continue;
      const alreadySpent = periodMovs
        .filter((m) => m.type === "expense" && m.categoryId === cat.id)
        .reduce((s, m) => s + (Number(m.amount) || 0), 0);
      const remaining = Math.max(0, (Number(cat.budget) || 0) - alreadySpent);
      if (remaining > 0) {
        fixedNamesNorm.add(String(cat.name || "").toLowerCase().trim());
        commitments.push({
          kind: "fixed",
          name: cat.name || "Fijo",
          amount: remaining
        });
      }
    }

    // 2. Active unpaid debt quotas for the selected month/year
    const curYr = Number(st.year) || now.getFullYear();
    for (const d of debts) {
      if (!d || d.debtType === "lent") continue;
      const bal = Number(d.balance) || 0;
      if (bal <= 0) continue;
      const paidThisMonth = Array.isArray(d.paidHistory)
        ? d.paidHistory.some((h) => h && h.month === st.selectedMonth && (h.year === undefined || Number(h.year) === curYr) && (Number(h.amount) || 0) > 0)
        : false;
      if (paidThisMonth) continue;
      const quota = Math.min(bal, Number(d.quota) || bal);
      if (quota > 0) {
        commitments.push({
          kind: "debt",
          name: d.name || "Deuda",
          amount: quota,
          dueDay: d.dueDay || null
        });
      }
    }

    // 3. Detected recurring subscriptions not yet charged this month
    if (root.CompiAntExpenses && typeof root.CompiAntExpenses.analyzeSubscriptions === "function") {
      const subReport = root.CompiAntExpenses.analyzeSubscriptions(st);
      const curMonthKey = `${st.year}-${String((Number(st.selectedMonth) || 0) + 1).padStart(2, "0")}`;
      for (const sub of (subReport.items || [])) {
        const subNorm = String(sub.label || "").toLowerCase().trim();
        if (fixedNamesNorm.has(subNorm)) continue;
        const alreadyChargedThisMonth = movements.some((m) => {
          if (!m || m.type !== "expense") return false;
          const mk = `${Number(m.year) || Number(st.year)}-${String((Number(m.month) || 0) + 1).padStart(2, "0")}`;
          return mk === curMonthKey && String(m.title || "").toLowerCase().includes(sub.key);
        });
        if (!alreadyChargedThisMonth && sub.amount > 0) {
          commitments.push({
            kind: "subscription",
            name: sub.label,
            amount: sub.amount
          });
        }
      }
    }

    commitments.sort((a, b) => b.amount - a.amount);
    const committedTotal = commitments.reduce((s, c) => s + c.amount, 0);
    const saldoLibre = availableTotal - committedTotal;
    const daysUntilNextPayday = getDaysUntilNextPayday(st, now);
    const dailySafeBudget = saldoLibre > 0 ? Math.floor(saldoLibre / daysUntilNextPayday) : 0;

    return {
      availableTotal,
      committedTotal,
      saldoLibre,
      dailySafeBudget,
      daysUntilNextPayday,
      commitments
    };
  }

  function computeMonthComparison(stateObj) {
    const st = stateObj || {};
    const movements = Array.isArray(st.movements) ? st.movements : [];
    const categories = Array.isArray(st.categories) ? st.categories : [];
    const catById = new Map(categories.map((c) => [c.id, c]));
    const cardPurchaseDebtIds = getCardPurchaseDebtIds(movements);
    const isDupCardPay = (m) => Boolean(m && m.isCardPayment && m.debtId && cardPurchaseDebtIds.has(m.debtId));

    const curYr = Number(st.year) || new Date().getFullYear();
    const curMo = Number.isInteger(st.selectedMonth) ? st.selectedMonth : new Date().getMonth();
    const prevYr = curMo === 0 ? curYr - 1 : curYr;
    const prevMo = curMo === 0 ? 11 : curMo - 1;

    const curExp = movements.filter((m) => m && m.type === "expense" && !isDupCardPay(m) && (Number(m.year) || curYr) === curYr && m.month === curMo);
    const prevExp = movements.filter((m) => m && m.type === "expense" && !isDupCardPay(m) && (Number(m.year) || curYr) === prevYr && m.month === prevMo);

    const currentTotal = curExp.reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const prevTotal = prevExp.reduce((s, m) => s + (Number(m.amount) || 0), 0);
    if (prevTotal <= 0 || currentTotal <= 0) {
      return { hasPrev: false, currentTotal, prevTotal, totalDeltaPct: 0, bestSavingCategory: null, topIncreaseCategory: null };
    }

    const totalDeltaPct = Math.round(((currentTotal - prevTotal) / prevTotal) * 100);

    const curByCat = new Map();
    const prevByCat = new Map();
    for (const m of curExp) {
      const cat = catById.get(m.categoryId);
      const name = cat ? cat.name : (m.title || "Otros");
      curByCat.set(name, (curByCat.get(name) || 0) + (Number(m.amount) || 0));
    }
    for (const m of prevExp) {
      const cat = catById.get(m.categoryId);
      const name = cat ? cat.name : (m.title || "Otros");
      prevByCat.set(name, (prevByCat.get(name) || 0) + (Number(m.amount) || 0));
    }

    let bestSavingCategory = null;
    let topIncreaseCategory = null;
    for (const [name, pVal] of prevByCat.entries()) {
      if (pVal <= 0) continue;
      const cVal = curByCat.get(name) || 0;
      const diff = cVal - pVal;
      const pct = Math.round((diff / pVal) * 100);
      if (diff < 0 && (!bestSavingCategory || Math.abs(diff) > bestSavingCategory.savedAmount)) {
        bestSavingCategory = { name, savedAmount: Math.abs(diff), pct: Math.abs(pct) };
      }
      if (diff > 0 && (!topIncreaseCategory || diff > topIncreaseCategory.extraAmount)) {
        topIncreaseCategory = { name, extraAmount: diff, pct };
      }
    }

    return {
      hasPrev: true,
      currentTotal,
      prevTotal,
      totalDeltaPct,
      bestSavingCategory,
      topIncreaseCategory
    };
  }

  function simulateMonths(debtsList, extraMonthly, strategy) {
    const items = debtsList
      .filter((d) => (Number(d.balance) || 0) > 0)
      .map((d) => ({
        id: d.id,
        name: d.name,
        balance: Number(d.balance) || 0,
        quota: Math.max(1, Number(d.quota) || Math.round((Number(d.balance) || 0) / Math.max(1, Number(d.installments) || 1)) || 1)
      }));
    if (!items.length) return { months: 0, order: [] };

    const sortFn = strategy === "avalanche"
      ? (a, b) => (b.quota - a.quota) || (a.balance - b.balance)
      : (a, b) => (a.balance - b.balance) || (b.quota - a.quota);

    const orderedNames = [...items].sort(sortFn).map((x) => ({ id: x.id, name: x.name, balance: x.balance, quota: x.quota }));
    const totalBaseBudget = items.reduce((s, d) => s + d.quota, 0) + Math.max(0, Number(extraMonthly) || 0);

    let months = 0;
    const maxMonths = 120;
    while (months < maxMonths && items.some((d) => d.balance > 0.5)) {
      months += 1;
      let pool = totalBaseBudget;
      // Pay minimum quotas first
      for (const d of items) {
        if (d.balance <= 0) continue;
        const pay = Math.min(d.balance, d.quota, pool);
        d.balance -= pay;
        pool -= pay;
      }
      // Snowball / Avalanche leftover pool onto highest-priority active debt
      if (pool > 0) {
        const active = items.filter((d) => d.balance > 0.5).sort(sortFn);
        for (const d of active) {
          if (pool <= 0) break;
          const extra = Math.min(d.balance, pool);
          d.balance -= extra;
          pool -= extra;
        }
      }
    }
    return { months, order: orderedNames };
  }

  function computeDebtPayoffPlan(stateObj, extraMonthly = 0, strategy = "snowball") {
    const debts = Array.isArray(stateObj && stateObj.debts)
      ? stateObj.debts.filter((d) => d && d.debtType !== "lent" && (Number(d.balance) || 0) > 0)
      : [];
    if (!debts.length) {
      return { hasDebts: false, count: 0, baseMonths: 0, newMonths: 0, monthsSaved: 0, priorityDebt: null, order: [] };
    }
    const base = simulateMonths(debts, 0, strategy);
    const boosted = simulateMonths(debts, Math.max(0, Number(extraMonthly) || 0), strategy);
    return {
      hasDebts: true,
      count: debts.length,
      baseMonths: base.months,
      newMonths: boosted.months,
      monthsSaved: Math.max(0, base.months - boosted.months),
      priorityDebt: boosted.order[0] || null,
      order: boosted.order
    };
  }

  function evaluateCardCutoff(cardDebt, now = new Date()) {
    if (!cardDebt || cardDebt.debtType !== "card") return null;
    const cutDay = Math.min(31, Math.max(1, Number(cardDebt.cutDay) || 20));
    const today = now.getDate();
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const effCut = Math.min(cutDay, daysInMonth);

    let daysSinceCut;
    let daysUntilCut;
    if (today >= effCut) {
      daysSinceCut = today - effCut;
      daysUntilCut = (daysInMonth - today) + effCut;
    } else {
      const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      daysSinceCut = (prevMonthDays - Math.min(cutDay, prevMonthDays)) + today;
      daysUntilCut = effCut - today;
    }

    if (daysSinceCut >= 1 && daysSinceCut <= 7) {
      return { status: "good", daysUntilCut, daysSinceCut, cutDay: effCut };
    }
    if (daysUntilCut >= 0 && daysUntilCut <= 4) {
      return { status: "wait", daysUntilCut: Math.max(1, daysUntilCut), daysSinceCut, cutDay: effCut };
    }
    return { status: "ok", daysUntilCut, daysSinceCut, cutDay: effCut };
  }

  function computeMonthlyWrapped(stateObj) {
    const st = stateObj || {};
    const movements = Array.isArray(st.movements) ? st.movements : [];
    const curYr = Number(st.year) || new Date().getFullYear();
    const curMo = Number.isInteger(st.selectedMonth) ? st.selectedMonth : new Date().getMonth();
    const monthMovs = movements.filter((m) => m && (Number(m.year) || curYr) === curYr && m.month === curMo);

    const cardPurchaseDebtIds = getCardPurchaseDebtIds(movements);
    const isDupCardPay = (m) => Boolean(m && m.isCardPayment && m.debtId && cardPurchaseDebtIds.has(m.debtId));
    const income = monthMovs.filter((m) => m.type === "income").reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const expense = monthMovs.filter((m) => m.type === "expense" && !isDupCardPay(m)).reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const saved = monthMovs.filter((m) => m.type === "saving").reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const savingsRate = income > 0 ? Math.round((saved / income) * 100) : 0;

    let score = 70;
    if (income > 0) {
      const savScore = Math.min(40, Math.round((savingsRate / Math.max(1, Number(st.splitSavings) || 20)) * 40));
      const marginRatio = Math.max(0, (income - expense) / income);
      const marginScore = Math.min(40, Math.round(marginRatio * 80));
      const streakScore = Math.min(20, (Array.isArray(st.streakDays) ? st.streakDays.length : 0) * 2);
      score = Math.min(100, Math.max(15, savScore + marginScore + streakScore));
    }

    const comparison = computeMonthComparison(st);
    const streakTotal = Array.isArray(st.streakDays) ? new Set(st.streakDays).size : 0;

    return {
      income,
      expense,
      saved,
      savingsRate,
      score,
      streakTotal,
      movementsCount: monthMovs.length,
      comparison
    };
  }

  const api = {
    getDaysUntilNextPayday,
    computeSaldoLibre,
    computeMonthComparison,
    computeDebtPayoffPlan,
    evaluateCardCutoff,
    computeMonthlyWrapped
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.CompiInsightsV3 = api;
})(typeof window !== "undefined" ? window : globalThis);
