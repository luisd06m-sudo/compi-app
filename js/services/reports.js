/**
 * Compi! Financial Reports Engine (Zero-Dependency)
 * - Supports Weekly, Biweekly, Monthly, and Annual financial reports
 * - Generates personalized, data-driven recommendations in es / en / pt / ja
 * - Builds print-ready executive HTML reports with vector SVG charts (PDF)
 * - Generates genuine multi-sheet OpenXML (.xlsx) workbooks compatible with Excel & Google Sheets
 */
(function (global) {
  "use strict";

  const REPORT_I18N = {
    es: {
      brand_sub: "Reporte Financiero Personal · Método 50/30/20",
      period_weekly: "Reporte Semanal",
      period_biweekly: "Reporte Quincenal",
      period_monthly: "Reporte Mensual",
      period_annual: "Reporte Anual",
      q1_label: "Quincena 1",
      q2_label: "Quincena 2",
      last_7_days: "Últimos 7 días",
      generated_on: "Generado el",
      prepared_for: "Titular",
      health_score: "Salud financiera",
      grade_excellent: "Excelente",
      grade_good: "Saludable",
      grade_adjust: "En ajuste",
      grade_alert: "Atención",
      kpi_income: "Ingresos",
      kpi_expense: "Gastos",
      kpi_saving: "Ahorro",
      kpi_net: "Balance neto",
      savings_rate: "Tasa de ahorro",
      sec_503020: "Distribución 50/30/20 (Real vs Meta)",
      sec_evolution: "Evolución del período",
      sec_top_cats: "Principales categorías de gasto",
      sec_recs: "Recomendaciones personalizadas para mejorar",
      sec_accounts_debts: "Cuentas y deudas activas",
      sec_movements: "Detalle de movimientos",
      needs: "Necesidades",
      wants: "Gustos",
      savings: "Ahorro",
      real_lbl: "Real",
      target_lbl: "Meta",
      diff_lbl: "Diferencia",
      no_cat: "Sin categoría",
      no_data_period: "Sin movimientos registrados en este período.",
      col_date: "Fecha",
      col_title: "Descripción",
      col_type: "Tipo",
      col_category: "Categoría",
      col_bucket: "Bloque",
      col_account: "Cuenta",
      col_amount: "Monto",
      col_budget: "Presupuesto",
      col_spent: "Gastado",
      col_remaining: "Disponible",
      col_usage: "Uso %",
      col_debt_name: "Deuda / Préstamo",
      col_debt_balance: "Saldo pendiente",
      col_debt_quota: "Cuota mensual",
      col_acc_name: "Cuenta",
      col_acc_type: "Tipo",
      col_acc_bal: "Saldo",
      type_income: "Ingreso",
      type_expense: "Gasto",
      type_saving: "Ahorro",
      debt_owed_total: "Total por pagar",
      debt_lent_total: "Por cobrar",
      liquid_total: "Saldo total en cuentas",
      sheet_summary: "Resumen",
      sheet_movements: "Movimientos",
      sheet_budget: "Presupuesto_Deudas",
      months: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
      week_prefix: "Sem",
      rec_empty_title: "Registra tus primeros movimientos",
      rec_empty_body: "Aún no hay movimientos en este período. Anota tus ingresos y gastos diarios para recibir un diagnóstico completo con gráficas y acciones concretas.",
      rec_deficit_title: "Frena el déficit de este período",
      rec_deficit_body: "Tus salidas superan tus ingresos por {amt}. Prioriza recortar gastos no esenciales en {topCat} y evita nuevas compras a cuotas hasta recuperar saldo positivo.",
      rec_sav_low_title: "Impulsa tu tasa de ahorro al {target}%",
      rec_sav_low_body: "Ahorraste {rate}% de tus ingresos (tu meta es {target}%). Te faltan {gap} para cumplirla: aparta el ahorro apenas recibas tu ingreso antes de gastar.",
      rec_sav_great_title: "¡Excelente disciplina de ahorro!",
      rec_sav_great_body: "Lograste ahorrar {rate}% de tus ingresos ({amt}), superando tu meta del {target}%. Destina parte de este excedente a tu fondo de emergencia o metas compartidas.",
      rec_wants_high_title: "Reduce el bloque de Gustos ({pct}%)",
      rec_wants_high_body: "Tus gustos superaron la meta del {target}% por {over}. Tu mayor foco fue {topCat} ({topAmt}); fijar un tope semanal te ayudará a recuperar el equilibrio.",
      rec_needs_high_title: "Optimiza tus gastos fijos ({pct}%)",
      rec_needs_high_body: "Tus necesidades consumieron {pct}% de tus ingresos (meta {target}%). Revisa suscripciones, servicios o tu mayor categoría fija ({topCat}) para liberar margen.",
      rec_over_cat_title: "Categorías por encima del tope",
      rec_over_cat_body: "Excediste el límite presupuestado en: {cats}. Ajusta estos topes o pausa gastos secundarios en estas categorías el resto del ciclo.",
      rec_debt_high_title: "Alivia la carga mensual de deudas",
      rec_debt_high_body: "Tus cuotas estimadas representan {pct}% de tus ingresos (saldo total {total}). Enfoca abonos extra en la deuda más costosa ({topDebt}) para liberar flujo de caja.",
      rec_debt_clean_title: "Finanzas libres de presión de deudas",
      rec_debt_clean_body: "No registras deudas activas por pagar. Aprovecha esta ventaja manteniendo tu saldo líquido ({liquid}) creciendo de forma constante.",
      rec_surplus_title: "Aprovecha tu margen disponible",
      rec_surplus_body: "Tienes un balance neto positivo de {amt} en este período. Asigna al menos la mitad a ahorro automático o abono a capital para que no se diluya en gastos hormiga."
    },
    en: {
      brand_sub: "Personal Financial Report · 50/30/20 Method",
      period_weekly: "Weekly Report",
      period_biweekly: "Biweekly Report",
      period_monthly: "Monthly Report",
      period_annual: "Annual Report",
      q1_label: "Payroll 1",
      q2_label: "Payroll 2",
      last_7_days: "Last 7 days",
      generated_on: "Generated on",
      prepared_for: "Account holder",
      health_score: "Financial health",
      grade_excellent: "Excellent",
      grade_good: "Healthy",
      grade_adjust: "Needs tuning",
      grade_alert: "Attention",
      kpi_income: "Income",
      kpi_expense: "Expenses",
      kpi_saving: "Savings",
      kpi_net: "Net balance",
      savings_rate: "Savings rate",
      sec_503020: "50/30/20 Split (Actual vs Target)",
      sec_evolution: "Period evolution",
      sec_top_cats: "Top spending categories",
      sec_recs: "Personalized recommendations",
      sec_accounts_debts: "Active accounts & debts",
      sec_movements: "Transactions ledger",
      needs: "Needs",
      wants: "Wants",
      savings: "Savings",
      real_lbl: "Actual",
      target_lbl: "Target",
      diff_lbl: "Variance",
      no_cat: "Uncategorized",
      no_data_period: "No transactions recorded in this period.",
      col_date: "Date",
      col_title: "Description",
      col_type: "Type",
      col_category: "Category",
      col_bucket: "Bucket",
      col_account: "Account",
      col_amount: "Amount",
      col_budget: "Budget",
      col_spent: "Spent",
      col_remaining: "Remaining",
      col_usage: "Used %",
      col_debt_name: "Debt / Loan",
      col_debt_balance: "Balance due",
      col_debt_quota: "Monthly payment",
      col_acc_name: "Account",
      col_acc_type: "Type",
      col_acc_bal: "Balance",
      type_income: "Income",
      type_expense: "Expense",
      type_saving: "Saving",
      debt_owed_total: "Total owed",
      debt_lent_total: "To collect",
      liquid_total: "Total account balance",
      sheet_summary: "Summary",
      sheet_movements: "Transactions",
      sheet_budget: "Budget_Debts",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      week_prefix: "Wk",
      rec_empty_title: "Log your first transactions",
      rec_empty_body: "There are no movements in this period yet. Add your daily income and expenses to unlock visual charts and tailored guidance.",
      rec_deficit_title: "Close the period deficit",
      rec_deficit_body: "Outflows exceeded income by {amt}. Trim non-essential spending in {topCat} and pause new installment purchases until cash flow turns positive.",
      rec_sav_low_title: "Boost your savings rate to {target}%",
      rec_sav_low_body: "You saved {rate}% of income (target {target}%). You are {gap} short: set aside your savings first as soon as income arrives.",
      rec_sav_great_title: "Outstanding savings discipline!",
      rec_sav_great_body: "You saved {rate}% of income ({amt}), beating your {target}% goal. Channel part of this surplus into an emergency fund or shared goals.",
      rec_wants_high_title: "Trim Wants spending ({pct}%)",
      rec_wants_high_body: "Wants exceeded your {target}% target by {over}. Your top driver was {topCat} ({topAmt}); setting a weekly cap will restore balance.",
      rec_needs_high_title: "Optimize fixed essentials ({pct}%)",
      rec_needs_high_body: "Needs took {pct}% of income (target {target}%). Review recurring bills, subscriptions, or your largest fixed cost ({topCat}) to free up margin.",
      rec_over_cat_title: "Categories above budget cap",
      rec_over_cat_body: "Budget limits were exceeded in: {cats}. Tighten limits or pause discretionary spending in these categories for the rest of the cycle.",
      rec_debt_high_title: "Ease monthly debt pressure",
      rec_debt_high_body: "Estimated debt payments equal {pct}% of income (total balance {total}). Direct extra payments to your highest-quota debt ({topDebt}) to free cash flow.",
      rec_debt_clean_title: "Debt-free financial posture",
      rec_debt_clean_body: "You have no active unpaid debts. Leverage this advantage by steadily compounding your liquid balance ({liquid}).",
      rec_surplus_title: "Put your surplus to work",
      rec_surplus_body: "You finished with a positive net balance of {amt}. Move at least half into automatic savings or debt principal before small impulse expenses absorb it."
    },
    pt: {
      brand_sub: "Relatório Financeiro Pessoal · Método 50/30/20",
      period_weekly: "Relatório Semanal",
      period_biweekly: "Relatório Quinzenal",
      period_monthly: "Relatório Mensal",
      period_annual: "Relatório Anual",
      q1_label: "Quinzena 1",
      q2_label: "Quinzena 2",
      last_7_days: "Últimos 7 dias",
      generated_on: "Gerado em",
      prepared_for: "Titular",
      health_score: "Saúde financeira",
      grade_excellent: "Excelente",
      grade_good: "Saudável",
      grade_adjust: "Em ajuste",
      grade_alert: "Atenção",
      kpi_income: "Receitas",
      kpi_expense: "Despesas",
      kpi_saving: "Poupança",
      kpi_net: "Saldo líquido",
      savings_rate: "Taxa de poupança",
      sec_503020: "Distribuição 50/30/20 (Real vs Meta)",
      sec_evolution: "Evolução do período",
      sec_top_cats: "Principais categorias de gasto",
      sec_recs: "Recomendações personalizadas",
      sec_accounts_debts: "Contas e dívidas ativas",
      sec_movements: "Detalhe de lançamentos",
      needs: "Necessidades",
      wants: "Desejos",
      savings: "Poupança",
      real_lbl: "Real",
      target_lbl: "Meta",
      diff_lbl: "Diferença",
      no_cat: "Sem categoria",
      no_data_period: "Nenhum lançamento registrado neste período.",
      col_date: "Data",
      col_title: "Descrição",
      col_type: "Tipo",
      col_category: "Categoria",
      col_bucket: "Bloco",
      col_account: "Conta",
      col_amount: "Valor",
      col_budget: "Orçamento",
      col_spent: "Gasto",
      col_remaining: "Disponível",
      col_usage: "Uso %",
      col_debt_name: "Dívida / Empréstimo",
      col_debt_balance: "Saldo devedor",
      col_debt_quota: "Parcela mensal",
      col_acc_name: "Conta",
      col_acc_type: "Tipo",
      col_acc_bal: "Saldo",
      type_income: "Receita",
      type_expense: "Despesa",
      type_saving: "Poupança",
      debt_owed_total: "Total a pagar",
      debt_lent_total: "A receber",
      liquid_total: "Saldo total em contas",
      sheet_summary: "Resumo",
      sheet_movements: "Lancamentos",
      sheet_budget: "Orcamento_Dividas",
      months: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
      week_prefix: "Sem",
      rec_empty_title: "Registre seus primeiros lançamentos",
      rec_empty_body: "Ainda não há lançamentos neste período. Anote suas receitas e despesas diárias para receber um diagnóstico completo.",
      rec_deficit_title: "Contenha o déficit do período",
      rec_deficit_body: "Suas saídas superaram suas receitas em {amt}. Corte gastos não essenciais em {topCat} e evite novas parcelas até voltar ao saldo positivo.",
      rec_sav_low_title: "Eleve sua poupança para {target}%",
      rec_sav_low_body: "Você poupou {rate}% da renda (meta {target}%). Faltam {gap} para atingir a meta: separe a poupança assim que receber.",
      rec_sav_great_title: "Excelente disciplina de poupança!",
      rec_sav_great_body: "Você poupou {rate}% da renda ({amt}), superando a meta de {target}%. Direcione parte desse excedente para sua reserva de emergência ou metas.",
      rec_wants_high_title: "Reduza o bloco de Desejos ({pct}%)",
      rec_wants_high_body: "Os desejos ultrapassaram a meta de {target}% em {over}. O maior foco foi {topCat} ({topAmt}); definir um limite semanal ajuda a reequilibrar.",
      rec_needs_high_title: "Otimize seus gastos fixos ({pct}%)",
      rec_needs_high_body: "Necessidades consumiram {pct}% da renda (meta {target}%). Revise assinaturas, contas fixas ou sua maior categoria ({topCat}).",
      rec_over_cat_title: "Categorias acima do limite",
      rec_over_cat_body: "O orçamento foi ultrapassado em: {cats}. Ajuste os limites ou pause gastos extras nessas categorias no restante do ciclo.",
      rec_debt_high_title: "Reduza o peso mensal das dívidas",
      rec_debt_high_body: "As parcelas estimadas representam {pct}% da renda (saldo {total}). Concentre pagamentos extras na dívida de maior parcela ({topDebt}).",
      rec_debt_clean_title: "Finanças sem pressão de dívidas",
      rec_debt_clean_body: "Você não possui dívidas ativas a pagar. Aproveite mantendo seu saldo líquido ({liquid}) crescendo de forma consistente.",
      rec_surplus_title: "Aproveite sua sobra positiva",
      rec_surplus_body: "Você terminou o período com saldo positivo de {amt}. Direcione ao menos metade para poupança automática para não gastar por impulso."
    },
    ja: {
      brand_sub: "個人家計レポート · 50/30/20メソッド",
      period_weekly: "週間レポート",
      period_biweekly: "隔週レポート",
      period_monthly: "月間レポート",
      period_annual: "年間レポート",
      q1_label: "前半サイクル",
      q2_label: "後半サイクル",
      last_7_days: "直近7日間",
      generated_on: "作成日",
      prepared_for: "ユーザー",
      health_score: "家計健全度",
      grade_excellent: "優秀",
      grade_good: "健全",
      grade_adjust: "調整中",
      grade_alert: "要注意",
      kpi_income: "収入",
      kpi_expense: "支出",
      kpi_saving: "貯蓄",
      kpi_net: "純収支",
      savings_rate: "貯蓄率",
      sec_503020: "50/30/20 配分（実績 vs 目標）",
      sec_evolution: "期間推移",
      sec_top_cats: "主な支出カテゴリ",
      sec_recs: "改善のためのパーソナル提案",
      sec_accounts_debts: "口座・ローン状況",
      sec_movements: "取引明細",
      needs: "固定・生活費",
      wants: "ゆとり・娯楽",
      savings: "貯蓄",
      real_lbl: "実績",
      target_lbl: "目標",
      diff_lbl: "差分",
      no_cat: "未分類",
      no_data_period: "この期間の取引記録はありません。",
      col_date: "日付",
      col_title: "内容",
      col_type: "種別",
      col_category: "カテゴリ",
      col_bucket: "区分",
      col_account: "口座",
      col_amount: "金額",
      col_budget: "予算",
      col_spent: "支出済",
      col_remaining: "残額",
      col_usage: "使用率 %",
      col_debt_name: "ローン・カード",
      col_debt_balance: "残高",
      col_debt_quota: "月返済額",
      col_acc_name: "口座名",
      col_acc_type: "種別",
      col_acc_bal: "残高",
      type_income: "収入",
      type_expense: "支出",
      type_saving: "貯蓄",
      debt_owed_total: "返済残高合計",
      debt_lent_total: "貸付残高",
      liquid_total: "口座残高合計",
      sheet_summary: "サマリー",
      sheet_movements: "取引明細",
      sheet_budget: "予算とローン",
      months: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
      week_prefix: "第",
      rec_empty_title: "最初の取引を記録しましょう",
      rec_empty_body: "この期間にはまだ取引がありません。日々の収入と支出を記録するとグラフと改善アドバイスが表示されます。",
      rec_deficit_title: "赤字を早めに抑えましょう",
      rec_deficit_body: "支出が収入を {amt} 上回っています。{topCat} の不要な支出を見直し、黒字に戻るまで新規分割払いを控えましょう。",
      rec_sav_low_title: "貯蓄率を目標の {target}% に近づけましょう",
      rec_sav_low_body: "現在の貯蓄率は {rate}%（目標 {target}%）で、あと {gap} 不足しています。収入を受け取ったら最初に先取り貯蓄するのが効果的です。",
      rec_sav_great_title: "素晴らしい貯蓄ペースです！",
      rec_sav_great_body: "収入の {rate}%（{amt}）を貯蓄し、目標 {target}% を達成しました。余剰分の一部を緊急資金や共有目標に回しましょう。",
      rec_wants_high_title: "ゆとり支出（{pct}%）を見直しましょう",
      rec_wants_high_body: "ゆとり支出が目標 {target}% を {over} 超過しています。最大の要因は {topCat}（{topAmt}）です。週間上限を決めると整いやすくなります。",
      rec_needs_high_title: "固定費（{pct}%）の最適化を検討しましょう",
      rec_needs_high_body: "生活費が収入の {pct}%（目標 {target}%）を占めています。サブスクや最大の固定カテゴリ（{topCat}）を見直して余力を作りましょう。",
      rec_over_cat_title: "予算上限を超えたカテゴリがあります",
      rec_over_cat_body: "予算を超過したカテゴリ：{cats}。残り期間はこれらの支出を抑えるか上限を調整しましょう。",
      rec_debt_high_title: "毎月の返済負担を軽減しましょう",
      rec_debt_high_body: "推定返済額が収入の {pct}%（残高合計 {total}）です。負担の大きい {topDebt} から優先的に繰り上げ返済するとキャッシュフローが改善します。",
      rec_debt_clean_title: "借入プレッシャーのない健全な状態です",
      rec_debt_clean_body: "返済中のローン・カード残高はありません。口座残高（{liquid}）を着実に増やし続けましょう。",
      rec_surplus_title: "黒字分を有効活用しましょう",
      rec_surplus_body: "今期は {amt} の黒字です。細かな出費で消える前に、少なくとも半分を自動貯蓄へ移すのがおすすめです。"
    }
  };

  const CURRENCY_META = {
    COP: { symbol: "$", decimals: 0, locale: "es-CO" },
    MXN: { symbol: "$", decimals: 2, locale: "es-MX" },
    USD: { symbol: "$", decimals: 2, locale: "en-US" },
    EUR: { symbol: "€", decimals: 2, locale: "es-ES" },
    BRL: { symbol: "R$", decimals: 2, locale: "pt-BR" },
    JPY: { symbol: "¥", decimals: 0, locale: "ja-JP" },
    PEN: { symbol: "S/", decimals: 2, locale: "es-PE" },
    CLP: { symbol: "$", decimals: 0, locale: "es-CL" },
    ARS: { symbol: "$", decimals: 0, locale: "es-AR" }
  };

  function rt(lang, key, vars) {
    const pack = REPORT_I18N[lang] || REPORT_I18N.es;
    let str = pack[key] !== undefined ? pack[key] : (REPORT_I18N.es[key] || key);
    if (vars && typeof str === "string") {
      Object.keys(vars).forEach((k) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(vars[k]));
      });
    }
    return str;
  }

  function formatMoney(val, currencyCode) {
    const cfg = CURRENCY_META[currencyCode] || CURRENCY_META.COP;
    const n = Number(val) || 0;
    const abs = Math.abs(n);
    const formatted = abs.toLocaleString(cfg.locale, {
      minimumFractionDigits: cfg.decimals,
      maximumFractionDigits: cfg.decimals
    });
    return (n < 0 ? "-" : "") + cfg.symbol + formatted;
  }

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escXml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function daysInMonth(year, monthIdx) {
    return new Date(year, monthIdx + 1, 0).getDate();
  }

  function buildReportData(stateObj, periodType = "monthly", nowDate = new Date(), options = {}) {
    const st = stateObj || {};
    const lang = REPORT_I18N[st.language] ? st.language : "es";
    const currency = st.currency || "COP";
    const year = Number(st.year) || nowDate.getFullYear();
    const month = typeof st.selectedMonth === "number" ? st.selectedMonth : nowDate.getMonth();
    const activePeriod = st.period === "q2" ? "q2" : "q1";
    const months = rt(lang, "months");
    const splitNeeds = Number(st.splitNeeds) || 50;
    const splitWants = Number(st.splitWants) || 30;
    const splitSavings = Number(st.splitSavings) || 20;

    const allMovements = Array.isArray(st.movements) ? st.movements : [];
    const categories = Array.isArray(st.categories) ? st.categories : [];
    const accounts = Array.isArray(st.accounts) ? st.accounts : [];
    const debts = Array.isArray(st.debts) ? st.debts : [];

    const catById = new Map(categories.map((c) => [c.id, c]));
    const accById = new Map(accounts.map((a) => [a.id, a]));

    let periodLabel = "";
    let periodTitle = rt(lang, "period_monthly");
    let filtered = [];
    let timeline = [];

    if (periodType === "weekly") {
      periodTitle = rt(lang, "period_weekly");
      const sameMonth = nowDate.getFullYear() === year && nowDate.getMonth() === month;
      const anchorDay = sameMonth ? nowDate.getDate() : daysInMonth(year, month);
      const anchorDate = new Date(year, month, anchorDay);
      const daysWindow = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(anchorDate.getFullYear(), anchorDate.getMonth(), anchorDate.getDate() - i);
        daysWindow.push({
          year: d.getFullYear(),
          month: d.getMonth(),
          day: d.getDate(),
          label: `${d.getDate()} ${months[d.getMonth()]}`
        });
      }
      const winSet = new Set(daysWindow.map((d) => `${d.year}-${d.month}-${d.day}`));
      periodLabel = `${rt(lang, "last_7_days")} (${daysWindow[0].label} – ${daysWindow[6].label})`;
      filtered = allMovements.filter((m) => {
        const my = Number(m.year) || year;
        const mm = typeof m.month === "number" ? m.month : month;
        const md = Number(m.day) || 1;
        return winSet.has(`${my}-${mm}-${md}`);
      });
      timeline = daysWindow.map((slot) => {
        const key = `${slot.year}-${slot.month}-${slot.day}`;
        let inc = 0, exp = 0, sav = 0;
        filtered.forEach((m) => {
          const mk = `${Number(m.year) || year}-${typeof m.month === "number" ? m.month : month}-${Number(m.day) || 1}`;
          if (mk !== key) return;
          const amt = Number(m.amount) || 0;
          if (m.type === "transfer") return;
          if (m.type === "income") inc += amt;
          else if (m.type === "saving") sav += amt;
          else exp += amt;
        });
        return { label: `${slot.day}`, income: inc, expense: exp, saving: sav };
      });
    } else if (periodType === "biweekly") {
      periodTitle = rt(lang, "period_biweekly");
      const qLabel = activePeriod === "q2" ? rt(lang, "q2_label") : rt(lang, "q1_label");
      periodLabel = `${qLabel} · ${months[month]} ${year}`;
      filtered = allMovements.filter((m) => {
        const my = Number(m.year) || year;
        return my === year && m.month === month && (m.period || "q1") === activePeriod;
      });
      const ranges = activePeriod === "q2"
        ? [{ label: "16–20", min: 16, max: 20 }, { label: "21–25", min: 21, max: 25 }, { label: "26–31", min: 26, max: 31 }]
        : [{ label: "1–5", min: 1, max: 5 }, { label: "6–10", min: 6, max: 10 }, { label: "11–15", min: 11, max: 15 }];
      timeline = ranges.map((r) => {
        let inc = 0, exp = 0, sav = 0;
        filtered.forEach((m) => {
          const day = Number(m.day) || (activePeriod === "q2" ? 16 : 1);
          if (day < r.min || day > r.max) return;
          const amt = Number(m.amount) || 0;
          if (m.type === "transfer") return;
          if (m.type === "income") inc += amt;
          else if (m.type === "saving") sav += amt;
          else exp += amt;
        });
        return { label: r.label, income: inc, expense: exp, saving: sav };
      });
    } else if (periodType === "annual") {
      periodTitle = rt(lang, "period_annual");
      periodLabel = `${year}`;
      filtered = allMovements.filter((m) => (Number(m.year) || year) === year);
      timeline = months.map((mName, mIdx) => {
        let inc = 0, exp = 0, sav = 0;
        filtered.forEach((m) => {
          if (m.month !== mIdx) return;
          const amt = Number(m.amount) || 0;
          if (m.type === "transfer") return;
          if (m.type === "income") inc += amt;
          else if (m.type === "saving") sav += amt;
          else exp += amt;
        });
        return { label: mName, income: inc, expense: exp, saving: sav };
      });
    } else {
      periodType = "monthly";
      periodTitle = rt(lang, "period_monthly");
      periodLabel = `${months[month]} ${year}`;
      filtered = allMovements.filter((m) => (Number(m.year) || year) === year && m.month === month);
      const weeks = [
        { label: `${rt(lang, "week_prefix")} 1`, min: 1, max: 7 },
        { label: `${rt(lang, "week_prefix")} 2`, min: 8, max: 14 },
        { label: `${rt(lang, "week_prefix")} 3`, min: 15, max: 21 },
        { label: `${rt(lang, "week_prefix")} 4`, min: 22, max: 31 }
      ];
      timeline = weeks.map((w) => {
        let inc = 0, exp = 0, sav = 0;
        filtered.forEach((m) => {
          const day = Number(m.day) || 1;
          if (day < w.min || day > w.max) return;
          const amt = Number(m.amount) || 0;
          if (m.type === "transfer") return;
          if (m.type === "income") inc += amt;
          else if (m.type === "saving") sav += amt;
          else exp += amt;
        });
        return { label: w.label, income: inc, expense: exp, saving: sav };
      });
    }

    const cardPurchaseDebtIds = new Set(
      allMovements.filter((m) => m && m.isCardPurchase && m.debtId).map((m) => m.debtId)
    );
    const isDupCardPay = (m) => Boolean(m && m.isCardPayment && m.debtId && cardPurchaseDebtIds.has(m.debtId));

    let totalIncome = 0;
    let totalExpense = 0;
    let totalSaving = 0;
    let needsActual = 0;
    let wantsActual = 0;
    const catTotals = new Map();

    const transferLbl = lang === "en" ? "Transfer" : (lang === "pt" ? "Transferência" : (lang === "ja" ? "振替" : "Transferencia"));

    const rows = filtered.map((m) => {
      const amt = Number(m.amount) || 0;
      const cat = m.categoryId ? catById.get(m.categoryId) : null;
      const acc = m.accountId ? accById.get(m.accountId) : null;
      const accTo = m.toAccountId ? accById.get(m.toAccountId) : null;
      const catName = m.type === "transfer"
        ? transferLbl
        : (cat ? cat.name : (m.type === "saving" ? rt(lang, "savings") : (m.type === "income" ? rt(lang, "type_income") : rt(lang, "no_cat"))));
      let bucket = "";
      if (m.type === "transfer" || isDupCardPay(m)) {
        bucket = transferLbl;
      } else if (m.type === "income") {
        totalIncome += amt;
        bucket = rt(lang, "type_income");
      } else if (m.type === "saving") {
        totalSaving += amt;
        bucket = rt(lang, "savings");
      } else {
        totalExpense += amt;
        const bKey = (cat && cat.bucket) || "gustos";
        if (bKey === "necesidades") {
          needsActual += amt;
          bucket = rt(lang, "needs");
        } else if (bKey === "ahorros") {
          totalSaving += amt;
          totalExpense -= amt;
          bucket = rt(lang, "savings");
        } else {
          wantsActual += amt;
          bucket = rt(lang, "wants");
        }
        const cid = cat ? cat.id : `__uncat_${catName}`;
        const prev = catTotals.get(cid) || {
          id: cid,
          name: catName,
          bucket: bKey,
          budget: cat ? (Number(cat.budget) || 0) : 0,
          payrollScope: cat ? (cat.payrollScope || "both") : "both",
          spent: 0
        };
        prev.spent += amt;
        catTotals.set(cid, prev);
      }

      const my = Number(m.year) || year;
      const mm = typeof m.month === "number" ? m.month : month;
      const md = Number(m.day) || 1;
      const accLabel = m.type === "transfer" && acc && accTo
        ? `${acc.name} → ${accTo.name}`
        : (acc ? acc.name : "—");
      return {
        date: `${String(md).padStart(2, "0")}/${String(mm + 1).padStart(2, "0")}/${my}`,
        title: m.title || catName,
        type: m.type || "expense",
        typeLabel: m.type === "transfer" ? transferLbl : (m.type === "income" ? rt(lang, "type_income") : (m.type === "saving" ? rt(lang, "type_saving") : rt(lang, "type_expense"))),
        category: catName,
        bucket,
        account: accLabel,
        amount: amt
      };
    });

    const netBalance = totalIncome - totalExpense - totalSaving;
    const baseDenominator = totalIncome > 0 ? totalIncome : Math.max(1, needsActual + wantsActual + totalSaving);
    const needsPct = Math.round((needsActual / baseDenominator) * 100);
    const wantsPct = Math.round((wantsActual / baseDenominator) * 100);
    const savingsRate = totalIncome > 0 ? Math.round((totalSaving / totalIncome) * 100) : Math.round((totalSaving / baseDenominator) * 100);

    const isBiweeklyFreq = st.periodFrequency !== "monthly";
    const scaleCategoryBudget = (c, pType = periodType) => {
      const cyclesPerMonth = (isBiweeklyFreq && (c.payrollScope || "both") === "both") ? 2 : 1;
      const mult = pType === "annual"
        ? 12 * cyclesPerMonth
        : (pType === "monthly"
          ? cyclesPerMonth
          : (pType === "weekly" ? 0.25 * cyclesPerMonth : 1));
      return Math.round((Number(c.budget) || 0) * mult);
    };

    const categoryBreakdown = Array.from(catTotals.values())
      .map((c) => {
        const cap = scaleCategoryBudget(c);
        const pct = cap > 0 ? Math.round((c.spent / cap) * 100) : 0;
        return { ...c, cap, pct, sharePct: totalExpense > 0 ? Math.round((c.spent / totalExpense) * 100) : 0 };
      })
      .sort((a, b) => b.spent - a.spent);

    // Spent by categoryId in current filtered period
    const spentByCatId = new Map();
    const savingByCatId = new Map();
    filtered.forEach((m) => {
      if (m.type === "transfer" || isDupCardPay(m)) return;
      const amt = Number(m.amount) || 0;
      if (m.categoryId) {
        if (m.type === "saving") savingByCatId.set(m.categoryId, (savingByCatId.get(m.categoryId) || 0) + amt);
        else if (m.type === "expense") spentByCatId.set(m.categoryId, (spentByCatId.get(m.categoryId) || 0) + amt);
      }
    });

    const isFixedPaidForPeriod = (c) => {
      const pm = c.paidMonths || {};
      if (periodType === "biweekly") {
        return Boolean(pm[`${year}-${month}-${activePeriod}`] || pm[`${year}-${month}`]);
      }
      return Boolean(pm[`${year}-${month}`] || pm[`${year}-${month}-q1`] || pm[`${year}-${month}-q2`]);
    };

    const fixedBills = categories
      .filter((c) => c && c.isFixed && c.bucket !== "ahorros")
      .map((c) => {
        const cap = scaleCategoryBudget(c);
        const spent = spentByCatId.get(c.id) || 0;
        const paid = isFixedPaidForPeriod(c) || (cap > 0 && spent >= cap);
        return {
          id: c.id,
          name: c.name,
          bucket: c.bucket || "necesidades",
          cap,
          spent,
          remaining: Math.max(0, cap - spent),
          paid,
          dueDay: Number(c.dueDay) || 0
        };
      });

    const variableCategories = categories
      .filter((c) => c && !c.isFixed && c.bucket !== "ahorros")
      .map((c) => {
        const cap = scaleCategoryBudget(c);
        const spent = spentByCatId.get(c.id) || 0;
        const pct = cap > 0 ? Math.round((spent / cap) * 100) : 0;
        return {
          id: c.id,
          name: c.name,
          bucket: c.bucket || "gustos",
          cap,
          spent,
          remaining: Math.max(0, cap - spent),
          pct,
          sharePct: totalExpense > 0 ? Math.round((spent / totalExpense) * 100) : 0
        };
      });
    // Include any uncategorized or deleted-category variable spend
    categoryBreakdown.forEach((cb) => {
      if (!variableCategories.some((v) => v.id === cb.id) && !fixedBills.some((f) => f.id === cb.id)) {
        variableCategories.push({
          id: cb.id,
          name: cb.name,
          bucket: cb.bucket || "gustos",
          cap: cb.cap,
          spent: cb.spent,
          remaining: Math.max(0, cb.cap - cb.spent),
          pct: cb.pct,
          sharePct: cb.sharePct
        });
      }
    });
    variableCategories.sort((a, b) => b.spent - a.spent || b.cap - a.cap);

    const savingsCategories = categories
      .filter((c) => c && c.bucket === "ahorros")
      .map((c) => {
        const cap = scaleCategoryBudget(c);
        const spent = (savingByCatId.get(c.id) || 0) + (spentByCatId.get(c.id) || 0);
        return {
          name: c.name,
          cap,
          spent,
          remaining: Math.max(0, cap - spent),
          kind: "budget"
        };
      });
    if (Array.isArray(st.pockets)) {
      st.pockets.forEach((p) => {
        if (!p || !p.name) return;
        const cap = Number(p.target) || 0;
        const saved = Number(p.saved) || 0;
        savingsCategories.push({
          name: p.name,
          cap,
          spent: saved,
          remaining: Math.max(0, cap - saved),
          kind: "pocket"
        });
      });
    }

    // Q1 vs Q2 biweekly breakdown for the selected month
    const buildHalfSummary = (halfKey) => {
      let inc = 0, fix = 0, vari = 0, debtPay = 0, sav = 0, needs = 0, wants = 0;
      allMovements.forEach((m) => {
        if (!m || m.type === "transfer" || isDupCardPay(m)) return;
        const my = Number(m.year) || year;
        if (my !== year || m.month !== month) return;
        const mp = m.period || ((Number(m.day) || 1) <= 15 ? "q1" : "q2");
        if (mp !== halfKey) return;
        const amt = Number(m.amount) || 0;
        if (m.type === "income") {
          inc += amt;
        } else if (m.type === "saving") {
          sav += amt;
        } else {
          const cat = m.categoryId ? catById.get(m.categoryId) : null;
          if (cat && cat.bucket === "ahorros") {
            sav += amt;
          } else {
            if (m.isDebtPayment || m.debtId) debtPay += amt;
            else if (cat && cat.isFixed) fix += amt;
            else vari += amt;
            if (cat && cat.bucket === "necesidades") needs += amt;
            else wants += amt;
          }
        }
      });
      const totalOut = fix + vari + debtPay;
      return { income: inc, fixed: fix, variable: vari, debtPay, saving: sav, totalOut, net: inc - totalOut - sav, needs, wants };
    };
    const biweeklySplit = { q1: buildHalfSummary("q1"), q2: buildHalfSummary("q2") };

    const isSavingsAcc = (a) => {
      if (!a) return false;
      if (a.isSavings === true) return true;
      const tp = String(a.type || "").toLowerCase().trim();
      return tp === "ahorro" || tp === "ahorros" || tp === "dúo" || tp === "duo" || tp === "ahorro dúo" || tp === "ahorro duo" || tp === "savings";
    };
    const owedDebts = debts.filter((d) => d.debtType !== "lent" && (Number(d.balance) || 0) > 0);
    const lentDebts = debts.filter((d) => d.debtType === "lent" && (Number(d.balance) || 0) > 0);
    const totalDebtOwed = owedDebts.reduce((s, d) => s + (Number(d.balance) || 0), 0);
    const totalDebtQuota = owedDebts.reduce((s, d) => s + (Number(d.quota) || 0), 0);
    const totalToCollect = lentDebts.reduce((s, d) => s + (Number(d.balance) || 0), 0);
    const operatingAccounts = accounts.filter((a) => !isSavingsAcc(a)).map((a) => ({ name: a.name, type: a.type || "", balance: Number(a.balance) || 0 }));
    const savingsAccounts = accounts.filter((a) => isSavingsAcc(a)).map((a) => ({ name: a.name, type: a.type || "", balance: Number(a.balance) || 0 }));
    const totalLiquid = operatingAccounts.reduce((s, a) => s + a.balance, 0);
    const totalSavingsBalance = savingsAccounts.reduce((s, a) => s + a.balance, 0);
    const debtToIncomePct = totalIncome > 0 ? Math.round((totalDebtQuota / totalIncome) * 100) : 0;

    // Safe to Spend Today (Seguro para gastar hoy)
    const unpaidFixedTotal = fixedBills.filter((f) => !f.paid).reduce((s, f) => s + f.remaining, 0);
    const committedPending = unpaidFixedTotal + totalDebtQuota;
    const saldoLibre = Math.max(0, totalLiquid - committedPending);
    const totalDaysInMo = daysInMonth(year, month);
    const todayDay = (nowDate.getFullYear() === year && nowDate.getMonth() === month) ? nowDate.getDate() : 1;
    const daysLeft = isBiweeklyFreq
      ? (activePeriod === "q1" ? Math.max(1, 15 - Math.min(todayDay, 15) + 1) : Math.max(1, totalDaysInMo - Math.max(todayDay, 16) + 1))
      : Math.max(1, totalDaysInMo - todayDay + 1);
    const safeToday = {
      availableLiquid: totalLiquid,
      committedPending,
      saldoLibre,
      daysLeft,
      dailySafe: Math.floor(saldoLibre / Math.max(1, daysLeft))
    };

    // Health score (0 - 100)
    let score = 50;
    if (rows.length === 0) {
      score = 0;
    } else {
      score = 65;
      if (netBalance >= 0) score += 10;
      else score -= 20;
      if (savingsRate >= splitSavings) score += 15;
      else if (savingsRate >= Math.round(splitSavings * 0.6)) score += 6;
      else score -= 10;
      if (wantsPct <= splitWants + 3) score += 6;
      else score -= Math.min(15, Math.round((wantsPct - splitWants) * 0.8));
      if (needsPct <= splitNeeds + 5) score += 4;
      else score -= Math.min(10, Math.round((needsPct - splitNeeds) * 0.6));
      if (debtToIncomePct > 30) score -= 12;
      else if (totalDebtOwed === 0) score += 5;
      score = Math.max(10, Math.min(100, Math.round(score)));
    }

    const grade = rows.length === 0
      ? rt(lang, "grade_adjust")
      : (score >= 85 ? rt(lang, "grade_excellent") : (score >= 70 ? rt(lang, "grade_good") : (score >= 50 ? rt(lang, "grade_adjust") : rt(lang, "grade_alert"))));

    const split = {
      needs: { actual: needsActual, pct: needsPct, targetPct: splitNeeds, targetAmt: Math.round((totalIncome * splitNeeds) / 100) },
      wants: { actual: wantsActual, pct: wantsPct, targetPct: splitWants, targetAmt: Math.round((totalIncome * splitWants) / 100) },
      savings: { actual: totalSaving, pct: savingsRate, targetPct: splitSavings, targetAmt: Math.round((totalIncome * splitSavings) / 100) }
    };

    // Annual 12-month matrix & continuous monthly sub-reports (only up to elapsed/active month)
    let annualMonths = null;
    let continuousMonthlyReports = null;
    if (periodType === "annual" && !options._skipAnnualSubReports) {
      let runningCash = 0;
      let lastMonthWithActivity = -1;
      const plannedFixedMo = categories.filter((c) => c && c.isFixed && c.bucket !== "ahorros").reduce((s, c) => s + scaleCategoryBudget(c, "monthly"), 0);
      const plannedVarMo = categories.filter((c) => c && !c.isFixed && c.bucket !== "ahorros").reduce((s, c) => s + scaleCategoryBudget(c, "monthly"), 0);
      const plannedSavMo = categories.filter((c) => c && c.bucket === "ahorros").reduce((s, c) => s + scaleCategoryBudget(c, "monthly"), 0);

      annualMonths = months.map((mLabel, mIdx) => {
        let inc = 0, fix = 0, vari = 0, debtPay = 0, sav = 0;
        let hasMov = false;
        allMovements.forEach((m) => {
          if (!m || m.type === "transfer" || isDupCardPay(m)) return;
          if ((Number(m.year) || year) !== year || m.month !== mIdx) return;
          hasMov = true;
          const amt = Number(m.amount) || 0;
          if (m.type === "income") inc += amt;
          else if (m.type === "saving") sav += amt;
          else {
            const cat = m.categoryId ? catById.get(m.categoryId) : null;
            if (cat && cat.bucket === "ahorros") sav += amt;
            else if (m.isDebtPayment || m.debtId) debtPay += amt;
            else if (cat && cat.isFixed) fix += amt;
            else vari += amt;
          }
        });
        if (hasMov) lastMonthWithActivity = Math.max(lastMonthWithActivity, mIdx);
        const totalOut = fix + vari + debtPay;
        const net = inc - totalOut - sav;
        runningCash += net;
        const plannedOut = plannedFixedMo + plannedVarMo + totalDebtQuota;
        return {
          monthIdx: mIdx,
          label: mLabel.toUpperCase(),
          income: inc,
          fixed: fix,
          variable: vari,
          debtPay,
          totalOut,
          saving: sav,
          net,
          cumCash: runningCash,
          plannedFixed: plannedFixedMo,
          plannedVariable: plannedVarMo,
          plannedDebt: totalDebtQuota,
          plannedSaving: plannedSavMo,
          savingsRatePct: inc > 0 ? sav / inc : 0,
          execPct: plannedOut > 0 ? totalOut / plannedOut : 0
        };
      });

      const nowYr = nowDate.getFullYear();
      let maxContinuousMonth = -1;
      if (year < nowYr) {
        maxContinuousMonth = 11;
      } else if (year === nowYr) {
        maxContinuousMonth = Math.max(nowDate.getMonth(), lastMonthWithActivity);
      } else {
        maxContinuousMonth = lastMonthWithActivity;
      }
      maxContinuousMonth = Math.min(11, maxContinuousMonth);

      continuousMonthlyReports = [];
      for (let mIdx = 0; mIdx <= maxContinuousMonth; mIdx++) {
        const sub = buildReportData(
          { ...st, year, selectedMonth: mIdx },
          "monthly",
          nowDate,
          { ...options, _skipAnnualSubReports: true }
        );
        sub.shortMonthTab = months[mIdx].toUpperCase();
        continuousMonthlyReports.push(sub);
      }
    }

    const metrics = {
      periodType,
      periodTitle,
      periodLabel,
      year,
      month,
      activePeriod,
      periodFrequency: isBiweeklyFreq ? "biweekly" : "monthly",
      payday1: Number(st.payday1) || 15,
      payday2: Number(st.payday2) || 30,
      lang,
      currency,
      userName: st.userName || (st.authUser && st.authUser.email) || "Compi!",
      generatedAt: nowDate.toLocaleDateString(CURRENCY_META[currency]?.locale || "es-CO", {
        year: "numeric",
        month: "short",
        day: "numeric"
      }),
      totalIncome,
      totalExpense,
      totalSaving,
      netBalance,
      savingsRate,
      split,
      timeline,
      categoryBreakdown,
      fixedBills,
      variableCategories,
      savingsCategories,
      biweeklySplit,
      safeToday,
      accounts: accounts.map((a) => ({ name: a.name, type: a.type || "", balance: Number(a.balance) || 0, isSavings: isSavingsAcc(a) })),
      operatingAccounts,
      savingsAccounts,
      debts: owedDebts.map((d) => ({ name: d.name, balance: Number(d.balance) || 0, quota: Number(d.quota) || 0 })),
      lentDebts: lentDebts.map((d) => ({ name: d.name, balance: Number(d.balance) || 0 })),
      totalLiquid,
      totalSavingsBalance,
      totalDebtOwed,
      totalDebtQuota,
      totalToCollect,
      debtToIncomePct,
      healthScore: score,
      healthGrade: grade,
      discreetMode: Boolean(st.discreetMode && !(options && options.ignoreDiscreet)),
      movements: rows,
      annualMonths,
      continuousMonthlyReports
    };

    metrics.recommendations = buildRecommendations(metrics);
    return metrics;
  }

  function buildRecommendations(m) {
    const lang = m.lang;
    const cur = m.currency;
    const fmtRec = (v) => (m.discreetMode ? "••••" : formatMoney(v, cur));
    const recs = [];

    if (!m.movements || m.movements.length === 0) {
      recs.push({
        level: "tip",
        title: rt(lang, "rec_empty_title"),
        body: rt(lang, "rec_empty_body")
      });
      return recs;
    }

    const topCat = m.categoryBreakdown[0];
    const topWants = m.categoryBreakdown.find((c) => c.bucket === "gustos") || topCat;
    const topNeeds = m.categoryBreakdown.find((c) => c.bucket === "necesidades") || topCat;

    // 1. Cash-flow deficit check
    if (m.netBalance < 0) {
      recs.push({
        level: "alert",
        title: rt(lang, "rec_deficit_title"),
        body: rt(lang, "rec_deficit_body", {
          amt: fmtRec(Math.abs(m.netBalance)),
          topCat: topWants ? topWants.name : rt(lang, "wants")
        })
      });
    }

    // 2. Savings rate check
    if (m.totalIncome > 0) {
      if (m.savingsRate < m.split.savings.targetPct) {
        const gap = Math.max(0, m.split.savings.targetAmt - m.totalSaving);
        recs.push({
          level: "warn",
          title: rt(lang, "rec_sav_low_title", { target: m.split.savings.targetPct }),
          body: rt(lang, "rec_sav_low_body", {
            rate: m.savingsRate,
            target: m.split.savings.targetPct,
            gap: fmtRec(gap)
          })
        });
      } else {
        recs.push({
          level: "good",
          title: rt(lang, "rec_sav_great_title"),
          body: rt(lang, "rec_sav_great_body", {
            rate: m.savingsRate,
            amt: fmtRec(m.totalSaving),
            target: m.split.savings.targetPct
          })
        });
      }
    }

    // 3. Wants / Needs 50/30/20 imbalance
    if (m.totalIncome > 0 && m.split.wants.pct > m.split.wants.targetPct + 2) {
      const overAmt = Math.max(0, m.split.wants.actual - m.split.wants.targetAmt);
      recs.push({
        level: "warn",
        title: rt(lang, "rec_wants_high_title", { pct: m.split.wants.pct }),
        body: rt(lang, "rec_wants_high_body", {
          target: m.split.wants.targetPct,
          over: fmtRec(overAmt),
          topCat: topWants ? topWants.name : rt(lang, "wants"),
          topAmt: fmtRec(topWants ? topWants.spent : m.split.wants.actual)
        })
      });
    } else if (m.totalIncome > 0 && m.split.needs.pct > m.split.needs.targetPct + 5) {
      recs.push({
        level: "warn",
        title: rt(lang, "rec_needs_high_title", { pct: m.split.needs.pct }),
        body: rt(lang, "rec_needs_high_body", {
          pct: m.split.needs.pct,
          target: m.split.needs.targetPct,
          topCat: topNeeds ? topNeeds.name : rt(lang, "needs")
        })
      });
    }

    // 4. Over-budget categories
    const overCats = m.categoryBreakdown.filter((c) => c.cap > 0 && c.pct >= 100);
    if (overCats.length > 0) {
      const names = overCats.slice(0, 3).map((c) => `${c.name} (${c.pct}%)`).join(", ");
      recs.push({
        level: "alert",
        title: rt(lang, "rec_over_cat_title"),
        body: rt(lang, "rec_over_cat_body", { cats: names })
      });
    }

    // 5. Debt ratio or debt-free affirmation
    if (m.totalDebtOwed > 0 && m.debtToIncomePct >= 20) {
      const topDebt = [...m.debts].sort((a, b) => b.quota - a.quota)[0];
      recs.push({
        level: "warn",
        title: rt(lang, "rec_debt_high_title"),
        body: rt(lang, "rec_debt_high_body", {
          pct: m.debtToIncomePct,
          total: fmtRec(m.totalDebtOwed),
          topDebt: topDebt ? topDebt.name : rt(lang, "col_debt_name")
        })
      });
    } else if (m.totalDebtOwed === 0 && recs.length < 4) {
      recs.push({
        level: "good",
        title: rt(lang, "rec_debt_clean_title"),
        body: rt(lang, "rec_debt_clean_body", { liquid: fmtRec(m.totalLiquid) })
      });
    }

    // 6. Positive surplus allocation tip
    if (m.netBalance > 0 && recs.length < 5) {
      recs.push({
        level: "tip",
        title: rt(lang, "rec_surplus_title"),
        body: rt(lang, "rec_surplus_body", { amt: fmtRec(m.netBalance) })
      });
    }

    return recs.slice(0, 5);
  }

  /* ==================== SVG VECTOR CHARTS FOR PDF ==================== */
  function buildDonutSvg(m) {
    const total = Math.max(1, m.split.needs.actual + m.split.wants.actual + m.split.savings.actual);
    const hasAny = (m.split.needs.actual + m.split.wants.actual + m.split.savings.actual) > 0;
    const r = 56;
    const c = 2 * Math.PI * r;
    const segs = hasAny
      ? [
          { val: m.split.needs.actual, color: "#2563EB" },
          { val: m.split.wants.actual, color: "#F59E0B" },
          { val: m.split.savings.actual, color: "#10B981" }
        ]
      : [{ val: 1, color: "#E2E8F0" }];

    let offset = 0;
    const circles = segs.map((s) => {
      const len = (s.val / total) * c;
      const dash = `${len.toFixed(2)} ${(c - len).toFixed(2)}`;
      const el = `<circle cx="76" cy="76" r="${r}" fill="none" stroke="${s.color}" stroke-width="18" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 76 76)" />`;
      offset += len;
      return el;
    }).join("");

    return `<svg viewBox="0 0 152 152" width="144" height="144" xmlns="http://www.w3.org/2000/svg">
      <circle cx="76" cy="76" r="${r}" fill="none" stroke="#F1F5F9" stroke-width="18" />
      ${circles}
      <text x="76" y="72" text-anchor="middle" font-size="20" font-weight="800" fill="#0F172A">${m.savingsRate}%</text>
      <text x="76" y="90" text-anchor="middle" font-size="10" font-weight="600" fill="#64748B">${escXml(rt(m.lang, "savings"))}</text>
    </svg>`;
  }

  function buildTimelineBarSvg(m) {
    const items = m.timeline || [];
    if (!items.length) return "";
    const width = 540;
    const height = 175;
    const padL = 14, padR = 14, padT = 16, padB = 28;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const maxVal = Math.max(1, ...items.map((d) => Math.max(d.income, d.expense, d.saving)));
    const groupW = plotW / items.length;
    const barW = Math.max(4, Math.min(14, (groupW - 8) / 3));

    const gridLines = [0.25, 0.5, 0.75, 1].map((frac) => {
      const y = (padT + plotH * (1 - frac)).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3 3" />`;
    }).join("");

    const bars = items.map((d, i) => {
      const cx = padL + i * groupW + groupW / 2;
      const hInc = (d.income / maxVal) * plotH;
      const hExp = (d.expense / maxVal) * plotH;
      const hSav = (d.saving / maxVal) * plotH;
      const base = padT + plotH;
      return `
        <rect x="${(cx - barW * 1.5 - 1).toFixed(1)}" y="${(base - hInc).toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1.5, hInc).toFixed(1)}" rx="2.5" fill="#10B981" />
        <rect x="${(cx - barW * 0.5).toFixed(1)}" y="${(base - hExp).toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1.5, hExp).toFixed(1)}" rx="2.5" fill="#F43F5E" />
        <rect x="${(cx + barW * 0.5 + 1).toFixed(1)}" y="${(base - hSav).toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(1.5, hSav).toFixed(1)}" rx="2.5" fill="#2563EB" />
        <text x="${cx.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#64748B">${escXml(d.label)}</text>
      `;
    }).join("");

    return `<svg viewBox="0 0 ${width} ${height}" width="100%" style="max-height:185px;" xmlns="http://www.w3.org/2000/svg">
      ${gridLines}
      <line x1="${padL}" y1="${padT + plotH}" x2="${width - padR}" y2="${padT + plotH}" stroke="#CBD5E1" stroke-width="1.2" />
      ${bars}
    </svg>`;
  }

  function generateReportHtml(report) {
    const m = report;
    const lang = m.lang;
    const cur = m.currency;
    const scoreColor = m.healthScore >= 85 ? "#059669" : (m.healthScore >= 70 ? "#2563EB" : (m.healthScore >= 50 ? "#D97706" : "#E11D48"));

    const topCatsHtml = m.categoryBreakdown.length
      ? m.categoryBreakdown.slice(0, 6).map((c) => {
          const fillPct = Math.min(100, c.cap > 0 ? c.pct : c.sharePct);
          const barColor = c.cap > 0 && c.pct >= 100 ? "#E11D48" : (c.cap > 0 && c.pct >= 80 ? "#F59E0B" : "#2563EB");
          const metaRight = c.cap > 0
            ? `${formatMoney(c.spent, cur)} / ${formatMoney(c.cap, cur)} (${c.pct}%)`
            : `${formatMoney(c.spent, cur)} (${c.sharePct}%)`;
          return `
            <div class="cat-bar-item">
              <div class="cat-bar-head">
                <span class="cat-bar-name">${escHtml(c.name)}</span>
                <span class="cat-bar-val">${escHtml(metaRight)}</span>
              </div>
              <div class="cat-track"><div class="cat-fill" style="width:${fillPct}%; background:${barColor};"></div></div>
            </div>`;
        }).join("")
      : `<p class="muted">${escHtml(rt(lang, "no_data_period"))}</p>`;

    const recsHtml = (m.recommendations || []).map((rec) => `
      <div class="rec-card ${escHtml(rec.level)}">
        <div class="rec-title">${escHtml(rec.title)}</div>
        <div class="rec-body">${escHtml(rec.body)}</div>
      </div>
    `).join("");

    const movRowsHtml = m.movements.length
      ? m.movements.slice(0, 120).map((r) => `
          <tr>
            <td>${escHtml(r.date)}</td>
            <td><strong>${escHtml(r.title)}</strong></td>
            <td><span class="pill ${escHtml(r.type)}">${escHtml(r.typeLabel)}</span></td>
            <td>${escHtml(r.category)}</td>
            <td>${escHtml(r.account)}</td>
            <td class="num ${escHtml(r.type)}">${r.type === "income" ? "+" : (r.type === "transfer" ? "⇄ " : "-")}${escHtml(formatMoney(r.amount, cur))}</td>
          </tr>
        `).join("")
      : `<tr><td colspan="6" class="muted" style="text-align:center; padding:16px;">${escHtml(rt(lang, "no_data_period"))}</td></tr>`;

    return `<!DOCTYPE html>
<html lang="${escHtml(lang)}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Compi! · ${escHtml(m.periodTitle)} · ${escHtml(m.periodLabel)}</title>
<style>
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #0F172A;
    background: #FFFFFF;
    font-size: 12px;
    line-height: 1.45;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page { max-width: 820px; margin: 0 auto; padding: 8px 4px 24px; }
  .banner {
    background: linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #0284C7 100%);
    color: #FFFFFF;
    border-radius: 16px;
    padding: 20px 22px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    margin-bottom: 16px;
  }
  .brand-row { display: flex; align-items: center; gap: 12px; }
  .logo-badge {
    width: 46px; height: 46px; border-radius: 14px;
    background: rgba(255,255,255,0.14);
    border: 1.5px solid rgba(255,255,255,0.34);
    display: flex; align-items: center; justify-content: center;
    overflow: hidden; flex-shrink: 0;
  }
  .logo-badge img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: 12px; }
  .banner h1 { font-size: 20px; font-weight: 800; letter-spacing: -0.02em; }
  .banner .sub { font-size: 11.5px; opacity: 0.9; margin-top: 2px; }
  .score-box {
    background: rgba(255,255,255,0.15);
    border: 1px solid rgba(255,255,255,0.28);
    border-radius: 14px;
    padding: 10px 14px;
    text-align: center;
    min-width: 118px;
  }
  .score-num { font-size: 24px; font-weight: 900; line-height: 1.1; }
  .score-lbl { font-size: 10px; opacity: 0.9; text-transform: uppercase; letter-spacing: 0.04em; }
  .meta-bar {
    display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px;
    font-size: 11px; color: #475569; margin-bottom: 14px; padding: 0 4px;
  }
  .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 16px; }
  .kpi {
    border: 1px solid #E2E8F0; border-radius: 12px; padding: 12px 13px; background: #F8FAFC;
    break-inside: avoid;
  }
  .kpi-lbl { font-size: 10.5px; color: #64748B; font-weight: 600; text-transform: uppercase; letter-spacing: 0.03em; }
  .kpi-val { font-size: 17px; font-weight: 800; margin-top: 4px; font-variant-numeric: tabular-nums; }
  .kpi-val.inc { color: #059669; }
  .kpi-val.exp { color: #E11D48; }
  .kpi-val.sav { color: #2563EB; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1.25fr; gap: 12px; margin-bottom: 14px; }
  .card {
    border: 1px solid #E2E8F0; border-radius: 14px; padding: 14px 16px; background: #FFFFFF;
    margin-bottom: 14px; break-inside: avoid;
  }
  .card h2 { font-size: 13.5px; font-weight: 800; color: #0F172A; margin-bottom: 10px; }
  .donut-wrap { display: flex; align-items: center; gap: 14px; }
  .split-rows { flex: 1; display: flex; flex-direction: column; gap: 8px; }
  .split-row { display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; }
  .dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: 6px; }
  .legend-row { display: flex; gap: 14px; font-size: 10.5px; color: #475569; margin-bottom: 6px; }
  .cat-bar-item { margin-bottom: 8px; }
  .cat-bar-head { display: flex; justify-content: space-between; font-size: 11.5px; margin-bottom: 4px; }
  .cat-bar-name { font-weight: 700; }
  .cat-bar-val { color: #475569; font-variant-numeric: tabular-nums; }
  .cat-track { height: 7px; background: #F1F5F9; border-radius: 999px; overflow: hidden; }
  .cat-fill { height: 100%; border-radius: 999px; }
  .rec-grid { display: grid; grid-template-columns: 1fr; gap: 8px; }
  .rec-card {
    border-radius: 11px; padding: 10px 13px; border: 1px solid #E2E8F0; border-left-width: 4px;
    background: #F8FAFC; break-inside: avoid;
  }
  .rec-card.good { border-left-color: #10B981; background: #ECFDF5; }
  .rec-card.warn { border-left-color: #F59E0B; background: #FFFBEB; }
  .rec-card.alert { border-left-color: #E11D48; background: #FFF1F2; }
  .rec-card.tip { border-left-color: #2563EB; background: #EFF6FF; }
  .rec-title { font-weight: 800; font-size: 12px; color: #0F172A; margin-bottom: 3px; }
  .rec-body { font-size: 11.5px; color: #334155; }
  .snap-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .snap-pill { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 10px 12px; }
  .snap-pill span { font-size: 10.5px; color: #64748B; display: block; }
  .snap-pill strong { font-size: 14px; font-weight: 800; font-variant-numeric: tabular-nums; }
  table { width: 100%; border-collapse: collapse; font-size: 11px; }
  th {
    text-align: left; background: #0F172A; color: #FFFFFF; padding: 7px 8px;
    font-weight: 700; font-size: 10.5px;
  }
  th:first-child { border-radius: 8px 0 0 0; }
  th:last-child { border-radius: 0 8px 0 0; text-align: right; }
  td { padding: 7px 8px; border-bottom: 1px solid #E2E8F0; vertical-align: middle; }
  tr:nth-child(even) td { background: #F8FAFC; }
  td.num { text-align: right; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
  td.num.income { color: #059669; }
  td.num.expense { color: #E11D48; }
  td.num.saving { color: #2563EB; }
  .pill { display: inline-block; padding: 2px 7px; border-radius: 999px; font-size: 10px; font-weight: 700; }
  .pill.income { background: #DCFCE7; color: #166534; }
  .pill.expense { background: #FFE4E6; color: #9F1239; }
  .pill.saving { background: #DBEAFE; color: #1E40AF; }
  .muted { color: #64748B; font-size: 11.5px; }
  @media (max-width: 640px) {
    .kpi-grid { grid-template-columns: repeat(2, 1fr); }
    .grid-2 { grid-template-columns: 1fr; }
    .snap-grid { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>
  <div class="page">
    <div class="banner">
      <div class="brand-row">
        <div class="logo-badge"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAwh0lEQVR42pV9aaxl2XXWt9be59773qtXU3d19eCeYrttp+1MjkliE5yQhASJBJBQIkAQFCUgxCCRCBT+RPkHCP4ggQChSEAQIooUIREIiXFmEuOpG4+x2922u7q7uqprePXGe+85ey1+rLWHc9591Z2SXlfXu/eee87aa6/hW99am8498JQChPJHFff/o6jvp+bf7d/NH/L/qH+W8q/p1JWJCEoA5UswtS+WT2j+rzZ34V9N1DyC1ufRfH/N89Xf4fR9jx5A0b6D7iORDQ81EsPomgrELIryFUVgZ90QT75uLBYgAEj1NaXJretG4eeXKd90vg/SDY87lpfS6Fnr83DzYhZycz+UF4E2yZ/usxRv9s7xC3SfhY2m9DpZHbyFXXDWbU13SP5b/G+qCmf/BGfJ0wbd0kZfNb+n/T1tuKvTi0TkXxbsMyr+ouhpfdKznnWzdM7cAf6gmnfvhi0Ui6arC+EtmaB2N8iG28t/y+lvNCmaQDgLZoN26IavJGpVu15Xp+aPxgtI+Vf1osRUd5iq7QTFaMHfzCSdvSfuv0J15xFivVd9S9fabHbe7KYbYw0GMW1QdmoE2hjN5tdEWWDA6IXWfmk1p6Q88Re+gKTF3No1yddBzRqo3le4ZkR1ozToLayBapVHPFuYb2URpjea3RqdfgA2raepqdOJESfXTmpcdd6dqHKszrZqI4EgpP7tNHqftuZGqPo5AsDqt0hQBUTJ3lt2nY48PZ0Sub658d60Ouo+4Oy1vp+m08bFMLlpuemiYeQOubXdSiBSi3by+/w1baMIztevQnGjUaMMzaIhNynVPBG5xoZswXxFxL9HCCApDpnZzKMKNf6RmiBl4pvOihcwNn1l6QjlPqPeLyq5r52T5h0EBZ9aE2YCiCcfp8acUPkb2UkqoHw6wkFewGZnTM2YCbAqh6KJT6X6NyK2RQi2K1TgX6pFikQEYoJAoZJ895iUVWssMJIQbYhP8o3wyFBAyRYzEu5n8s5yNpN43Z1qdmTEVGN4v7gpEpvouJopkytBszR5GpNWc3J6n9NIwwgEJdnoRuz6DKjYLQmBIPZ6VNsFSlBxF+l+wj7GNQpT8uceS5/0TaJz2RzkxeqU3izqaa+ooCwpbYUGUHAN85vN98XEpvFMvpMJylTMcbbh9tA80gqlGqYqnZVAZNsf7DtJ3dfmqMvNAAUzUa6RKgpScUETwApN5FGzlnsFu2mT1h+8laixBg75kYgmecD9w6lN+4pOr4vbeyKqTg4Ebh2rVjMijLE5QWuKACV268WnFX4U9FDjgZoEq2ikjJwk5QVV0xYidc1XUDZRIX+MRjlwDp3Nx+C07go2J7I68Z3a5gFvmnjpRsesk8yauM18qbGjk8uwO93ikKiYGM1+oFkIGqW3NbJp/DGgago6Cg3dtnNwH+BOVs1jEStEteIXYHtdki0EU42cNiV0EDc71fTWG9PmnzpWIMII+ohjj36/YEdHoWORC0+0G9W51psFEBp4wc0NFbMydsg0cug1dNU2jKV8E1J2KWvWcTO4zCYK9YWryZYCKqbMTIAKhPMuYaiKRU9QIChUCCTNAjPAYIhIk2vSZKE2JZenBR3vq/yt525NQQ4YivBrIkXEnmX6lwYP6ZTdjFcNVzQLxVyjMeLqeItzpmIi7KUciPIkf1MQQn1Yhdt/QsjAnEp1tp4kMJlzVgbIHYSKgsQcNQJ8EarpJ2IoK9zvNxHbqUBxjEudWgA609JMMs4m1WQ3L4oSNzKzOyt/XzBH6xEXiF1YFFybbcGqELk46zbyzPuWWmwvZ7P59+Nc082AjjJccqkwBShbeMkCSOASFREB4mErMXv0JiaevAhtfskMhdhuaNX+DOhUJ8ho3GTmy5uUNoAYBGI1B6nsNpVAoXHOBCg75CBu5zm4XfVdQlzDUuLq4Byq0FFqRwWGKIsAAZELGQCrep4nTahYY2USHkcjKiBm24wiUBa7khJYBMq2cKQMVQK5WVJPogqc4IkeWkuQkzc6jW3RWzZBbTbUpFsIjts3Np+YGvNBQOAm9iWAA5TZo6LgJobrjfvntXjsBqwrBpVqvYDUoqSS7+anS6am2YY3tQByG6/irwuPorfsw1TEzKGI6Rtnl8EgdZ+T80upO4/JfIcqRvmLTkLV4sf0rAWgZnfTxKn4zaq4o2xteHb70XIAVrPrYDZhEYEouoP13eEQhJ7yB1SSPQWXGB4eVWXnDZVys9ncZH9hEY26c27ek3cxqUMNLlBlwGQPSWI7WBREgtQGBMqAJtO9FgzWbLKkicPGGj+CpSknYmfa/frGvNXZQ7oifObqB4jN4ZbEJUAD27spmOYjmFYz282SZ8d5QUC28XLS5tudCCMTREwIgYq9FlULIlUwiEAhYBEgaPFZ6k5VQw4ZpSw0khjcwJagcABE1bJqZbCkahDU3kO+cGCycDcbzMBQkQLaag48VDdG93FzyJ8zy5p5smsV+dYlaoFC02bNiRUzhE3TGQSiYNkNkzlqYt+KDEKwRWQyrSuRFAr2YhpvK90FQzwPTgaoEhaLCNIBhysFhYBzi4Ak4lBCQjb6BHGzYQ5Z83bRCHACDQRIcqGb7yJhJIglbKrQIC5s2+XkvqJNtGgM1Y7Auk0QRTztKBQKMS1nc1ZwoZFWh2nYT03TNWP9IULI7DkTmYApgAJ7FGQmiRE8jDMTRMxgd4rV6foPq2l9ZOwfrTCPiu//4KP4sx96EG+/usZC9/Ha7R6//NvH+F+fXmJnTkjJggRFsmfw5yMWN95m3EnMjSsISAGkptFKCiJFFMIAKeEqWG33OHZEGdYQdwqj2naTn9MkpcpSt6I8JmD7GGQjziBUgLLh5majLY7JQmSO7nAJpvvBhM1sW5MYlM0RB7sGV39gi56Fj4IdERuksXe4xg986G34mb/xDfjWB28j3HoJq3v3gG6Ocw/tAgvCT//r2/j3vyu4fI4xpGSmxc0TPPrRkhULSAQiyXMDQJOU90AVlMyXiCbTajFHS/5+EvGMeoR6eBYttQyNMxfgaR19iqiWzJBNRhvx1KI85dc8zFQObnY80nGtBrEJnAKIo0c95qCZQ3W+FIBApVxI7NksAYdHK/zsT70L//AvXsHBVz6PkzuvgsMa3c4uNAHHe0tcemIXWB7jL/3LhE/c2sF2WKMfbAeomyLLCQSaxOw4xIWeoKrmgN1MwWFoSmbOVAQiAKV6PUiGOdwcp4lFTzK17KM/YbZ16edPh0Ct9pOHpDl+98SqFFEYFLLwg7/HzA4ze/wfAepAHN3OBzBHhBDBHEEhAmEGhOgLFEGhA3FAiB2OloR/+g/eg7/3Pcd45fd+C7MdYOfqZWw9+jQ07kAPbmAWANGE7e0OV/sT/MbLW0jE4KYSp22URTSCQUaJd4EVagJYUtKmhKtNASnnHTRlpDQpAbX1af/OmMMyHUOIRQNzfFyxHXsQLvbZNZyCsRvU7D37DgAHEHWeGxCYXOh5YUKOeLhejw2Dj4Gxd9Djb//oU/jJ70746kc/joeeuYJ4+WHQzlVwSBhe/RLW907QzRiz8zMc9zM8HI7xtvO7eOlgjkXHGIQNCkmWsZIY2CaJoMmhihxcuC3R4g25+BCDKATqeY6BdnVBWBzSTlppUBa1bixKAbCK2Ii0kAt7bdhVsBsUiDlHMeqxPufsxLWeiCEcwNTZDiGAqHOND2U3MNtOYddMZXLTxOgH4O2Pd/iZHxnw2h98Apefugq++BjixSsI/W2ku3ew3DvELNpiz7Y7XP/6EQ5uHQD8BJZDB01Actw/MBA6NpMjZPgge7A4KJDYkSSFEEGIwUkgEsDZMiQGI0GCC7bdOuSC56amvOnf1YhvqAdoE3drm2y1OAbV4gqxgyQedjrMIBRBZBpuO8bMCgfTfCrCj1hLxEpsB21HCzVDCNhfKn7s+8/h/MFLOBjWmJ/fRtjagey9jMNXruH4zjGCrhF2txDOX0CaX8Crn30er+0Bq60OH/gTjHM7M/RDws65iPVS8H9/bwWeBUiC7QQFVj1hABB4wIwI0AhKHr9kh4sACskkldjifBbT9hwVsmNP1EASpeo3rSObuYpUknmPubXi9SX7bCtWRBA2EErYkityBJMpNGYnlLCTqQPFWKIkchMUOOJIOjx1YY0PPHyE5QB86vYu3ugXOBeAxXbAtz/DWB4cY+vyDnRYYn3zJey9eB1IS8x3AroZAzu72H7yHfja869Ab9/BF/gBPPnu2/iuDz4AZSANhK3tiI/9/hqDRMznCg6Mw54RhhWe2lVcnM/wxknA1/ZW6IgQKYBg0EaAWlhLAYTB8S/LlDWntgFAIkgmWXjtuIU7SoFfq0OIY/DN8fHGCY1SZzJ4OdtrzXbfnW92ykAAc/CwM4Kj7wbuXPNtMU4ww3c9fICf/qabuHKBwIHx4vU38O9efBzPLx9GlCXmOMLs/HksT+6gv3sL+68fYvviDubnzmNYK8LFy9h+8ins30lYf+WLON7dwif2ZthJA27cOMb2uTkCE46PBnzxjwjdVgSFhP1VwgevMH7yGy/hmYsADQMODpf4nVcZ/+rzK+wvFV0wAy6wxbD8gAEWh7AZEgRIDpmweAEnh+7tItSyZhaqjut9KNwYqp7Fkwoqti6n1uKRPjUQsqGL0TNfAlzQFl7ajgjUgbjDQB2ubAt+6pkbuPbSdXz2hXs4TjM8cI7wk1c+j2/Zvom7soPPfJXQXYygLkCT4PxDOwiLAInnsPXkO7H9xLuw9+ptHH/+D9GdC/gv+9s4UGB3l3F+d4ELWzMsFsBnn+9x+07EYifiCBF/+fEB/+Z7d/FdT+7g+M4+vvD5V/DCl17HBxcn+MfvCZh1DAkBiAwKBjGMksNSPKJK6KAKGI5q5TphxDX05BEvqCRAWkm4U34OUygJFVFwLD/DB74TmACKZvc5AO4PmDpblBBwIh2+46E9LNYHuHskGO7exdXL2+gFODha4ofxMexv/0n8+nMX8GPPHODCw7vQYRvQBAoBQnPcu32EvU9/BYvhdRxoh3/+nOJzJwHveHqBB6/uYFDFwbrH6y8s8ckvXkCaE+6p4K880eMfvW8XQzfH5z77Er7w+eu4da/HbBZwe7/HNz12Dj94tcOvvCrY7QL6rLSu3cpN1quZWaeWkEoDw035aQz3LdUVx5FXLuaHyoULWaqt1yKY1jflR544Y1As/oBDBHHnTtlsP1PE0ztH6HvBYt5h73iFW7ePsFquce9gjUeu7uKfPPEq4tZdvPB7t3Dh8gm2L+8gJcW9OyvcuX4IPTzChUuEPd7CL7+4wudljksPdqDtOfYOBqxuLfHgK/fwoTsJz1w6xq8dncfjW4q/9fgKx+FB3P76dXzquddw884KVy8vsLM9x2zW4c6x4DsvCn7jDTaBRoUOCgS2gkwB8gzaJjUmh6qCQgOBK42cLxUcWzfXA5gywj4tiE/hCS47pMT7Ge0swvcs2k0QkaGjzAyEiA4ddmiAJC05xRs39nDl4Uv41nc9issPbEGHHhiOcFe28MXnb2PON6H9gOMjgVLAmiK+/Crh3sERHp9F/MQFxr09xbC/xJYCF/uEyx1jsTvH23cO8YGLKzB3OBoWCHf28MrLt3HjzgoXznXoYsAsBmwtIiREXA2CK1sB148ZMSgGUWdLmGDBVAhamvGqdJq8myMgapl1OqqI1Re0rWNyS4bK8LMXVnIilospHKAI5j8c+eRgpgcZ+/HMOAR3yNTheAjATDEMgvV6wNuefRrPvu9xDMsjDMuTkphdemAb3dbTONg/wuroGDTrMfQCSYSLuxFPPj3D7rkZtuczRAKG9YCUFIkUEggheAFIgGFQrFc90uEJbrxxhMDALDJCZMRZROwiOAYwErYiLOkaxNBeIWhgMzepEX6JEBXSGIsRD8j/n0khUv8dT5fxaUy/aAoxDoAj16KoJGihAGnKARzNR4DdVHF0NLQDeAYKAQkzfPX4PL6Je6gqPvSn34cnn7iA5cGe2cb5HNSQti4tZrhw+ZwBaeJlSDZcR5JCBkESi0LiPFoB3olUIl4LIIUGoB8GHB2vcP3OEtGDtxAYMQZwNGxqGAQrccglWBasnEE3y5FUHRUNBEqenObaCEkxP0Snof5MLYyF/UVtTZdGlHAtVSaqxRKnZigFK7owOeCWHXTOARz/Ce4LKEA5YsGM548ew7fRF/DB73knLl5a4OjOLcSuswXkSprK98IKSE4KVSAqUDF6yKiI5+GfCo2pkQQEMvj4YH8JqOLczhykQAyMECwj75Bwc624owGR1OERBTNBxIkGWeBU6VAWAWlLYXVfWgm9SjqqpMVShSqwA1cMaOR4S8CD9h/FsTDVaAieC5AnXsRg7mrkRB3mgXFzuIgr3/ztePTKEm/c2cdssQDFgNACaA3bmQgQURc8QQeyYoqaRpIj+/m99qD2eWYtCE9Q4NLFBT78HY/h7t0VvvryHmYz26UCoBtW+PhygUNEbIUekgtOzCB2pJSp5E25TgJnVcD5RlbSBLRxxqQN2qyOBZEnDqqNPcu+nIyPobkMmbdYC0mgIqM8QUUr5OyOmiK6ELG/nuHH37/E970buHHjALNZRIzRNxiXcl/IDATXamZ7iJS1SYzHqW2TSebxZ8p6U4UiWLlxd3eG9XLAjTf20XUBsYuIXcCuLPHZI8JHV9vYCs65kFKtbGAHAgtB3DeALJgQsAs7jegMLdzfeuHY0Ic3lJKpmBdvYbBwi1qClUdBqKaHG4dNuQYAE34IEUd9h2ev9vi733EX9/YOEEJACMGdOjeQLbsAtRRDKq3E+T5eEJEk9t3zYM86CHRISF4L0LZFkAipHyBJcPXBHQzC2N1izNaHeH7Z4T8MD2BJQBcGDOLBO5sTBytIPNkibhh6LX0yr5hpfn7LqPLl74214aHhHNKmHoycITuXxm181X7XcqeXFO4PB8+QGYE7KEdEAD/74X3E9T6Wyx5dDLb7pGIkmmkr2rQEKUFUkCRBhgEyDFCxQgkRodtZoOs6iCjSeoCse+i6RxqkUESoIZVSAC6cn+Ho3hIv31rhI/FBfDpcQM+CLvRWfHGEVqXa+wxEqjOytUFDC1VG26R2A0+Iikq3L/CoeKylmQ2VgeM8/8psbqpiLvSCCeW6sIenIQTsryL+/od7fPsjx7hx6wAQRZ8U6yRYD4KhF6TBS4LJGA6kxlQTKERMsNInSEqQ5LZ0MUc36woT24pEVLGtAnGp01wqTXH/eMDR0RovhB0MIWBOCsk9DtzIJZdnSy0E42tnRW4jSpoyc1uzpG0iRmURSs8M4/QFuGUrNhdtHLblAFx/wIhdxO1jwo9+2xI/8f4TvPK1u+hXa6yJS2ZJxIjBKCddYMQQQMG7VDRZqNn3SMMASalg7MQMDtbwuTWz3SScoDzDkQiW67WTqnTczUJWEzh/aYHtLuAHwiF+iReNAhkXkXK7UnbqbMhnTbTc7pOaOU5i1EfAo6VNrTQyyYRLd2DLI214/qPtwsUfVKfNFUsaMaQDYgzYX0b8qbf3+LnvO8ZrL9/EvTv7EAEGb+q2SAkIkdF1EdIpNApCYnAgqCQM66GaniSFDmOMt4TFfIHPvXQLn/zMNdzaP8GV83N86NlH8NBOwPFqXZswvKjE3gkTWaE7W3j/jPG/jwfcIUYgsV1AZOgnVbQg+aKUXUG1j0yb8FNLg0nuA9SqAoWYNTU/rbNQatoaqEQU1Hp2wqjHy+KWuhsCA0drxruuKv7Fj/TYu3ETr71yy2rZJa5VI80yIfQJqU+QWYTOArqQEIJzdnozPaoJmTKbmcnzwPjPv/r/8Jkv3cTxKuGr1/eQRPCRT3wdf/OH3o33PnUR6yGNNm+mozPsmpci8N654iMrxk7TWKIFeWkoks4GsQa/6gM2ds8WfhihaR/MeUBLKuJR2zBRu2VP92llwE6JrAF90kXDxOiFsDMT/LMfXoEO3sBLL97EAPUQVWvk5ezlxARJgMoakADtGJFgQpLBe7zElYghqtiZz/Dbn76G//irn8WjV87j7Y9dwHuevozjkzWe+8ob+M3nX8W3vOMB9CnVcNBbjZgck9eEYUj41m3C7xzmzsncgen9xqQjhnlr0XP8UHMuPaPTznvTvLYea1fLhga4Kadxw2CHXA3TcRXBEFImHK6Bn/shwRPdbXzq+VfQJ7HqWGFH1+5GEUXqB6TEzoHVQhCLznLT0UOJE8YUf/CZa3jmycv4qT//zXj3E5fRdR2G9YCbt/fRr1ZY91Iy4mIiUfu1SBNW/RpP7SoenQdcTwMCKRJXXJ/aBqDiBxomJ23oH2+auqnEc/7flhtKp8KfKV99fPVxezSKH8g7JTBwuAS+79mIH37PCp/+1HUcnqzRzecIFEu8ryAnRYnH9QqWZDRxIkRWhEju+7QIMLf/EAGroceP/5lnsLO7gwcu7uDweIXlcg0IcGERMISIfj2U3i5pu72pMpjTMOA8Et6x1eHrR8A2jakpbc0kBypCNKYentGynXu/S7m4zopoGi2mvQAbB2i02F1D4cpkWv8RAIEFf/0DwI3rN/HazX103Qyd1wc4k3G9GUJUkZIho1DFTKwwP0sEDZbaK9gsv1ZygAIYRPDAxS0kFezdO0LgYEnYukda99BUATxlLfVaUW06aABNCdL3eHqxGHdCTnRRpyN0dIP46HS/S6EsNq2+cdyUMW6L0I1cuinxSEeNaTlSOF4rvvltgnfs3MMnP3UDy5Vg/+QEJ4Pg4nlgPp8ZVCMJy1WP4+USJ8segRiBFPMOCGEOWXAlVGU3pjiV5g9D5n8mDH2C9APSeoD2OZ/wVQu+86QmS9nTkSSsVys8tnsO20wGG5cHlZH7LC1S3rTRhvw6Cnh1QsgdN2U7GsrY2KynmyZNTLpUqfEhyP1WiiEB3/kkY3lwG9duHOK1u4d48MI5HK9OsLe/RBcjAhvO0yfBkCybPVmusb2IOL/dYT4bkCQWZjWpk2RZTi9C3t6ilqS58HUwuJpKoCfFU7bWOdumdT/gclBcmjFuDsOkrNuwOHXSA3bGAIdcGCDdNCtJ227rphGPmt7zDFXrZAMqNdNg2qlU1h4aGHjmIcbhwRJHqx6f+OIr+PK1NwAwDk8Edw9WuLV/gruHK5ysjOrx6Rdew69//Mv45BeuQb14khQVI+IMf7cesU4gkczTdOCOdByCKDZMpNGm71cFQ99jWxUPzwOSjAvpZdrRhv4vKm1R95kco9PZW43EW0ru6Z4xHS/KyFyd3i4iijkrLs57HJ6scXl3gQ++9wkcH6+xWg8QEQwpYUiK9ZAAMF68fhvXb97FO992GU88csnl3bS0+gKETOwtoxuafi14RSonaAxQIIRorAYEd4bZiEwXR40dHTTh4Y58AbQQuDLaWiBlrR2zeVxBu+hl9E375glFMVpfZg3rSLm5qJ5ajcICLm1Bhs8zpBZDYNlllBWSCGaR8PZHLuGhCzs4XiX02ZT4lhzSgN15h+9//zfgkSsXoKLogqKbsY+cqAzsvJ01NUMYvNqimQEbaiZqpUQtPBElw/NFjXIuqfJHjJ6ukCHhSmfwR2ZCZBZE1TNqtFox1m0d2SPKoxnch6FpdY4F89czwqcy3UNK/60SmuJHrUI1kB0UimEY0BEw6wIgigs7ndHNT1BsfhcIixnj6vkLmHcMSEIIjMUiYtYFn1hS42llBiUv+UkLqjVtq7DSY+7jNbNPRTlIUHxD8nJlHXhgZuhKt8DMW7MKSlN6zdIpU0KtslKpOE4HdY2HfNm8IBk3YZ8aE2HooY6+QJv0QIsWKhRCCoZgSIqTleBCALpoOUIUQeCIWcc4OB7ABOzMI+YdZ5I0YgyIHWPWBUTiOnTFCym52mSNkFrs9whtd3yi4DVsmp01UEQgKWFICX2v3uOblU3QDwMe3Cacj4yDPrkJavycmsBVN5l7HU1rRNvZv6FTnlV5ErdmPrxOJlLVSoiqurWVEcZRdgEJVkmwdwLMQkD03i8OjC4yLu50mEXCLBLObQV0gYwW0gXESJgFQmQujXjGc9XpsCm3+W5SBF6cGaz0mAs2yAUZ+50kxSAWdaWk7ouk3rsq+n7AxQA8MgvoB+f95OfTGga2Wq9NeGSKQRunPejEBzCm2EVjSkinjF4dh6be5pNnLwDJRr9AIKJ4fR+I0SAJZnWWCSGGAElWyepiQIjWSMGBEINWFJyz5otpsFpNGGXgoUA1QXWAoodoyrcBUesFEFH7rJimD0NCGiwASINCk/1uSFUyMiTENOCZc8HzC39GqZGTlgWuzllPCVgni3TaHjFh4qF1jLdUx0HjJqgWws49V6Vgbjf94h37VFkEylxSQp8S1v2ALoYywotAJV4GaYmz1TmvMQbLsjO0q03znHhYLFL7vQTQwfp+UxG+C7y332XrkryqRgA4JaxPVnh2N2LLCVhFNmoLWsqjInWiymjwn/iztMajSeXExybYB9oOSRo7nfaDOV6WrPkCRSohqebfqaJjwZduA0c9YR54xPMCgI4Jy1Vffm/Cr3ZVG62KxHjp5Vv47Y99Beu1z3OQGrWkZIsuyWGNAZDBdo2ImMb3A4be/u7XitRLVWzV2o+sAKUBJydLPLFgPHtpgWXvVbmsCakddWmKV/1Em6m3FkNKyTe3yTo72hvVGmuV7S01MY0Ju7YCSuuBVADJPJ0EEcWME67dA752j7Ez985Krb27i0XEvYOlkalGeYWMdmASRewC9g5W+PJLt3Dt+h2rd6dkZiyZRkqyRUm+ICkJhmFA6ntIL0jrhGEYsO7FErxk0EISNapZaQy3pj1dr4H1Gh9+ZNuZcLlxr7HzuRtfq8+pphnN+9vuyaZmnMOfcjGa5IolyhB3QlIbnjKsqN6mKbW9UzWBITgZFP/nlTkWgQFRzCMhBiOn7swCbu4dYG9/iXnkEu6Ja2Tm/2zPZ3jp5Vt48etv4C/8wHvx2NXzWJ6sIIPF8JK0ONM0JKRhQPL/HwZB3wtWw4BVn7BaCYZebfHE3bMoOJDTmrg60mGNtFyC+94npGhRYjSsuzyTQpufccqdh4hUJFkKRERN/KltCJUJpdpkduJJVwO+lbkIbg/gu0AHiCQsQsJvXZvh5X1gHhQvvXYPR8drLFdrvPz6Xdw+OMEffu5l7N07tkios3LkYhaxvT1HjAEf/+w1/Prvv4Dv/JYncOHcDJJMyFm7h8E0e+gH9H2P9TqhXw/20w9Y9QNW64R1L0iDLey6TxC1RYuRCym8mkMD8Gi1xMdePUAS94NOcyw2xrRlkiNoScyo7ZZvEzlFsToRbSJFY+SuTDLM2yl3fYj4rAe3fSHZx4WhIUETQ2hAZMbt44Bf+vI2/s43noAgeP6F69g/WuNkNeC9jz+I1XrAbz33NZw/N8eDF7Zx6dwCYMLxasCtuwdgZvzgh96Jhy5vY//gGFESNPVI/RppEIiPp4HabhDNmS5qFCTVpyWx6CiGUKiIksQzaS0cpG0SvLjf4+N3AuZkpg0+4E8b7a+Bi453yQi40zEI2iS98TSa15ifjGHkuUCaE5ZMF7FiORFBg/pMHYYggYQgacB2IPzO9R08c2GFH3pSceXCFo6WPSKHkmTtH63w+t4xjo5XODpaQQFsb8/wvnc+jG947AGQDji4dwQmRUoDZOjN3PjIsJyV5PBTUaMRy5ap4WgCi0VECMG4nkmdQFVrDOw7/b/dYqwTMJfkC2yN12gdcp4jpNUfsEwwMpngag0ANRncKoXCZYXvWPIBzYkHeewtPvEkbzV17IQYGsj6cXkAlDFnwn968TKQBnzo8l3ERUBiRmCrtW5vdXjb1fM+lsCy4uwrDu4dAKoISDY+TIwVkXIHukqOCMt9assxc+caguUZHGIuCdjuIBs2RcogShAAO6z45XszfPGYsI2EQWENGpLc2lp3ZA4/JbOw2+hHtE2rGlNUO1GNnq5NGizqY32pxqplLJlAfF4Euc6p5uqSabwyQGKdhcrJWkHRg8m25i+8+CBePYr4c4/cxUxWOFxaSS8wo/dBHdzkGOQkKoaCNYFS8rkOnvnq6SIHFaoII8J6A0K0rDpGm8JCZSQZFXPFTOgT4WIQfPRwgV/bm2EBy5ht3odao7fC84CcQJTIwfD9SdSDPPYgB4EyHn4YMzuMiArKWfjrkurYR0wGlVKy7nOngRPl6YUJpANUI0QFQQe7DIA5d/gf1x/AHx2ew/deuYN3bu1jTgkyJKj0EEk+YNE5RapgpLrDysPU+aOWr3lphSzjjpEQmBC7YLTzzsheORkUx7BSXmSxETgXO+B39+f4z7e3MIMnlEJ2f0mKZaDG5EiT/lJqxpjl3dhOyxrh15RnRVz8eYyKzZWOeKouzA13ulDyGHVsdjOjrYxQq6xMsGLBgjtDxB/sXcJuOsDjuIOlMFryGKtPs/XkKhXcBuiToh8E/WCRzWoQDL79iRSzLmA+i5jNrIe4m7EtRCRjaXMdp1myagHOMfCRezP8wo0tm7AlPhvIkzlK7vAbjc+OOMPbeaRxmaI4Gpc7mcFHEyc8Gkid8XWvMFHgMgjVukSMtZDZydYvlewGhKE8WHRUc2SzuUnRs2IWBErAIzuCYd3jzuHSmuFy40e23dmZZkgYWip0zITIhNgRZsQIbP1di3nnQreGCwP0qtCLFjLQJ2AeTDC/eH2GX3mjw1wBeDKJZDkDJTO3lJroR5rJK8U/2nsKaCPtiN9p5V6nUVCd/Z9JWfCeAVIxxrOWyWs2gUoJigGkhueIGmeeSIzXpANIImxeVfJFT1hpxJWtAc9eWiKdbOE89ViuevRrQeoV63bM5MSRBjK73kVCjIQYAxYzxs72DIt5tN/PTPjko3CYGpqUUMllLnaEa8cB//brAR/bY5yDgXOipvk6JBe61NHGKqCUTY8UM8NtDtV638a9YsLKa3rEdNwTrM0UdHc6FLxwIz4F1+2nkt8gZb/gjloUQkNJbgTsPX2MlBIuhQFXtgR3h4CtBRAD0AdjSKdUx1HmBQiwKCaw1ZtDZMw6xvai8+JNRBeB2AWwd2NSc6pGNjeiiu1ASMr4nzcJv/gy4fYKOE/qA57UWBTJ2RReY87/n3eBZhOlPjITZFFa6VvQwuQQnVBcmpyAzl1+ajKHHc3cZ3ZTk7si60iZOmSJIRS8D8AauQkRHGySirL1iVlvmE3OCoHQa8B3P3SMv/bkXWAYsLdUz27Npqs4WOXaz3kHeO1gPguYzyNmMxtrE6M32XEdiVwKOWLX2Y6GmDy3R/iv14BP3QVmUETYsD9k4Q/iPsCrbsk6XihZv7A44ioiHvU0ERFqsJDLkNpEbJNeyLEJQtNYoEJlYqKtIoPVBthBrO5aHI/3HpMESMi+IFqiJWqsNhawMFQjEozx9tHrW3j9JOCvPrGPJ7dPcNxHHEcg5ZqE1BpCYCBGRtcFdNEFHozObhpPZTJvA+5ixorFjLAUxifvAv/9VcXHbgNDAnbYmj36bF6K5ufxxjq2/0nLXGnLiptDIZz2ptI0PRaovJnaPi061h2gDemxcdYhs7+8cha4jK3U4P0AMPIUQvApiP77PKogcKWvew8ZAiNGE8w8ED74wDG+56FDPLUzgNVaRAefPhLYmA1Z0wNbmGnN4HXKIpOZslkgdGyfv34CfPIO4zdvAp+7Z7tri2wm9CA5XPSxMz7GzEaawRO/bH6qL1Dk+N9tUNLqH0VHw1ptZJ2O2YS0cQE2nEzh2s0+W7lQUkKwBWFrZM4dBOqz4cjbOgnBR9jkkWa1ZyD3FEefL70Uxk5UvOdCj/dfXuNd59e4upWwE9QimTxvNM8YJXPIzPkHGERxMDBeO2H80T3Cc3cUn7unuL229tSFJS1ISUZFJKgPbMqLIfnHoQcxDKmYJK3Z/6gYI+MSpQ7NQUPtoURNC9gZC4BJkzZX2yU+0SrYTOU8kIl8fEueoEVl+Kr3DIRQx19SbW0lnxUdol1nqca0Pt8pHt0WPH4u4dHthCvbiotzYCuW4bxYJ8JhIuytgZtLwrUj4NqR4saKcDyY+VqwInq2bsBcqrWNjOdkjD95+dG1HYM0UIOUQhTlXSBNzC9tLUBLflESsFF70pvuAIwIt1D4nCDv/MvzovNIQ5+CG/JBCO24Yp4uQsg9+3V6el6MXLZkghiIgd5vl0kRfTgveftPgmWzWvq5BYEUHauNHStly1RJUj5+skQqGU6GFFYdJc8BtE5QVI9wSLKjFXCqLAlpauiSR1q2BzyMTvp4q+cHtMdBJbUJ6d6mmT1+qQ8GKpAApWQYEXMxVQiDaQzUHTmVIRf28LaYQmRAXwBmnDCnfO5A7Xi3tNc02/qyKudHnZk3aGtiUh2E0UAaiia+lwov5ARUHc4uIbcP4yO1wRxKTYSTzyIoKQCNCFvVD9CbT09vJ2iVoU0wFJAC+xB9G36XbTOSnzZBtQbKPqtZla2ZgczBMXk9gYO1goINSyLn17ElQ8LsZNrCHvA51s0NTqp4rTBUx2y9UhRx50nZtPgEXRIpEeUY86/oJkl2vlTLvKiN5DqFYxvueinUtFMT8Wanl2jDDVUGUiY8uUaK7zWysZBmfuoXU0plEZTs3AEDwRikyfMDMe6/N1zYbjCcXrxNtLbdZsSzaZ8a0ZTH9BrjCKVcMShFFUwEXHZFma6rTfZbhZ9NVoZHyP0J+QGhOj6zcMN9YXKY5xmEuFPNMjm2zdg7S+Fs5qxP2abK5vGT+bADSj45JJ9IkeNlckhDqERJUuDkPNlcy0RCbcbAFFZenvabGRtl2ntbODElsdquZ7Z5dL1DHtIIXTMYqFSYIJQBunx2gjS7UT130bOJ0Wd1bsQ6XeL+hxm2VbIiPG5MlIifUuEnTwhbZ0u+iihIk3cXamlCLj0QSbzDqU7iEqqdJCOyawZOmom37flOmgeQZxuh7dji7EilWC7R5G9pHW2VZKGcEJUdgoatV3H+Mw701E3sz1Gj9uZDjXWycJIbDbLz8SQpn1BhSQiXA3do8PyNtZ6kmkM+rh0npARh8ZAun/1Iddwj6+gYw3yqYD28gUq1qVAI87yePD1bKsEgtyYVuk01/CW71eb4Q2oP4xbUk5oacraODvWbnP3Nk9ZebDrG6oxjfUnb+RJNtkwolanM47eBPglIARryHH6u5/yQbWFWshCOLD23DvS6SKp1zEvuAWgPDqPJGRP5eKMa8GmJlEqmmwWfd4ig0G0y7YQa6JszCpwhBDGhK40TL2068DFtYSScfajPeGTZ5JyTdtj0qT8ymiedHyqjj6atAh18tg4ZW8IwI0NNU541pwZqaIKfauSTRqgdrEFNZNHMLNLJuavNvDVtunkEOqFbNmeEjfAcLQe3cTlPkmvHTdP/kBMvlUZI02M3m3s0OJw2tDBRe4zVH+dc4fGYY4g1tFHQZuWknJtQKmzJQzBWA+1aPmiqR+GqU0RsIbjM/rGKp0+larVN2xCvoVBSw7jT2tCREyYSHTVUjFqaSojamDpt+ci0gfyPjceh64YtkM1RpA1vnR7VvLFJO99YmQZlw6/zsBSLlCoEQK1vSA5Z+g7RctCmH2yl1eyYmWpbp6gpfNA4F9BxRwQJxnTmZiFUxmc9WtEqh1mCehaPlr4wEYwpiPfT2Q2vjwMgHc8N3XwVmrRlT+548m8lAZL1Yo1P4cspfgbsMvzbdPt4bpGofms2NazjeoWOCtZaGrYzRabM7PSEsNLqc9RC9ZzP0ekttaAyavjI7GvRyuuhtlVJNwU4G0RKpzhY8dRrOnEmLXynG76kQfmyTdTcV9WGiewLIWpZMWeH6tDG6HAD1OobVZynxOMTddKG/FSo66gZcWlGVZq0R7aHPY9JyXl8Qml90DMcax2X/ubnom5YjHhqosH0BNCzrqoTIeiI+F4y+Dwiphz5wzI6OLlQAos/QC1yQ8uZYNrMfhwXUGt3Z9stmVtredIYXY43bOADqDaMjurfVKiYKhqN8JnOgcZYUU+ByjR+71lYUDmWimh8NuPocB/FmZ18hGa6VnZc1tFoqKgf1lw4mA33VGz2MrWJoVfUuHCWTgFVlQbT9vDSpNFE247KcQtXXcfahZ/KnOjJ0WrTxnVqfVDb/K2nCy+gjU4inmXaadRQqc0laKNp23gufQPm5dJkngtUhzvVbstcfy4Hw5V8YCIr0rH50VOyHGWpijM0t2m3zYXzUcjb4Pg6ac2qdJ+xl2yHidwvkKFN5NyNSk0V09Y6iun06INTrpzGB3O0N5/8LEie4AstQzs/obRz3vw0bqFmXoObLdJTM3po1MNLtc+tuVFpG1ja4+/uF5QTjdqNxmMM6NSZbXQfPCje30Wcnnqj0wvT6Pj30fX1jKkh5WqnyDLNPiI9PffOoWnS3Eo17lVu31fOp4eeisNbLc8LRQ2JDdTul0lESe0Bo1O50lm9vqeEn68R7xvL0v0Xpfyep1NuaIxWTsbbtEcv07TbfMN+pWlikvNKmlA9RpNEdGR6Wl+gzWDXU4LF/Y9WJj1LTFQzdNIJ6k8b0ygH4/44GfBEItpwQUGjh3gLEdjGh9HRUbB1+u1oTMypgVI6EpBOYkWdgGQ0iarH54Ntnnxypj0Z+YJJ8f0tCOL/A+7IVxRaO1NVAAAAAElFTkSuQmCC" alt="Compi!" /></div>
        <div>
          <h1>${escHtml(m.periodTitle)} · ${escHtml(m.periodLabel)}</h1>
          <div class="sub">${escHtml(rt(lang, "brand_sub"))}</div>
        </div>
      </div>
      <div class="score-box">
        <div class="score-lbl">${escHtml(rt(lang, "health_score"))}</div>
        <div class="score-num">${m.healthScore}<span style="font-size:12px; opacity:0.8;">/100</span></div>
        <div class="score-lbl" style="color:#FFFFFF; font-weight:700;">${escHtml(m.healthGrade)}</div>
      </div>
    </div>

    <div class="meta-bar">
      <span><strong>${escHtml(rt(lang, "prepared_for"))}:</strong> ${escHtml(m.userName)}</span>
      <span><strong>${escHtml(rt(lang, "generated_on"))}:</strong> ${escHtml(m.generatedAt)} · ${escHtml(cur)}</span>
    </div>

    <div class="kpi-grid">
      <div class="kpi">
        <div class="kpi-lbl">${escHtml(rt(lang, "kpi_income"))}</div>
        <div class="kpi-val inc">${escHtml(formatMoney(m.totalIncome, cur))}</div>
      </div>
      <div class="kpi">
        <div class="kpi-lbl">${escHtml(rt(lang, "kpi_expense"))}</div>
        <div class="kpi-val exp">${escHtml(formatMoney(m.totalExpense, cur))}</div>
      </div>
      <div class="kpi">
        <div class="kpi-lbl">${escHtml(rt(lang, "kpi_saving"))}</div>
        <div class="kpi-val sav">${escHtml(formatMoney(m.totalSaving, cur))}</div>
      </div>
      <div class="kpi">
        <div class="kpi-lbl">${escHtml(rt(lang, "kpi_net"))}</div>
        <div class="kpi-val" style="color:${scoreColor};">${escHtml(formatMoney(m.netBalance, cur))}</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card" style="margin-bottom:0;">
        <h2>${escHtml(rt(lang, "sec_503020"))}</h2>
        <div class="donut-wrap">
          ${buildDonutSvg(m)}
          <div class="split-rows">
            <div class="split-row">
              <span><i class="dot" style="background:#2563EB;"></i>${escHtml(rt(lang, "needs"))}</span>
              <strong>${m.split.needs.pct}% <span class="muted">(${rt(lang, "target_lbl")} ${m.split.needs.targetPct}%)</span></strong>
            </div>
            <div class="split-row">
              <span><i class="dot" style="background:#F59E0B;"></i>${escHtml(rt(lang, "wants"))}</span>
              <strong>${m.split.wants.pct}% <span class="muted">(${rt(lang, "target_lbl")} ${m.split.wants.targetPct}%)</span></strong>
            </div>
            <div class="split-row">
              <span><i class="dot" style="background:#10B981;"></i>${escHtml(rt(lang, "savings"))}</span>
              <strong>${m.split.savings.pct}% <span class="muted">(${rt(lang, "target_lbl")} ${m.split.savings.targetPct}%)</span></strong>
            </div>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:0;">
        <h2>${escHtml(rt(lang, "sec_evolution"))}</h2>
        <div class="legend-row">
          <span><i class="dot" style="background:#10B981;"></i>${escHtml(rt(lang, "kpi_income"))}</span>
          <span><i class="dot" style="background:#F43F5E;"></i>${escHtml(rt(lang, "kpi_expense"))}</span>
          <span><i class="dot" style="background:#2563EB;"></i>${escHtml(rt(lang, "kpi_saving"))}</span>
        </div>
        ${buildTimelineBarSvg(m)}
      </div>
    </div>

    <div class="card">
      <h2>${escHtml(rt(lang, "sec_recs"))}</h2>
      <div class="rec-grid">${recsHtml}</div>
    </div>

    <div class="card">
      <h2>${escHtml(rt(lang, "sec_top_cats"))}</h2>
      ${topCatsHtml}
    </div>

    <div class="card">
      <h2>${escHtml(rt(lang, "sec_accounts_debts"))}</h2>
      <div class="snap-grid">
        <div class="snap-pill">
          <span>${escHtml(rt(lang, "liquid_total"))}</span>
          <strong>${escHtml(formatMoney(m.totalLiquid, cur))}</strong>
        </div>
        <div class="snap-pill">
          <span>${escHtml(rt(lang, "debt_owed_total"))}</span>
          <strong style="color:#E11D48;">${escHtml(formatMoney(m.totalDebtOwed, cur))}</strong>
        </div>
        <div class="snap-pill">
          <span>${escHtml(rt(lang, "debt_lent_total"))}</span>
          <strong style="color:#059669;">${escHtml(formatMoney(m.totalToCollect, cur))}</strong>
        </div>
      </div>
    </div>

    <div class="card" style="break-inside:auto;">
      <h2>${escHtml(rt(lang, "sec_movements"))} (${m.movements.length})</h2>
      <table>
        <thead>
          <tr>
            <th>${escHtml(rt(lang, "col_date"))}</th>
            <th>${escHtml(rt(lang, "col_title"))}</th>
            <th>${escHtml(rt(lang, "col_type"))}</th>
            <th>${escHtml(rt(lang, "col_category"))}</th>
            <th>${escHtml(rt(lang, "col_account"))}</th>
            <th>${escHtml(rt(lang, "col_amount"))}</th>
          </tr>
        </thead>
        <tbody>${movRowsHtml}</tbody>
      </table>
    </div>
  </div>
</body>
</html>`;
  }

  /* ==================== GENUINE MULTI-SHEET .XLSX GENERATOR ==================== */
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function utf8Bytes(str) {
    return new TextEncoder().encode(String(str));
  }

  function buildZipStore(entries) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const entry of entries) {
      const nameBytes = utf8Bytes(entry.name);
      const data = entry.data instanceof Uint8Array ? entry.data : utf8Bytes(entry.data);
      const crc = crc32(data);
      const size = data.length;

      // Local File Header (30 bytes + name)
      const lf = new Uint8Array(30 + nameBytes.length);
      const lfv = new DataView(lf.buffer);
      lfv.setUint32(0, 0x04034b50, true);
      lfv.setUint16(4, 20, true);
      lfv.setUint16(6, 0x0800, true); // UTF-8 flag
      lfv.setUint16(8, 0, true); // Store (no compression)
      lfv.setUint16(10, 0, true);
      lfv.setUint16(12, 0x5821, true);
      lfv.setUint32(14, crc, true);
      lfv.setUint32(18, size, true);
      lfv.setUint32(22, size, true);
      lfv.setUint16(26, nameBytes.length, true);
      lfv.setUint16(28, 0, true);
      lf.set(nameBytes, 30);

      localParts.push(lf, data);

      // Central Directory Header (46 bytes + name)
      const cd = new Uint8Array(46 + nameBytes.length);
      const cdv = new DataView(cd.buffer);
      cdv.setUint32(0, 0x02014b50, true);
      cdv.setUint16(4, 20, true);
      cdv.setUint16(6, 20, true);
      cdv.setUint16(8, 0x0800, true);
      cdv.setUint16(10, 0, true);
      cdv.setUint16(12, 0, true);
      cdv.setUint16(14, 0x5821, true);
      cdv.setUint32(16, crc, true);
      cdv.setUint32(20, size, true);
      cdv.setUint32(24, size, true);
      cdv.setUint16(28, nameBytes.length, true);
      cdv.setUint16(30, 0, true);
      cdv.setUint16(32, 0, true);
      cdv.setUint16(34, 0, true);
      cdv.setUint16(36, 0, true);
      cdv.setUint32(38, 0, true);
      cdv.setUint32(42, offset, true);
      cd.set(nameBytes, 46);
      centralParts.push(cd);

      offset += lf.length + data.length;
    }

    const centralOffset = offset;
    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);

    // End of Central Directory (22 bytes)
    const eocd = new Uint8Array(22);
    const eocdv = new DataView(eocd.buffer);
    eocdv.setUint32(0, 0x06054b50, true);
    eocdv.setUint16(4, 0, true);
    eocdv.setUint16(6, 0, true);
    eocdv.setUint16(8, entries.length, true);
    eocdv.setUint16(10, entries.length, true);
    eocdv.setUint32(12, centralSize, true);
    eocdv.setUint32(16, centralOffset, true);
    eocdv.setUint16(20, 0, true);

    const totalLen = centralOffset + centralSize + eocd.length;
    const out = new Uint8Array(totalLen);
    let pos = 0;
    for (const p of localParts) { out.set(p, pos); pos += p.length; }
    for (const p of centralParts) { out.set(p, pos); pos += p.length; }
    out.set(eocd, pos);
    return out;
  }

  function colLetter(idx) {
    let n = idx + 1;
    let s = "";
    while (n > 0) {
      const rem = (n - 1) % 26;
      s = String.fromCharCode(65 + rem) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  /* Style indices matching buildExecutiveStylesXml() */
  const XS = {
    PLAIN: 0,
    TITLE: 1,
    SUBTITLE: 2,
    NAVY_HDR: 3,
    NAVY_HDR_L: 4,
    SKY_HDR: 5,
    ROSE_HDR: 6,
    PEACH_HDR: 7,
    MINT_HDR: 8,
    LAV_HDR: 9,
    SAFE_HDR: 10,
    KPI_LBL: 11,
    KPI_CUR: 12,
    KPI_CUR_POS: 13,
    KPI_CUR_NEG: 14,
    CELL: 15,
    CELL_C: 16,
    CELL_CUR: 17,
    CELL_PCT: 18,
    ZEBRA: 19,
    ZEBRA_C: 20,
    ZEBRA_CUR: 21,
    ZEBRA_PCT: 22,
    TOTAL_LBL: 23,
    TOTAL_CUR: 24,
    TOTAL_PCT: 25,
    POS_CUR: 26,
    NEG_CUR: 27,
    XFER_TXT: 28,
    SAFE_VAL: 29,
    SAFE_TXT: 30,
    BADGE_OK: 31,
    BADGE_WARN: 32,
    BADGE_ERR: 33,
    CELL_WRAP: 34,
    ZEBRA_WRAP: 35,
    TOTAL_C: 36,
    KPI_SUB: 37
  };

  function xlText(lang, key) {
    const dict = {
      es: {
        annual_title: "RESUMEN FINANCIERO ANUAL",
        annual_tab: "Resumen Anual",
        dash_tab: "Dashboard",
        movs_tab: "Movimientos",
        accounts_tab: "Cuentas_Presupuesto",
        kpi_inc: "TOTAL INGRESOS",
        kpi_exp: "TOTAL GASTOS",
        kpi_sav: "TOTAL AHORRADO",
        kpi_net: "SALDO NETO / CAJA",
        consolidado: "CONSOLIDADO MENSUAL (REAL)",
        kpis_hdr: "INDICADORES CLAVE DE DESEMPEÑO (KPIs)",
        row_inc: "Ingreso Total",
        row_fix: "Gastos Fijos (Facturas)",
        row_var: "Gastos Variables",
        row_debt: "Pago de Deuda",
        row_out: "Total Egresos Operativos y Deuda",
        row_sav: "Ahorros Realizados",
        row_net: "Flujo Neto / Restante",
        row_cum: "Saldo Acumulado",
        kpi_sav_rate: "Tasa de Ahorro Real (%)",
        kpi_exec_rate: "Ejecución de Egresos vs Plan (%)",
        total_anual: "TOTAL ANUAL",
        chart_trend: "Tendencia: Ingresos, Gastos y Ahorro",
        chart_dist_annual: "Distribución Anual de Egresos y Ahorro",
        chart_503020: "Distribución 50/30/20",
        sec_503020: "RESUMEN 50/30/20",
        sec_fixed: "FACTURAS (GASTOS FIJOS)",
        sec_variable: "GASTOS VARIABLES",
        sec_savings: "AHORROS Y METAS",
        sec_debts: "PAGO DE DEUDAS Y PRÉSTAMOS",
        sec_safe: "SEGURO PARA GASTAR HOY",
        sec_q_comp: "COMPARATIVA QUINCENAL (Q1 vs Q2)",
        sec_top5: "TOP 5 GASTOS DEL PERÍODO",
        sec_recs: "DIAGNÓSTICO Y RECOMENDACIONES",
        sec_op_acc: "CUENTAS OPERATIVAS (DISPONIBLE)",
        sec_sav_acc: "CUENTAS DE AHORRO Y DÚO",
        sec_lent: "POR COBRAR (PRESTADO)",
        col_status: "Estado",
        col_due: "Día",
        col_q1: "Quincena 1",
        col_q2: "Quincena 2",
        col_var: "Variación",
        paid_ok: "✓ Pagado",
        paid_pend: "Pendiente",
        safe_liquid: "Disponible en cuentas operativas",
        safe_comm: "Compromisos pendientes (fijos + cuotas)",
        safe_free: "Saldo libre seguro",
        safe_days: "Días restantes del ciclo",
        safe_daily: "Cupo diario seguro",
        no_items: "Sin registros en esta sección",
        total_lbl: "TOTAL",
        mode_biweekly: "Modo Quincenal",
        mode_monthly: "Modo Mensual"
      },
      en: {
        annual_title: "ANNUAL FINANCIAL SUMMARY",
        annual_tab: "Annual Summary",
        dash_tab: "Dashboard",
        movs_tab: "Transactions",
        accounts_tab: "Accounts_Budget",
        kpi_inc: "TOTAL INCOME",
        kpi_exp: "TOTAL EXPENSES",
        kpi_sav: "TOTAL SAVED",
        kpi_net: "NET BALANCE",
        consolidado: "MONTHLY CONSOLIDATED (ACTUAL)",
        kpis_hdr: "KEY PERFORMANCE INDICATORS (KPIs)",
        row_inc: "Total Income",
        row_fix: "Fixed Bills",
        row_var: "Variable Expenses",
        row_debt: "Debt Payments",
        row_out: "Total Outflows & Debt",
        row_sav: "Savings Made",
        row_net: "Net Cash Flow",
        row_cum: "Cumulative Balance",
        kpi_sav_rate: "Actual Savings Rate (%)",
        kpi_exec_rate: "Outflows vs Plan (%)",
        total_anual: "ANNUAL TOTAL",
        chart_trend: "Trend: Income, Expenses & Savings",
        chart_dist_annual: "Annual Outflows & Savings Split",
        chart_503020: "50/30/20 Split",
        sec_503020: "50/30/20 SUMMARY",
        sec_fixed: "FIXED BILLS",
        sec_variable: "VARIABLE EXPENSES",
        sec_savings: "SAVINGS & GOALS",
        sec_debts: "DEBTS & LOANS",
        sec_safe: "SAFE TO SPEND TODAY",
        sec_q_comp: "BIWEEKLY COMPARISON (Q1 vs Q2)",
        sec_top5: "TOP 5 EXPENSES",
        sec_recs: "DIAGNOSIS & RECOMMENDATIONS",
        sec_op_acc: "OPERATING ACCOUNTS (LIQUID)",
        sec_sav_acc: "SAVINGS & DUO ACCOUNTS",
        sec_lent: "TO COLLECT (LENT)",
        col_status: "Status",
        col_due: "Day",
        col_q1: "Payroll 1",
        col_q2: "Payroll 2",
        col_var: "Variance",
        paid_ok: "✓ Paid",
        paid_pend: "Pending",
        safe_liquid: "Liquid operating balance",
        safe_comm: "Pending commitments (fixed + debts)",
        safe_free: "Safe free balance",
        safe_days: "Days left in cycle",
        safe_daily: "Safe daily budget",
        no_items: "No records in this section",
        total_lbl: "TOTAL",
        mode_biweekly: "Biweekly Mode",
        mode_monthly: "Monthly Mode"
      },
      pt: {
        annual_title: "RESUMO FINANCEIRO ANUAL",
        annual_tab: "Resumo Anual",
        dash_tab: "Dashboard",
        movs_tab: "Movimentações",
        accounts_tab: "Contas_Orcamento",
        kpi_inc: "TOTAL RECEITAS",
        kpi_exp: "TOTAL DESPESAS",
        kpi_sav: "TOTAL POUPADO",
        kpi_net: "SALDO LÍQUIDO",
        consolidado: "CONSOLIDADO MENSAL (REAL)",
        kpis_hdr: "INDICADORES-CHAVE (KPIs)",
        row_inc: "Receita Total",
        row_fix: "Contas Fixas",
        row_var: "Gastos Variáveis",
        row_debt: "Pagamento de Dívidas",
        row_out: "Total Saídas e Dívidas",
        row_sav: "Poupança Realizada",
        row_net: "Fluxo Líquido",
        row_cum: "Saldo Acumulado",
        kpi_sav_rate: "Taxa de Poupança Real (%)",
        kpi_exec_rate: "Execução vs Plano (%)",
        total_anual: "TOTAL ANUAL",
        chart_trend: "Tendência: Receitas, Gastos e Poupança",
        chart_dist_annual: "Distribuição Anual",
        chart_503020: "Distribuição 50/30/20",
        sec_503020: "RESUMO 50/30/20",
        sec_fixed: "CONTAS FIXAS",
        sec_variable: "GASTOS VARIÁVEIS",
        sec_savings: "POUPANÇA E METAS",
        sec_debts: "DÍVIDAS E EMPRÉSTIMOS",
        sec_safe: "SEGURO PARA GASTAR HOJE",
        sec_q_comp: "COMPARATIVO QUINZENAL (Q1 vs Q2)",
        sec_top5: "TOP 5 GASTOS DO PERÍODO",
        sec_recs: "DIAGNÓSTICO E RECOMENDAÇÕES",
        sec_op_acc: "CONTAS OPERACIONAIS",
        sec_sav_acc: "CONTAS DE POUPANÇA E DUO",
        sec_lent: "A RECEBER",
        col_status: "Status",
        col_due: "Dia",
        col_q1: "Quinzena 1",
        col_q2: "Quinzena 2",
        col_var: "Variação",
        paid_ok: "✓ Pago",
        paid_pend: "Pendente",
        safe_liquid: "Disponível em contas",
        safe_comm: "Compromissos pendentes",
        safe_free: "Saldo livre seguro",
        safe_days: "Dias restantes",
        safe_daily: "Limite diário seguro",
        no_items: "Sem registros nesta seção",
        total_lbl: "TOTAL",
        mode_biweekly: "Modo Quinzenal",
        mode_monthly: "Modo Mensal"
      },
      ja: {
        annual_title: "年間財務サマリー",
        annual_tab: "年間サマリー",
        dash_tab: "ダッシュボード",
        movs_tab: "取引明細",
        accounts_tab: "口座_予算",
        kpi_inc: "総収入",
        kpi_exp: "総支出",
        kpi_sav: "総貯蓄",
        kpi_net: "純収支",
        consolidado: "月次実績サマリー",
        kpis_hdr: "主要指標 (KPI)",
        row_inc: "総収入",
        row_fix: "固定費",
        row_var: "変動費",
        row_debt: "返済",
        row_out: "支出・返済合計",
        row_sav: "貯蓄実績",
        row_net: "純収支",
        row_cum: "累計残高",
        kpi_sav_rate: "実質貯蓄率 (%)",
        kpi_exec_rate: "予算消化率 (%)",
        total_anual: "年間合計",
        chart_trend: "推移：収入・支出・貯蓄",
        chart_dist_annual: "年間内訳",
        chart_503020: "50/30/20 配分",
        sec_503020: "50/30/20 サマリー",
        sec_fixed: "固定費",
        sec_variable: "変動費",
        sec_savings: "貯蓄・目標",
        sec_debts: "負債・ローン",
        sec_safe: "今日使える安全額",
        sec_q_comp: "前半 vs 後半 比較",
        sec_top5: "上位5カテゴリー",
        sec_recs: "診断とアドバイス",
        sec_op_acc: "日常口座",
        sec_sav_acc: "貯蓄・デュオ口座",
        sec_lent: "貸付（回収予定）",
        col_status: "状態",
        col_due: "日",
        col_q1: "前半",
        col_q2: "後半",
        col_var: "差額",
        paid_ok: "✓ 支払済",
        paid_pend: "未払",
        safe_liquid: "利用可能残高",
        safe_comm: "未払固定費・返済",
        safe_free: "安全な自由残高",
        safe_days: "残り日数",
        safe_daily: "1日あたりの目安",
        no_items: "記録なし",
        total_lbl: "合計",
        mode_biweekly: "隔週モード",
        mode_monthly: "月次モード"
      }
    };
    const pack = dict[lang] || dict.es;
    return pack[key] || dict.es[key] || key;
  }

  function buildExecutiveStylesXml(currency) {
    const cfg = CURRENCY_META[currency] || CURRENCY_META.COP;
    const sym = String(cfg.symbol || "$").replace(/"/g, "");
    const curFmt = cfg.decimals > 0
      ? `&quot;${sym}&quot;#,##0.00;-&quot;${sym}&quot;#,##0.00;&quot;${sym}&quot;0.00`
      : `&quot;${sym}&quot;#,##0;-&quot;${sym}&quot;#,##0;&quot;${sym}&quot;0`;

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="2">
    <numFmt numFmtId="164" formatCode="${curFmt}"/>
    <numFmt numFmtId="165" formatCode="0.0%"/>
  </numFmts>
  <fonts count="11">
    <font><sz val="10"/><color rgb="FF1F2836"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF1A365D"/><name val="Calibri"/></font>
    <font><b/><sz val="16"/><color rgb="FF1A365D"/><name val="Calibri"/></font>
    <font><b/><sz val="14"/><color rgb="FF1A365D"/><name val="Calibri"/></font>
    <font><b/><sz val="9"/><color rgb="FF4B5462"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF0F172A"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF065F46"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FFB91C1C"/><name val="Calibri"/></font>
    <font><i/><sz val="9.5"/><color rgb="FF64748B"/><name val="Calibri"/></font>
    <font><sz val="10"/><color rgb="FF475569"/><name val="Calibri"/></font>
  </fonts>
  <fills count="14">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1A365D"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFCFE2F3"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF4CCCC"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFFF2CC"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFD9EAD3"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFD9D2E9"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDCFBE7"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF8F9FB"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF4F6F9"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE8EDF4"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEE2E2"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFFFFFF"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="4">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFD9E2EC"/></left>
      <right style="thin"><color rgb="FFD9E2EC"/></right>
      <top style="thin"><color rgb="FFD9E2EC"/></top>
      <bottom style="thin"><color rgb="FFD9E2EC"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FFD9E2EC"/></left>
      <right style="thin"><color rgb="FFD9E2EC"/></right>
      <top style="thin"><color rgb="FF1A365D"/></top>
      <bottom style="double"><color rgb="FF1A365D"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="38">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="10" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="7" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="7" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="5" fillId="10" borderId="3" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="4" fillId="13" borderId="3" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="7" fillId="8" borderId="3" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="8" fillId="12" borderId="3" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="13" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="13" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="0" fillId="13" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="0" fillId="13" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="9" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="9" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="0" fillId="9" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="0" fillId="9" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="11" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="164" fontId="2" fillId="11" borderId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="165" fontId="2" fillId="11" borderId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="164" fontId="7" fillId="13" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="164" fontId="8" fillId="13" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="9" fillId="13" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="164" fontId="7" fillId="8" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="7" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="0" fontId="7" fillId="8" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="2" fillId="5" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="8" fillId="12" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="13" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="9" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="11" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="5" fillId="13" borderId="3" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
  </cellXfs>
</styleSheet>`;
  }

  function buildWorksheetXml(rows, colWidths, opts = {}) {
    const hideGrid = opts.hideGridlines ? ' showGridLines="0"' : "";
    const freezeXml = opts.freezeTopRow
      ? `<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>`
      : "";
    const viewsXml = `<sheetViews><sheetView workbookViewId="0"${hideGrid}>${freezeXml}</sheetView></sheetViews>`;

    const colsXml = colWidths && colWidths.length
      ? `<cols>${colWidths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>`
      : "";

    const rowHeights = opts.rowHeights || {};
    const rowsXml = rows.map((row, rIdx) => {
      const rNum = rIdx + 1;
      const ht = rowHeights[rNum] ? ` ht="${rowHeights[rNum]}" customHeight="1"` : "";
      if (!row || !row.length) {
        return ht ? `<row r="${rNum}"${ht}/>` : "";
      }
      const cellsXml = row.map((cell, cIdx) => {
        if (cell === null || cell === undefined || cell === "") return "";
        const ref = `${colLetter(cIdx)}${rNum}`;
        const obj = (typeof cell === "object" && cell !== null && ("v" in cell || "f" in cell)) ? cell : { v: cell };
        const styleAttr = obj.s ? ` s="${obj.s}"` : "";
        if (obj.f) {
          const cached = (typeof obj.v === "number" && Number.isFinite(obj.v)) ? `<v>${obj.v}</v>` : "";
          return `<c r="${ref}"${styleAttr}><f>${escXml(obj.f)}</f>${cached}</c>`;
        }
        if (typeof obj.v === "number" && Number.isFinite(obj.v)) {
          return `<c r="${ref}"${styleAttr}><v>${obj.v}</v></c>`;
        }
        return `<c r="${ref}" t="inlineStr"${styleAttr}><is><t>${escXml(obj.v)}</t></is></c>`;
      }).join("");
      return `<row r="${rNum}"${ht}>${cellsXml}</row>`;
    }).filter(Boolean).join("");

    const merges = Array.isArray(opts.merges) && opts.merges.length
      ? `<mergeCells count="${opts.merges.length}">${opts.merges.map((rng) => `<mergeCell ref="${rng}"/>`).join("")}</mergeCells>`
      : "";
    const autoFilterXml = opts.autoFilter ? `<autoFilter ref="${opts.autoFilter}"/>` : "";
    const drawingXml = opts.drawingRelId ? `<drawing r:id="${opts.drawingRelId}"/>` : "";

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  ${viewsXml}
  ${colsXml}
  <sheetData>${rowsXml}</sheetData>
  ${autoFilterXml}
  ${merges}
  ${drawingXml}
</worksheet>`;
  }

  function buildDoughnutChartXml(title, sheetName, catRange, valRange, sliceColors) {
    const sn = `'${String(sheetName).replace(/'/g, "''")}'`;
    const dPts = (sliceColors || ["2563EB", "F59E0B", "10B981", "8B5CF6"]).map((hex, i) =>
      `<c:dPt><c:idx val="${i}"/><c:spPr><a:solidFill><a:srgbClr val="${hex}"/></a:solidFill><a:ln w="12700"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:ln></c:spPr></c:dPt>`
    ).join("");
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <c:roundedCorners val="1"/>
  <c:chart>
    <c:title>
      <c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="1100" b="1"><a:solidFill><a:srgbClr val="1A365D"/></a:solidFill></a:defRPr></a:pPr><a:r><a:t>${escXml(title)}</a:t></a:r></a:p></c:rich></c:tx>
      <c:overlay val="0"/>
    </c:title>
    <c:plotArea>
      <c:layout/>
      <c:doughnutChart>
        <c:varyColors val="1"/>
        <c:ser>
          <c:idx val="0"/><c:order val="0"/>
          ${dPts}
          <c:dLbls><c:showLegendKey val="0"/><c:showVal val="0"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="1"/></c:dLbls>
          <c:cat><c:strRef><c:f>${escXml(sn)}!${catRange}</c:f></c:strRef></c:cat>
          <c:val><c:numRef><c:f>${escXml(sn)}!${valRange}</c:f></c:numRef></c:val>
        </c:ser>
        <c:holeSize val="55"/>
      </c:doughnutChart>
    </c:plotArea>
    <c:legend><c:legendPos val="b"/><c:overlay val="0"/></c:legend>
    <c:plotVisOnly val="1"/>
  </c:chart>
  <c:spPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:ln w="9525"><a:solidFill><a:srgbClr val="D9E2EC"/></a:solidFill></a:ln></c:spPr>
</c:chartSpace>`;
  }

  function buildBarChartXml(title, sheetName, catRange, seriesList) {
    const sn = `'${String(sheetName).replace(/'/g, "''")}'`;
    const serXml = seriesList.map((ser, idx) => `
      <c:ser>
        <c:idx val="${idx}"/><c:order val="${idx}"/>
        <c:tx><c:v>${escXml(ser.name)}</c:v></c:tx>
        <c:spPr><a:solidFill><a:srgbClr val="${ser.color}"/></a:solidFill><a:ln><a:noFill/></a:ln></c:spPr>
        <c:cat><c:strRef><c:f>${escXml(sn)}!${catRange}</c:f></c:strRef></c:cat>
        <c:val><c:numRef><c:f>${escXml(sn)}!${ser.valRange}</c:f></c:numRef></c:val>
      </c:ser>`).join("");

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <c:roundedCorners val="1"/>
  <c:chart>
    <c:title>
      <c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="1100" b="1"><a:solidFill><a:srgbClr val="1A365D"/></a:solidFill></a:defRPr></a:pPr><a:r><a:t>${escXml(title)}</a:t></a:r></a:p></c:rich></c:tx>
      <c:overlay val="0"/>
    </c:title>
    <c:plotArea>
      <c:layout/>
      <c:barChart>
        <c:barDir val="col"/>
        <c:grouping val="clustered"/>
        <c:varyColors val="0"/>
        ${serXml}
        <c:gapWidth val="80"/>
        <c:axId val="111111"/><c:axId val="222222"/>
      </c:barChart>
      <c:catAx>
        <c:axId val="111111"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="b"/>
        <c:tickLblPos val="nextTo"/><c:crossAx val="222222"/><c:crosses val="autoZero"/>
      </c:catAx>
      <c:valAx>
        <c:axId val="222222"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="l"/>
        <c:majorGridlines><c:spPr><a:ln w="6350"><a:solidFill><a:srgbClr val="E2E8F0"/></a:solidFill></a:ln></c:spPr></c:majorGridlines>
        <c:tickLblPos val="nextTo"/><c:crossAx val="111111"/><c:crosses val="autoZero"/>
      </c:valAx>
    </c:plotArea>
    <c:legend><c:legendPos val="b"/><c:overlay val="0"/></c:legend>
    <c:plotVisOnly val="1"/>
  </c:chart>
  <c:spPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:ln w="9525"><a:solidFill><a:srgbClr val="D9E2EC"/></a:solidFill></a:ln></c:spPr>
</c:chartSpace>`;
  }

  function buildDrawingXml(anchors) {
    const items = anchors.map((a, i) => `
  <xdr:twoCellAnchor>
    <xdr:from><xdr:col>${a.fromCol}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${a.fromRow}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from>
    <xdr:to><xdr:col>${a.toCol}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${a.toRow}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to>
    <xdr:graphicFrame macro="">
      <xdr:nvGraphicFramePr>
        <xdr:cNvPr id="${i + 2}" name="Chart ${i + 1}"/>
        <xdr:cNvGraphicFramePr/>
      </xdr:nvGraphicFramePr>
      <xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm>
      <a:graphic>
        <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart">
          <c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:id="rId${i + 1}"/>
        </a:graphicData>
      </a:graphic>
    </xdr:graphicFrame>
    <xdr:clientData/>
  </xdr:twoCellAnchor>`).join("");
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
  ${items}
</xdr:wsDr>`;
  }

  function sanitizeSheetName(name) {
    return String(name || "Sheet").replace(/[\\/*?:[\]]/g, "_").slice(0, 31);
  }

  function buildPeriodDashboardSheet(m, tabName) {
    const lang = m.lang;
    const isBiweekly = m.periodFrequency === "biweekly";
    const rows = [];
    const merges = [];
    const rowHeights = { 1: 28, 2: 18, 4: 18, 5: 30 };

    const fillBanner = (text, style, colCount = 6) => {
      const r = rows.length + 1;
      const arr = [{ v: text, s: style }];
      for (let i = 1; i < colCount; i++) arr.push({ v: "", s: style });
      rows.push(arr);
      merges.push(`A${r}:${colLetter(colCount - 1)}${r}`);
      rowHeights[r] = 22;
      return r;
    };

    // Row 1-2: Title + Subtitle
    const modeTag = isBiweekly ? xlText(lang, "mode_biweekly") : xlText(lang, "mode_monthly");
    rows.push([{ v: `Compi! · ${m.periodTitle.toUpperCase()} — ${m.periodLabel.toUpperCase()}`, s: XS.TITLE }]);
    merges.push("A1:H1");
    rows.push([{ v: `${rt(lang, "prepared_for")}: ${m.userName}   ·   ${modeTag}   ·   ${m.currency}   ·   ${rt(lang, "generated_on")}: ${m.generatedAt}`, s: XS.SUBTITLE }]);
    merges.push("A2:H2");
    rows.push([]);

    // Row 4-5: 4 Executive KPI Cards (2 cols each across A:H)
    const netStyle = m.netBalance >= 0 ? XS.KPI_CUR_POS : XS.KPI_CUR_NEG;
    rows.push([
      { v: xlText(lang, "kpi_inc"), s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL },
      { v: xlText(lang, "kpi_exp"), s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL },
      { v: xlText(lang, "kpi_sav"), s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL },
      { v: xlText(lang, "kpi_net"), s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL }
    ]);
    merges.push("A4:B4", "C4:D4", "E4:F4", "G4:H4");
    rows.push([
      { v: m.totalIncome, s: XS.KPI_CUR }, { v: "", s: XS.KPI_CUR },
      { v: m.totalExpense, s: XS.KPI_CUR }, { v: "", s: XS.KPI_CUR },
      { v: m.totalSaving, s: XS.KPI_CUR }, { v: "", s: XS.KPI_CUR },
      { v: m.netBalance, s: netStyle }, { v: "", s: netStyle }
    ]);
    merges.push("A5:B5", "C5:D5", "E5:F5", "G5:H5");
    rows.push([]);

    // Section 1: Resumen 50/30/20 (Pastel Sky Blue)
    fillBanner(xlText(lang, "sec_503020"), XS.SKY_HDR, 6);
    rows.push([
      { v: rt(lang, "col_bucket"), s: XS.NAVY_HDR_L },
      { v: `${rt(lang, "target_lbl")} %`, s: XS.NAVY_HDR },
      { v: `${rt(lang, "real_lbl")} %`, s: XS.NAVY_HDR },
      { v: rt(lang, "col_budget"), s: XS.NAVY_HDR },
      { v: rt(lang, "real_lbl"), s: XS.NAVY_HDR },
      { v: rt(lang, "diff_lbl"), s: XS.NAVY_HDR }
    ]);
    const splitStartRow = rows.length + 1;
    const splitData = [
      { lbl: rt(lang, "needs"), tgtPct: m.split.needs.targetPct / 100, realPct: m.split.needs.pct / 100, tgtAmt: m.split.needs.targetAmt, actual: m.split.needs.actual },
      { lbl: rt(lang, "wants"), tgtPct: m.split.wants.targetPct / 100, realPct: m.split.wants.pct / 100, tgtAmt: m.split.wants.targetAmt, actual: m.split.wants.actual },
      { lbl: rt(lang, "savings"), tgtPct: m.split.savings.targetPct / 100, realPct: m.split.savings.pct / 100, tgtAmt: m.split.savings.targetAmt, actual: m.split.savings.actual }
    ];
    splitData.forEach((sp, i) => {
      const rNum = rows.length + 1;
      const z = i % 2 === 1;
      rows.push([
        { v: sp.lbl, s: z ? XS.ZEBRA : XS.CELL },
        { v: sp.tgtPct, s: z ? XS.ZEBRA_PCT : XS.CELL_PCT },
        { v: sp.realPct, s: z ? XS.ZEBRA_PCT : XS.CELL_PCT },
        { v: sp.tgtAmt, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
        { v: sp.actual, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
        { f: `D${rNum}-E${rNum}`, v: sp.tgtAmt - sp.actual, s: (sp.tgtAmt - sp.actual) >= 0 ? XS.POS_CUR : XS.NEG_CUR }
      ]);
    });
    const splitEndRow = rows.length;
    rows.push([
      { v: xlText(lang, "total_lbl"), s: XS.TOTAL_LBL },
      { f: `SUM(B${splitStartRow}:B${splitEndRow})`, v: 1, s: XS.TOTAL_PCT },
      { f: `SUM(C${splitStartRow}:C${splitEndRow})`, v: splitData.reduce((s, x) => s + x.realPct, 0), s: XS.TOTAL_PCT },
      { f: `SUM(D${splitStartRow}:D${splitEndRow})`, v: splitData.reduce((s, x) => s + x.tgtAmt, 0), s: XS.TOTAL_CUR },
      { f: `SUM(E${splitStartRow}:E${splitEndRow})`, v: splitData.reduce((s, x) => s + x.actual, 0), s: XS.TOTAL_CUR },
      { f: `SUM(F${splitStartRow}:F${splitEndRow})`, v: splitData.reduce((s, x) => s + (x.tgtAmt - x.actual), 0), s: XS.TOTAL_CUR }
    ]);
    rows.push([]);

    // Section 2: Facturas / Gastos Fijos (Pastel Rose)
    fillBanner(xlText(lang, "sec_fixed"), XS.ROSE_HDR, 6);
    rows.push([
      { v: rt(lang, "col_category"), s: XS.NAVY_HDR_L },
      { v: xlText(lang, "col_status"), s: XS.NAVY_HDR },
      { v: xlText(lang, "col_due"), s: XS.NAVY_HDR },
      { v: rt(lang, "col_budget"), s: XS.NAVY_HDR },
      { v: rt(lang, "col_spent"), s: XS.NAVY_HDR },
      { v: rt(lang, "col_remaining"), s: XS.NAVY_HDR }
    ]);
    const fixStart = rows.length + 1;
    const fixedList = (m.fixedBills && m.fixedBills.length) ? m.fixedBills : [];
    if (fixedList.length === 0) {
      rows.push([{ v: xlText(lang, "no_items"), s: XS.CELL }, { v: "—", s: XS.CELL_C }, { v: "—", s: XS.CELL_C }, { v: 0, s: XS.CELL_CUR }, { v: 0, s: XS.CELL_CUR }, { v: 0, s: XS.CELL_CUR }]);
    } else {
      fixedList.forEach((fb, i) => {
        const rNum = rows.length + 1;
        const z = i % 2 === 1;
        rows.push([
          { v: fb.name, s: z ? XS.ZEBRA : XS.CELL },
          { v: fb.paid ? xlText(lang, "paid_ok") : xlText(lang, "paid_pend"), s: fb.paid ? XS.BADGE_OK : XS.BADGE_WARN },
          { v: fb.dueDay > 0 ? fb.dueDay : "—", s: z ? XS.ZEBRA_C : XS.CELL_C },
          { v: fb.cap, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
          { v: fb.spent, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
          { f: `MAX(0,D${rNum}-E${rNum})`, v: fb.remaining, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR }
        ]);
      });
    }
    const fixEnd = rows.length;
    rows.push([
      { v: xlText(lang, "total_lbl"), s: XS.TOTAL_LBL },
      { v: "", s: XS.TOTAL_C },
      { v: "", s: XS.TOTAL_C },
      { f: `SUM(D${fixStart}:D${fixEnd})`, v: fixedList.reduce((s, x) => s + x.cap, 0), s: XS.TOTAL_CUR },
      { f: `SUM(E${fixStart}:E${fixEnd})`, v: fixedList.reduce((s, x) => s + x.spent, 0), s: XS.TOTAL_CUR },
      { f: `SUM(F${fixStart}:F${fixEnd})`, v: fixedList.reduce((s, x) => s + x.remaining, 0), s: XS.TOTAL_CUR }
    ]);
    rows.push([]);

    // Section 3: Gastos Variables (Pastel Peach)
    fillBanner(xlText(lang, "sec_variable"), XS.PEACH_HDR, 6);
    rows.push([
      { v: rt(lang, "col_category"), s: XS.NAVY_HDR_L },
      { v: rt(lang, "col_bucket"), s: XS.NAVY_HDR },
      { v: rt(lang, "col_budget"), s: XS.NAVY_HDR },
      { v: rt(lang, "col_spent"), s: XS.NAVY_HDR },
      { v: rt(lang, "col_remaining"), s: XS.NAVY_HDR },
      { v: rt(lang, "col_usage"), s: XS.NAVY_HDR }
    ]);
    const varStart = rows.length + 1;
    const varList = (m.variableCategories && m.variableCategories.length) ? m.variableCategories : [];
    if (varList.length === 0) {
      rows.push([{ v: xlText(lang, "no_items"), s: XS.CELL }, { v: "—", s: XS.CELL_C }, { v: 0, s: XS.CELL_CUR }, { v: 0, s: XS.CELL_CUR }, { v: 0, s: XS.CELL_CUR }, { v: 0, s: XS.CELL_PCT }]);
    } else {
      varList.forEach((vc, i) => {
        const rNum = rows.length + 1;
        const z = i % 2 === 1;
        const usageStyle = vc.pct >= 100 ? XS.BADGE_ERR : (vc.pct >= 80 ? XS.BADGE_WARN : (z ? XS.ZEBRA_PCT : XS.CELL_PCT));
        rows.push([
          { v: vc.name, s: z ? XS.ZEBRA : XS.CELL },
          { v: vc.bucket === "necesidades" ? rt(lang, "needs") : rt(lang, "wants"), s: z ? XS.ZEBRA_C : XS.CELL_C },
          { v: vc.cap, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
          { v: vc.spent, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
          { f: `MAX(0,C${rNum}-D${rNum})`, v: vc.remaining, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
          { f: `IF(C${rNum}>0,D${rNum}/C${rNum},0)`, v: vc.cap > 0 ? vc.spent / vc.cap : 0, s: usageStyle }
        ]);
      });
    }
    const varEnd = rows.length;
    const varCapSum = varList.reduce((s, x) => s + x.cap, 0);
    const varSpentSum = varList.reduce((s, x) => s + x.spent, 0);
    rows.push([
      { v: xlText(lang, "total_lbl"), s: XS.TOTAL_LBL },
      { v: "", s: XS.TOTAL_C },
      { f: `SUM(C${varStart}:C${varEnd})`, v: varCapSum, s: XS.TOTAL_CUR },
      { f: `SUM(D${varStart}:D${varEnd})`, v: varSpentSum, s: XS.TOTAL_CUR },
      { f: `SUM(E${varStart}:E${varEnd})`, v: varList.reduce((s, x) => s + x.remaining, 0), s: XS.TOTAL_CUR },
      { f: `IF(C${varEnd + 1}>0,D${varEnd + 1}/C${varEnd + 1},0)`, v: varCapSum > 0 ? varSpentSum / varCapSum : 0, s: XS.TOTAL_PCT }
    ]);
    rows.push([]);

    // Section 4: Ahorros y Metas (Pastel Mint)
    fillBanner(xlText(lang, "sec_savings"), XS.MINT_HDR, 6);
    rows.push([
      { v: rt(lang, "col_category"), s: XS.NAVY_HDR_L },
      { v: rt(lang, "col_type"), s: XS.NAVY_HDR },
      { v: rt(lang, "target_lbl"), s: XS.NAVY_HDR },
      { v: rt(lang, "real_lbl"), s: XS.NAVY_HDR },
      { v: rt(lang, "col_remaining"), s: XS.NAVY_HDR },
      { v: rt(lang, "col_usage"), s: XS.NAVY_HDR }
    ]);
    const savStart = rows.length + 1;
    const savList = (m.savingsCategories && m.savingsCategories.length) ? m.savingsCategories : [];
    if (savList.length === 0) {
      rows.push([{ v: rt(lang, "savings"), s: XS.CELL }, { v: rt(lang, "savings"), s: XS.CELL_C }, { v: m.split.savings.targetAmt, s: XS.CELL_CUR }, { v: m.totalSaving, s: XS.CELL_CUR }, { v: Math.max(0, m.split.savings.targetAmt - m.totalSaving), s: XS.CELL_CUR }, { v: m.split.savings.targetAmt > 0 ? m.totalSaving / m.split.savings.targetAmt : 0, s: XS.CELL_PCT }]);
    } else {
      savList.forEach((sc, i) => {
        const rNum = rows.length + 1;
        const z = i % 2 === 1;
        rows.push([
          { v: sc.name, s: z ? XS.ZEBRA : XS.CELL },
          { v: sc.kind === "pocket" ? "Meta" : rt(lang, "savings"), s: z ? XS.ZEBRA_C : XS.CELL_C },
          { v: sc.cap, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
          { v: sc.spent, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
          { f: `MAX(0,C${rNum}-D${rNum})`, v: sc.remaining, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
          { f: `IF(C${rNum}>0,D${rNum}/C${rNum},0)`, v: sc.cap > 0 ? sc.spent / sc.cap : 0, s: (sc.cap > 0 && sc.spent >= sc.cap) ? XS.BADGE_OK : (z ? XS.ZEBRA_PCT : XS.CELL_PCT) }
        ]);
      });
    }
    const savEnd = rows.length;
    rows.push([
      { v: xlText(lang, "total_lbl"), s: XS.TOTAL_LBL },
      { v: "", s: XS.TOTAL_C },
      { f: `SUM(C${savStart}:C${savEnd})`, v: savList.length ? savList.reduce((s, x) => s + x.cap, 0) : m.split.savings.targetAmt, s: XS.TOTAL_CUR },
      { f: `SUM(D${savStart}:D${savEnd})`, v: savList.length ? savList.reduce((s, x) => s + x.spent, 0) : m.totalSaving, s: XS.TOTAL_CUR },
      { f: `SUM(E${savStart}:E${savEnd})`, v: savList.length ? savList.reduce((s, x) => s + x.remaining, 0) : Math.max(0, m.split.savings.targetAmt - m.totalSaving), s: XS.TOTAL_CUR },
      { f: `IF(C${savEnd + 1}>0,D${savEnd + 1}/C${savEnd + 1},0)`, v: 0, s: XS.TOTAL_PCT }
    ]);
    rows.push([]);

    // Section 5: Seguro para gastar hoy (Bright Mint highlight)
    if (m.safeToday) {
      fillBanner(xlText(lang, "sec_safe"), XS.SAFE_HDR, 6);
      const stRows = [
        [xlText(lang, "safe_liquid"), m.safeToday.availableLiquid, XS.CELL, XS.CELL_CUR],
        [xlText(lang, "safe_comm"), m.safeToday.committedPending, XS.ZEBRA, XS.ZEBRA_CUR],
        [xlText(lang, "safe_free"), m.safeToday.saldoLibre, XS.SAFE_TXT, XS.SAFE_VAL],
        [xlText(lang, "safe_days"), m.safeToday.daysLeft, XS.ZEBRA, XS.ZEBRA_C],
        [xlText(lang, "safe_daily"), m.safeToday.dailySafe, XS.SAFE_TXT, XS.SAFE_VAL]
      ];
      stRows.forEach(([lbl, val, sL, sV]) => {
        const r = rows.length + 1;
        rows.push([{ v: lbl, s: sL }, { v: "", s: sL }, { v: "", s: sL }, { v: "", s: sL }, { v: val, s: sV }, { v: "", s: sV }]);
        merges.push(`A${r}:D${r}`, `E${r}:F${r}`);
      });
      rows.push([]);
    }

    // Section 6: Comparativa Quincenal Q1 vs Q2 (only in Biweekly mode)
    if (isBiweekly && m.biweeklySplit) {
      fillBanner(xlText(lang, "sec_q_comp"), XS.SKY_HDR, 6);
      rows.push([
        { v: rt(lang, "col_category"), s: XS.NAVY_HDR_L },
        { v: "", s: XS.NAVY_HDR },
        { v: xlText(lang, "col_q1"), s: XS.NAVY_HDR },
        { v: xlText(lang, "col_q2"), s: XS.NAVY_HDR },
        { v: xlText(lang, "total_lbl"), s: XS.NAVY_HDR },
        { v: xlText(lang, "col_var"), s: XS.NAVY_HDR }
      ]);
      merges.push(`A${rows.length}:B${rows.length}`);
      const q1 = m.biweeklySplit.q1;
      const q2 = m.biweeklySplit.q2;
      const qItems = [
        [xlText(lang, "row_inc"), q1.income, q2.income],
        [xlText(lang, "row_fix"), q1.fixed, q2.fixed],
        [xlText(lang, "row_var"), q1.variable, q2.variable],
        [xlText(lang, "row_debt"), q1.debtPay, q2.debtPay],
        [xlText(lang, "row_sav"), q1.saving, q2.saving],
        [xlText(lang, "row_net"), q1.net, q2.net]
      ];
      qItems.forEach(([lbl, v1, v2], i) => {
        const r = rows.length + 1;
        const isNet = i === qItems.length - 1;
        const z = i % 2 === 1;
        const sL = isNet ? XS.TOTAL_LBL : (z ? XS.ZEBRA : XS.CELL);
        const sV = isNet ? XS.TOTAL_CUR : (z ? XS.ZEBRA_CUR : XS.CELL_CUR);
        rows.push([
          { v: lbl, s: sL }, { v: "", s: sL },
          { v: v1, s: sV },
          { v: v2, s: sV },
          { f: `C${r}+D${r}`, v: v1 + v2, s: sV },
          { f: `D${r}-C${r}`, v: v2 - v1, s: sV }
        ]);
        merges.push(`A${r}:B${r}`);
      });
      rows.push([]);
    }

    // Section 7: Evolución (for Bar Chart source data)
    const tl = Array.isArray(m.timeline) && m.timeline.length ? m.timeline : [];
    let tlStart = 0, tlEnd = 0;
    if (tl.length) {
      fillBanner(rt(lang, "sec_evolution").toUpperCase(), XS.LAV_HDR, 6);
      rows.push([
        { v: rt(lang, "col_date"), s: XS.NAVY_HDR_L },
        { v: "", s: XS.NAVY_HDR },
        { v: rt(lang, "kpi_income"), s: XS.NAVY_HDR },
        { v: rt(lang, "kpi_expense"), s: XS.NAVY_HDR },
        { v: rt(lang, "kpi_saving"), s: XS.NAVY_HDR },
        { v: rt(lang, "kpi_net"), s: XS.NAVY_HDR }
      ]);
      merges.push(`A${rows.length}:B${rows.length}`);
      tlStart = rows.length + 1;
      tl.forEach((pt, i) => {
        const r = rows.length + 1;
        const z = i % 2 === 1;
        rows.push([
          { v: pt.label, s: z ? XS.ZEBRA : XS.CELL }, { v: "", s: z ? XS.ZEBRA : XS.CELL },
          { v: pt.income, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
          { v: pt.expense, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
          { v: pt.saving, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR },
          { f: `C${r}-D${r}-E${r}`, v: pt.income - pt.expense - pt.saving, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR }
        ]);
        merges.push(`A${r}:B${r}`);
      });
      tlEnd = rows.length;
      rows.push([]);
    }

    // Section 8: Diagnóstico y Recomendaciones
    fillBanner(xlText(lang, "sec_recs"), XS.SKY_HDR, 6);
    (m.recommendations || []).forEach((rec, i) => {
      const r = rows.length + 1;
      const z = i % 2 === 1;
      const sT = z ? XS.ZEBRA : XS.CELL;
      const sB = z ? XS.ZEBRA_WRAP : XS.CELL_WRAP;
      rows.push([{ v: rec.title, s: sT }, { v: "", s: sT }, { v: rec.body, s: sB }, { v: "", s: sB }, { v: "", s: sB }, { v: "", s: sB }]);
      merges.push(`A${r}:B${r}`, `C${r}:F${r}`);
      rowHeights[r] = 32;
    });

    // Charts anchored cleanly in columns H..L (right side of dashboard)
    const charts = [
      {
        xml: buildDoughnutChartXml(xlText(lang, "chart_503020"), tabName, `$A$${splitStartRow}:$A$${splitEndRow}`, `$E$${splitStartRow}:$E$${splitEndRow}`, ["2563EB", "F59E0B", "10B981"]),
        anchor: { fromCol: 7, fromRow: 6, toCol: 12, toRow: 19 }
      }
    ];
    if (tlStart && tlEnd >= tlStart) {
      charts.push({
        xml: buildBarChartXml(xlText(lang, "chart_trend"), tabName, `$A$${tlStart}:$A$${tlEnd}`, [
          { name: rt(lang, "kpi_income"), valRange: `$C$${tlStart}:$C$${tlEnd}`, color: "10B981" },
          { name: rt(lang, "kpi_expense"), valRange: `$D$${tlStart}:$D$${tlEnd}`, color: "EF4444" },
          { name: rt(lang, "kpi_saving"), valRange: `$E$${tlStart}:$E$${tlEnd}`, color: "2563EB" }
        ]),
        anchor: { fromCol: 7, fromRow: 20, toCol: 12, toRow: 34 }
      });
    }

    return {
      name: tabName,
      rows,
      colWidths: [24, 15, 16, 16, 16, 15, 3, 14, 14, 14, 14, 14],
      opts: { hideGridlines: true, merges, rowHeights },
      charts
    };
  }

  function buildAnnualSummarySheet(m, tabName) {
    const lang = m.lang;
    const monthsData = m.annualMonths || [];
    const rows = [];
    const merges = [];
    const rowHeights = { 1: 28, 2: 18, 4: 18, 5: 30 };

    // Row 1-2: Title
    rows.push([{ v: `Compi! · ${xlText(lang, "annual_title")} ${m.year}`, s: XS.TITLE }]);
    merges.push("A1:N1");
    rows.push([{ v: `${rt(lang, "prepared_for")}: ${m.userName}   ·   ${m.currency}   ·   ${rt(lang, "generated_on")}: ${m.generatedAt}`, s: XS.SUBTITLE }]);
    merges.push("A2:N2");
    rows.push([]);

    // Row 4-5: 4 KPI Cards across B..N
    const netStyle = m.netBalance >= 0 ? XS.KPI_CUR_POS : XS.KPI_CUR_NEG;
    rows.push([
      { v: xlText(lang, "kpi_inc"), s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL },
      { v: xlText(lang, "kpi_exp"), s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL },
      { v: xlText(lang, "kpi_sav"), s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL },
      { v: xlText(lang, "kpi_net"), s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL }, { v: "", s: XS.KPI_LBL }
    ]);
    merges.push("A4:C4", "D4:F4", "G4:I4", "J4:N4");
    rows.push([
      { v: m.totalIncome, s: XS.KPI_CUR }, { v: "", s: XS.KPI_CUR }, { v: "", s: XS.KPI_CUR },
      { v: m.totalExpense, s: XS.KPI_CUR }, { v: "", s: XS.KPI_CUR }, { v: "", s: XS.KPI_CUR },
      { v: m.totalSaving, s: XS.KPI_CUR }, { v: "", s: XS.KPI_CUR }, { v: "", s: XS.KPI_CUR },
      { v: m.netBalance, s: netStyle }, { v: "", s: netStyle }, { v: "", s: netStyle }, { v: "", s: netStyle }, { v: "", s: netStyle }
    ]);
    merges.push("A5:C5", "D5:F5", "G5:I5", "J5:N5");
    rows.push([]);

    // Row 7: Consolidado Mensual (Real) header
    const hdrRow = rows.length + 1;
    rows.push([
      { v: xlText(lang, "consolidado"), s: XS.NAVY_HDR_L },
      ...monthsData.map((mo) => ({ v: mo.label, s: XS.NAVY_HDR })),
      { v: xlText(lang, "total_anual"), s: XS.NAVY_HDR }
    ]);
    rowHeights[hdrRow] = 24;

    const addMatrixRow = (label, vals, isTotal = false, isGreen = false, zebra = false) => {
      const r = rows.length + 1;
      const sL = isGreen ? XS.SAFE_TXT : (isTotal ? XS.TOTAL_LBL : (zebra ? XS.ZEBRA : XS.CELL));
      const sV = isGreen ? XS.SAFE_VAL : (isTotal ? XS.TOTAL_CUR : (zebra ? XS.ZEBRA_CUR : XS.CELL_CUR));
      const sum = vals.reduce((s, v) => s + v, 0);
      rows.push([
        { v: label, s: sL },
        ...vals.map((v) => ({ v, s: sV })),
        { f: `SUM(B${r}:M${r})`, v: sum, s: isGreen ? XS.SAFE_VAL : XS.TOTAL_CUR }
      ]);
      return r;
    };

    const rInc = addMatrixRow(xlText(lang, "row_inc"), monthsData.map((x) => x.income), false, false, false);
    const rFix = addMatrixRow(xlText(lang, "row_fix"), monthsData.map((x) => x.fixed), false, false, true);
    const rVar = addMatrixRow(xlText(lang, "row_var"), monthsData.map((x) => x.variable), false, false, false);
    const rDebt = addMatrixRow(xlText(lang, "row_debt"), monthsData.map((x) => x.debtPay), false, false, true);
    const rOut = addMatrixRow(xlText(lang, "row_out"), monthsData.map((x) => x.totalOut), true, false, false);
    const rSav = addMatrixRow(xlText(lang, "row_sav"), monthsData.map((x) => x.saving), false, false, true);
    addMatrixRow(xlText(lang, "row_net"), monthsData.map((x) => x.net), false, true, false);
    rows.push([]);

    // KPIs % table
    const kpiHdrRow = rows.length + 1;
    rows.push([
      { v: xlText(lang, "kpis_hdr"), s: XS.NAVY_HDR_L },
      ...monthsData.map((mo) => ({ v: mo.label, s: XS.NAVY_HDR })),
      { v: xlText(lang, "total_anual"), s: XS.NAVY_HDR }
    ]);
    rowHeights[kpiHdrRow] = 22;
    const rSavPct = rows.length + 1;
    rows.push([
      { v: xlText(lang, "kpi_sav_rate"), s: XS.CELL },
      ...monthsData.map((mo, i) => ({ f: `IF(${colLetter(i + 1)}${rInc}>0,${colLetter(i + 1)}${rSav}/${colLetter(i + 1)}${rInc},0)`, v: mo.savingsRatePct, s: XS.CELL_PCT })),
      { f: `IF(N${rInc}>0,N${rSav}/N${rInc},0)`, v: m.totalIncome > 0 ? m.totalSaving / m.totalIncome : 0, s: XS.TOTAL_PCT }
    ]);
    rows.push([
      { v: xlText(lang, "kpi_exec_rate"), s: XS.ZEBRA },
      ...monthsData.map((mo) => ({ v: mo.execPct, s: mo.execPct > 1 ? XS.BADGE_ERR : XS.ZEBRA_PCT })),
      { v: monthsData.reduce((s, x) => s + x.execPct, 0) / Math.max(1, monthsData.filter((x) => x.totalOut > 0).length || 12), s: XS.TOTAL_PCT }
    ]);
    rows.push([]);

    // Mini summary table for Doughnut chart (Distribution of annual outflows & savings)
    const distHdr = rows.length + 1;
    rows.push([{ v: rt(lang, "col_category"), s: XS.NAVY_HDR_L }, { v: xlText(lang, "total_anual"), s: XS.NAVY_HDR }]);
    const distStart = rows.length + 1;
    const distRows = [
      [xlText(lang, "row_fix"), monthsData.reduce((s, x) => s + x.fixed, 0)],
      [xlText(lang, "row_var"), monthsData.reduce((s, x) => s + x.variable, 0)],
      [xlText(lang, "row_debt"), monthsData.reduce((s, x) => s + x.debtPay, 0)],
      [xlText(lang, "row_sav"), monthsData.reduce((s, x) => s + x.saving, 0)]
    ];
    distRows.forEach(([lbl, val], i) => {
      const z = i % 2 === 1;
      rows.push([{ v: lbl, s: z ? XS.ZEBRA : XS.CELL }, { v: val, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR }]);
    });
    const distEnd = rows.length;

    const charts = [
      {
        xml: buildBarChartXml(xlText(lang, "chart_trend"), tabName, `$B$${hdrRow}:$M$${hdrRow}`, [
          { name: rt(lang, "kpi_income"), valRange: `$B$${rInc}:$M$${rInc}`, color: "10B981" },
          { name: rt(lang, "kpi_expense"), valRange: `$B$${rOut}:$M$${rOut}`, color: "EF4444" },
          { name: rt(lang, "kpi_saving"), valRange: `$B$${rSav}:$M$${rSav}`, color: "2563EB" }
        ]),
        anchor: { fromCol: 2, fromRow: distHdr - 1, toCol: 8, toRow: distHdr + 14 }
      },
      {
        xml: buildDoughnutChartXml(xlText(lang, "chart_dist_annual"), tabName, `$A$${distStart}:$A$${distEnd}`, `$B$${distStart}:$B$${distEnd}`, ["F43F5E", "F59E0B", "8B5CF6", "10B981"]),
        anchor: { fromCol: 8, fromRow: distHdr - 1, toCol: 14, toRow: distHdr + 14 }
      }
    ];

    return {
      name: tabName,
      rows,
      colWidths: [30, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 12, 15],
      opts: { hideGridlines: true, merges, rowHeights },
      charts
    };
  }

  function buildMovementsSheet(m, tabName) {
    const lang = m.lang;
    const rows = [
      [
        { v: rt(lang, "col_date"), s: XS.NAVY_HDR },
        { v: rt(lang, "col_title"), s: XS.NAVY_HDR_L },
        { v: rt(lang, "col_type"), s: XS.NAVY_HDR },
        { v: rt(lang, "col_category"), s: XS.NAVY_HDR_L },
        { v: rt(lang, "col_bucket"), s: XS.NAVY_HDR },
        { v: rt(lang, "col_account"), s: XS.NAVY_HDR_L },
        { v: rt(lang, "col_amount"), s: XS.NAVY_HDR }
      ]
    ];
    const rowHeights = { 1: 24 };
    let netSum = 0;
    (m.movements || []).forEach((r, i) => {
      const z = i % 2 === 1;
      let amtCell;
      if (r.type === "transfer") {
        amtCell = { v: `⇄ ${formatMoney(r.amount, m.currency)}`, s: XS.XFER_TXT };
      } else {
        const signed = r.type === "income" ? r.amount : -r.amount;
        netSum += signed;
        amtCell = { v: signed, s: r.type === "income" ? XS.POS_CUR : (r.type === "saving" ? (z ? XS.ZEBRA_CUR : XS.CELL_CUR) : XS.NEG_CUR) };
      }
      rows.push([
        { v: r.date, s: z ? XS.ZEBRA_C : XS.CELL_C },
        { v: r.title, s: z ? XS.ZEBRA : XS.CELL },
        { v: r.typeLabel, s: z ? XS.ZEBRA_C : XS.CELL_C },
        { v: r.category, s: z ? XS.ZEBRA : XS.CELL },
        { v: r.bucket, s: z ? XS.ZEBRA_C : XS.CELL_C },
        { v: r.account, s: z ? XS.ZEBRA : XS.CELL },
        amtCell
      ]);
    });
    const lastDataRow = rows.length;
    if (lastDataRow >= 2) {
      rows.push([
        { v: xlText(lang, "total_lbl"), s: XS.TOTAL_LBL },
        { v: "", s: XS.TOTAL_LBL }, { v: "", s: XS.TOTAL_C }, { v: "", s: XS.TOTAL_LBL }, { v: "", s: XS.TOTAL_C }, { v: "", s: XS.TOTAL_LBL },
        { f: `SUM(G2:G${lastDataRow})`, v: netSum, s: XS.TOTAL_CUR }
      ]);
    }
    return {
      name: tabName,
      rows,
      colWidths: [14, 32, 15, 22, 16, 22, 18],
      opts: { freezeTopRow: true, autoFilter: `A1:G${Math.max(1, lastDataRow)}`, rowHeights },
      charts: []
    };
  }

  function buildAccountsBudgetSheet(m, tabName) {
    const lang = m.lang;
    const rows = [];
    const merges = [];
    const rowHeights = {};

    const addBanner = (text, style, cols = 6) => {
      const r = rows.length + 1;
      const arr = [{ v: text, s: style }];
      for (let i = 1; i < cols; i++) arr.push({ v: "", s: style });
      rows.push(arr);
      merges.push(`A${r}:${colLetter(cols - 1)}${r}`);
      rowHeights[r] = 22;
    };

    // Operating Accounts
    addBanner(xlText(lang, "sec_op_acc"), XS.SKY_HDR, 4);
    rows.push([
      { v: rt(lang, "col_acc_name"), s: XS.NAVY_HDR_L },
      { v: rt(lang, "col_acc_type"), s: XS.NAVY_HDR },
      { v: rt(lang, "col_acc_bal"), s: XS.NAVY_HDR },
      { v: "", s: XS.NAVY_HDR }
    ]);
    const opList = m.operatingAccounts || [];
    const opStart = rows.length + 1;
    if (!opList.length) {
      rows.push([{ v: xlText(lang, "no_items"), s: XS.CELL }, { v: "—", s: XS.CELL_C }, { v: 0, s: XS.CELL_CUR }, { v: "", s: XS.CELL }]);
    } else {
      opList.forEach((a, i) => {
        const z = i % 2 === 1;
        rows.push([{ v: a.name, s: z ? XS.ZEBRA : XS.CELL }, { v: a.type, s: z ? XS.ZEBRA_C : XS.CELL_C }, { v: a.balance, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR }, { v: "", s: z ? XS.ZEBRA : XS.CELL }]);
      });
    }
    const opEnd = rows.length;
    rows.push([{ v: xlText(lang, "total_lbl"), s: XS.TOTAL_LBL }, { v: "", s: XS.TOTAL_C }, { f: `SUM(C${opStart}:C${opEnd})`, v: m.totalLiquid || 0, s: XS.TOTAL_CUR }, { v: "", s: XS.TOTAL_C }]);
    rows.push([]);

    // Savings / Duo Accounts
    addBanner(xlText(lang, "sec_sav_acc"), XS.MINT_HDR, 4);
    rows.push([
      { v: rt(lang, "col_acc_name"), s: XS.NAVY_HDR_L },
      { v: rt(lang, "col_acc_type"), s: XS.NAVY_HDR },
      { v: rt(lang, "col_acc_bal"), s: XS.NAVY_HDR },
      { v: "", s: XS.NAVY_HDR }
    ]);
    const svList = m.savingsAccounts || [];
    const svStart = rows.length + 1;
    if (!svList.length) {
      rows.push([{ v: xlText(lang, "no_items"), s: XS.CELL }, { v: "—", s: XS.CELL_C }, { v: 0, s: XS.CELL_CUR }, { v: "", s: XS.CELL }]);
    } else {
      svList.forEach((a, i) => {
        const z = i % 2 === 1;
        rows.push([{ v: a.name, s: z ? XS.ZEBRA : XS.CELL }, { v: a.type, s: z ? XS.ZEBRA_C : XS.CELL_C }, { v: a.balance, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR }, { v: "", s: z ? XS.ZEBRA : XS.CELL }]);
      });
    }
    const svEnd = rows.length;
    rows.push([{ v: xlText(lang, "total_lbl"), s: XS.TOTAL_LBL }, { v: "", s: XS.TOTAL_C }, { f: `SUM(C${svStart}:C${svEnd})`, v: m.totalSavingsBalance || 0, s: XS.TOTAL_CUR }, { v: "", s: XS.TOTAL_C }]);
    rows.push([]);

    // Debts
    addBanner(xlText(lang, "sec_debts"), XS.LAV_HDR, 4);
    rows.push([
      { v: rt(lang, "col_debt_name"), s: XS.NAVY_HDR_L },
      { v: rt(lang, "col_debt_balance"), s: XS.NAVY_HDR },
      { v: rt(lang, "col_debt_quota"), s: XS.NAVY_HDR },
      { v: "", s: XS.NAVY_HDR }
    ]);
    const dList = m.debts || [];
    const dStart = rows.length + 1;
    if (!dList.length) {
      rows.push([{ v: xlText(lang, "no_items"), s: XS.CELL }, { v: 0, s: XS.CELL_CUR }, { v: 0, s: XS.CELL_CUR }, { v: "", s: XS.CELL }]);
    } else {
      dList.forEach((d, i) => {
        const z = i % 2 === 1;
        rows.push([{ v: d.name, s: z ? XS.ZEBRA : XS.CELL }, { v: d.balance, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR }, { v: d.quota, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR }, { v: "", s: z ? XS.ZEBRA : XS.CELL }]);
      });
    }
    const dEnd = rows.length;
    rows.push([
      { v: xlText(lang, "total_lbl"), s: XS.TOTAL_LBL },
      { f: `SUM(B${dStart}:B${dEnd})`, v: m.totalDebtOwed || 0, s: XS.TOTAL_CUR },
      { f: `SUM(C${dStart}:C${dEnd})`, v: m.totalDebtQuota || 0, s: XS.TOTAL_CUR },
      { v: "", s: XS.TOTAL_C }
    ]);

    if (m.lentDebts && m.lentDebts.length) {
      rows.push([]);
      addBanner(xlText(lang, "sec_lent"), XS.SAFE_HDR, 4);
      rows.push([{ v: rt(lang, "col_debt_name"), s: XS.NAVY_HDR_L }, { v: rt(lang, "col_debt_balance"), s: XS.NAVY_HDR }, { v: "", s: XS.NAVY_HDR }, { v: "", s: XS.NAVY_HDR }]);
      const lStart = rows.length + 1;
      m.lentDebts.forEach((l, i) => {
        const z = i % 2 === 1;
        rows.push([{ v: l.name, s: z ? XS.ZEBRA : XS.CELL }, { v: l.balance, s: z ? XS.ZEBRA_CUR : XS.CELL_CUR }, { v: "", s: z ? XS.ZEBRA : XS.CELL }, { v: "", s: z ? XS.ZEBRA : XS.CELL }]);
      });
      const lEnd = rows.length;
      rows.push([{ v: xlText(lang, "total_lbl"), s: XS.TOTAL_LBL }, { f: `SUM(B${lStart}:B${lEnd})`, v: m.totalToCollect || 0, s: XS.TOTAL_CUR }, { v: "", s: XS.TOTAL_C }, { v: "", s: XS.TOTAL_C }]);
    }

    return {
      name: tabName,
      rows,
      colWidths: [28, 18, 18, 14],
      opts: { hideGridlines: true, merges, rowHeights },
      charts: []
    };
  }

  function generateReportXlsxBytes(report) {
    const m = report;
    const lang = m.lang;
    const sheets = [];

    if (m.periodType === "annual" && Array.isArray(m.annualMonths)) {
      sheets.push(buildAnnualSummarySheet(m, sanitizeSheetName(xlText(lang, "annual_tab"))));
      sheets.push(buildMovementsSheet(m, sanitizeSheetName(xlText(lang, "movs_tab"))));
      sheets.push(buildAccountsBudgetSheet(m, sanitizeSheetName(xlText(lang, "accounts_tab"))));
      // Continuous monthly tabs (only up to elapsed/active month of the year)
      if (Array.isArray(m.continuousMonthlyReports)) {
        m.continuousMonthlyReports.forEach((sub) => {
          const tab = sanitizeSheetName(sub.shortMonthTab || `${sub.month + 1}`);
          sheets.push(buildPeriodDashboardSheet(sub, tab));
        });
      }
    } else {
      sheets.push(buildPeriodDashboardSheet(m, sanitizeSheetName(xlText(lang, "dash_tab"))));
      sheets.push(buildMovementsSheet(m, sanitizeSheetName(xlText(lang, "movs_tab"))));
      sheets.push(buildAccountsBudgetSheet(m, sanitizeSheetName(xlText(lang, "accounts_tab"))));
    }

    // Deduplicate sheet names safely
    const usedNames = new Set();
    sheets.forEach((sh) => {
      let nm = sh.name;
      let idx = 2;
      while (usedNames.has(nm.toLowerCase())) {
        nm = sanitizeSheetName(`${sh.name.slice(0, 28)}_${idx++}`);
      }
      sh.name = nm;
      usedNames.add(nm.toLowerCase());
    });

    const zipEntries = [];
    const contentTypeOverrides = [
      `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>`,
      `<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>`
    ];
    const wbSheetsXml = [];
    const wbRelsXml = [];

    let chartCounter = 0;
    let drawingCounter = 0;

    sheets.forEach((sh, idx) => {
      const sheetNum = idx + 1;
      const sheetFile = `xl/worksheets/sheet${sheetNum}.xml`;
      wbSheetsXml.push(`<sheet name="${escXml(sh.name)}" sheetId="${sheetNum}" r:id="rId${sheetNum}"/>`);
      wbRelsXml.push(`<Relationship Id="rId${sheetNum}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${sheetNum}.xml"/>`);
      contentTypeOverrides.push(`<Override PartName="/${sheetFile}" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`);

      const wsOpts = { ...(sh.opts || {}) };
      if (Array.isArray(sh.charts) && sh.charts.length > 0) {
        drawingCounter += 1;
        const drawingFile = `xl/drawings/drawing${drawingCounter}.xml`;
        const drawingRelsFile = `xl/drawings/_rels/drawing${drawingCounter}.xml.rels`;
        const sheetRelsFile = `xl/worksheets/_rels/sheet${sheetNum}.xml.rels`;
        wsOpts.drawingRelId = "rId1";

        const drawingRels = [];
        const anchors = [];
        sh.charts.forEach((ch, cIdx) => {
          chartCounter += 1;
          const chartFile = `xl/charts/chart${chartCounter}.xml`;
          zipEntries.push({ name: chartFile, data: ch.xml });
          contentTypeOverrides.push(`<Override PartName="/${chartFile}" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/>`);
          drawingRels.push(`<Relationship Id="rId${cIdx + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart" Target="../charts/chart${chartCounter}.xml"/>`);
          anchors.push(ch.anchor);
        });

        zipEntries.push({ name: drawingFile, data: buildDrawingXml(anchors) });
        zipEntries.push({
          name: drawingRelsFile,
          data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${drawingRels.join("\n  ")}
</Relationships>`
        });
        zipEntries.push({
          name: sheetRelsFile,
          data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${drawingCounter}.xml"/>
</Relationships>`
        });
        contentTypeOverrides.push(`<Override PartName="/${drawingFile}" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>`);
      }

      zipEntries.push({ name: sheetFile, data: buildWorksheetXml(sh.rows, sh.colWidths, wsOpts) });
    });

    const stylesRelId = sheets.length + 1;
    wbRelsXml.push(`<Relationship Id="rId${stylesRelId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`);

    const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  ${contentTypeOverrides.join("\n  ")}
</Types>`;

    const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

    const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    ${wbSheetsXml.join("\n    ")}
  </sheets>
</workbook>`;

    const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${wbRelsXml.join("\n  ")}
</Relationships>`;

    return buildZipStore([
      { name: "[Content_Types].xml", data: contentTypesXml },
      { name: "_rels/.rels", data: rootRelsXml },
      { name: "xl/workbook.xml", data: workbookXml },
      { name: "xl/_rels/workbook.xml.rels", data: workbookRelsXml },
      { name: "xl/styles.xml", data: buildExecutiveStylesXml(m.currency) },
      ...zipEntries
    ]);
  }

  function bytesToBase64(bytes) {
    if (typeof Buffer !== "undefined") {
      return Buffer.from(bytes).toString("base64");
    }
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function generateReportXlsxBase64(report) {
    return bytesToBase64(generateReportXlsxBytes(report));
  }

  function buildReportFilename(report, ext) {
    const slug = `${report.periodType}_${report.periodLabel}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 42);
    return `Compi_Reporte_${slug || "finanzas"}.${ext}`;
  }

  const CompiReports = {
    buildReportData,
    buildRecommendations,
    generateReportHtml,
    generateReportXlsxBytes,
    generateReportXlsxBase64,
    buildReportFilename,
    formatMoney,
    rt
  };

  global.CompiReports = CompiReports;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiReports;
  }
})(typeof window !== "undefined" ? window : globalThis);
