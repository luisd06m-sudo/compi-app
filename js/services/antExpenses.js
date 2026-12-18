/* =========================================================
   Compi! Gastos Hormigas & Suscripciones Service
   Zero-dependency analyzer adapting cleanly to biweekly
   (Nómina 1 / 2) and monthly cycles without splitting
   monthly subscriptions across payrolls.
   ========================================================= */
(function (root) {
  "use strict";

  const CURRENCY_BASE_CAP = {
    COP: 35000,
    CLP: 12000,
    ARS: 15000,
    MXN: 280,
    PEN: 45,
    BRL: 60,
    JPY: 2000,
    USD: 15,
    EUR: 15,
    GBP: 12
  };

  const FIXED_EXCLUSION_RE = /\b(arriendo|alquiler|hipoteca|renta|rent|mortgage|administracion|servicios publicos|energia|electricidad|acueducto|agua|gas natural|predial|impuesto|soat|seguro|matricula|pension|colegio|universidad|cuota|prestamo|credito|deuda|tarjeta de credito|abono deuda|nomina)\b/i;

  const SUBSCRIPTION_BRAND_RE = /\b(netflix|spotify|youtube\s*premium|youtube\s*music|disney\+?|disney\s*plus|prime\s*video|amazon\s*prime|hbo|max\b|apple\s*tv|apple\s*music|icloud|google\s*one|chatgpt|openai|claude|canva|microsoft\s*365|office\s*365|adobe|dropbox|notion|playstation|ps\s*plus|xbox|game\s*pass|nintendo|crunchyroll|paramount|vix|rappi\s*prime|rappiprime|uber\s*one|meli\+|mercado\s*libre\s*nivel|smart\s*fit|smartfit|bodytech|gimnasio|gym|plan\s*movil|plan\s*celular|postpago|pospago|internet\s*hogar|fibra|claro\s*hogar|movistar\s*hogar|tigo\s*hogar|etb|suscripcion|membresia|subscription|membership)\b/i;

  const EVERYDAY_NON_SUB_RE = /\b(mercado|supermercado|tienda|d1|ara|exito|carulla|jumbo|olimpica|oxxo|walmart|cafe|tinto|panaderia|almuerzo|comida|restaurante|domicilio|rappi|uber|didi|indrive|taxi|bus|metro|transmilenio|mio|pasaje|peaje|parqueadero|gasolina|terpel|primax|farmacia|drogueria|cruz verde|snack|agua|helado|dulce)\b/i;

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s+]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function cleanMerchantKey(rawTitle) {
    const norm = normalizeText(rawTitle)
      .replace(/\b(pago|compra|envio|transferencia|recibo|factura|mensual|mes|cuota|abono|plan)\b/g, " ")
      .replace(/\b\d{2,}\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return norm;
  }

  function formatDisplayLabel(rawTitle, fallback) {
    const clean = String(rawTitle || "").trim();
    if (clean) return clean.length > 34 ? `${clean.slice(0, 33).trim()}…` : clean;
    return String(fallback || "Gasto");
  }

  function getMovementMonthKey(m, fallbackYear) {
    const yr = Number(m && m.year) || Number(fallbackYear) || new Date().getFullYear();
    const mo = Number.isInteger(m && m.month) ? m.month : 0;
    return `${yr}-${String(mo + 1).padStart(2, "0")}`;
  }

  function getMovementTimestamp(m, fallbackYear) {
    if (m && m.date) {
      const parsed = Date.parse(m.date);
      if (!Number.isNaN(parsed)) return parsed;
    }
    const yr = Number(m && m.year) || Number(fallbackYear) || new Date().getFullYear();
    const mo = Number.isInteger(m && m.month) ? m.month : 0;
    const day = m && m.period === "q2" ? 20 : 5;
    return Date.UTC(yr, mo, day);
  }

  function matchesSelectedPeriod(m, stateObj) {
    if (!m || !stateObj) return false;
    const mYear = Number(m.year) || Number(stateObj.year);
    if (mYear !== Number(stateObj.year)) return false;
    if (m.month !== stateObj.selectedMonth) return false;
    if (stateObj.periodFrequency === "monthly") return true;
    return m.period === stateObj.period;
  }

  function getBaseCapForCurrency(currency) {
    const code = String(currency || "COP").toUpperCase();
    return CURRENCY_BASE_CAP[code] || 15;
  }

  function analyzeSubscriptions(stateObj) {
    const st = stateObj || {};
    const movements = Array.isArray(st.movements) ? st.movements : [];
    const categories = Array.isArray(st.categories) ? st.categories : [];
    const catById = new Map(categories.map((c) => [c.id, c]));
    const expenses = movements.filter((m) => m && m.type === "expense" && (Number(m.amount) || 0) > 0);

    const groups = new Map();
    for (const m of expenses) {
      const rawTitle = String(m.title || "").trim();
      const cat = catById.get(m.categoryId);
      const normTitle = normalizeText(rawTitle);
      const normCat = normalizeText(cat ? cat.name : "");
      const combined = `${normTitle} ${normCat}`.trim();

      if (!rawTitle && !cat) continue;
      if (FIXED_EXCLUSION_RE.test(normTitle) && !SUBSCRIPTION_BRAND_RE.test(normTitle)) continue;

      const isKnownBrand = SUBSCRIPTION_BRAND_RE.test(normTitle);
      const key = cleanMerchantKey(rawTitle) || normTitle;
      if (!key || key.length < 2) continue;
      if (!isKnownBrand && EVERYDAY_NON_SUB_RE.test(combined)) continue;

      if (!groups.has(key)) {
        const subFallback = st.language === "en" ? "Subscription" : (st.language === "pt" ? "Assinatura" : (st.language === "ja" ? "サブスク" : "Suscripción"));
        groups.set(key, {
          key,
          label: formatDisplayLabel(rawTitle, cat ? cat.name : subFallback),
          isKnownBrand,
          entries: []
        });
      }
      const g = groups.get(key);
      if (isKnownBrand) g.isKnownBrand = true;
      g.entries.push({
        amount: Number(m.amount) || 0,
        monthKey: getMovementMonthKey(m, st.year),
        ts: getMovementTimestamp(m, st.year),
        period: m.period || null,
        date: m.date || "",
        title: rawTitle
      });
    }

    const detected = [];
    const subKeys = new Set();

    for (const g of groups.values()) {
      g.entries.sort((a, b) => a.ts - b.ts);
      const distinctMonths = new Set(g.entries.map((e) => e.monthKey));
      const monthsCount = distinctMonths.size;
      const avgPerMonth = monthsCount > 0 ? g.entries.length / monthsCount : g.entries.length;

      let qualifies = false;
      if (g.isKnownBrand) {
        qualifies = true;
      } else if (monthsCount >= 2 && avgPerMonth <= 1.5) {
        // Check amount consistency across the last two distinct months
        const latest = g.entries[g.entries.length - 1];
        const prevEntry = [...g.entries].reverse().find((e) => e.monthKey !== latest.monthKey);
        if (prevEntry && prevEntry.amount > 0) {
          const diffRatio = Math.abs(latest.amount - prevEntry.amount) / prevEntry.amount;
          if (diffRatio <= 0.35) {
            qualifies = true;
          }
        }
      }

      if (!qualifies) continue;

      const latest = g.entries[g.entries.length - 1];
      const prevDistinct = [...g.entries].reverse().find((e) => e.monthKey !== latest.monthKey);
      let priceHikePct = 0;
      if (prevDistinct && prevDistinct.amount > 0 && latest.amount > prevDistinct.amount) {
        const pct = Math.round(((latest.amount - prevDistinct.amount) / prevDistinct.amount) * 100);
        if (pct >= 3 && pct <= 200) {
          priceHikePct = pct;
        }
      }

      subKeys.add(g.key);
      detected.push({
        key: g.key,
        label: formatDisplayLabel(latest.title || g.label, g.label),
        amount: latest.amount,
        previousAmount: prevDistinct ? prevDistinct.amount : 0,
        priceHikePct,
        monthsCount,
        lastPeriod: latest.period,
        lastDate: latest.date
      });
    }

    detected.sort((a, b) => b.amount - a.amount);
    // Keep full monthly subscription amounts (never split by 2 in biweekly mode)
    const monthlyTotal = detected.reduce((s, item) => s + item.amount, 0);
    const annualTotal = monthlyTotal * 12;
    const hikeCount = detected.filter((item) => item.priceHikePct >= 3).length;

    return {
      items: detected,
      count: detected.length,
      monthlyTotal,
      annualTotal,
      hikeCount,
      subKeys
    };
  }

  function analyzeAntExpenses(stateObj, subscriptionKeys) {
    const st = stateObj || {};
    const isBiweekly = st.periodFrequency !== "monthly";
    const movements = Array.isArray(st.movements) ? st.movements : [];
    const categories = Array.isArray(st.categories) ? st.categories : [];
    const catById = new Map(categories.map((c) => [c.id, c]));
    const subKeys = subscriptionKeys instanceof Set ? subscriptionKeys : new Set();

    const periodMovs = movements.filter((m) => matchesSelectedPeriod(m, st));
    const periodIncome = periodMovs
      .filter((m) => m.type === "income")
      .reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const periodExpenses = periodMovs
      .filter((m) => m.type === "expense")
      .reduce((s, m) => s + (Number(m.amount) || 0), 0);

    const baseCap = getBaseCapForCurrency(st.currency);
    let threshold = baseCap;
    if (periodIncome > 0) {
      const pctCap = Math.round(periodIncome * (isBiweekly ? 0.035 : 0.02));
      threshold = Math.min(Math.round(baseCap * 1.5), Math.max(Math.round(baseCap * 0.4), pctCap));
    }

    const antEntries = [];
    const grouped = new Map();

    for (const m of periodMovs) {
      if (!m || m.type !== "expense") continue;
      if (m.isDebtPayment || m.isCardPayment) continue;
      const amt = Number(m.amount) || 0;
      if (amt <= 0 || amt > threshold) continue;

      const cat = catById.get(m.categoryId);
      if (cat && (cat.isFixed || cat.bucket === "necesidades")) continue;

      const rawTitle = String(m.title || "").trim();
      const normTitle = normalizeText(rawTitle);
      const normCat = normalizeText(cat ? cat.name : "");
      if (FIXED_EXCLUSION_RE.test(normTitle) || FIXED_EXCLUSION_RE.test(normCat)) continue;

      const merchantKey = cleanMerchantKey(rawTitle) || normTitle;
      if (merchantKey && subKeys.has(merchantKey)) continue;
      if (SUBSCRIPTION_BRAND_RE.test(normTitle)) continue;

      const groupKey = merchantKey || normCat || "otros";
      const smallFallback = st.language === "en" ? "Small expense" : (st.language === "pt" ? "Gasto pequeno" : (st.language === "ja" ? "少額支出" : "Gasto pequeño"));
      const label = formatDisplayLabel(rawTitle, cat ? cat.name : smallFallback);

      antEntries.push({ id: m.id, label, amount: amt, date: m.date || "" });

      if (!grouped.has(groupKey)) {
        grouped.set(groupKey, { key: groupKey, label, count: 0, total: 0 });
      }
      const g = grouped.get(groupKey);
      g.count += 1;
      g.total += amt;
    }

    const cycleTotal = antEntries.reduce((s, e) => s + e.amount, 0);
    const count = antEntries.length;
    const monthlyProjection = isBiweekly ? cycleTotal * 2 : cycleTotal;
    const annualProjection = isBiweekly ? cycleTotal * 24 : cycleTotal * 12;
    const incomeSharePct = periodIncome > 0 ? Math.round((cycleTotal / periodIncome) * 100) : 0;
    const expenseSharePct = periodExpenses > 0 ? Math.round((cycleTotal / periodExpenses) * 100) : 0;

    const topItems = [...grouped.values()]
      .sort((a, b) => (b.total - a.total) || (b.count - a.count))
      .slice(0, 3);

    const shouldShowSummaryAlert = count >= 3 && (
      incomeSharePct >= 8 ||
      (periodIncome === 0 && expenseSharePct >= 18) ||
      count >= 5
    );
    const alertLevel = (incomeSharePct >= 14 || count >= 7) ? "warn" : "info";

    return {
      isBiweekly,
      threshold,
      count,
      cycleTotal,
      monthlyProjection,
      annualProjection,
      incomeSharePct,
      expenseSharePct,
      topItems,
      shouldShowSummaryAlert,
      alertLevel
    };
  }

  function analyzeAll(stateObj) {
    const subscriptions = analyzeSubscriptions(stateObj);
    const ant = analyzeAntExpenses(stateObj, subscriptions.subKeys);
    return {
      isBiweekly: ant.isBiweekly,
      ant,
      subscriptions,
      hasAny: ant.count > 0 || subscriptions.count > 0
    };
  }

  const api = {
    getBaseCapForCurrency,
    analyzeSubscriptions,
    analyzeAntExpenses,
    analyzeAll
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.CompiAntExpenses = api;
})(typeof window !== "undefined" ? window : globalThis);
