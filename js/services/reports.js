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
    const categoryBreakdown = Array.from(catTotals.values())
      .map((c) => {
        const cyclesPerMonth = (isBiweeklyFreq && (c.payrollScope || "both") === "both") ? 2 : 1;
        const mult = periodType === "annual"
          ? 12 * cyclesPerMonth
          : (periodType === "monthly"
            ? cyclesPerMonth
            : (periodType === "weekly" ? 0.25 * cyclesPerMonth : 1));
        const cap = Math.round((c.budget || 0) * mult);
        const pct = cap > 0 ? Math.round((c.spent / cap) * 100) : 0;
        return { ...c, cap, pct, sharePct: totalExpense > 0 ? Math.round((c.spent / totalExpense) * 100) : 0 };
      })
      .sort((a, b) => b.spent - a.spent);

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
    const totalLiquid = accounts.filter((a) => !isSavingsAcc(a)).reduce((s, a) => s + (Number(a.balance) || 0), 0);
    const debtToIncomePct = totalIncome > 0 ? Math.round((totalDebtQuota / totalIncome) * 100) : 0;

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

    const metrics = {
      periodType,
      periodTitle,
      periodLabel,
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
      accounts: accounts.map((a) => ({ name: a.name, type: a.type || "", balance: Number(a.balance) || 0 })),
      debts: owedDebts.map((d) => ({ name: d.name, balance: Number(d.balance) || 0, quota: Number(d.quota) || 0 })),
      totalLiquid,
      totalDebtOwed,
      totalDebtQuota,
      totalToCollect,
      debtToIncomePct,
      healthScore: score,
      healthGrade: grade,
      discreetMode: Boolean(st.discreetMode && !(options && options.ignoreDiscreet)),
      movements: rows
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
    width: 44px; height: 44px; border-radius: 12px;
    background: rgba(255,255,255,0.16);
    border: 1px solid rgba(255,255,255,0.28);
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; font-weight: 900; letter-spacing: -0.04em;
  }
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
        <div class="logo-badge">C!</div>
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

  function buildWorksheetXml(rows, colWidths) {
    const colsXml = colWidths && colWidths.length
      ? `<cols>${colWidths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>`
      : "";
    const rowsXml = rows.map((row, rIdx) => {
      const rNum = rIdx + 1;
      const cellsXml = row.map((cell, cIdx) => {
        if (cell === null || cell === undefined || cell === "") return "";
        const ref = `${colLetter(cIdx)}${rNum}`;
        const obj = (typeof cell === "object" && cell !== null && "v" in cell) ? cell : { v: cell };
        const styleAttr = obj.s ? ` s="${obj.s}"` : "";
        if (typeof obj.v === "number" && Number.isFinite(obj.v)) {
          return `<c r="${ref}"${styleAttr}><v>${obj.v}</v></c>`;
        }
        return `<c r="${ref}" t="inlineStr"${styleAttr}><is><t>${escXml(obj.v)}</t></is></c>`;
      }).join("");
      return `<row r="${rNum}">${cellsXml}</row>`;
    }).join("");

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  ${colsXml}
  <sheetData>${rowsXml}</sheetData>
</worksheet>`;
  }

  function sanitizeSheetName(name) {
    return String(name || "Sheet").replace(/[\\/*?:[\]]/g, "_").slice(0, 31);
  }

  function generateReportXlsxBytes(report) {
    const m = report;
    const lang = m.lang;
    const sSummary = sanitizeSheetName(rt(lang, "sheet_summary"));
    const sMovs = sanitizeSheetName(rt(lang, "sheet_movements"));
    const sBudget = sanitizeSheetName(rt(lang, "sheet_budget"));

    // Sheet 1: Executive Summary + 50/30/20 + Personalized Recommendations
    const summaryRows = [
      [{ v: `Compi! · ${m.periodTitle} (${m.periodLabel})`, s: 1 }, { v: "", s: 1 }, { v: "", s: 1 }, { v: "", s: 1 }],
      [rt(lang, "prepared_for"), m.userName, rt(lang, "generated_on"), m.generatedAt],
      [rt(lang, "health_score"), { v: m.healthScore, s: 2 }, m.healthGrade, m.currency],
      [],
      [{ v: rt(lang, "kpi_income"), s: 1 }, { v: rt(lang, "kpi_expense"), s: 1 }, { v: rt(lang, "kpi_saving"), s: 1 }, { v: rt(lang, "kpi_net"), s: 1 }],
      [{ v: m.totalIncome, s: 3 }, { v: m.totalExpense, s: 3 }, { v: m.totalSaving, s: 3 }, { v: m.netBalance, s: 3 }],
      [],
      [{ v: rt(lang, "sec_503020"), s: 1 }, { v: rt(lang, "real_lbl"), s: 1 }, { v: `${rt(lang, "real_lbl")} %`, s: 1 }, { v: `${rt(lang, "target_lbl")} %`, s: 1 }],
      [rt(lang, "needs"), { v: m.split.needs.actual, s: 3 }, m.split.needs.pct, m.split.needs.targetPct],
      [rt(lang, "wants"), { v: m.split.wants.actual, s: 3 }, m.split.wants.pct, m.split.wants.targetPct],
      [rt(lang, "savings"), { v: m.split.savings.actual, s: 3 }, m.split.savings.pct, m.split.savings.targetPct],
      [],
      [{ v: rt(lang, "sec_recs"), s: 1 }, { v: "", s: 1 }, { v: "", s: 1 }, { v: "", s: 1 }],
      ...(m.recommendations || []).map((rec) => [{ v: rec.title, s: 2 }, rec.body])
    ];

    // Sheet 2: Full Movements Ledger
    const movRows = [
      [
        { v: rt(lang, "col_date"), s: 1 },
        { v: rt(lang, "col_title"), s: 1 },
        { v: rt(lang, "col_type"), s: 1 },
        { v: rt(lang, "col_category"), s: 1 },
        { v: rt(lang, "col_bucket"), s: 1 },
        { v: rt(lang, "col_account"), s: 1 },
        { v: rt(lang, "col_amount"), s: 1 }
      ],
      ...m.movements.map((r) => [
        r.date,
        r.title,
        r.typeLabel,
        r.category,
        r.bucket,
        r.account,
        r.type === "transfer"
          ? `⇄ ${formatMoney(r.amount, m.currency)}`
          : { v: r.type === "income" ? r.amount : -r.amount, s: 3 }
      ])
    ];

    // Sheet 3: Categories Budget + Accounts + Debts
    const budgetRows = [
      [
        { v: rt(lang, "col_category"), s: 1 },
        { v: rt(lang, "col_bucket"), s: 1 },
        { v: rt(lang, "col_budget"), s: 1 },
        { v: rt(lang, "col_spent"), s: 1 },
        { v: rt(lang, "col_remaining"), s: 1 },
        { v: rt(lang, "col_usage"), s: 1 }
      ],
      ...m.categoryBreakdown.map((c) => [
        c.name,
        c.bucket === "necesidades" ? rt(lang, "needs") : rt(lang, "wants"),
        { v: c.cap, s: 3 },
        { v: c.spent, s: 3 },
        { v: Math.max(0, c.cap - c.spent), s: 3 },
        c.pct
      ]),
      [],
      [{ v: rt(lang, "col_acc_name"), s: 1 }, { v: rt(lang, "col_acc_type"), s: 1 }, { v: rt(lang, "col_acc_bal"), s: 1 }],
      ...m.accounts.map((a) => [a.name, a.type, { v: a.balance, s: 3 }]),
      [],
      [{ v: rt(lang, "col_debt_name"), s: 1 }, { v: rt(lang, "col_debt_balance"), s: 1 }, { v: rt(lang, "col_debt_quota"), s: 1 }],
      ...m.debts.map((d) => [d.name, { v: d.balance, s: 3 }, { v: d.quota, s: 3 }])
    ];

    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="1">
    <numFmt numFmtId="164" formatCode="#,##0.00;-#,##0.00;0"/>
  </numFmts>
  <fonts count="3">
    <font><sz val="11"/><color rgb="FF0F172A"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF1E3A8A"/><name val="Calibri"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1E3A8A"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="1">
    <border><left/><right/><top/><bottom/><diagonal/></border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="4">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>
    <xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>
    <xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>
  </cellXfs>
</styleSheet>`;

    const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>`;

    const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

    const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="${escXml(sSummary)}" sheetId="1" r:id="rId1"/>
    <sheet name="${escXml(sMovs)}" sheetId="2" r:id="rId2"/>
    <sheet name="${escXml(sBudget)}" sheetId="3" r:id="rId3"/>
  </sheets>
</workbook>`;

    const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

    return buildZipStore([
      { name: "[Content_Types].xml", data: contentTypesXml },
      { name: "_rels/.rels", data: rootRelsXml },
      { name: "xl/workbook.xml", data: workbookXml },
      { name: "xl/_rels/workbook.xml.rels", data: workbookRelsXml },
      { name: "xl/styles.xml", data: stylesXml },
      { name: "xl/worksheets/sheet1.xml", data: buildWorksheetXml(summaryRows, [28, 56, 18, 18]) },
      { name: "xl/worksheets/sheet2.xml", data: buildWorksheetXml(movRows, [14, 30, 14, 20, 16, 18, 16]) },
      { name: "xl/worksheets/sheet3.xml", data: buildWorksheetXml(budgetRows, [26, 18, 16, 16, 16, 12]) }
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
