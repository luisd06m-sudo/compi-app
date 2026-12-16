/* Compi! v3.1 Planning & Organization Engine
 * Pure, testable calculations for:
 *  1) Upcoming unpaid fixed bills & recurring subscriptions (1-tap pay)
 *  2) Monthly Financial Calendar & "Heavy Days" cluster detector
 *  3) Personal Savings Pockets milestones & biweekly/monthly pace plan
 *  4) Trip/Project Hashtags (#Vacaciones, #Navidad, #Casa) inline parsing & summaries
 */
(function (global) {
  "use strict";

  function norm(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function clampDay(year, month, day) {
    const maxDay = new Date(year, month + 1, 0).getDate();
    return Math.max(1, Math.min(maxDay, Math.round(Number(day) || 1)));
  }

  /* =========================================================
     1. Project / Trip Hashtag Parsing & Aggregation
     ========================================================= */
  function normalizeTagLabel(raw) {
    const cleaned = String(raw || "")
      .replace(/^#+/, "")
      .replace(/[^\p{L}\p{N}_\- ]/gu, "")
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 28);
    return cleaned;
  }

  function normalizeTagKey(raw) {
    return norm(normalizeTagLabel(raw)).replace(/\s+/g, "-");
  }

  function extractInlineTag(text) {
    const str = String(text || "");
    const match = str.match(/(?:^|\s)#([\p{L}\p{N}_-]{2,28})/u);
    if (!match) return { tag: "", cleanedText: str.trim() };
    const tag = normalizeTagLabel(match[1]);
    const cleanedText = str.replace(match[0], " ").replace(/\s+/g, " ").trim();
    return { tag, cleanedText };
  }

  function buildTagSummaries(stateObj = {}) {
    const movs = Array.isArray(stateObj.movements) ? stateObj.movements : [];
    const budgets = (stateObj.tagBudgets && typeof stateObj.tagBudgets === "object") ? stateObj.tagBudgets : {};
    const map = new Map();

    for (const m of movs) {
      if (!m || m.type === "transfer") continue;
      const label = normalizeTagLabel(m.tag || "");
      if (!label) continue;
      const key = normalizeTagKey(label);
      if (!key) continue;
      if (!map.has(key)) {
        map.set(key, {
          key,
          label,
          totalSpent: 0,
          totalSaved: 0,
          count: 0,
          budget: Math.max(0, Number(budgets[key]) || 0),
          lastTs: 0
        });
      }
      const entry = map.get(key);
      const amt = Math.max(0, Number(m.amount) || 0);
      if (m.type === "expense") entry.totalSpent += amt;
      else if (m.type === "saving") entry.totalSaved += amt;
      entry.count += 1;
      const ts = new Date(Number(m.year) || 2026, Number(m.month) || 0, Number(m.day) || 1).getTime();
      if (ts > entry.lastTs) entry.lastTs = ts;
    }

    // Also include tags that only have a budget configured
    for (const [key, bVal] of Object.entries(budgets)) {
      const num = Math.max(0, Number(bVal) || 0);
      if (num > 0 && !map.has(key)) {
        map.set(key, {
          key,
          label: key.charAt(0).toUpperCase() + key.slice(1),
          totalSpent: 0,
          totalSaved: 0,
          count: 0,
          budget: num,
          lastTs: 0
        });
      }
    }

    return [...map.values()]
      .map((item) => {
        const total = item.totalSpent + item.totalSaved;
        const pct = item.budget > 0 ? Math.min(100, Math.round((total / item.budget) * 100)) : 0;
        return {
          ...item,
          total,
          pct,
          overBudget: item.budget > 0 && total > item.budget
        };
      })
      .sort((a, b) => (b.total - a.total) || (b.lastTs - a.lastTs));
  }

  /* =========================================================
     2. Upcoming Unpaid Fixed Bills & Recurring Subscriptions
     ========================================================= */
  function computeUpcomingBills(stateObj = {}, nowDate = new Date()) {
    const year = Number(stateObj.year) || nowDate.getFullYear();
    const month = stateObj.selectedMonth !== undefined ? Number(stateObj.selectedMonth) : nowDate.getMonth();
    const period = stateObj.period || "q1";
    const isMonthly = stateObj.periodFrequency === "monthly";
    const mKey = isMonthly ? `${year}-${month}-monthly` : `${year}-${month}-${period}`;
    const todayDay = (nowDate.getFullYear() === year && nowDate.getMonth() === month)
      ? nowDate.getDate()
      : 1;

    const cats = Array.isArray(stateObj.categories) ? stateObj.categories : [];
    const movs = Array.isArray(stateObj.movements) ? stateObj.movements : [];
    const monthMovs = movs.filter((m) =>
      m && m.type === "expense" &&
      (Number(m.year) || year) === year &&
      Number(m.month) === month
    );

    const items = [];
    const coveredTitles = new Set();

    // A. Unpaid fixed categories
    for (const c of cats) {
      if (!c || !c.isFixed) continue;
      const scope = (!isMonthly && (c.payrollScope === "q1" || c.payrollScope === "q2")) ? c.payrollScope : "both";
      if (!isMonthly && scope !== "both" && scope !== period) continue;
      if (c.repeatNextMonths === false && c.createdYear !== undefined && c.createdMonth !== undefined) {
        const curIdx = year * 12 + month;
        const origIdx = Number(c.createdYear) * 12 + Number(c.createdMonth);
        if (curIdx > origIdx) continue;
        if (!isMonthly && scope === "both" && c.createdPeriod && curIdx === origIdx && period !== c.createdPeriod) continue;
      }
      const amt = Math.max(0, Number(c.budget) || 0);
      if (amt <= 0) continue;
      const paidMap = c.paidMonths || {};
      if (paidMap[mKey]) {
        coveredTitles.add(norm(c.name));
        continue;
      }
      // Also check if already logged in this cycle/month directly
      const alreadyLogged = monthMovs.some((m) => m.categoryId === c.id && (isMonthly || m.period === period));
      if (alreadyLogged) {
        coveredTitles.add(norm(c.name));
        continue;
      }

      const dueDay = clampDay(year, month, c.dueDay || 1);
      const diff = dueDay - todayDay;
      let status = "upcoming";
      if (diff < 0) status = "overdue";
      else if (diff === 0) status = "today";
      else if (diff <= 5) status = "soon";

      coveredTitles.add(norm(c.name));
      items.push({
        id: `fix_${c.id}`,
        kind: "fixed",
        catId: c.id,
        categoryId: c.id,
        name: c.name,
        amount: amt,
        dueDay,
        daysDelta: diff,
        status,
        bucket: c.bucket || "necesidades"
      });
    }

    // B. Detected recurring subscriptions not yet paid this month
    const antEngine = global.CompiAntExpenses || (typeof require === "function" ? require("./antExpenses.js") : null);
    if (antEngine && typeof antEngine.analyzeAntExpensesAndSubscriptions === "function") {
      try {
        const analysis = antEngine.analyzeAntExpensesAndSubscriptions(stateObj, nowDate);
        const subs = Array.isArray(analysis && analysis.subscriptions) ? analysis.subscriptions : [];
        for (const sub of subs) {
          const subNorm = norm(sub.name);
          if (!subNorm || coveredTitles.has(subNorm)) continue;
          const alreadyPaidThisMonth = monthMovs.some((m) => norm(m.title) === subNorm);
          if (alreadyPaidThisMonth) continue;
          const lastMatch = movs.find((m) => m && m.type === "expense" && norm(m.title) === subNorm);
          const dueDay = clampDay(year, month, (lastMatch && lastMatch.day) || 1);
          const diff = dueDay - todayDay;
          let status = "upcoming";
          if (diff < 0) status = "overdue";
          else if (diff === 0) status = "today";
          else if (diff <= 5) status = "soon";

          items.push({
            id: `sub_${subNorm.replace(/\s+/g, "_")}`,
            kind: "subscription",
            catId: "",
            categoryId: (lastMatch && lastMatch.categoryId) || "",
            name: sub.name,
            amount: Math.max(0, Math.round(Number(sub.avgAmount) || 0)),
            dueDay,
            daysDelta: diff,
            status,
            bucket: "deseos"
          });
        }
      } catch (_) {}
    }

    const order = { overdue: 0, today: 1, soon: 2, upcoming: 3 };
    items.sort((a, b) => (order[a.status] - order[b.status]) || (a.dueDay - b.dueDay));
    return items;
  }

  /* =========================================================
     3. Monthly Financial Calendar & "Heavy Days" Detector
     ========================================================= */
  function buildFinancialCalendar(stateObj = {}, year = null, month = null) {
    const now = new Date();
    const y = year !== null ? Number(year) : (Number(stateObj.year) || now.getFullYear());
    const m = month !== null ? Number(month) : (stateObj.selectedMonth !== undefined ? Number(stateObj.selectedMonth) : now.getMonth());
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const firstWeekdayMon0 = (new Date(y, m, 1).getDay() + 6) % 7; // Mon=0..Sun=6

    const days = [];
    for (let d = 1; d <= daysInMonth; d++) {
      days.push({
        day: d,
        events: [],
        inflowTotal: 0,
        outflowTotal: 0,
        hasPayday: false,
        hasBill: false,
        hasDebt: false,
        hasLogged: false
      });
    }

    const addEv = (dayNum, ev) => {
      const idx = clampDay(y, m, dayNum) - 1;
      const cell = days[idx];
      if (!cell) return;
      cell.events.push(ev);
      if (ev.kind === "payday") cell.hasPayday = true;
      else if (ev.kind === "fixed" || ev.kind === "subscription") {
        cell.hasBill = true;
        cell.outflowTotal += Math.max(0, Number(ev.amount) || 0);
      } else if (ev.kind === "debt_due") {
        cell.hasDebt = true;
        cell.outflowTotal += Math.max(0, Number(ev.amount) || 0);
      } else if (ev.kind === "debt_cut") {
        cell.hasDebt = true;
      } else if (ev.kind === "movement") {
        cell.hasLogged = true;
        if (ev.movType === "income") cell.inflowTotal += Math.max(0, Number(ev.amount) || 0);
      }
    };

    // 1. Paydays
    const isMonthly = stateObj.periodFrequency === "monthly";
    const p1 = clampDay(y, m, stateObj.payday1 || 15);
    addEv(p1, { kind: "payday", titleKey: isMonthly ? "cal_payday_monthly" : "cal_payday_1", amount: 0 });
    if (!isMonthly) {
      const p2 = clampDay(y, m, stateObj.payday2 || 30);
      if (p2 !== p1) {
        addEv(p2, { kind: "payday", titleKey: "cal_payday_2", amount: 0 });
      }
    }

    // 2. Fixed bills
    const cats = Array.isArray(stateObj.categories) ? stateObj.categories : [];
    const mKeyM = `${y}-${m}-monthly`;
    const mKeyQ1 = `${y}-${m}-q1`;
    const mKeyQ2 = `${y}-${m}-q2`;
    for (const c of cats) {
      if (!c || !c.isFixed) continue;
      if (c.repeatNextMonths === false && c.createdYear !== undefined && c.createdMonth !== undefined) {
        if ((y * 12 + m) > (Number(c.createdYear) * 12 + Number(c.createdMonth))) continue;
      }
      const amt = Math.max(0, Number(c.budget) || 0);
      if (amt <= 0) continue;
      const paidMap = c.paidMonths || {};
      const isPaid = Boolean(paidMap[mKeyM] || paidMap[mKeyQ1] || paidMap[mKeyQ2]);
      addEv(c.dueDay || 1, {
        kind: "fixed",
        catId: c.id,
        title: c.name,
        amount: amt,
        paid: isPaid
      });
    }

    // 3. Debts (due dates & card cutoffs)
    const debts = Array.isArray(stateObj.debts) ? stateObj.debts : [];
    for (const d of debts) {
      if (!d || d.debtType === "lent") continue;
      const bal = Math.max(0, Number(d.balance) || 0);
      if (bal <= 0) continue;
      const quota = Math.max(0, Number(d.quota) || bal);
      if (d.dueDay) {
        addEv(d.dueDay, {
          kind: "debt_due",
          debtId: d.id,
          title: d.name,
          amount: quota
        });
      }
      if (d.cutDay && d.debtType === "card") {
        addEv(d.cutDay, {
          kind: "debt_cut",
          debtId: d.id,
          title: d.name,
          amount: 0
        });
      }
    }

    // 4. Logged movements in this month
    const movs = Array.isArray(stateObj.movements) ? stateObj.movements : [];
    for (const mov of movs) {
      if (!mov) continue;
      if ((Number(mov.year) || y) !== y || Number(mov.month) !== m) continue;
      addEv(mov.day || 1, {
        kind: "movement",
        movId: mov.id,
        movType: mov.type,
        title: mov.title,
        amount: Math.max(0, Number(mov.amount) || 0),
        tag: mov.tag || ""
      });
    }

    // 5. Detect heaviest 5-day commitment cluster ("Días pesados")
    let heavyCluster = null;
    for (let start = 0; start < days.length; start++) {
      const end = Math.min(days.length - 1, start + 4);
      let sum = 0;
      let count = 0;
      let firstDay = 0;
      let lastDay = 0;
      for (let i = start; i <= end; i++) {
        const unpaidOut = days[i].events
          .filter((e) => (e.kind === "fixed" && !e.paid) || e.kind === "debt_due")
          .reduce((s, e) => s + (Number(e.amount) || 0), 0);
        const unpaidCount = days[i].events.filter((e) => (e.kind === "fixed" && !e.paid) || e.kind === "debt_due").length;
        if (unpaidCount > 0) {
          sum += unpaidOut;
          count += unpaidCount;
          if (!firstDay) firstDay = days[i].day;
          lastDay = days[i].day;
        }
      }
      if (count >= 2 && sum > 0) {
        if (!heavyCluster || sum > heavyCluster.total || (sum === heavyCluster.total && count > heavyCluster.count)) {
          heavyCluster = {
            startDay: firstDay,
            endDay: lastDay,
            count,
            total: Math.round(sum)
          };
        }
      }
    }

    const totalAccountsBal = (stateObj.accounts || []).reduce((s, a) => s + Math.max(0, Number(a.balance) || 0), 0);
    if (heavyCluster) {
      heavyCluster.exceedsBalance = totalAccountsBal > 0 && heavyCluster.total > totalAccountsBal;
      heavyCluster.shortfall = Math.max(0, heavyCluster.total - totalAccountsBal);
    }

    const totalScheduledOutflows = days.reduce((s, d) => s + d.outflowTotal, 0);

    return {
      year: y,
      month: m,
      daysInMonth,
      firstWeekdayMon0,
      days,
      heavyCluster,
      totalScheduledOutflows
    };
  }

  /* =========================================================
     4. Personal Savings Pocket Milestones & Quota Calculator
     ========================================================= */
  function computePocketPlan(pocket = {}, periodFrequency = "biweekly", nowDate = new Date()) {
    const target = Math.max(0, Number(pocket.target) || 0);
    const saved = Math.max(0, Number(pocket.saved) || 0);
    const remaining = Math.max(0, target - saved);
    const pct = target > 0 ? Math.min(100, Math.round((saved / target) * 100)) : (saved > 0 ? 100 : 0);
    const completed = target > 0 && saved >= target;

    const milestones = [25, 50, 75, 100].map((m) => ({
      pct: m,
      reached: target > 0 && pct >= m
    }));

    let daysLeft = 0;
    let cyclesLeft = 0;
    let perCycle = 0;
    const isMonthly = periodFrequency === "monthly";

    if (remaining > 0 && pocket.targetDate) {
      const dueTs = Date.parse(`${pocket.targetDate}T12:00:00`);
      if (!Number.isNaN(dueTs)) {
        daysLeft = Math.max(1, Math.ceil((dueTs - nowDate.getTime()) / 86400000));
        cyclesLeft = isMonthly
          ? Math.max(1, Math.ceil(daysLeft / 30))
          : Math.max(1, Math.ceil(daysLeft / 15));
        perCycle = Math.ceil(remaining / cyclesLeft);
      }
    }

    return {
      target,
      saved,
      remaining,
      pct,
      completed,
      milestones,
      daysLeft,
      cyclesLeft,
      perCycle,
      isMonthly
    };
  }

  const CompiPlanningV31 = {
    normalizeTagLabel,
    normalizeTagKey,
    extractInlineTag,
    buildTagSummaries,
    computeUpcomingBills,
    buildFinancialCalendar,
    computePocketPlan
  };

  global.CompiPlanningV31 = CompiPlanningV31;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiPlanningV31;
  }
})(typeof window !== "undefined" ? window : globalThis);
