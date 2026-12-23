/* Compi! Main Application Controller
 * Cloud sync and Duo rooms now use end-to-end encrypted Supabase (js/services/supabase.js + js/services/crypto.js).
 */

const COMPI_APP_VERSION = "3.13.0";

const CURRENCIES = {
  COP: { code: "COP", symbol: "$", locale: "es-CO", decimals: 0, label: "COP ($) · Pesos Colombianos" },
  MXN: { code: "MXN", symbol: "$", locale: "es-MX", decimals: 2, label: "MXN ($) · Peso Mexicano" },
  USD: { code: "USD", symbol: "$", locale: "en-US", decimals: 2, label: "USD ($) · US Dollar" },
  BRL: { code: "BRL", symbol: "R$", locale: "pt-BR", decimals: 2, label: "BRL (R$) · Real Brasileiro" },
  JPY: { code: "JPY", symbol: "¥", locale: "ja-JP", decimals: 0, label: "JPY (¥) · 日本円" },
  EUR: { code: "EUR", symbol: "€", locale: "de-DE", decimals: 2, label: "EUR (€) · Euro" }
};

const I18N = {
  es: {
    dateLocale: "es-CO",
    months: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
    weekdays: ["L", "M", "M", "J", "V", "S", "D"],
    basics: ["Huevos", "Leche", "Café", "Frutas", "Pan", "Arroz"],
    greet_morning: "Buenos días",
    greet_afternoon: "Buenas tardes",
    greet_evening: "Buenas noches",
    greet_sub_day: "Tu panorama claro para tomar decisiones tranquilas.",
    greet_sub_night: "¿Qué notaste hoy sobre tus gastos o ahorro?",
    nav_resumen: "Resumen",
    nav_presupuesto: "Presupuesto",
    nav_deudas: "Deudas",
    nav_duo: "Dúo",
    nav_anual: "Anual",
    payroll_1: "Nómina 1",
    payroll_2: "Nómina 2",
    q1_label: "Quincena 1",
    q2_label: "Quincena 2",
    available_total: "Disponible total",
    btn_add_income: "+ Ingreso",
    btn_add_saving: "+ Ahorro",
    incomes: "Ingresos",
    expenses: "Gastos",
    saved_metric: "Ahorrado",
    accounts: "Cuentas",
    filter_tap: "Toca para filtrar · Doble toque edita",
    filter_active: "Filtrado · Toca para ver todos",
    filter_first: "Agrega tu primera cuenta",
    quick_placeholder: "Ej. Mercado 120.000, Ahorro 200k...",
    quick_expense: "+ Gasto",
    quick_saving: "+ Ahorro",
    needs: "Necesidades",
    wants: "Deseos",
    savings: "Ahorros",
    left: "Quedan",
    no_cap: "Sin tope",
    movements: "Movimientos",
    records: "registros",
    no_movements: "Sin movimientos en esta nómina.",
    no_movements_month: "Sin movimientos en este mes.",
    budget_cut: "Presupuesto",
    add_category: "+ Agregar categoría",
    executed: "Ejecutado",
    debt_total_label: "Saldo total de deudas",
    new_debt: "+ Nueva deuda",
    debt_total_amount_ph: "Monto total",
    debt_installments_ph: "Cuotas (ej. 6)",
    debt_already_paid_toggle: "¿Ya pagaste algo?",
    debt_already_paid_lent_toggle: "¿Ya te abonaron algo?",
    debt_add_btn: "+ Agregar",
    debt_add_lent_btn: "+ Abono",
    debt_already_paid_ph: "Ya pagado",
    debt_installments_unit: "cuotas",
    debt_paid_progress_lbl: "Pagado",
    monthly_quota: "Cuota mensual",
    paid_this_month: "Pagado este mes",
    no_debts: "No tienes registros en esta sección.",
    to_collect_total: "Por cobrar",
    filter_all: "Todas",
    filter_cards: "Tarjetas",
    filter_peers: "Me deben / Debo",
    collect_btn: "Cobrar",
    owe_you_badge: "Me deben",
    you_owe_badge: "Debo",
    card_badge: "Tarjeta",
    cut_day_lbl: "Corte día",
    card_buy_btn: "+ Compra",
    pay_day_lbl: "Pago día",
    debt_type_card: "Tarjeta de crédito",
    debt_type_lent: "Me deben",
    debt_type_borrowed: "Debo",
    debt_type_loan: "Préstamo",
    pay_btn: "Abonar",
    settled: "Saldada",
    duo_sync_btn: "Sincronizar",
    save_btn: "Guardar",
    delete_btn: "Eliminar",
    edit_record_title: "Editar registro",
    new_account_title: "Nueva cuenta",
    edit_account_title: "Editar cuenta",
    new_category_title: "Nueva categoría",
    edit_category_title: "Editar categoría",
    edit_debt_title: "Editar registro",
    fixed_monthly_lbl: "Fijo mensual",
    repeat_next_months_lbl: "Repetir en próximos meses",
    variable_lbl: "Variable",
    paid_badge: "Pagado",
    market: "Mercado",
    shared_goals: "Metas juntos",
    market_list: "Lista de Mercado",
    ready_of: "listos",
    add_to_list: "+ Añadir a la lista",
    to_buy: "Por comprar",
    clear_done: "Limpiar listos",
    empty_market: "Lista de mercado vacía.",
    shared_savings_total: "Ahorro compartido total",
    create_goal: "+ Crear meta",
    global_goal: "Meta global",
    completed: "completado",
    recent_contributions: "Aportes recientes",
    no_contributions: "Sin aportes registrados aún.",
    annual_net_balance: "Balance neto anual",
    total_income: "Ingresos totales",
    total_expense: "Gastos totales",
    accumulated_savings: "Ahorro acumulado",
    monthly_evolution: "Evolución mensual",
    inc_vs_exp: "Ingresos vs Gastos",
    annual_distribution: "Distribución anual",
    debts_paid: "Deudas pagadas",
    shared_goals_duo: "Metas juntos (Dúo)",
    mode_annual: "Anual",
    mode_monthly: "Mensual",
    period_summary: "Resumen por períodos",
    coach_title: "En qué mejorar y corregir",
    coach_top_leak: "Mayor fuga de dinero",
    coach_next_cut: "Ajuste para el próximo corte",
    coach_next_month: "Ajuste para el próximo mes",
    coach_savings_health: "Ritmo de ahorro",
    settings_title: "Ajustes",
    account_session_lbl: "Cuenta y sincronización",
    google_signin_btn: "Iniciar sesión con Google",
    email_create_btn: "Crear cuenta o entrar con correo",
    signout_btn: "Cerrar sesión",
    appearance_lbl: "Apariencia",
    theme_dark: "Oscuro",
    theme_light: "Claro",
    your_name: "Tu nombre",
    split_title: "Distribución de bloques",
    budget_alert: "Alerta de presupuesto",
    notify_80: "Notificar al 80% de uso",
    language_label: "Idioma",
    currency_label: "Moneda",
    period_freq_lbl: "Frecuencia de periodo",
    payroll_dates_lbl: "Días de pago y margen (±5 días)",
    payday_1_lbl: "Pago 1",
    payday_2_lbl: "Pago 2",
    payday_window_lbl: "Margen de días (0–5)",
    monthly_start_day_lbl: "Día inicio mensual",
    repeat_cats_default_lbl: "Repetir categorías en próximos meses por defecto",
    auto_project_debts_lbl: "Proyectar cuotas de deudas en próximos meses",
    freq_biweekly: "Quincenal",
    freq_monthly: "Mensual",
    view_tutorial_btn: "Ver tutorial de bienvenida",
    backup_label: "Respaldo de datos",
    save_settings: "Guardar ajustes",
    duo_modal_title: "Sincronizar en Dúo",
    duo_modal_desc: "Sincroniza la lista de mercado y metas de ahorro en tiempo real. Tus cuentas personales se mantienen privadas.",
    opt1_generate: "Opción 1: Generar mi código",
    opt2_enter: "Opción 2: Ingresar código",
    connect_partner: "Conectar con código",
    disconnect_partner: "Desvincular código",
    streak_days_plural: "días seguidos",
    streak_day_single: "día seguido",
    streak_sub: "Toca para marcar hoy · Escudos",
    streak_today_done: "✓ Hoy",
    streak_mark: "Marcar",
    challenges_title: "Retos del mes",
    challenge_howto_lbl: "¿Qué debes hacer para cumplirlo?",
    challenge_reward_lbl: "Recompensa",
    challenge_log_step: "Registrar avance (+1)",
    challenge_done_btn: "✓ Reto cumplido",
    purpose_title: "Propósito al cobrar",
    purpose_save_btn: "Apartar ahorro",
    purpose_covered: "✓ Meta ahorro cubierta",
    bonus_split_toggle: "Distribuir ingreso / bono",
    bonus_100_avail: "100% disponible",
    bonus_50_save: "50% ahorro",
    bonus_20_save: "20% ahorro",
    bonus_custom_save_ph: "Monto a ahorro (opcional)",
    bonus_preview_lbl: "Ahorro",
    bonus_free_lbl: "Disponible",
    account_label: "Cuenta",
    change_btn: "Cambiar",
    donut_spend: "En qué se fue el gasto",
    donut_savings: "Ahorro y metas",
    cal_title: "Calendario real",
    cal_no_day_movs: "Sin movimientos registrados este día.",
    cal_add_here: "+ Registrar día",
    edit_toast: "Editar",
    day_prefix: "Día",
    duo_goal_meta: "Meta Dúo",
    weekly_challenges_title: "Retos de esta semana",
    next_challenge_soon: "✨ Próximo reto pronto",
    desire_q_title: "¿Cómo fue este gasto?",
    desire_planned: "Planeado",
    desire_wellbeing: "Bienestar real",
    desire_impulse: "Antojo / Impulso",
    margin_lbl: "Margen",
    impulse_note_alert: " · {n} gasto(s) marcados como antojo/impulso: pausar 24 h ayuda a cuidar tu margen.",
    impulse_note_calm: " · Revisar si un gasto aporta valor real ayuda a decidir con calma."
,
    market_item_ph: "Producto (ej. Arroz, verduras...)",
    market_qty_ph: "Cant. (ej. 1 und)",
    savings_health_tip: "Apartar primero fortalece tu colchón.",
    challenge_completed_badge: "✓ Cumplido",
    or_sep: "o",
    acc_name_ph: "Nombre de tu banco o cuenta",
    acc_bal_ph: "Saldo",
    mov_title_ph: "Concepto libre (ej. Nómina, Bono, Venta...)",
    mov_amount_ph: "Valor",
    cat_name_ph: "Nombre",
    debt_name_ph: "Nombre",
    card_buy_title_ph: "Concepto",
    goal_title_ph: "Nombre",
    goal_target_ph: "Meta",
    contrib_amt_ph: "Monto",
    email_ph: "correo@ejemplo.com",
    export_json_btn: "Exportar JSON",
    import_json_btn: "Importar JSON",
    discreet_title: "Modo discreto",
    settings_title_attr: "Ajustes",
    month_aria: "Mes",
    save_icon_title: "Guardar"      },
  en: {
    dateLocale: "en-US",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    weekdays: ["M", "T", "W", "T", "F", "S", "S"],
    basics: ["Eggs", "Milk", "Coffee", "Fruit", "Bread", "Rice"],
    greet_morning: "Good morning",
    greet_afternoon: "Good afternoon",
    greet_evening: "Good evening",
    greet_sub_day: "Your clear overview for calm financial decisions.",
    greet_sub_night: "What did you notice about your spending or savings today?",
    nav_resumen: "Summary",
    nav_presupuesto: "Budget",
    nav_deudas: "Debts",
    nav_duo: "Duo",
    nav_anual: "Annual",
    payroll_1: "Payroll 1",
    payroll_2: "Payroll 2",
    q1_label: "Half 1",
    q2_label: "Half 2",
    available_total: "Total available",
    btn_add_income: "+ Income",
    btn_add_saving: "+ Save",
    incomes: "Income",
    expenses: "Expenses",
    saved_metric: "Saved",
    accounts: "Accounts",
    filter_tap: "Tap to filter · Double tap edits",
    filter_active: "Filtered · Tap to show all",
    filter_first: "Add your first account",
    quick_placeholder: "E.g. Groceries 120, Save 200...",
    quick_expense: "+ Expense",
    quick_saving: "+ Save",
    needs: "Needs",
    wants: "Wants",
    savings: "Savings",
    left: "Left",
    no_cap: "No cap",
    movements: "Transactions",
    records: "records",
    no_movements: "No transactions in this payroll cycle.",
    no_movements_month: "No transactions this month.",
    budget_cut: "Budget",
    add_category: "+ Add category",
    executed: "Spent",
    debt_total_label: "Total debt balance",
    new_debt: "+ New debt",
    debt_total_amount_ph: "Total amount",
    debt_installments_ph: "Installments (e.g. 6)",
    debt_already_paid_toggle: "Already paid some?",
    debt_already_paid_lent_toggle: "Already received a partial payment?",
    debt_add_btn: "+ Add",
    debt_add_lent_btn: "+ Log",
    debt_already_paid_ph: "Already paid",
    debt_installments_unit: "installments",
    debt_paid_progress_lbl: "Paid",
    monthly_quota: "Monthly payment",
    paid_this_month: "Paid this month",
    no_debts: "No records in this view.",
    to_collect_total: "To collect",
    filter_all: "All",
    filter_cards: "Cards",
    filter_peers: "Owed / Owe",
    collect_btn: "Collect",
    owe_you_badge: "Owed to me",
    you_owe_badge: "I owe",
    card_badge: "Card",
    cut_day_lbl: "Cut-off day",
    card_buy_btn: "+ Purchase",
    pay_day_lbl: "Due day",
    debt_type_card: "Credit card",
    debt_type_lent: "Owed to me",
    debt_type_borrowed: "I owe",
    debt_type_loan: "Loan",
    pay_btn: "Pay",
    settled: "Paid off",
    duo_sync_btn: "Sync",
    save_btn: "Save",
    delete_btn: "Delete",
    edit_record_title: "Edit entry",
    new_account_title: "New account",
    edit_account_title: "Edit account",
    new_category_title: "New category",
    edit_category_title: "Edit category",
    edit_debt_title: "Edit entry",
    fixed_monthly_lbl: "Monthly fixed",
    repeat_next_months_lbl: "Repeat in upcoming months",
    variable_lbl: "Variable",
    paid_badge: "Paid",
    market: "Groceries",
    shared_goals: "Shared goals",
    market_list: "Grocery List",
    ready_of: "done",
    add_to_list: "+ Add to list",
    to_buy: "To buy",
    clear_done: "Clear done",
    empty_market: "Grocery list is empty.",
    shared_savings_total: "Total shared savings",
    create_goal: "+ Create goal",
    global_goal: "Overall goal",
    completed: "completed",
    recent_contributions: "Recent contributions",
    no_contributions: "No contributions logged yet.",
    annual_net_balance: "Annual net balance",
    total_income: "Total income",
    total_expense: "Total expenses",
    accumulated_savings: "Accumulated savings",
    monthly_evolution: "Monthly trend",
    inc_vs_exp: "Income vs Expenses",
    annual_distribution: "Annual split",
    debts_paid: "Debts paid",
    shared_goals_duo: "Shared goals (Duo)",
    mode_annual: "Annual",
    mode_monthly: "Monthly",
    period_summary: "Period summary",
    coach_title: "Where to improve & fix next",
    coach_top_leak: "Biggest money drain",
    coach_next_cut: "Action for next cut-off",
    coach_next_month: "Action for next month",
    coach_savings_health: "Savings pace",
    settings_title: "Settings",
    account_session_lbl: "Account & sync",
    google_signin_btn: "Sign in with Google",
    email_create_btn: "Create account or sign in with email",
    signout_btn: "Sign out",
    appearance_lbl: "Appearance",
    theme_dark: "Dark",
    theme_light: "Light",
    your_name: "Your name",
    split_title: "Bucket split",
    budget_alert: "Budget alert",
    notify_80: "Notify at 80% usage",
    language_label: "Language",
    currency_label: "Currency",
    period_freq_lbl: "Period frequency",
    payroll_dates_lbl: "Paydays & tolerance (±5 days)",
    payday_1_lbl: "Payday 1",
    payday_2_lbl: "Payday 2",
    payday_window_lbl: "Day tolerance (0–5)",
    monthly_start_day_lbl: "Monthly start day",
    repeat_cats_default_lbl: "Repeat categories in upcoming months by default",
    auto_project_debts_lbl: "Project debt installments into upcoming months",
    freq_biweekly: "Biweekly",
    freq_monthly: "Monthly",
    view_tutorial_btn: "View welcome tutorial",
    backup_label: "Data backup",
    save_settings: "Save settings",
    duo_modal_title: "Sync in Duo",
    duo_modal_desc: "Sync grocery list and shared goals in real time. Personal accounts stay private.",
    opt1_generate: "Option 1: Generate my code",
    opt2_enter: "Option 2: Enter code",
    connect_partner: "Connect with code",
    disconnect_partner: "Unlink code",
    streak_days_plural: "day streak",
    streak_day_single: "day streak",
    streak_sub: "Tap to check in today · Shields",
    streak_today_done: "✓ Today",
    streak_mark: "Check in",
    challenges_title: "Monthly challenges",
    challenge_howto_lbl: "What to do to complete it",
    challenge_reward_lbl: "Reward",
    challenge_log_step: "Log progress (+1)",
    challenge_done_btn: "✓ Challenge completed",
    purpose_title: "Payday purpose",
    purpose_save_btn: "Set aside savings",
    purpose_covered: "✓ Savings goal met",
    bonus_split_toggle: "Distribute income / bonus",
    bonus_100_avail: "100% available",
    bonus_50_save: "50% savings",
    bonus_20_save: "20% savings",
    bonus_custom_save_ph: "Amount to save (optional)",
    bonus_preview_lbl: "Savings",
    bonus_free_lbl: "Available",
    account_label: "Account",
    change_btn: "Change",
    donut_spend: "Where spending went",
    donut_savings: "Savings & goals",
    cal_title: "Real calendar",
    cal_no_day_movs: "No transactions logged on this day.",
    cal_add_here: "+ Log day",
    edit_toast: "Edit",
    day_prefix: "Day",
    duo_goal_meta: "Duo Goal",
    weekly_challenges_title: "This week's challenges",
    next_challenge_soon: "✨ Next challenge soon",
    desire_q_title: "How did this expense feel?",
    desire_planned: "Planned",
    desire_wellbeing: "Real well-being",
    desire_impulse: "Impulse / Craving",
    margin_lbl: "Margin",
    impulse_note_alert: " · {n} expense(s) tagged as impulse/craving: a 24 h pause helps protect your margin.",
    impulse_note_calm: " · Checking whether a purchase adds real value helps you decide calmly."
,
    market_item_ph: "Item (e.g. Rice, veggies...)",
    market_qty_ph: "Qty (e.g. 1 unit)",
    savings_health_tip: "Paying yourself first builds your cushion.",
    challenge_completed_badge: "✓ Completed",
    or_sep: "or",
    acc_name_ph: "Bank or account name",
    acc_bal_ph: "Balance",
    mov_title_ph: "Free description (e.g. Payroll, Bonus, Sale...)",
    mov_amount_ph: "Amount",
    cat_name_ph: "Name",
    debt_name_ph: "Name",
    card_buy_title_ph: "Description",
    goal_title_ph: "Name",
    goal_target_ph: "Target",
    contrib_amt_ph: "Amount",
    email_ph: "name@example.com",
    export_json_btn: "Export JSON",
    import_json_btn: "Import JSON",
    discreet_title: "Discreet mode",
    settings_title_attr: "Settings",
    month_aria: "Month",
    save_icon_title: "Save"      },
  pt: {
    dateLocale: "pt-BR",
    months: ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"],
    weekdays: ["S", "T", "Q", "Q", "S", "S", "D"],
    basics: ["Ovos", "Leite", "Café", "Frutas", "Pão", "Arroz"],
    greet_morning: "Bom dia",
    greet_afternoon: "Boa tarde",
    greet_evening: "Boa noite",
    greet_sub_day: "Seu panorama claro para decisões financeiras tranquilas.",
    greet_sub_night: "O que você percebeu hoje sobre seus gastos ou economia?",
    nav_resumen: "Resumo",
    nav_presupuesto: "Orçamento",
    nav_deudas: "Dívidas",
    nav_duo: "Duo",
    nav_anual: "Anual",
    payroll_1: "Folha 1",
    payroll_2: "Folha 2",
    q1_label: "Quinzena 1",
    q2_label: "Quinzena 2",
    available_total: "Disponível total",
    btn_add_income: "+ Receita",
    btn_add_saving: "+ Poupar",
    incomes: "Receitas",
    expenses: "Gastos",
    saved_metric: "Poupado",
    accounts: "Contas",
    filter_tap: "Toque para filtrar · Toque duplo edita",
    filter_active: "Filtrado · Toque para ver tudo",
    filter_first: "Adicione sua primeira conta",
    quick_placeholder: "Ex. Mercado 120, Poupar 200...",
    quick_expense: "+ Gasto",
    quick_saving: "+ Poupar",
    needs: "Necessidades",
    wants: "Desejos",
    savings: "Poupança",
    left: "Restam",
    no_cap: "Sem teto",
    movements: "Movimentos",
    records: "registros",
    no_movements: "Sem movimentos nesta folha.",
    no_movements_month: "Sem movimentos neste mês.",
    budget_cut: "Orçamento",
    add_category: "+ Adicionar categoria",
    executed: "Executado",
    debt_total_label: "Saldo total de dívidas",
    new_debt: "+ Nova dívida",
    debt_total_amount_ph: "Valor total",
    debt_installments_ph: "Parcelas (ex. 6)",
    debt_already_paid_toggle: "Já pagou algo?",
    debt_already_paid_lent_toggle: "Já te pagaram algo?",
    debt_add_btn: "+ Adicionar",
    debt_add_lent_btn: "+ Abono",
    debt_already_paid_ph: "Já pago",
    debt_installments_unit: "parcelas",
    debt_paid_progress_lbl: "Pago",
    monthly_quota: "Parcela mensal",
    paid_this_month: "Pago este mês",
    no_debts: "Nenhum registro nesta seção.",
    to_collect_total: "A receber",
    filter_all: "Todas",
    filter_cards: "Cartões",
    filter_peers: "Me devem / Devo",
    collect_btn: "Receber",
    owe_you_badge: "Me devem",
    you_owe_badge: "Devo",
    card_badge: "Cartão",
    cut_day_lbl: "Fechamento dia",
    card_buy_btn: "+ Compra",
    pay_day_lbl: "Vencimento dia",
    debt_type_card: "Cartão de crédito",
    debt_type_lent: "Me devem",
    debt_type_borrowed: "Devo",
    debt_type_loan: "Empréstimo",
    pay_btn: "Pagar",
    settled: "Quitada",
    duo_sync_btn: "Sincronizar",
    save_btn: "Salvar",
    delete_btn: "Excluir",
    edit_record_title: "Editar registro",
    new_account_title: "Nova conta",
    edit_account_title: "Editar conta",
    new_category_title: "Nova categoria",
    edit_category_title: "Editar categoria",
    edit_debt_title: "Editar registro",
    fixed_monthly_lbl: "Fixo mensal",
    repeat_next_months_lbl: "Repetir nos próximos meses",
    variable_lbl: "Variável",
    paid_badge: "Pago",
    market: "Mercado",
    shared_goals: "Metas juntos",
    market_list: "Lista de Mercado",
    ready_of: "prontos",
    add_to_list: "+ Adicionar à lista",
    to_buy: "Para comprar",
    clear_done: "Limpar prontos",
    empty_market: "Lista de mercado vazia.",
    shared_savings_total: "Poupança compartilhada total",
    create_goal: "+ Criar meta",
    global_goal: "Meta global",
    completed: "concluído",
    recent_contributions: "Aportes recentes",
    no_contributions: "Sem aportes registrados ainda.",
    annual_net_balance: "Saldo líquido anual",
    total_income: "Receitas totais",
    total_expense: "Gastos totais",
    accumulated_savings: "Poupança acumulada",
    monthly_evolution: "Evolução mensal",
    inc_vs_exp: "Receitas vs Gastos",
    annual_distribution: "Distribuição anual",
    debts_paid: "Dívidas pagas",
    shared_goals_duo: "Metas juntos (Duo)",
    mode_annual: "Anual",
    mode_monthly: "Mensal",
    period_summary: "Resumo por períodos",
    coach_title: "Onde melhorar e corrigir",
    coach_top_leak: "Maior fuga de dinheiro",
    coach_next_cut: "Ajuste para o próximo ciclo",
    coach_next_month: "Ajuste para o próximo mês",
    coach_savings_health: "Ritmo de poupança",
    settings_title: "Ajustes",
    account_session_lbl: "Conta e sincronização",
    google_signin_btn: "Entrar com Google",
    email_create_btn: "Criar conta ou entrar com e-mail",
    signout_btn: "Sair da conta",
    appearance_lbl: "Aparência",
    theme_dark: "Escuro",
    theme_light: "Claro",
    your_name: "Seu nome",
    split_title: "Distribuição dos blocos",
    budget_alert: "Alerta de orçamento",
    notify_80: "Notificar aos 80% de uso",
    language_label: "Idioma",
    currency_label: "Moeda",
    period_freq_lbl: "Frequência do período",
    payroll_dates_lbl: "Dias de pagamento e margem (±5 dias)",
    payday_1_lbl: "Pagamento 1",
    payday_2_lbl: "Pagamento 2",
    payday_window_lbl: "Margem de dias (0–5)",
    monthly_start_day_lbl: "Dia inicial mensal",
    repeat_cats_default_lbl: "Repetir categorias nos próximos meses por padrão",
    auto_project_debts_lbl: "Projetar parcelas de dívidas nos próximos meses",
    freq_biweekly: "Quinzenal",
    freq_monthly: "Mensal",
    view_tutorial_btn: "Ver tutorial de boas-vindas",
    backup_label: "Backup de dados",
    save_settings: "Salvar ajustes",
    duo_modal_title: "Sincronizar no Duo",
    duo_modal_desc: "Sincronize a lista de mercado e metas em tempo real. Suas contas pessoais ficam privadas.",
    opt1_generate: "Opção 1: Gerar meu código",
    opt2_enter: "Opção 2: Inserir código",
    connect_partner: "Conectar com código",
    disconnect_partner: "Desvincular código",
    streak_days_plural: "dias seguidos",
    streak_day_single: "dia seguido",
    streak_sub: "Toque para marcar hoje · Escudos",
    streak_today_done: "✓ Hoje",
    streak_mark: "Marcar",
    challenges_title: "Desafios do mês",
    challenge_howto_lbl: "O que fazer para cumprir",
    challenge_reward_lbl: "Recompensa",
    challenge_log_step: "Registrar progresso (+1)",
    challenge_done_btn: "✓ Desafio concluído",
    purpose_title: "Propósito ao receber",
    purpose_save_btn: "Separar poupança",
    purpose_covered: "✓ Meta de poupança coberta",
    bonus_split_toggle: "Distribuir receita / bônus",
    bonus_100_avail: "100% disponível",
    bonus_50_save: "50% poupança",
    bonus_20_save: "20% poupança",
    bonus_custom_save_ph: "Valor para poupar (opcional)",
    bonus_preview_lbl: "Poupança",
    bonus_free_lbl: "Disponível",
    account_label: "Conta",
    change_btn: "Alterar",
    donut_spend: "Para onde foi o gasto",
    donut_savings: "Poupança e metas",
    cal_title: "Calendário real",
    cal_no_day_movs: "Sem movimentos registrados neste dia.",
    cal_add_here: "+ Registrar dia",
    edit_toast: "Editar",
    day_prefix: "Dia",
    duo_goal_meta: "Meta Duo",
    weekly_challenges_title: "Desafios desta semana",
    next_challenge_soon: "✨ Próximo desafio em breve",
    desire_q_title: "Como foi este gasto?",
    desire_planned: "Planejado",
    desire_wellbeing: "Bem-estar real",
    desire_impulse: "Impulso / Vontade",
    margin_lbl: "Margem",
    impulse_note_alert: " · {n} gasto(s) marcado(s) como impulso/vontade: pausar 24 h ajuda a cuidar da sua margem.",
    impulse_note_calm: " · Avaliar se um gasto traz valor real ajuda a decidir com calma."
,
    market_item_ph: "Item (ex. Arroz, legumes...)",
    market_qty_ph: "Qtd. (ex. 1 un)",
    savings_health_tip: "Separar primeiro fortalece sua reserva.",
    challenge_completed_badge: "✓ Concluído",
    or_sep: "ou",
    acc_name_ph: "Nome do banco ou conta",
    acc_bal_ph: "Saldo",
    mov_title_ph: "Descrição livre (ex. Folha, Bônus, Venda...)",
    mov_amount_ph: "Valor",
    cat_name_ph: "Nome",
    debt_name_ph: "Nome",
    card_buy_title_ph: "Descrição",
    goal_title_ph: "Nome",
    goal_target_ph: "Meta",
    contrib_amt_ph: "Valor",
    email_ph: "nome@exemplo.com",
    export_json_btn: "Exportar JSON",
    import_json_btn: "Importar JSON",
    discreet_title: "Modo discreto",
    settings_title_attr: "Ajustes",
    month_aria: "Mês",
    save_icon_title: "Salvar"      },
  ja: {
    dateLocale: "ja-JP",
    months: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    weekdays: ["月", "火", "水", "木", "金", "土", "日"],
    basics: ["卵", "牛乳", "コーヒー", "果物", "パン", "お米"],
    greet_morning: "おはようございます",
    greet_afternoon: "こんにちは",
    greet_evening: "こんばんは",
    greet_sub_day: "落ち着いたお金の判断のためのクリアな概要です。",
    greet_sub_night: "今日の支出や貯蓄について気づいたことはありますか？",
    nav_resumen: "概要",
    nav_presupuesto: "予算",
    nav_deudas: "負債",
    nav_duo: "デュオ",
    nav_anual: "年間",
    payroll_1: "給与 1",
    payroll_2: "給与 2",
    q1_label: "前半期",
    q2_label: "後半期",
    available_total: "利用可能残高",
    btn_add_income: "+ 収入",
    btn_add_saving: "+ 貯蓄",
    incomes: "収入",
    expenses: "支出",
    saved_metric: "貯蓄済",
    accounts: "口座",
    filter_tap: "タップで絞り込み・ダブルタップで編集",
    filter_active: "絞り込み中・タップで全表示",
    filter_first: "最初の口座を追加",
    quick_placeholder: "例: 食料品 5000、貯蓄 20000...",
    quick_expense: "+ 支出",
    quick_saving: "+ 貯蓄",
    needs: "生活費",
    wants: "ゆとり費",
    savings: "貯蓄",
    left: "残り",
    no_cap: "上限なし",
    movements: "取引履歴",
    records: "件",
    no_movements: "この期間の取引はありません。",
    no_movements_month: "今月の取引はありません。",
    budget_cut: "予算",
    add_category: "+ カテゴリ追加",
    executed: "使用済",
    debt_total_label: "負債残高合計",
    new_debt: "+ 新規登録",
    debt_total_amount_ph: "総額",
    debt_installments_ph: "分割回数 (例: 6)",
    debt_already_paid_toggle: "すでに一部支払い済みですか？",
    debt_already_paid_lent_toggle: "すでに一部回収済みですか？",
    debt_add_btn: "+ 追加",
    debt_add_lent_btn: "+ 回収記録",
    debt_already_paid_ph: "支払い済み額",
    debt_installments_unit: "回払い",
    debt_paid_progress_lbl: "支払済",
    monthly_quota: "月々の支払額",
    paid_this_month: "今月の支払済",
    no_debts: "この項目の記録はありません。",
    to_collect_total: "回収予定",
    filter_all: "すべて",
    filter_cards: "カード",
    filter_peers: "貸し借り",
    collect_btn: "回収",
    owe_you_badge: "貸し",
    you_owe_badge: "借り",
    card_badge: "カード",
    cut_day_lbl: "締め日",
    card_buy_btn: "+ 利用追加",
    pay_day_lbl: "支払日",
    debt_type_card: "クレジットカード",
    debt_type_lent: "貸しているお金",
    debt_type_borrowed: "借りているお金",
    debt_type_loan: "ローン",
    pay_btn: "返済",
    settled: "完済",
    duo_sync_btn: "同期",
    save_btn: "保存",
    delete_btn: "削除",
    edit_record_title: "記録を編集",
    new_account_title: "新規口座",
    edit_account_title: "口座を編集",
    new_category_title: "新規カテゴリ",
    edit_category_title: "カテゴリ編集",
    edit_debt_title: "記録を編集",
    fixed_monthly_lbl: "毎月固定",
    repeat_next_months_lbl: "翌月以降も繰り返す",
    variable_lbl: "変動費",
    paid_badge: "支払済",
    market: "買い物",
    shared_goals: "共有目標",
    market_list: "買い物リスト",
    ready_of: "完了",
    add_to_list: "+ リストに追加",
    to_buy: "買うもの",
    clear_done: "完了を削除",
    empty_market: "買い物リストは空です。",
    shared_savings_total: "共有貯蓄合計",
    create_goal: "+ 目標を作成",
    global_goal: "全体目標",
    completed: "達成",
    recent_contributions: "最近の積立",
    no_contributions: "まだ積立記録がありません。",
    annual_net_balance: "年間純収支",
    total_income: "総収入",
    total_expense: "総支出",
    accumulated_savings: "累計貯蓄",
    monthly_evolution: "月次推移",
    inc_vs_exp: "収入 vs 支出",
    annual_distribution: "年間配分",
    debts_paid: "返済済み負債",
    shared_goals_duo: "共有目標 (デュオ)",
    mode_annual: "年間",
    mode_monthly: "月間",
    period_summary: "期間別サマリー",
    coach_title: "改善と調整のポイント",
    coach_top_leak: "最大の支出項目",
    coach_next_cut: "次回サイクルの調整案",
    coach_next_month: "来月の調整案",
    coach_savings_health: "貯蓄ペース",
    settings_title: "設定",
    account_session_lbl: "アカウントと同期",
    google_signin_btn: "Googleでログイン",
    email_create_btn: "メールでアカウント作成 / ログイン",
    signout_btn: "ログアウト",
    appearance_lbl: "外観テーマ",
    theme_dark: "ダーク",
    theme_light: "ライト",
    your_name: "お名前",
    split_title: "予算配分比率",
    budget_alert: "予算アラート",
    notify_80: "80%到達時に通知",
    language_label: "言語",
    currency_label: "通貨",
    period_freq_lbl: "集計サイクル",
    payroll_dates_lbl: "支給日と許容日数 (±5日)",
    payday_1_lbl: "支給日 1",
    payday_2_lbl: "支給日 2",
    payday_window_lbl: "許容日数 (0〜5日)",
    monthly_start_day_lbl: "月次開始日",
    repeat_cats_default_lbl: "翌月以降のカテゴリ繰り返しをデフォルトONにする",
    auto_project_debts_lbl: "負債の分割払いを翌月以降へ自動反映する",
    freq_biweekly: "隔週（2回払い）",
    freq_monthly: "月次（1ヶ月）",
    view_tutorial_btn: "ウェルカムチュートリアルを見る",
    backup_label: "データバックアップ",
    save_settings: "設定を保存",
    duo_modal_title: "デュオ同期",
    duo_modal_desc: "買い物リストと共有目標をリアルタイムで同期します。個人口座は非公開です。",
    opt1_generate: "方法1: コードを生成",
    opt2_enter: "方法2: コードを入力",
    connect_partner: "コードで接続",
    disconnect_partner: "接続を解除",
    streak_days_plural: "日連続",
    streak_day_single: "日連続",
    streak_sub: "タップで今日を記録・シールド",
    streak_today_done: "✓ 達成",
    streak_mark: "記録する",
    challenges_title: "今月のチャレンジ",
    challenge_howto_lbl: "達成するためのステップ",
    challenge_reward_lbl: "報酬",
    challenge_log_step: "進捗を記録 (+1)",
    challenge_done_btn: "✓ チャレンジ達成",
    purpose_title: "給料日の目的配分",
    purpose_save_btn: "貯蓄を取り分ける",
    purpose_covered: "✓ 貯蓄目標達成",
    bonus_split_toggle: "ボーナス・収入を配分する",
    bonus_100_avail: "100% 利用可能",
    bonus_50_save: "50% 貯蓄",
    bonus_20_save: "20% 貯蓄",
    bonus_custom_save_ph: "貯蓄に回す金額（任意）",
    bonus_preview_lbl: "貯蓄",
    bonus_free_lbl: "利用可能",
    account_label: "口座",
    change_btn: "変更",
    donut_spend: "支出の内訳",
    donut_savings: "貯蓄と目標",
    cal_title: "実績カレンダー",
    cal_no_day_movs: "この日の取引記録はありません。",
    cal_add_here: "+ この日に記録",
    edit_toast: "編集",
    day_prefix: "日",
    duo_goal_meta: "デュオ目標",
    weekly_challenges_title: "今週のチャレンジ",
    next_challenge_soon: "✨ 次のチャレンジ準備中",
    desire_q_title: "この支出はどのようなものでしたか？",
    desire_planned: "計画的",
    desire_wellbeing: "本当の満足",
    desire_impulse: "衝動・気分",
    margin_lbl: "余力",
    impulse_note_alert: " · 「衝動・気分」の支出が{n}件あります：24時間おくことで余力を守りやすくなります。",
    impulse_note_calm: " · 本当の価値があるか見直すことで、落ち着いて判断できます。"
,
    market_item_ph: "品目（例: お米、野菜...）",
    market_qty_ph: "数量（例: 1点）",
    savings_health_tip: "先取り貯蓄が安心の土台をつくります。",
    challenge_completed_badge: "✓ 達成",
    or_sep: "または",
    acc_name_ph: "銀行名または口座名",
    acc_bal_ph: "残高",
    mov_title_ph: "内容（例: 給与、ボーナス、売上...）",
    mov_amount_ph: "金額",
    cat_name_ph: "名前",
    debt_name_ph: "名前",
    card_buy_title_ph: "内容",
    goal_title_ph: "目標名",
    goal_target_ph: "目標額",
    contrib_amt_ph: "金額",
    email_ph: "name@example.com",
    export_json_btn: "JSONを書き出し",
    import_json_btn: "JSONを読み込み",
    discreet_title: "シークレット表示",
    settings_title_attr: "設定",
    month_aria: "月",
    save_icon_title: "保存"      }
};

const MONTHLY_CHALLENGES_CATALOG = {
  es: [
    {
      key: "payFirst",
      icon: "🎯",
      title: "Págate primero en esta nómina",
      desc: "Aparta tu ahorro antes de gastar en deseos durante este ciclo.",
      howTo: [
        "Cuando recibas tu ingreso del ciclo, separa primero tu porcentaje de ahorro antes de hacer compras no esenciales.",
        "Puedes hacerlo en un toque desde «Propósito al cobrar» o usando «+ Ahorro» en Resumen.",
        "El reto se completa automáticamente en cuanto registras un ahorro en este período."
      ],
      reward: "+1 Escudo de racha",
      max: 1
    },
    {
      key: "noAntSpendDays",
      icon: "☕",
      title: "7 días sin gastos hormiga",
      desc: "Evita compras impulsivas pequeñas fuera de tu presupuesto.",
      howTo: [
        "Identifica los antojos diarios no planeados (cafés fuera, snacks impulsivos, domicilios rápidos).",
        "Si ya tienes comida o café disponible, úsalos antes de hacer una compra espontánea.",
        "Cada día que cierres sin gastos hormiga fuera de presupuesto, suma +1 en este reto."
      ],
      reward: "+1 Escudo de racha",
      max: 7
    },
    {
      key: "homeCookDays",
      icon: "🍳",
      title: "Cocina en casa (5 días)",
      desc: "Prepara comidas o café en casa en lugar de pedir domicilio.",
      howTo: [
        "Planea al menos 5 días del mes preparando tu almuerzo, cena o café en casa.",
        "Apóyate en tu lista de Mercado en la pestaña Dúo para comprar lo básico con anticipación.",
        "Marca +1 cada día que evites pedir domicilio preparando tu comida."
      ],
      reward: "Insignia de ahorro constante",
      max: 5
    }
  ],
  en: [
    {
      key: "payFirst",
      icon: "🎯",
      title: "Pay yourself first this cycle",
      desc: "Set aside savings before spending on wants in this payroll.",
      howTo: [
        "As soon as income arrives in this cycle, set aside your savings target before non-essential spending.",
        "Use «Set aside savings» on your Payday Purpose card or tap «+ Save» in Summary.",
        "This challenge completes automatically once a saving entry is logged in the current cycle."
      ],
      reward: "+1 Streak Shield",
      max: 1
    },
    {
      key: "noAntSpendDays",
      icon: "☕",
      title: "7 days without impulse buys",
      desc: "Avoid unplanned small purchases outside your budget.",
      howTo: [
        "Pause before small unplanned purchases like takeaway coffee, snacks, or impulse delivery.",
        "Check your Wants budget bar before buying outside your plan.",
        "Tap +1 for each day you finish with zero impulse buys."
      ],
      reward: "+1 Streak Shield",
      max: 7
    },
    {
      key: "homeCookDays",
      icon: "🍳",
      title: "Cook at home (5 days)",
      desc: "Make meals or coffee at home instead of ordering delivery.",
      howTo: [
        "Pick 5 days this month to cook your meals or brew coffee at home instead of ordering out.",
        "Use the shared Grocery List in Duo to keep essentials stocked.",
        "Log +1 each day you cook at home."
      ],
      reward: "Steady Saver Badge",
      max: 5
    }
  ],
  pt: [
    {
      key: "payFirst",
      icon: "🎯",
      title: "Pague-se primeiro neste ciclo",
      desc: "Separe sua poupança antes de gastar com desejos nesta folha.",
      howTo: [
        "Assim que receber sua receita, separe sua meta de poupança antes de gastos não essenciais.",
        "Use o botão «Separar poupança» ou toque em «+ Poupar» no Resumo.",
        "O desafio é concluído automaticamente ao registrar uma poupança no ciclo atual."
      ],
      reward: "+1 Escudo de sequência",
      max: 1
    },
    {
      key: "noAntSpendDays",
      icon: "☕",
      title: "7 dias sem gastos por impulso",
      desc: "Evite pequenas compras fora do orçamento.",
      howTo: [
        "Evite pequenas compras espontâneas fora do seu orçamento planejado.",
        "Acompanhe o limite do bloco Desejos antes de comprar por impulso.",
        "Marque +1 a cada dia concluído sem gastos por impulso."
      ],
      reward: "+1 Escudo de sequência",
      max: 7
    },
    {
      key: "homeCookDays",
      icon: "🍳",
      title: "Cozinhe em casa (5 dias)",
      desc: "Prepare refeições ou café em casa em vez de pedir delivery.",
      howTo: [
        "Escolha 5 dias do mês para preparar suas refeições ou café em casa em vez de pedir delivery.",
        "Use a Lista de Mercado na aba Duo para organizar os itens básicos.",
        "Marque +1 a cada dia em que cozinhar em casa."
      ],
      reward: "Insígnia de constância",
      max: 5
    }
  ],
  ja: [
    {
      key: "payFirst",
      icon: "🎯",
      title: "先取り貯蓄を達成する",
      desc: "ゆとり費を使う前に、今期の貯蓄分を先に取り分けましょう。",
      howTo: [
        "収入が入ったら、ゆとり費を使う前にまず貯蓄分を取り分けます。",
        "概要タブの「貯蓄を取り分ける」または「+ 貯蓄」からワンタップで登録できます。",
        "今期に貯蓄が1件記録されると自動的に達成になります。"
      ],
      reward: "連続記録シールド +1",
      max: 1
    },
    {
      key: "noAntSpendDays",
      icon: "☕",
      title: "7日間衝動買いゼロ",
      desc: "予算外の小さな衝動買いを7日間控えましょう。",
      howTo: [
        "予定外のカフェやコンビニでの小さな衝動買いを控えます。",
        "購入前に「ゆとり費」の残り予算を確認しましょう。",
        "衝動買いゼロで終えた日ごとに +1 を記録します。"
      ],
      reward: "連続記録シールド +1",
      max: 7
    },
    {
      key: "homeCookDays",
      icon: "🍳",
      title: "自炊チャレンジ (5日間)",
      desc: "デリバリーの代わりに自宅で食事やコーヒーを用意しましょう。",
      howTo: [
        "今月5日間、外食やデリバリーの代わりに自宅で食事やコーヒーを用意します。",
        "デュオタブの買い物リストで必要な食材を事前にまとめておくと便利です。",
        "自炊した日ごとに +1 を記録しましょう。"
      ],
      reward: "堅実貯蓄バッジ",
      max: 5
    }
  ]
};

const DEFAULT_STATE = {
  year: new Date().getFullYear(),
  selectedMonth: new Date().getMonth(),
  periodFrequency: "biweekly",
  period: "q1",
  activeTab: "resumen",
  budgetBucket: "necesidades",
  debtFilter: "all",
  duoView: "mercado",
  selectedAccountFilter: null,
  language: "es",
  currency: "COP",
  themeMode: "dark",
  discreetMode: false,
  startInDiscreetMode: false,
  privacyScreenEnabled: false,
  tutorialSeen: false,
  authUser: null,
  streakDays: [],
  streakShields: 1,
  monthlyChallengeProgress: { payFirst: 0, noAntSpendDays: 0, homeCookDays: 0 },
  alert80: true,
  showDailyTip: true,
  dailyPenaltyEnabled: true,
  splitNeeds: 50,
  splitWants: 30,
  splitSavings: 20,
  userName: "",
  payday1: 15,
  payday2: 30,
  paydayWindowDays: 5,
  monthlyStartDay: 1,
  categoryRepeatDefault: true,
  debtAutoProjectInstallments: true,
  duoRoomCode: "",
  duoLastUpdated: 0,
  accounts: [],
  categories: [],
  movements: [],
  debts: [],
  marketItems: [],
  duoGoals: [],
  duoContributions: [],
  wishItems: [],
  savingsPockets: [],
  tagBudgets: {},
  rollovers: {},
  vaultUpdatedAt: 0,
  bgPaydayReminders: true,
  bgDebtReminders: true,
  bgDailyStreakReminder: true,
  bgStreakHour: 20,
  bgStreakMinute: 0,
  bgMorningBrief: true,
  bgMorningHour: 8,
  bgMorningMinute: 0,
  bgNightReview: true,
  bgNightHour: 20,
  bgNightMinute: 30,
  bgAutoSync: true,
  bankPushEnabled: false,
  bankPushAutoSave: false,
  pendingBankExpenses: [],
  merchantCategoryMap: {}
};

const ENCRYPTED_LOCAL_KEY = "compi_v5_vault_enc";
const LEGACY_PLAIN_KEY = "compi_v4_state";

function createCleanStarterState(userName = "", lang = null, email = "") {
  const base = structuredClone(DEFAULT_STATE);
  base.language = lang || detectDeviceLanguage();
  base.userName = userName || (email ? email.split("@")[0] : "");
  const now = new Date();
  base.streakDays = [`${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`];
  base.vaultUpdatedAt = 0;
  return base;
}

function hasSubstantiveUserData(stObj) {
  if (!stObj || typeof stObj !== "object") return false;
  return Boolean(
    (Array.isArray(stObj.accounts) && stObj.accounts.length > 0) ||
    (Array.isArray(stObj.movements) && stObj.movements.length > 0) ||
    (Array.isArray(stObj.categories) && stObj.categories.length > 0) ||
    (Array.isArray(stObj.debts) && stObj.debts.length > 0) ||
    (Array.isArray(stObj.duoGoals) && stObj.duoGoals.length > 0) ||
    (Array.isArray(stObj.marketItems) && stObj.marketItems.length > 0) ||
    (Array.isArray(stObj.wishItems) && stObj.wishItems.length > 0) ||
    (Array.isArray(stObj.savingsPockets) && stObj.savingsPockets.length > 0) ||
    (Array.isArray(stObj.streakDays) && stObj.streakDays.length > 1)
  );
}

function shouldPreferRemoteVault(localState, remoteState, remoteUpdatedAt, preferRemoteOnTie = true) {
  if (!remoteState || typeof remoteState !== "object") return false;
  const localHasData = hasSubstantiveUserData(localState);
  const remoteHasData = hasSubstantiveUserData(remoteState);
  // Always restore cloud backup onto an empty device (fresh install or after sign-out)
  if (!localHasData && remoteHasData) return true;
  // Never wipe real local records with an empty cloud shell
  if (localHasData && !remoteHasData) return false;
  const remoteTs = Number(remoteUpdatedAt || remoteState.vaultUpdatedAt) || 0;
  const localTs = Number(localState && localState.vaultUpdatedAt) || 0;
  return preferRemoteOnTie ? remoteTs >= localTs : remoteTs > localTs;
}

let state = loadState();
let syncTimer = null;
let cloudPushTimer = null;
let nativeBgTimer = null;
let annualViewMode = "annual";

function t(key) {
  const langPack = I18N[state.language] || I18N.es;
  return langPack[key] !== undefined ? langPack[key] : (I18N.es[key] || key);
}

function detectDeviceLanguage() {
  const candidates = [];
  try {
    if (window.CompiNative && typeof window.CompiNative.getDeviceLanguage === "function") {
      const nativeLang = window.CompiNative.getDeviceLanguage();
      if (nativeLang) candidates.push(nativeLang);
    }
  } catch (_) {}
  if (Array.isArray(navigator.languages)) candidates.push(...navigator.languages);
  if (navigator.language) candidates.push(navigator.language);
  if (navigator.userLanguage) candidates.push(navigator.userLanguage);
  for (const raw of candidates) {
    const norm = String(raw || "").trim().toLowerCase();
    if (!norm) continue;
    const base = norm.split(/[-_]/)[0];
    if (["es", "en", "pt", "ja"].includes(base)) return base;
  }
  return "es";
}

function mergeWithDefaults(parsed) {
  const merged = { ...structuredClone(DEFAULT_STATE), ...(parsed || {}) };
  if (merged.period !== "q1" && merged.period !== "q2") merged.period = "q1";
  if ((merged.userName || "").trim() === "Compi") merged.userName = "";
  return merged;
}

function loadState() {
  try {
    const legacyRaw = localStorage.getItem(LEGACY_PLAIN_KEY);
    if (legacyRaw) {
      return mergeWithDefaults(JSON.parse(legacyRaw));
    }
    const init = structuredClone(DEFAULT_STATE);
    init.language = detectDeviceLanguage();
    const now = new Date();
    init.streakDays = [`${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`];
    return init;
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}

async function persistLocalStateEncrypted() {
  if (localDecryptBlocked) return false;
  try {
    if (window.CompiCrypto && typeof window.CompiCrypto.encryptLocalState === "function") {
      const env = await window.CompiCrypto.encryptLocalState(state);
      localStorage.setItem(ENCRYPTED_LOCAL_KEY, JSON.stringify(env));
      localStorage.removeItem(LEGACY_PLAIN_KEY);
      return true;
    }
  } catch (_) {}
  try {
    localStorage.setItem(LEGACY_PLAIN_KEY, JSON.stringify(state));
  } catch (_) {}
  return false;
}

let localDecryptBlocked = false;

async function hydrateEncryptedLocalState() {
  try {
    const encRaw = localStorage.getItem(ENCRYPTED_LOCAL_KEY);
    if (encRaw && window.CompiCrypto && typeof window.CompiCrypto.decryptLocalState === "function") {
      const env = JSON.parse(encRaw);
      const decrypted = await window.CompiCrypto.decryptLocalState(env);
      if (decrypted && typeof decrypted === "object") {
        localDecryptBlocked = false;
        state = mergeWithDefaults(decrypted);
        // Sync active Supabase session email/provider if signed in
        const sbUser = window.CompiCloud ? window.CompiCloud.getCurrentUser() : null;
        if (sbUser && sbUser.email) {
          state.authUser = {
            provider: sbUser.provider || (state.authUser && state.authUser.provider) || "email",
            email: sbUser.email,
            id: sbUser.id,
            name: sbUser.name || (state.authUser && state.authUser.name) || ""
          };
        }
        return true;
      } else {
        localDecryptBlocked = true;
        setTimeout(() => showQuickToast(tx("decrypt_fail_warning")), 600);
        return false;
      }
    } else {
      // One-time migration from legacy plaintext storage -> encrypted local vault
      await persistLocalStateEncrypted();
    }
  } catch (_) {
    if (localStorage.getItem(ENCRYPTED_LOCAL_KEY)) {
      localDecryptBlocked = true;
      setTimeout(() => showQuickToast(tx("decrypt_fail_warning")), 600);
    }
  }
  return false;
}

function scheduleCloudVaultPush() {
  if (!window.CompiCloud || !window.CompiCloud.getCurrentUser()) return;
  if (!window.CompiCloud.getConfig().configured || !window.CompiCloud.hasVaultPassphrase()) return;
  if (cloudPushTimer) clearTimeout(cloudPushTimer);
  cloudPushTimer = setTimeout(async () => {
    try {
      await window.CompiCloud.pushEncryptedVault(state);
      scheduleNativeBackgroundSync();
    } catch (_) {}
  }, 1200);
}

function scheduleNativeBackgroundSync() {
  if (!window.CompiBackground) return;
  if (nativeBgTimer) clearTimeout(nativeBgTimer);
  nativeBgTimer = setTimeout(() => {
    window.CompiBackground.syncWithNativeBackground(state).catch(() => {});
  }, 500);
}

function saveState(pushDuo = false) {
  state.vaultUpdatedAt = Date.now();
  if (pushDuo) state.duoLastUpdated = Date.now();
  persistLocalStateEncrypted();
  if (pushDuo && state.duoRoomCode) pushDuoToCloud();
  scheduleCloudVaultPush();
  if (window.CompiBackground) {
    const periodMovs = (state.movements || []).filter(matchesCurrentPeriod);
    window.CompiBackground.evaluateBudgetAlerts(state, periodMovs);
    scheduleNativeBackgroundSync();
  }
  render();
}

function formatMoneyRaw(val) {
  const cfg = CURRENCIES[state.currency] || CURRENCIES.COP;
  let num = Number(val) || 0;
  if (Math.abs(num) < (cfg.decimals > 0 ? 0.005 : 0.5)) num = 0;
  const isNeg = num < 0;
  const formatted = Math.abs(num).toLocaleString(cfg.locale, {
    minimumFractionDigits: cfg.decimals,
    maximumFractionDigits: cfg.decimals
  });
  return (isNeg ? "-" : "") + cfg.symbol + formatted;
}

function formatMoney(val) {
  if (state.discreetMode) return "••••";
  return formatMoneyRaw(val);
}

function isSavingsAccount(acc) {
  if (!acc) return false;
  if (acc.isSavings === true) return true;
  const tp = String(acc.type || "").toLowerCase().trim();
  return tp === "ahorro" || tp === "ahorros" || tp === "dúo" || tp === "duo" || tp === "ahorro dúo" || tp === "ahorro duo" || tp === "savings";
}

function getOperationalAccounts(minBal = 0) {
  return (state.accounts || []).filter(a => !isSavingsAccount(a) && (Number(a.balance) || 0) >= minBal);
}

function getSavingsAccounts() {
  return (state.accounts || []).filter(a => isSavingsAccount(a));
}

function getFundedSourceAccounts(excludeSavings = false) {
  return (state.accounts || []).filter(a => (Number(a.balance) || 0) > 0 && (!excludeSavings || !isSavingsAccount(a)));
}

function getCardPurchaseDebtIdsSet() {
  return new Set((state.movements || []).filter(m => m && m.isCardPurchase && m.debtId).map(m => m.debtId));
}

function isDuplicateCardPayment(m, cardDebtIdsSet = null) {
  if (!m || !m.isCardPayment || !m.debtId) return false;
  const set = cardDebtIdsSet || getCardPurchaseDebtIdsSet();
  return set.has(m.debtId);
}

function isExcludedFromExpenses(m, cardDebtIdsSet = null) {
  if (!m || m.type !== "expense") return false;
  if (m.isDebtPayment) return true;
  return isDuplicateCardPayment(m, cardDebtIdsSet);
}

function computeNetSavings(movs, categoryId = null) {
  const list = Array.isArray(movs) ? movs : [];
  let total = 0;
  for (const m of list) {
    if (!m) continue;
    if (m.type === "saving") {
      if (!categoryId || m.categoryId === categoryId) {
        total += Number(m.amount) || 0;
      }
    } else if (!categoryId && m.isNeutralWithdrawal && m.pocketId) {
      total -= Number(m.amount) || 0;
    }
  }
  return Math.max(0, total);
}

function deductFromAccountSafe(accountId, amount) {
  const amt = Math.max(0, Number(amount) || 0);
  if (!accountId || !amt) return { actualDeducted: 0, beforeBal: 0, afterBal: 0 };
  const acc = state.accounts.find(a => a.id === accountId);
  if (!acc) return { actualDeducted: 0, beforeBal: 0, afterBal: 0 };
  const beforeBal = Math.max(0, Number(acc.balance) || 0);
  const afterBal = Math.max(0, beforeBal - amt);
  const actualDeducted = beforeBal - afterBal;
  acc.balance = afterBal;
  return { actualDeducted, beforeBal, afterBal };
}

function translateAccountTypeSafe(type) {
  if (type === "Ahorro Dúo") {
    if (state.language === "en") return "Duo Savings";
    if (state.language === "pt") return "Poupança Duo";
    if (state.language === "ja") return "デュオ貯蓄";
    return "Ahorro Dúo";
  }
  return translateAccountType(type);
}

function toggleDiscreetMode() {
  state.discreetMode = !state.discreetMode;
  saveState();
}

const UI_SVG = {
  eye: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
  eyeOff: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a21.8 21.8 0 0 1 5.06-5.94"></path><path d="M9.9 4.24A10.94 10.94 0 0 1 12 5c6.5 0 10 7 10 7a21.8 21.8 0 0 1-2.16 3.19"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`,
  flame: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>`,
  shield: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
  shieldCheck: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>`,
  lock: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`,
  compass: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>`,
  sparkles: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"></path><path d="M19 3v4"></path><path d="M21 5h-4"></path><path d="M5 17v4"></path><path d="M7 19H3"></path></svg>`,
  heartTarget: `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
  wallet: `<svg class="ui-svg lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path><path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z"></path></svg>`,
  chart: `<svg class="ui-svg lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path></svg>`,
  checkCircle: `<svg class="ui-svg lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,
  list: `<svg class="ui-svg lg" viewBox="0 0 24 24" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>`,
  googleG: `<svg class="google-g-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"/></svg>`
};

function applyThemeClass() {
  const isLight = state.themeMode === "light";
  window.__compiLang = state.language || "es";
  window.__compiTheme = state.themeMode || "dark";
  document.documentElement.lang = window.__compiLang;
  document.body.classList.toggle("light-theme", isLight);
  const metaTheme = document.getElementById("metaThemeColor");
  if (metaTheme) metaTheme.setAttribute("content", isLight ? "#F5F6FA" : "#090A0F");
  if (window.CompiNative && typeof window.CompiNative.setThemeBar === "function") {
    try { window.CompiNative.setThemeBar(isLight); } catch (_) {}
  }
  const eyeBtn = document.getElementById("discreetModeBtn");
  if (eyeBtn) {
    eyeBtn.innerHTML = state.discreetMode ? UI_SVG.eyeOff : UI_SVG.eye;
    eyeBtn.style.opacity = state.discreetMode ? "1" : "0.86";
  }
}

function uid(prefix = "id") {
  if (window.CompiSecurity && typeof window.CompiSecurity.randomBytes === "function") {
    return prefix + "_" + window.CompiSecurity.bytesToHex(window.CompiSecurity.randomBytes(6));
  }
  return prefix + "_" + Math.random().toString(36).slice(2, 10);
}

function matchesCurrentPeriod(item) {
  const itemYear = item.year || state.year;
  if (itemYear !== state.year || item.month !== state.selectedMonth) return false;
  if (state.periodFrequency === "monthly") return true;
  return item.period === state.period;
}

function matchesSelectedMonth(item) {
  if (!item) return false;
  const itemYear = item.year || state.year;
  return itemYear === state.year && item.month === state.selectedMonth;
}

function getDateKey(d = new Date()) {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function getChallengeKey() {
  return getDateKey(new Date());
}

function getStreakCount() {
  const days = new Set(state.streakDays || []);
  let count = 0;
  const cur = new Date();
  for (let i = 0; i < 3650; i++) {
    const d = new Date(cur);
    d.setDate(cur.getDate() - i);
    const k = getDateKey(d);
    if (days.has(k)) count++;
    else if (i === 0) continue;
    else break;
  }
  return count;
}

function getBestStreakCount() {
  const unique = Array.from(new Set(state.streakDays || []));
  if (!unique.length) return 0;
  const timestamps = unique
    .map(k => {
      const [y, m, d] = String(k).split("-").map(Number);
      return Number.isFinite(y) && Number.isFinite(m) && Number.isFinite(d)
        ? new Date(y, m, d).getTime()
        : NaN;
    })
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  let prev = null;
  for (const ts of timestamps) {
    if (prev !== null && Math.round((ts - prev) / 86400000) === 1) {
      run++;
    } else {
      run = 1;
    }
    if (run > best) best = run;
    prev = ts;
  }
  return best;
}

function openStreakDetailModal() {
  const count = getStreakCount();
  const best = Math.max(count, getBestStreakCount());
  const total = new Set(state.streakDays || []).size;
  const shields = state.streakShields ?? 1;
  const title = tx("streak_modal_title");
  const desc = tx("streak_modal_desc");
  const todayPill = tx("streak_today_pill").replace("{n}", String(total));

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(title)}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <p style="font-size:13px; color:var(--ink-soft); line-height:1.45;">${escapeHtml(desc)}</p>
    <div class="streak-stat-grid">
      <div class="streak-stat-box">
        <div class="streak-stat-val">🔥 ${count}</div>
        <div class="streak-stat-lbl">${escapeHtml(tx("streak_current"))}</div>
      </div>
      <div class="streak-stat-box">
        <div class="streak-stat-val">🏆 ${best}</div>
        <div class="streak-stat-lbl">${escapeHtml(tx("streak_best"))}</div>
      </div>
      <div class="streak-stat-box">
        <div class="streak-stat-val">🛡️ ${shields}</div>
        <div class="streak-stat-lbl">${escapeHtml(tx("streak_shields"))}</div>
      </div>
    </div>
    <div class="security-pill ok">✓ ${escapeHtml(todayPill)}</div>
    <button type="button" class="btn-dark" onclick="closeModal()">${escapeHtml(tx("got_it_btn"))}</button>
  `);
}

function getMonthlyChallengesList() {
  return MONTHLY_CHALLENGES_CATALOG[state.language] || MONTHLY_CHALLENGES_CATALOG.es;
}

function getEffectiveChallengeProgress(periodMovs) {
  const prog = { ...(state.monthlyChallengeProgress || { payFirst: 0, noAntSpendDays: 0, homeCookDays: 0 }) };
  const hasSavingInCycle = computeNetSavings(periodMovs) > 0;
  prog.payFirst = hasSavingInCycle ? 1 : 0;
  return prog;
}

function toggleDesireThermometer() {
  const box = document.getElementById("desireThermometerBox");
  const typeVal = document.getElementById("movTypeVal");
  if (!box || !typeVal) return;
  if (typeVal.value !== "expense") {
    box.classList.add("hidden");
    return;
  }
  const catSel = document.getElementById("movCategory");
  const catId = catSel ? catSel.value : "";
  const cat = catId ? (state.categories || []).find(c => c.id === catId) : null;
  const hideForNeeds = Boolean(cat && cat.bucket === "necesidades");
  box.classList.toggle("hidden", hideForNeeds);
}

function selectDesireMood(moodKey) {
  const inp = document.getElementById("movDesireMood");
  if (!inp) return;
  const nextVal = inp.value === moodKey ? "" : moodKey;
  inp.value = nextVal;
  document.querySelectorAll("#desireThermometerBox .chip").forEach(btn => {
    const active = btn.dataset.mood === nextVal;
    btn.style.borderColor = active ? "var(--accent)" : "var(--line)";
    btn.style.background = active ? "var(--accent-soft)" : "var(--surface-muted)";
    btn.style.fontWeight = active ? "700" : "500";
  });
}

function isNearOrOnPayday() {
  const now = new Date();
  const curDay = now.getDate();
  const tol = Math.min(5, Math.max(0, Number(state.paydayWindowDays ?? 5) || 0));
  const p1 = clampDayToMonth(state.year, state.selectedMonth, state.payday1 ?? 15);
  const p2 = clampDayToMonth(state.year, state.selectedMonth, state.payday2 ?? 30);
  const nearP1 = Math.abs(curDay - p1) <= tol;
  const nearP2 = Math.abs(curDay - p2) <= tol;
  const todayMovs = state.movements.filter(m =>
    m.type === "income" &&
    (m.year || state.year) === now.getFullYear() &&
    m.month === now.getMonth() &&
    Number(m.day) === curDay
  );
  return nearP1 || nearP2 || todayMovs.length > 0;
}

function renderStreakAndMonthlyChallenges(periodMovs) {
  const streakEl = document.getElementById("streakCard");
  if (streakEl) {
    const count = getStreakCount();
    const shields = state.streakShields ?? 1;
    const labels = t("weekdays");
    const now = new Date();
    const dayOfWeek = (now.getDay() + 6) % 7;
    const monday = new Date(now);
    monday.setDate(now.getDate() - dayOfWeek);
    const doneSet = new Set(state.streakDays || []);

    const weekHtml = labels.map((lbl, idx) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + idx);
      const k = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      const active = doneSet.has(k);
      return `<div class="streak-day-cell"><span>${lbl}</span><span class="streak-dot ${active ? "active" : ""}">${active ? "✓" : ""}</span></div>`;
    }).join("");

    streakEl.innerHTML = `
      <div class="streak-top">
        <div class="streak-left">
          <span class="streak-flame">${UI_SVG.flame}</span>
          <div>
            <div style="font-size:14px; font-weight:700;">${count} ${count === 1 ? t("streak_day_single") : t("streak_days_plural")}</div>
            <div class="row-sub">${t("streak_sub")}: ${shields}</div>
          </div>
        </div>
        <span class="challenge-pill ${doneSet.has(getChallengeKey()) ? "done" : ""}">${doneSet.has(getChallengeKey()) ? t("streak_today_done") : t("streak_mark")}</span>
      </div>
      <div class="streak-days-row">${weekHtml}</div>
    `;
  }

  const mcEl = document.getElementById("monthlyChallengesCard");
  if (mcEl) {
    const prog = getEffectiveChallengeProgress(periodMovs);
    const catalog = getMonthlyChallengesList();
    const payFirstChallenge = catalog.find(c => c.key === "payFirst") || catalog[0];
    const otherChallenges = catalog.filter(c => c.key !== "payFirst");
    const showPayFirst = isNearOrOnPayday();

    const weeklyTwo = [];
    if (showPayFirst && payFirstChallenge) {
      weeklyTwo.push(payFirstChallenge);
      if (otherChallenges[0]) weeklyTwo.push(otherChallenges[0]);
    } else {
      if (otherChallenges[0]) weeklyTwo.push(otherChallenges[0]);
      if (otherChallenges[1]) weeklyTwo.push(otherChallenges[1]);
    }

    const allWeeklyDone = weeklyTwo.length > 0 && weeklyTwo.every(c => Math.min(c.max, prog[c.key] || 0) >= c.max);

    mcEl.innerHTML = `
      <div class="sec-head" style="margin-bottom:2px;">
        <span class="sec-title">${t("weekly_challenges_title")}</span>
      </div>
      ${weeklyTwo.map(it => {
        const cur = Math.min(it.max, prog[it.key] || 0);
        const pct = Math.min(100, Math.round((cur / it.max) * 100));
        return `
          <div class="nuva-challenge-item" style="cursor:pointer;" onclick="openSingleChallengeModal('${it.key}')">
            <span class="nuva-ch-ico">${it.icon}</span>
            <div class="nuva-ch-body">
              <div class="nuva-ch-top">
                <span class="nuva-ch-title">${it.title}</span>
                <span class="sec-meta" style="font-weight:700;">${cur}/${it.max} ›</span>
              </div>
              <div class="nuva-ch-desc">${it.desc}</div>
              <div class="bar-track" style="margin:3px 0;"><div class="bar-fill ${pct >= 100 ? "ok" : ""}" style="width:${pct}%"></div></div>
              <div class="nuva-ch-reward">${pct >= 100 ? t("challenge_completed_badge") : it.reward}</div>
            </div>
          </div>
        `;
      }).join("")}
      ${allWeeklyDone ? `<div class="sec-meta" style="text-align:center; padding-top:2px;">${t("next_challenge_soon")}</div>` : ""}
    `;
  }
}

function openSingleChallengeModal(challengeKey) {
  const periodMovs = state.movements.filter(matchesCurrentPeriod);
  const prog = getEffectiveChallengeProgress(periodMovs);
  const catalog = getMonthlyChallengesList();
  const it = catalog.find(c => c.key === challengeKey) || catalog[0];
  if (!it) return;

  const cur = Math.min(it.max, prog[it.key] || 0);
  const pct = Math.min(100, Math.round((cur / it.max) * 100));
  const isDone = cur >= it.max;
  const stepsHtml = (it.howTo || []).map((step, idx) => `
    <div style="display:flex; align-items:flex-start; gap:10px; padding:10px 12px; border-radius:12px; background:var(--surface-muted); border:1px solid var(--line);">
      <span style="width:22px; height:22px; border-radius:999px; background:var(--accent-soft); color:var(--ink); font-size:11.5px; font-weight:700; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${idx + 1}</span>
      <span style="font-size:12.5px; color:var(--ink-soft); line-height:1.4;">${step}</span>
    </div>
  `).join("");

  const actionBtnHtml = it.key === "payFirst" && !isDone
    ? `<button type="button" class="btn-dark" onclick="closeModal(); openMovementModal('saving');">${t("btn_add_saving")}</button>`
    : `<button type="button" class="${isDone ? "btn-outline block" : "btn-dark"}" onclick="stepMonthlyChallenge('${it.key}', ${it.max})">${isDone ? t("challenge_done_btn") : t("challenge_log_step")}</button>`;

  showModalHtml(`
    <div class="modal-head">
      <div style="display:flex; align-items:center; gap:10px;">
        <span class="nuva-ch-ico">${it.icon}</span>
        <span class="modal-title">${it.title}</span>
      </div>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>

    <p style="font-size:13px; color:var(--ink-soft); line-height:1.45;">${it.desc}</p>

    <div class="folded-account-bar">
      <span>${t("challenge_reward_lbl")}: <strong style="color:var(--green);">${it.reward}</strong></span>
      <strong>${cur} / ${it.max}</strong>
    </div>
    <div class="bar-track" style="height:6px;"><div class="bar-fill ${isDone ? "ok" : ""}" style="width:${pct}%"></div></div>

    <div class="field-group">
      <span class="field-label">${t("challenge_howto_lbl")}</span>
      ${stepsHtml}
    </div>

    ${actionBtnHtml}
  `);
}

function stepMonthlyChallenge(key, maxVal) {
  if (!state.monthlyChallengeProgress) state.monthlyChallengeProgress = {};
  const cur = Number(state.monthlyChallengeProgress[key]) || 0;
  const next = cur >= maxVal ? 0 : cur + 1;
  state.monthlyChallengeProgress[key] = next;
  if (next === maxVal) state.streakShields = Math.min(3, (state.streakShields || 1) + 1);
  saveState();
  openSingleChallengeModal(key);
}

/* Universal Amount & Free Concept Parser (handles 200.000, 200k, 1.5m, #tags, numbers in title) */
function isBonusOrExtraIncomeTitle(title) {
  return /\b(bono|bonos|prima|extra|reembolso|bonus)\b/i.test(normalizeText(title || ""));
}

function normalizeText(str) {
  return (str || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function parseFlexibleEntry(raw) {
  const cleaned = raw.trim();
  const tagExtracted = (window.CompiPlanningV31 && typeof window.CompiPlanningV31.extractInlineTag === "function")
    ? window.CompiPlanningV31.extractInlineTag(cleaned)
    : { tag: "", cleanedText: cleaned.replace(/#[a-zA-Z0-9_áéíóúñÁÉÍÓÚÑ-]+/g, " ").replace(/\s+/g, " ").trim() };
  const extractedTag = tagExtracted.tag || "";
  const withoutTags = tagExtracted.cleanedText.replace(/#[a-zA-Z0-9_áéíóúñÁÉÍÓÚÑ-]+/g, " ").replace(/\s+/g, " ").trim();
  const norm = normalizeText(withoutTags);

  let amount = 0;
  let title = withoutTags;
  if (window.CompiMoneyParser && typeof window.CompiMoneyParser.extractAmountFromPhrase === "function") {
    const res = window.CompiMoneyParser.extractAmountFromPhrase(withoutTags, state.currency || "COP");
    amount = res.amount || 0;
    title = res.cleanedTitle || withoutTags;
  } else {
    const tokenRegex = /(?:^|\s)(?:\$|cop|usd|brl|r\$|jpy|¥|eur|€)?\s*(\d{1,3}(?:[.,\s]\d{3})+|\d+(?:[.,]\d+)?)\s*(k|mil|lucas|m|millon|millones|palo|palos)?(?=\s|$)/gi;
    const matches = [...withoutTags.matchAll(tokenRegex)];
    if (matches.length > 0) {
      const chosenMatch = matches.slice().reverse().find(m => m[2] || /[.,\s]\d{3}/.test(m[1]) || /[\$¥€]/.test(m[0])) || matches[matches.length - 1];
      const numPart = chosenMatch[1].trim();
      const unit = normalizeText(chosenMatch[2] || "");
      let base = 0;
      if (/^\d{1,3}(?:\.\d{3})+$/.test(numPart)) base = Number(numPart.replace(/\./g, ""));
      else if (/^\d{1,3}(?:,\d{3})+$/.test(numPart)) base = Number(numPart.replace(/,/g, ""));
      else if (/^\d{1,3}(?:\s\d{3})+$/.test(numPart)) base = Number(numPart.replace(/\s/g, ""));
      else base = parseFloat(numPart.replace(",", "."));
      if (unit === "k" || unit === "mil" || unit === "lucas") base *= 1000;
      else if (unit === "m" || unit === "millon" || unit === "millones" || unit === "palo" || unit === "palos") base *= 1000000;
      amount = (state.currency === "COP" || state.currency === "JPY") ? Math.round(base) : Number(base.toFixed(2));
      const idx = title.lastIndexOf(chosenMatch[0]);
      if (idx >= 0) title = (title.slice(0, idx) + " " + title.slice(idx + chosenMatch[0].length));
    }
  }

  const isIncome = /\b(bono|bonos|nomina|salario|sueldo|prima|ingreso|ingresos|quincena|pago recibido|me pagaron|recibi|ganancia|reembolso|extra|income|salary|bonus|receita|salario)\b/.test(norm);
  const isSaving = !isIncome && /\b(ahorro|ahorrar|ahorros|guardar|reserva|meta|metas|save|saving|savings|poupar|poupanca)\b/.test(norm);

  let matchedGoal = null;
  if (state.duoGoals.length > 0) {
    matchedGoal = state.duoGoals.find(g => norm.includes(normalizeText(g.title))) || (isSaving && /\b(meta|metas|duo|juntos)\b/.test(norm) ? state.duoGoals[0] : null);
  }

  let matchedAccount = state.accounts.find(a => norm.includes(normalizeText(a.name)));
  if (!matchedAccount && state.selectedAccountFilter) matchedAccount = state.accounts.find(a => a.id === state.selectedAccountFilter);
  if (!matchedAccount && state.accounts.length > 0) matchedAccount = state.accounts[0];

  let matchedCat = null;
  if (!isIncome) {
    matchedCat = state.categories.find(c => norm.includes(normalizeText(c.name)));
    if (!matchedCat && isSaving) matchedCat = state.categories.find(c => c.bucket === "ahorros");
  }

  title = title.replace(/\s+/g, " ").replace(/^[-–:.,\s]+|[-–:.,\s]+$/g, "").trim();

  if (!title) {
    if (matchedGoal) title = matchedGoal.title;
    else if (isSaving) title = t("savings");
    else title = isIncome ? t("incomes") : t("expenses");
  } else {
    title = title.charAt(0).toUpperCase() + title.slice(1);
  }

  return {
    type: isIncome ? "income" : (isSaving ? "saving" : "expense"),
    matchedGoal,
    title,
    amount,
    tag: extractedTag,
    accountId: matchedAccount ? matchedAccount.id : "",
    categoryId: matchedCat ? matchedCat.id : ""
  };
}

function handleQuickParse() {
  const inputEl = document.getElementById("quickInput");
  const raw = inputEl.value.trim();
  if (!raw) {
    openMovementModal("expense");
    return;
  }

  const parsed = parseFlexibleEntry(raw);
  inputEl.value = "";

  if (!parsed.amount || parsed.amount <= 0) {
    openMovementModal(parsed.type, null, {
      title: parsed.title,
      amount: "",
      tag: parsed.tag || "",
      accountId: parsed.accountId,
      categoryId: parsed.categoryId
    });
    return;
  }

  const movId = uid("mov");
  let duoContributionId = "";
  if (parsed.type === "saving" && parsed.matchedGoal) {
    duoContributionId = uid("cnt");
    state.duoContributions.unshift({
      id: duoContributionId,
      goalId: parsed.matchedGoal.id,
      goalTitle: parsed.matchedGoal.title,
      amount: parsed.amount,
      author: state.userName,
      month: state.selectedMonth,
      dateLabel: `${new Date().getDate()} ${t("months")[state.selectedMonth].slice(0, 3).toLowerCase()}`
    });
  }

  let resolvedCategoryId = parsed.categoryId || "";
  if (parsed.type === "expense" && !resolvedCategoryId && window.CompiSmartCapture && typeof window.CompiSmartCapture.detectCategoryFromText === "function") {
    const activeExpenseCats = (state.categories || []).filter(c => isCategoryActiveInSelectedMonth(c) && c.bucket !== "ahorros");
    resolvedCategoryId = window.CompiSmartCapture.detectCategoryFromText(parsed.title || raw, activeExpenseCats, state.merchantCategoryMap || {}) || "";
  }
  if (parsed.type === "expense" && !resolvedCategoryId && typeof suggestCategoryByHistory === "function") {
    resolvedCategoryId = suggestCategoryByHistory(parsed.amount, new Date().getDate()) || "";
  }

  let resolvedAccountId = parsed.accountId || "";
  if (!resolvedAccountId && parsed.type === "expense") {
    const pref = findPreferredPayrollSourceAccount(parsed.amount);
    if (pref) resolvedAccountId = pref.id;
  }

  const newQuickMov = {
    id: movId,
    type: parsed.type,
    title: parsed.title,
    amount: parsed.amount,
    year: state.year,
    month: state.selectedMonth,
    period: state.period,
    day: new Date().getDate(),
    accountId: resolvedAccountId,
    categoryId: resolvedCategoryId,
    tag: parsed.tag || "",
    duoGoalId: parsed.matchedGoal ? parsed.matchedGoal.id : "",
    duoContributionId
  };
  state.movements.unshift(newQuickMov);

  applyAccountDelta(resolvedAccountId, parsed.type === "income" ? parsed.amount : -parsed.amount);
  saveState(Boolean(duoContributionId));

  const sign = parsed.type === "income" ? "+" : (parsed.type === "saving" ? "" : "-");
  const tagSuffix = parsed.tag ? ` #${parsed.tag}` : "";
  const feedbackShown = typeof showInAppBudgetFeedback === "function" && showInAppBudgetFeedback(newQuickMov, () => openMovementModal(parsed.type, movId));
  if (!feedbackShown) {
    showQuickToast(`✓ ${parsed.title}: ${sign}${formatMoney(parsed.amount)}${tagSuffix}`, () => openMovementModal(parsed.type, movId));
  }
}

function applyAccountDelta(accountId, delta) {
  if (!accountId) return;
  const acc = state.accounts.find(a => a.id === accountId);
  if (acc) acc.balance = Math.max(0, (Number(acc.balance) || 0) + delta);
}

let movCategoryManuallyChosen = false;

function getTopUsedExpenseCategories(limit = 4) {
  const activeExpenseCats = (state.categories || []).filter(c => isCategoryActiveInSelectedMonth(c) && c.bucket !== "ahorros");
  if (!activeExpenseCats.length) return [];
  const counts = new Map();
  (state.movements || []).forEach(m => {
    if (m && m.type === "expense" && m.categoryId) {
      counts.set(m.categoryId, (counts.get(m.categoryId) || 0) + 1);
    }
  });
  return [...activeExpenseCats]
    .sort((a, b) => (counts.get(b.id) || 0) - (counts.get(a.id) || 0))
    .slice(0, limit);
}

function selectQuickExpenseCategoryChip(catId) {
  const catSel = document.getElementById("movCategory");
  if (catSel) {
    catSel.value = catId;
    movCategoryManuallyChosen = true;
    const hintEl = document.getElementById("movCatDetectHint");
    if (hintEl) hintEl.classList.add("hidden");
    toggleDesireThermometer();
  }
}

function selectSavingGoalChip(btn) {
  if (!btn) return;
  const titleEl = document.getElementById("movTitle");
  const goalEl = document.getElementById("movDuoGoal");
  const amtEl = document.getElementById("movAmount");
  if (titleEl) titleEl.value = btn.dataset.title || "";
  if (goalEl && btn.dataset.goalId) goalEl.value = btn.dataset.goalId;
  if (amtEl) amtEl.focus();
}

function runLiveExpenseCategoryDetection() {
  const typeVal = document.getElementById("movTypeVal")?.value || "";
  if (typeVal !== "expense") return;
  const title = (document.getElementById("movTitle")?.value || "").trim();
  const amount = parseRawNumberInput(document.getElementById("movAmount")?.value || "");
  const day = Number(document.getElementById("movDay")?.value) || new Date().getDate();
  const catSel = document.getElementById("movCategory");
  const hintEl = document.getElementById("movCatDetectHint");
  const fixedBanner = document.getElementById("movFixedMatchBanner");

  // Idea 6: Check if title matches an unpaid active fixed category
  if (fixedBanner) {
    const normT = normalizeText(title);
    const fixedKey = getFixedPaidKey();
    const matchedFixed = normT.length >= 3
      ? (state.categories || []).find(c => {
          if (!c || !c.isFixed || c.bucket === "ahorros" || !isCategoryActiveInSelectedMonth(c)) return false;
          if (c.paidMonths && c.paidMonths[fixedKey]) return false;
          const nc = normalizeText(c.name || "");
          return nc.length >= 3 && (nc.includes(normT) || normT.includes(nc));
        })
      : null;
    if (matchedFixed) {
      fixedBanner.dataset.catId = matchedFixed.id;
      fixedBanner.innerHTML = `
        <span>${escapeHtml(tx("cat_fixed_match_prompt").replace("{name}", matchedFixed.name))}</span>
        <button type="button" class="btn-outline" style="padding:3px 9px; font-size:11px;" onclick="markMatchedFixedFromModal('${escapeHtml(matchedFixed.id)}')">${escapeHtml(tx("cat_fixed_match_btn"))}</button>
      `;
      fixedBanner.classList.remove("hidden");
    } else {
      fixedBanner.classList.add("hidden");
      fixedBanner.innerHTML = "";
    }
  }

  if (movCategoryManuallyChosen || !catSel || !window.CompiSmartCapture) return;

  const activeCats = (state.categories || []).filter(c => isCategoryActiveInSelectedMonth(c) && c.bucket !== "ahorros");
  let detectedCatId = "";
  if (title.length >= 2 && typeof window.CompiSmartCapture.detectCategoryFromText === "function") {
    detectedCatId = window.CompiSmartCapture.detectCategoryFromText(title, activeCats, state.merchantCategoryMap || {});
  }
  // Idea 4: Fallback to amount & habit history when keywords are unclear
  if (!detectedCatId && amount > 0 && typeof window.CompiSmartCapture.suggestCategoryByHistory === "function") {
    detectedCatId = window.CompiSmartCapture.suggestCategoryByHistory(amount, day, state.movements || [], activeCats);
  }

  if (detectedCatId) {
    catSel.value = detectedCatId;
    const matchedCat = activeCats.find(c => c.id === detectedCatId);
    if (hintEl && matchedCat) {
      hintEl.textContent = tx("cat_detected_hint").replace("{cat}", matchedCat.name);
      hintEl.classList.remove("hidden");
    }
    toggleDesireThermometer();
  } else if (hintEl) {
    hintEl.classList.add("hidden");
  }
}

function markMatchedFixedFromModal(catId) {
  const cat = (state.categories || []).find(c => c.id === catId);
  if (!cat) return;
  const typedAmt = parseRawNumberInput(document.getElementById("movAmount")?.value || "");
  const accId = document.getElementById("movAccount")?.value || "";
  closeModal();
  payFixedCategoryWithAmount(catId, typedAmt > 0 ? typedAmt : cat.budget, accId);
}

function openFundingRequiredModal(titleLabel) {
  const hasAnyAccount = Array.isArray(state.accounts) && state.accounts.length > 0;
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(titleLabel || tx("funding_need_account_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group" style="text-align:center; padding:6px 2px;">
      <div style="font-size:34px; line-height:1;">${hasAnyAccount ? "💰" : "🏦"}</div>
      <div class="row-sub" style="font-size:13.5px; line-height:1.45; color:var(--ink);">
        ${escapeHtml(hasAnyAccount ? tx("funding_need_income_desc") : tx("funding_need_account_desc"))}
      </div>
      ${hasAnyAccount
        ? `
          <button type="button" class="btn-dark" onclick="closeModal(); openMovementModal('income');">${escapeHtml(tx("funding_add_income_btn"))}</button>
          <button type="button" class="btn-outline block" onclick="closeModal(); openAccountModal();">${escapeHtml(tx("funding_create_acc_btn"))}</button>
        `
        : `<button type="button" class="btn-dark" onclick="closeModal(); openAccountModal();">${escapeHtml(tx("funding_create_acc_btn"))}</button>`
      }
    </div>
  `);
}

/* Direct, non-redundant Movement Modal with folded account selector */
function openMovementModal(defaultType = "expense", movId = null, prefill = {}) {
  const mov = movId ? state.movements.find(m => m.id === movId) : null;
  const type = mov ? mov.type : defaultType;
  if (type === "transfer") {
    openTransferModal(movId, prefill);
    return;
  }
  if (!mov && (type === "saving" || type === "expense") && !prefill.fromBankPush && getFundedSourceAccounts(false).length === 0) {
    openFundingRequiredModal(type === "saving" ? t("btn_add_saving") : t("quick_expense"));
    return;
  }
  movCategoryManuallyChosen = Boolean((mov && mov.categoryId) || (prefill && prefill.categoryId));

  const isCardPurchaseEdit = Boolean(mov && mov.isCardPurchase);
  const existingMovAcc = mov && mov.accountId ? state.accounts.find(a => a.id === mov.accountId) : null;
  const isOrphanAccEdit = Boolean(mov && (!mov.accountId || !existingMovAcc));

  // Correction E: For expenses, default to an operational account with balance > 0 (never Ahorro/Dúo or $0)
  let selectableAccounts = state.accounts || [];
  if (type === "expense" && !mov) {
    const funded = getFundedSourceAccounts(false);
    if (funded.length) selectableAccounts = funded;
  } else if (type === "saving" && !mov) {
    const funded = getFundedSourceAccounts(false);
    if (funded.length) selectableAccounts = funded;
  }

  let defaultAccId = "";
  if (isCardPurchaseEdit || isOrphanAccEdit) {
    defaultAccId = "";
  } else if (mov && existingMovAcc) {
    defaultAccId = existingMovAcc.id;
  } else if (prefill.accountId && selectableAccounts.some(a => a.id === prefill.accountId)) {
    defaultAccId = prefill.accountId;
  } else if (type === "expense") {
    const selOp = state.selectedAccountFilter ? selectableAccounts.find(a => a.id === state.selectedAccountFilter && !isSavingsAccount(a) && (Number(a.balance) || 0) > 0) : null;
    const bestOp = selOp
      || selectableAccounts.find(a => !isSavingsAccount(a) && (Number(a.balance) || 0) > 0 && a.type === "Nómina")
      || selectableAccounts.find(a => !isSavingsAccount(a) && (Number(a.balance) || 0) > 0)
      || selectableAccounts[0];
    defaultAccId = bestOp ? bestOp.id : "";
  } else {
    const preferred = state.selectedAccountFilter && selectableAccounts.some(a => a.id === state.selectedAccountFilter)
      ? state.selectedAccountFilter
      : (selectableAccounts.find(a => !isSavingsAccount(a)) || selectableAccounts[0])?.id || "";
    defaultAccId = preferred;
  }
  const defaultAccObj = state.accounts.find(a => a.id === defaultAccId);

  const noAccOptHtml = (isCardPurchaseEdit || isOrphanAccEdit || !selectableAccounts.length)
    ? `<option value="" ${!defaultAccId ? "selected" : ""}>${escapeHtml(tx("no_account_opt"))}</option>`
    : "";
  const accOptions = noAccOptHtml + selectableAccounts.map(a =>
    `<option value="${a.id}" ${defaultAccId === a.id ? "selected" : ""}>${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`
  ).join("");

  const relevantCats = state.categories.filter(c => isCategoryActiveInSelectedMonth(c) && (type === "saving" ? c.bucket === "ahorros" : c.bucket !== "ahorros"));
  const catOptions = `<option value="">—</option>` + relevantCats.map(c =>
    `<option value="${c.id}" ${(mov ? mov.categoryId : prefill.categoryId) === c.id ? "selected" : ""}>${escapeHtml(c.name)}</option>`
  ).join("");

  const goalOptions = `<option value="">—</option>` + state.duoGoals.map(g =>
    `<option value="${g.id}" ${(mov && mov.duoGoalId) === g.id ? "selected" : ""}>${escapeHtml(g.title)}</option>`
  ).join("");

  const defaultPeriod = mov ? mov.period : state.period;
  const defaultDay = mov ? (mov.day || new Date().getDate()) : new Date().getDate();
  const modalTitle = mov
    ? t("edit_record_title")
    : (type === "income" ? t("btn_add_income") : (type === "saving" ? t("btn_add_saving") : t("quick_expense")));

  const recentIncomeTitles = [...new Set(
    state.movements
      .filter(m => m.type === "income" && m.title && m.title.trim())
      .map(m => m.title.trim())
  )];
  const fallbackIncomeChips = state.periodFrequency === "monthly"
    ? [t("incomes"), tx("chip_bonus"), tx("chip_extra")]
    : [t("payroll_1"), t("payroll_2"), tx("chip_bonus"), tx("chip_extra")];
  const dynamicIncomeSuggestions = [...new Set([...recentIncomeTitles, ...fallbackIncomeChips])].slice(0, 5);

  const initialTitle = mov ? mov.title : (prefill.title || "");
  const initialTag = mov ? (mov.tag || "") : (prefill.tag || "");
  const existingTags = [...new Set(
    (state.movements || []).map(m => (m && m.tag ? String(m.tag).trim() : "")).filter(Boolean)
  )];
  const defaultTagPresets = [tx("tag_preset_trip"), tx("tag_preset_home"), tx("tag_preset_holiday"), tx("tag_preset_car")];
  const tagChips = [...new Set([...existingTags, ...defaultTagPresets])].slice(0, 5);

  const isBonusTitle = /\b(bono|bonos|prima|extra|bonus)\b/i.test(normalizeText(initialTitle));
  const showBonusDistInitially = type === "income" && !mov && isBonusTitle;

  const topExpenseCats = type === "expense" && !mov ? getTopUsedExpenseCategories(4) : [];

  const presetChips = type === "income"
    ? `<div class="chips-wrap">
         ${dynamicIncomeSuggestions.map(lbl => `<button type="button" class="chip" onclick="selectIncomeConceptChip(this.textContent)">${escapeHtml(lbl)}</button>`).join("")}
       </div>`
    : (type === "saving"
      ? `<div class="chips-wrap">
           <button type="button" class="chip" data-title="${escapeHtml(t("savings"))}" onclick="selectSavingGoalChip(this)">${escapeHtml(t("savings"))}</button>
           ${state.duoGoals.map(g => `<button type="button" class="chip" data-title="${escapeHtml(g.title)}" data-goal-id="${escapeHtml(g.id)}" onclick="selectSavingGoalChip(this)">${escapeHtml(g.title)}</button>`).join("")}
         </div>`
      : (topExpenseCats.length
        ? `<div class="chips-wrap">
             ${topExpenseCats.map(c => `<button type="button" class="chip" onclick="selectQuickExpenseCategoryChip('${escapeHtml(c.id)}')">${escapeHtml(c.name)}</button>`).join("")}
           </div>`
        : ""));

  const bonusDistSection = (type === "income" && !mov)
    ? `
      <div class="folded-account-bar">
        <span id="bonusDistSummary" style="font-size:12px;">${t("bonus_split_toggle")}</span>
        <button type="button" class="btn-outline" style="padding:4px 10px; font-size:11px;" onclick="toggleBonusDistributionBox()">${t("change_btn")}</button>
      </div>
      <div id="bonusDistBox" class="${showBonusDistInitially ? "" : "hidden"}" style="background:var(--surface-muted); border:1px solid var(--line); border-radius:12px; padding:10px 12px; display:flex; flex-direction:column; gap:8px;">
        <div class="chips-wrap" style="margin-top:0;">
          <button type="button" class="chip" onclick="applyBonusSavePercent(0)">${t("bonus_100_avail")}</button>
          <button type="button" class="chip" onclick="applyBonusSavePercent(50)">${t("bonus_50_save")}</button>
          <button type="button" class="chip" onclick="applyBonusSavePercent(20)">${t("bonus_20_save")}</button>
        </div>
        <input id="bonusSaveAmt" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${t("bonus_custom_save_ph")}" oninput="updateBonusDistPreview()" />
        <label class="row-sub" style="margin-top:2px;">${escapeHtml(tx("purpose_to_acc_lbl"))}</label>
        ${renderSavingsDestPicker("bonusSavDestAcc", "movAccount", false, defaultAccId)}
        ${state.duoGoals.length ? `<select id="bonusDuoGoal" class="select">${goalOptions}</select>` : ""}
      </div>
    `
    : "";

  const captureQuickRow = !mov
    ? `<div class="mov-capture-row">
         <button type="button" class="mov-capture-btn" onclick="startVoiceMovementCapture()">
           <svg class="ui-svg sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
           <span>${escapeHtml(tx("capture_voice_btn"))}</span>
         </button>
         <button type="button" class="mov-capture-btn" onclick="openReceiptCaptureModal()">
           <svg class="ui-svg sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
           <span>${escapeHtml(tx("capture_photo_btn"))}</span>
         </button>
       </div>`
    : "";
  const captureBannerHtml = prefill && prefill.captureBanner
    ? `<div class="security-pill info" style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
         <span>${escapeHtml(prefill.captureBanner)}</span>
         ${prefill.fromBankPush && state.accounts.length >= 2
           ? `<button type="button" class="btn-outline" style="padding:3px 9px; font-size:11px;" onclick="switchCurrentModalToTransfer()">⇄ ${escapeHtml(tx("xfer_mark_as_transfer"))}</button>`
           : ""}
       </div>`
    : "";

  const tagSectionHtml = type !== "income"
    ? `
      <div style="display:flex; flex-direction:column; gap:6px;">
        <input id="movTag" class="input" type="text" placeholder="${escapeHtml(tx("tag_input_ph"))}" value="${escapeHtml(initialTag ? `#${initialTag}` : "")}" />
        <div class="chips-wrap" style="margin-top:0;">
          ${tagChips.map(lbl => `<button type="button" class="chip" onclick="document.getElementById('movTag').value='#${escapeHtml(lbl)}'">#${escapeHtml(lbl)}</button>`).join("")}
        </div>
      </div>
    `
    : `<input type="hidden" id="movTag" value="" />`;

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${modalTitle}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <input type="hidden" id="movTypeVal" value="${type}" />
    <input type="hidden" id="movBankTimestamp" value="${escapeHtml(String((mov && mov.bankTimestamp) || (prefill && prefill.bankTimestamp) || ""))}" />
    <input type="hidden" id="movBankFingerprint" value="${escapeHtml(String((mov && mov.bankFingerprint) || (prefill && prefill.bankFingerprint) || ""))}" />
    ${captureBannerHtml}
    ${captureQuickRow}
    ${presetChips}
    <div class="field-group">
      <input id="movTitle" class="input" type="text" placeholder="${type === "expense" ? escapeHtml(tx("mov_expense_title_ph")) : t("mov_title_ph")}" value="${escapeHtml(initialTitle)}" oninput="onMovTitleInput(this.value)" onkeydown="if(event.key==='Enter') document.getElementById('movAmount').focus()" />
      <div id="movFixedMatchBanner" class="security-pill info hidden" style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;"></div>
      <div class="${state.periodFrequency === "monthly" ? "" : "row-2"}">
        <input id="movAmount" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${t("mov_amount_ph")}" value="${mov ? mov.amount : (prefill.amount || "")}" oninput="updateBonusDistPreview(); runLiveExpenseCategoryDetection();" onkeydown="if(event.key==='Enter') saveMovement('${mov ? mov.id : ""}')" />
        <select id="movPeriod" class="select ${state.periodFrequency === "monthly" ? "hidden" : ""}">
          <option value="q1" ${defaultPeriod === "q1" ? "selected" : ""}>${t("payroll_1")}</option>
          <option value="q2" ${defaultPeriod === "q2" ? "selected" : ""}>${t("payroll_2")}</option>
        </select>
      </div>
      ${bonusDistSection}
      <div class="row-2">
        <div>
          <span class="sec-meta">${t("day_prefix")} (1-31)</span>
          <input id="movDay" class="input" type="number" min="1" max="31" value="${defaultDay}" oninput="runLiveExpenseCategoryDetection()" />
        </div>
        <div class="${type === 'income' ? 'hidden' : ''}">
          <span class="sec-meta">${t("budget_cut")}</span>
          <select id="movCategory" class="select" onchange="movCategoryManuallyChosen=true; document.getElementById('movCatDetectHint')?.classList.add('hidden'); toggleDesireThermometer()">${catOptions}</select>
          <div id="movCatDetectHint" class="sec-meta hidden" style="color:var(--accent); margin-top:3px;"></div>
        </div>
      </div>
      <div id="desireThermometerBox" class="${type === 'expense' ? '' : 'hidden'}" style="background:var(--surface-muted); border:1px solid var(--line); border-radius:12px; padding:10px 12px; display:flex; flex-direction:column; gap:6px;">
        <span class="sec-meta" style="font-weight:700; color:var(--ink);">${t("desire_q_title")}</span>
        <div class="chips-wrap" style="margin-top:0;">
          <button type="button" class="chip ${(mov && mov.desireMood) === 'planned' ? 'active' : ''}" data-mood="planned" onclick="selectDesireMood('planned')">${t("desire_planned")}</button>
          <button type="button" class="chip ${(mov && mov.desireMood) === 'wellbeing' ? 'active' : ''}" data-mood="wellbeing" onclick="selectDesireMood('wellbeing')">${t("desire_wellbeing")}</button>
          <button type="button" class="chip ${(mov && mov.desireMood) === 'impulse' ? 'active' : ''}" data-mood="impulse" onclick="selectDesireMood('impulse')">${t("desire_impulse")}</button>
        </div>
        <input type="hidden" id="movDesireMood" value="${(mov && mov.desireMood) || ''}" />
      </div>
      ${tagSectionHtml}
      <div class="${type === 'saving' && state.duoGoals.length ? '' : 'hidden'}">
        <span class="sec-meta">${t("shared_goals")}</span>
        <select id="movDuoGoal" class="select">${goalOptions}</select>
      </div>
      <div class="folded-account-bar ${isCardPurchaseEdit ? "hidden" : ""}">
        <span>${t("account_label")}: <strong id="foldedAccName">${defaultAccObj ? escapeHtml(defaultAccObj.name) : escapeHtml(tx("no_account_opt"))}</strong></span>
        <button type="button" class="btn-outline" style="padding:4px 10px; font-size:11px;" onclick="document.getElementById('movAccountSelectWrap').classList.toggle('hidden')">${t("change_btn")}</button>
      </div>
      <div id="movAccountSelectWrap" class="hidden">
        <select id="movAccount" class="select" onchange="document.getElementById('foldedAccName').textContent = this.options[this.selectedIndex].text.split(' (')[0]">${accOptions}</select>
      </div>
      <button class="btn-dark" onclick="saveMovement('${mov ? mov.id : ""}')">${t("save_btn")}</button>
      ${mov ? `<button class="btn-danger" onclick="deleteMovement('${mov.id}')">${t("delete_btn")}</button>` : ""}
    </div>
  `);
  toggleDesireThermometer();
  if (showBonusDistInitially) {
    onMovTitleInput(initialTitle);
    updateBonusDistPreview();
  }
  if (type === "expense" && initialTitle) {
    runLiveExpenseCategoryDetection();
  }
}

function detectPayrollPeriodFromTitle(val) {
  const norm = normalizeText(val || "");
  if (!norm) return "";
  const p1Norm = normalizeText(t("payroll_1") || "");
  const p2Norm = normalizeText(t("payroll_2") || "");
  if (norm === p2Norm || /\b(nomina|quincena|payroll|salario|folha)\s*2\b/.test(norm) || norm === "q2") return "q2";
  if (norm === p1Norm || /\b(nomina|quincena|payroll|salario|folha)\s*1\b/.test(norm) || norm === "q1") return "q1";
  return "";
}

function selectIncomeConceptChip(label) {
  const titleEl = document.getElementById("movTitle");
  const amtEl = document.getElementById("movAmount");
  if (titleEl) {
    titleEl.value = label;
    onMovTitleInput(label);
  }
  if (amtEl) amtEl.focus();
}

function onMovTitleInput(val) {
  const typeVal = document.getElementById("movTypeVal")?.value || "";
  if (typeVal === "expense") {
    runLiveExpenseCategoryDetection();
    return;
  }
  const isBonus = isBonusOrExtraIncomeTitle(val);
  const periodSel = document.getElementById("movPeriod");
  if (periodSel) {
    if (isBonus) {
      periodSel.value = state.period;
      periodSel.disabled = true;
    } else {
      periodSel.disabled = false;
      const detectedPeriod = detectPayrollPeriodFromTitle(val);
      if (detectedPeriod && state.periodFrequency !== "monthly") {
        periodSel.value = detectedPeriod;
      }
    }
  }
  const box = document.getElementById("bonusDistBox");
  if (!box) return;
  if (isBonus) {
    box.classList.remove("hidden");
    updateBonusDistPreview();
  }
}

function toggleBonusDistributionBox() {
  const box = document.getElementById("bonusDistBox");
  if (!box) return;
  box.classList.toggle("hidden");
  updateBonusDistPreview();
}

function applyBonusSavePercent(pct) {
  const amtEl = document.getElementById("movAmount");
  const saveEl = document.getElementById("bonusSaveAmt");
  if (!saveEl) return;
  const totalInc = amtEl ? parseRawNumberInput(amtEl.value) : 0;
  if (pct <= 0 || totalInc <= 0) {
    saveEl.value = "";
  } else {
    saveEl.value = String(Math.round(totalInc * (pct / 100)));
  }
  updateBonusDistPreview();
}

function updateBonusDistPreview() {
  const summaryEl = document.getElementById("bonusDistSummary");
  const amtEl = document.getElementById("movAmount");
  const saveEl = document.getElementById("bonusSaveAmt");
  if (!summaryEl) return;
  const totalInc = amtEl ? parseRawNumberInput(amtEl.value) : 0;
  const saveAmt = saveEl ? Math.min(totalInc, parseRawNumberInput(saveEl.value)) : 0;
  if (totalInc > 0 && saveAmt > 0) {
    const freeAmt = Math.max(0, totalInc - saveAmt);
    summaryEl.innerHTML = `${t("bonus_preview_lbl")}: <strong>${formatMoney(saveAmt)}</strong> · ${t("bonus_free_lbl")}: <strong>${formatMoney(freeAmt)}</strong>`;
  } else {
    summaryEl.textContent = t("bonus_split_toggle");
  }
}

function parseRawNumberInput(valStr) {
  const cleaned = String(valStr || "").trim();
  if (!cleaned) return 0;
  if (window.CompiMoneyParser && typeof window.CompiMoneyParser.parseAmount === "function") {
    return window.CompiMoneyParser.parseAmount(cleaned, state.currency || "COP");
  }
  const parsed = parseFlexibleEntry(`x ${cleaned}`);
  return parsed.amount || Math.abs(Number(cleaned.replace(/\./g, "").replace(",", ".")) || 0);
}

function updateLiveMoneyPreviewForInput(inputEl) {
  if (!inputEl || !inputEl.parentNode) return;
  const parent = inputEl.parentElement;
  const isGridChild = Boolean(parent && (parent.classList.contains("row-2") || parent.classList.contains("row-3")));
  const anchor = isGridChild ? parent : inputEl;
  const key = inputEl.id || "money";
  const raw = String(inputEl.value || "").trim();
  let badge = anchor.nextElementSibling &&
    anchor.nextElementSibling.classList.contains("money-live-preview") &&
    anchor.nextElementSibling.getAttribute("data-preview-for") === key
    ? anchor.nextElementSibling
    : null;
  if (!raw) {
    if (badge) badge.remove();
    return;
  }
  const val = parseRawNumberInput(raw);
  if (!val || val <= 0) {
    if (badge) badge.remove();
    return;
  }
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "money-live-preview";
    badge.setAttribute("data-preview-for", key);
    badge.setAttribute("aria-live", "polite");
    anchor.insertAdjacentElement("afterend", badge);
  }
  badge.textContent = `= ${formatMoney(val)}`;
}

document.addEventListener("input", (ev) => {
  const target = ev && ev.target;
  if (target && target.matches && target.matches("input[data-money-input='1']")) {
    updateLiveMoneyPreviewForInput(target);
  }
});

function syncLinkedRecordOnEditOrDelete(mov, newAmount = 0) {
  let touchedDuo = false;
  if (mov.debtId) {
    const d = state.debts.find(x => x.id === mov.debtId);
    if (d) {
      const diff = newAmount - (Number(mov.amount) || 0);
      if (mov.isCardPurchase) {
        d.totalAmount = Math.max(0, (Number(d.totalAmount) || 0) + diff);
        d.balance = Math.max(0, (Number(d.balance) || 0) + diff);
      } else {
        d.alreadyPaid = Math.max(0, (Number(d.alreadyPaid) || 0) + diff);
        d.balance = Math.max(0, (Number(d.balance) || 0) - diff);
        if (Array.isArray(d.paidHistory) && mov.id) {
          if (newAmount === 0) {
            d.paidHistory = d.paidHistory.filter(h => h && h.movId !== mov.id);
          } else {
            const entry = d.paidHistory.find(h => h && h.movId === mov.id);
            if (entry) entry.amount = newAmount;
          }
        }
      }
    }
  }
  if (mov.duoContributionId) {
    if (newAmount === 0) state.duoContributions = state.duoContributions.filter(c => c.id !== mov.duoContributionId);
    else {
      const cItem = state.duoContributions.find(c => c.id === mov.duoContributionId);
      if (cItem) cItem.amount = newAmount;
    }
    touchedDuo = true;
  } else if (mov.duoGoalId && mov.isNeutralWithdrawal && Array.isArray(state.duoGoals)) {
    const dg = state.duoGoals.find(g => g && g.id === mov.duoGoalId);
    if (dg) {
      const diff = newAmount - (Number(mov.amount) || 0);
      dg.usageMovedToPersonal = Math.max(0, (Number(dg.usageMovedToPersonal) || 0) + diff);
      dg.updatedAt = Date.now();
      touchedDuo = true;
    }
  }
  if (mov.pocketId && Array.isArray(state.savingsPockets)) {
    const pocket = state.savingsPockets.find(p => p.id === mov.pocketId);
    if (pocket) {
      if (mov.pocketExpenseId && Array.isArray(pocket.usageExpenses)) {
        if (newAmount === 0) {
          pocket.usageExpenses = pocket.usageExpenses.filter(x => x.id !== mov.pocketExpenseId);
        } else {
          const expItem = pocket.usageExpenses.find(x => x.id === mov.pocketExpenseId);
          if (expItem) {
            const diff = newAmount - (Number(mov.amount) || 0);
            expItem.amount = Math.max(0, (Number(expItem.amount) || 0) + diff);
            if (mov.isPocketUsageExpense) {
              expItem.coveredAmt = Math.max(0, (Number(expItem.coveredAmt) || 0) + diff);
            } else {
              expItem.excessAmt = Math.max(0, (Number(expItem.excessAmt) || 0) + diff);
            }
          }
        }
      } else if (mov.isNeutralWithdrawal) {
        const diff = newAmount - (Number(mov.amount) || 0);
        if (pocket.usageMode === "in_use" || Number(pocket.usageMovedToPersonal) > 0) {
          pocket.usageMovedToPersonal = Math.max(0, (Number(pocket.usageMovedToPersonal) || 0) + diff);
        } else {
          pocket.saved = Math.max(0, (Number(pocket.saved) || 0) - diff);
        }
      } else {
        const diff = newAmount - (Number(mov.amount) || 0);
        pocket.saved = Math.max(0, (Number(pocket.saved) || 0) + diff);
      }
    }
  }
  if (mov.duoGoalId && Array.isArray(state.duoGoals)) {
    const g = state.duoGoals.find(x => x.id === mov.duoGoalId);
    if (g) {
      if (mov.duoGoalExpenseId && Array.isArray(g.usageExpenses)) {
        if (newAmount === 0) {
          g.usageExpenses = g.usageExpenses.filter(x => x.id !== mov.duoGoalExpenseId);
        } else {
          const expItem = g.usageExpenses.find(x => x.id === mov.duoGoalExpenseId);
          if (expItem) {
            const diff = newAmount - (Number(mov.amount) || 0);
            expItem.amount = Math.max(0, (Number(expItem.amount) || 0) + diff);
            if (mov.isDuoGoalExpense) {
              expItem.coveredAmt = Math.max(0, (Number(expItem.coveredAmt) || 0) + diff);
            } else {
              expItem.excessAmt = Math.max(0, (Number(expItem.excessAmt) || 0) + diff);
            }
          }
        }
        g.updatedAt = Date.now();
        touchedDuo = true;
      } else if (mov.isNeutralWithdrawal) {
        const diff = newAmount - (Number(mov.amount) || 0);
        g.usageMovedToPersonal = Math.max(0, (Number(g.usageMovedToPersonal) || 0) + diff);
        g.updatedAt = Date.now();
        touchedDuo = true;
      }
    }
  }
  if (newAmount === 0 && mov.id && Array.isArray(state.categories)) {
    for (const cat of state.categories) {
      if (!cat || !cat.paidMonths) continue;
      for (const k of Object.keys(cat.paidMonths)) {
        if (cat.paidMonths[k] === mov.id) delete cat.paidMonths[k];
      }
    }
  }
  return touchedDuo;
}

function saveMovement(movId) {
  const type = document.getElementById("movTypeVal").value;
  const categoryId = type === "income" ? "" : document.getElementById("movCategory").value;
  const selectedCatObj = categoryId ? state.categories.find(c => c.id === categoryId) : null;
  const fallbackTitle = selectedCatObj ? selectedCatObj.name : (type === "income" ? t("incomes") : (type === "saving" ? t("savings") : t("expenses")));
  const title = document.getElementById("movTitle").value.trim() || fallbackTitle;
  const amount = parseRawNumberInput(document.getElementById("movAmount").value);
  const rawPeriod = document.getElementById("movPeriod").value;
  const period = (type === "income" && isBonusOrExtraIncomeTitle(title)) ? state.period : rawPeriod;
  const day = Math.min(31, Math.max(1, Number(document.getElementById("movDay").value) || new Date().getDate()));
  const accountId = document.getElementById("movAccount") ? document.getElementById("movAccount").value : "";
  const duoGoalEl = document.getElementById("movDuoGoal");
  const duoGoalId = type === "saving" && duoGoalEl ? duoGoalEl.value : "";
  const moodEl = document.getElementById("movDesireMood");
  const desireMood = type === "expense" && moodEl ? (moodEl.value || "") : "";
  const bankTimestampRaw = document.getElementById("movBankTimestamp")?.value || "";
  const bankFingerprint = document.getElementById("movBankFingerprint")?.value || "";
  const rawTagVal = document.getElementById("movTag") ? document.getElementById("movTag").value : "";
  const tag = type !== "income"
    ? (window.CompiPlanningV31 && typeof window.CompiPlanningV31.normalizeTagLabel === "function"
      ? window.CompiPlanningV31.normalizeTagLabel(rawTagVal)
      : String(rawTagVal || "").replace(/^#+/, "").trim())
    : "";
  if (!amount) return;

  if (type === "saving" && accountId && !movId) {
    const srcAcc = state.accounts.find(a => a.id === accountId);
    if (srcAcc && amount > (Number(srcAcc.balance) || 0)) {
      showQuickToast(
        tx("insufficient_balance_err")
          .replace("{acc}", srcAcc.name)
          .replace("{bal}", formatMoney(srcAcc.balance))
      );
      return;
    }
  }

  if (type === "expense" && categoryId && title && window.CompiSmartCapture && typeof window.CompiSmartCapture.learnMerchantCategory === "function") {
    state.merchantCategoryMap = window.CompiSmartCapture.learnMerchantCategory(state.merchantCategoryMap, title, categoryId);
  }

  let touchedDuo = false;
  let savedMovRef = null;
  if (movId) {
    const old = state.movements.find(m => m.id === movId);
    if (old) {
      const oldRevert = old.actualDeducted !== undefined ? Number(old.actualDeducted) : (Number(old.amount) || 0);
      if (old.accountId) {
        applyAccountDelta(old.accountId, old.type === "income" ? -oldRevert : oldRevert);
      }
      if (old.toAccountId) {
        applyAccountDelta(old.toAccountId, -oldRevert);
      }
      touchedDuo = syncLinkedRecordOnEditOrDelete(old, amount);
      let newActualDeducted = amount;
      if (type === "income") {
        if (accountId) applyAccountDelta(accountId, amount);
      } else if (accountId) {
        newActualDeducted = deductFromAccountSafe(accountId, amount).actualDeducted;
        if (old.toAccountId) applyAccountDelta(old.toAccountId, newActualDeducted);
      }
      Object.assign(old, {
        type, title, amount, actualDeducted: newActualDeducted, period, day, accountId, categoryId, duoGoalId, desireMood, tag,
        ...(bankTimestampRaw ? { bankTimestamp: Number(bankTimestampRaw) || bankTimestampRaw } : {}),
        ...(bankFingerprint ? { bankFingerprint } : {})
      });
      savedMovRef = old;
    }
  } else {
    let duoContributionId = "";
    if (type === "saving" && duoGoalId) {
      const gObj = state.duoGoals.find(g => g.id === duoGoalId);
      if (gObj) {
        duoContributionId = uid("cnt");
        state.duoContributions.unshift({
          id: duoContributionId,
          goalId: duoGoalId,
          goalTitle: gObj.title,
          amount,
          author: state.userName,
          month: state.selectedMonth,
          dateLabel: `${day} ${t("months")[state.selectedMonth].slice(0, 3).toLowerCase()}`
        });
        touchedDuo = true;
      }
    }
    let actualDeducted = amount;
    if (type === "income") {
      if (accountId) applyAccountDelta(accountId, amount);
    } else if (accountId) {
      actualDeducted = deductFromAccountSafe(accountId, amount).actualDeducted;
    }

    const newMov = {
      id: uid("mov"),
      type,
      title,
      amount,
      actualDeducted,
      year: state.year,
      month: state.selectedMonth,
      period,
      day,
      accountId,
      categoryId,
      duoGoalId,
      duoContributionId,
      desireMood,
      tag,
      ...(bankTimestampRaw ? { bankTimestamp: Number(bankTimestampRaw) || bankTimestampRaw } : {}),
      ...(bankFingerprint ? { bankFingerprint } : {})
    };
    state.movements.unshift(newMov);
    savedMovRef = newMov;

    if (type === "income") {
      const bonusSaveEl = document.getElementById("bonusSaveAmt");
      const bonusSaveAmt = bonusSaveEl ? Math.min(amount, parseRawNumberInput(bonusSaveEl.value)) : 0;
      if (bonusSaveAmt > 0) {
        const bonusGoalEl = document.getElementById("bonusDuoGoal");
        const bonusGoalId = bonusGoalEl ? bonusGoalEl.value : "";
        const savCat = state.categories.find(c => c.bucket === "ahorros");
        let bonusContribId = "";
        if (bonusGoalId) {
          const bgObj = state.duoGoals.find(g => g.id === bonusGoalId);
          if (bgObj) {
            bonusContribId = uid("cnt");
            state.duoContributions.unshift({
              id: bonusContribId,
              goalId: bonusGoalId,
              goalTitle: bgObj.title,
              amount: bonusSaveAmt,
              author: state.userName,
              month: state.selectedMonth,
              dateLabel: `${day} ${t("months")[state.selectedMonth].slice(0, 3).toLowerCase()}`
            });
            touchedDuo = true;
          }
        }
        const bonusDeducted = accountId ? deductFromAccountSafe(accountId, bonusSaveAmt).actualDeducted : bonusSaveAmt;
        const bonusDestSel = document.getElementById("bonusSavDestAcc");
        const rawBonusDest = bonusDestSel ? bonusDestSel.value : "";
        const bonusDestAcc = rawBonusDest && rawBonusDest !== "__create_savings__" && rawBonusDest !== accountId
          ? state.accounts.find(a => a.id === rawBonusDest)
          : null;
        if (bonusDestAcc) {
          applyAccountDelta(bonusDestAcc.id, bonusDeducted);
          state.lastSavingsDestAccountId = bonusDestAcc.id;
        }
        state.movements.unshift({
          id: uid("mov"),
          type: "saving",
          title: `${t("savings")} (${title})`,
          amount: bonusSaveAmt,
          actualDeducted: bonusDeducted,
          year: state.year,
          month: state.selectedMonth,
          period,
          day,
          accountId,
          toAccountId: bonusDestAcc ? bonusDestAcc.id : "",
          categoryId: savCat ? savCat.id : "",
          duoGoalId: bonusGoalId,
          duoContributionId: bonusContribId
        });
      }
    }
  }

  closeModal();
  saveState(touchedDuo);
  if (savedMovRef && typeof showInAppBudgetFeedback === "function") {
    showInAppBudgetFeedback(savedMovRef);
  }
}

let lastDeletedMovementSnapshot = null;

function restoreLastDeletedMovement() {
  if (!lastDeletedMovementSnapshot) return;
  const snap = lastDeletedMovementSnapshot;
  lastDeletedMovementSnapshot = null;
  if (Array.isArray(snap.accounts)) state.accounts = snap.accounts;
  if (Array.isArray(snap.movements)) state.movements = snap.movements;
  if (Array.isArray(snap.debts)) state.debts = snap.debts;
  if (Array.isArray(snap.savingsPockets)) state.savingsPockets = snap.savingsPockets;
  if (Array.isArray(snap.duoGoals)) state.duoGoals = snap.duoGoals;
  if (Array.isArray(snap.duoContributions)) state.duoContributions = snap.duoContributions;
  if (Array.isArray(snap.categories)) state.categories = snap.categories;
  if (snap.monthlyChallengeProgress) state.monthlyChallengeProgress = snap.monthlyChallengeProgress;
  if (snap.streakShields !== undefined) state.streakShields = snap.streakShields;
  saveState(Boolean(snap.touchedDuo));
  showQuickToast(tx("mov_restored_toast"));
}

function deleteMovement(movId, skipSave = false) {
  let touchedDuo = false;
  const old = state.movements.find(m => m.id === movId);
  let refundedAccName = "";
  let refundedAmount = 0;
  let resetPayFirst = false;
  if (old) {
    if (!skipSave) {
      try {
        lastDeletedMovementSnapshot = {
          accounts: JSON.parse(JSON.stringify(state.accounts || [])),
          movements: JSON.parse(JSON.stringify(state.movements || [])),
          debts: JSON.parse(JSON.stringify(state.debts || [])),
          savingsPockets: JSON.parse(JSON.stringify(state.savingsPockets || [])),
          duoGoals: JSON.parse(JSON.stringify(state.duoGoals || [])),
          duoContributions: JSON.parse(JSON.stringify(state.duoContributions || [])),
          categories: JSON.parse(JSON.stringify(state.categories || [])),
          monthlyChallengeProgress: JSON.parse(JSON.stringify(state.monthlyChallengeProgress || {})),
          streakShields: state.streakShields,
          touchedDuo: false
        };
      } catch {
        lastDeletedMovementSnapshot = null;
      }
    }
    const revertAmt = old.actualDeducted !== undefined ? Number(old.actualDeducted) : (Number(old.amount) || 0);
    if (old.type === "transfer") {
      if (old.accountId) {
        const accFrom = state.accounts.find(a => a.id === old.accountId);
        if (accFrom) refundedAccName = accFrom.name;
        applyAccountDelta(old.accountId, revertAmt);
      }
      if (old.toAccountId) {
        applyAccountDelta(old.toAccountId, -revertAmt);
      }
      refundedAmount = revertAmt;
    } else {
      if (old.accountId) {
        const acc = state.accounts.find(a => a.id === old.accountId);
        if (acc) refundedAccName = acc.name;
        applyAccountDelta(old.accountId, old.type === "income" ? -revertAmt : revertAmt);
        if (old.type !== "income") refundedAmount = revertAmt;
      }
      if (old.toAccountId) {
        applyAccountDelta(old.toAccountId, -revertAmt);
      }
    }
    const siblingIds = new Set();
    if (old.duoGoalExpenseId || old.pocketExpenseId) {
      state.movements.forEach((m) => {
        const sameDuoExp = old.duoGoalExpenseId && m && m.duoGoalExpenseId === old.duoGoalExpenseId;
        const samePocketExp = old.pocketExpenseId && m && m.pocketExpenseId === old.pocketExpenseId;
        if (m && m.id !== movId && (sameDuoExp || samePocketExp)) {
          siblingIds.add(m.id);
          const sibAmt = m.actualDeducted !== undefined ? Number(m.actualDeducted) : (Number(m.amount) || 0);
          if (m.accountId && sibAmt > 0) {
            applyAccountDelta(m.accountId, sibAmt);
            refundedAmount += sibAmt;
          }
        }
      });
    }
    const hadPayFirst = old.type === "saving" && computeNetSavings(state.movements.filter(matchesCurrentPeriod)) > 0;
    touchedDuo = syncLinkedRecordOnEditOrDelete(old, 0);
    if (lastDeletedMovementSnapshot) lastDeletedMovementSnapshot.touchedDuo = touchedDuo;
    state.movements = state.movements.filter(m => m.id !== movId && !siblingIds.has(m.id));
    if (old.type === "saving") {
      const remainingCycleSavings = computeNetSavings(state.movements.filter(matchesCurrentPeriod)) > 0;
      if (!remainingCycleSavings) {
        if (!state.monthlyChallengeProgress) state.monthlyChallengeProgress = {};
        if (state.monthlyChallengeProgress.payFirst > 0 || hadPayFirst) {
          state.monthlyChallengeProgress.payFirst = 0;
          resetPayFirst = true;
          if ((Number(state.streakShields) || 0) > 1) {
            state.streakShields = Math.max(1, (Number(state.streakShields) || 1) - 1);
          }
        }
      }
    }
  }
  closeModal();
  if (!skipSave) {
    saveState(touchedDuo);
    const undoFn = lastDeletedMovementSnapshot ? restoreLastDeletedMovement : null;
    const undoLbl = undoFn ? tx("undo_btn") : "";
    if (old && old.type === "transfer") {
      showQuickToast(tx("xfer_deleted_toast"), undoFn, undoLbl);
    } else if (old && refundedAccName && refundedAmount > 0) {
      const baseMsg = tx("mov_deleted_refund_toast")
        .replace("{amt}", formatMoney(refundedAmount))
        .replace("{acc}", refundedAccName);
      showQuickToast(resetPayFirst ? `${baseMsg} · 0/1` : baseMsg, undoFn, undoLbl);
    } else if (old) {
      showQuickToast(tx("mov_deleted_toast"), undoFn, undoLbl);
    }
  }
}

function findPreferredPayrollSourceAccount(neededAmt) {
  if (!Array.isArray(state.accounts) || !state.accounts.length) return null;
  const fundedOp = getFundedSourceAccounts(true);
  const fundedAny = getFundedSourceAccounts(false);
  const pool = fundedOp.length ? fundedOp : fundedAny;
  if (!pool.length) return null;
  if (state.selectedAccountFilter) {
    const sel = pool.find(a => a.id === state.selectedAccountFilter);
    if (sel) return sel;
  }
  const periodIncomes = state.movements.filter(m => matchesCurrentPeriod(m) && m.type === "income" && m.accountId);
  if (periodIncomes.length) {
    const incAcc = pool.find(a => a.id === periodIncomes[0].accountId);
    if (incAcc) return incAcc;
  }
  const funded = pool.find(a => (Number(a.balance) || 0) >= neededAmt);
  if (funded) return funded;
  return pool.find(a => a.type === "Nómina") || pool[0];
}

function buildSavingsDestAccountOptions(excludeSourceId = "", preferDuo = false) {
  const all = (state.accounts || []).filter(a => a.id !== excludeSourceId && isSavingsAccount(a));
  const sorted = [...all].sort((a, b) => {
    const aDuo = String(a.type || "").toLowerCase().includes("dúo") || String(a.type || "").toLowerCase().includes("duo") ? 2 : 1;
    const bDuo = String(b.type || "").toLowerCase().includes("dúo") || String(b.type || "").toLowerCase().includes("duo") ? 2 : 1;
    if (preferDuo) return bDuo - aDuo;
    return aDuo - bDuo;
  });
  const remembered = state.lastSavingsDestAccountId && sorted.some(a => a.id === state.lastSavingsDestAccountId)
    ? state.lastSavingsDestAccountId
    : (sorted[0]?.id || "");

  const emptyOpt = !sorted.length
    ? `<option value="" selected>${escapeHtml(state.language === "en" ? "No savings account yet (optional)" : (state.language === "pt" ? "Sem conta poupança ainda (opcional)" : (state.language === "ja" ? "貯蓄口座なし（任意）" : "Sin cuenta de ahorro aún (opcional)")))}</option>`
    : "";
  const opts = sorted.map(a =>
    `<option value="${escapeHtml(a.id)}" ${remembered === a.id ? "selected" : ""}>🐷 ${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`
  ).join("");
  return `${emptyOpt}${opts}<option value="__create_savings__">${escapeHtml(tx("purpose_create_sav_acc"))}</option>`;
}

function renderSavingsDestPicker(selectId, sourceSelectId = "", preferDuo = false, excludeSourceId = "") {
  const hasSav = (state.accounts || []).some(a => a.id !== excludeSourceId && isSavingsAccount(a));
  const defaultName = preferDuo
    ? (state.language === "en" ? "Duo Savings" : (state.language === "pt" ? "Poupança Duo" : (state.language === "ja" ? "デュオ貯蓄" : "Cuenta Dúo")))
    : (state.language === "en" ? "Savings Account" : (state.language === "pt" ? "Conta Poupança" : (state.language === "ja" ? "貯蓄口座" : "Cuenta de Ahorros")));
  const createBtnLbl = tx("purpose_create_sav_acc");
  const confirmLbl = state.language === "en" ? "Create" : (state.language === "pt" ? "Criar" : (state.language === "ja" ? "作成" : "Crear"));
  return `
    <div id="${selectId}_wrap" style="display:flex; flex-direction:column; gap:6px;">
      <select id="${selectId}" class="select" onchange="handleSavingsDestSelectChange('${selectId}','${sourceSelectId}',${preferDuo ? "true" : "false"})">${buildSavingsDestAccountOptions(excludeSourceId, preferDuo)}</select>
      <button type="button" id="${selectId}_toggleBtn" class="btn-outline" style="padding:8px 12px; font-size:12px; border-style:dashed;" onclick="toggleInlineSavingsCreator('${selectId}', true)">${escapeHtml(createBtnLbl)}</button>
      <div id="${selectId}_creator" class="hidden" style="display:none; gap:6px; align-items:center; padding:8px; border-radius:12px; background:var(--surface-muted); border:1px solid var(--line);">
        <input id="${selectId}_newName" class="input" type="text" maxlength="40" placeholder="${escapeHtml(t("acc_name_ph"))}" value="${escapeHtml(defaultName)}" style="flex:1; margin:0;" />
        <button type="button" class="btn-dark" style="padding:8px 12px; font-size:12px; width:auto;" onclick="confirmInlineSavingsAccount('${selectId}','${sourceSelectId}',${preferDuo ? "true" : "false"})">${escapeHtml(confirmLbl)}</button>
        <button type="button" class="icon-btn" style="width:32px; height:32px; flex-shrink:0;" onclick="toggleInlineSavingsCreator('${selectId}', false)">✕</button>
      </div>
    </div>
  `;
}

function toggleInlineSavingsCreator(selectId, show) {
  const box = document.getElementById(`${selectId}_creator`);
  const btn = document.getElementById(`${selectId}_toggleBtn`);
  const inp = document.getElementById(`${selectId}_newName`);
  if (!box) return;
  if (show) {
    box.classList.remove("hidden");
    box.style.display = "flex";
    if (btn) btn.style.display = "none";
    if (inp) {
      inp.focus();
      try { inp.select(); } catch {}
    }
  } else {
    box.classList.add("hidden");
    box.style.display = "none";
    if (btn) btn.style.display = "";
    const sel = document.getElementById(selectId);
    if (sel && sel.value === "__create_savings__") {
      sel.selectedIndex = 0;
    }
  }
}

function confirmInlineSavingsAccount(selectId, sourceSelectId = "", preferDuo = false) {
  const inp = document.getElementById(`${selectId}_newName`);
  const sel = document.getElementById(selectId);
  const name = (inp?.value || "").trim();
  if (!name) {
    if (inp) inp.focus();
    return;
  }
  const defaultType = preferDuo ? "Ahorro Dúo" : "Ahorros";
  const newAcc = { id: uid("acc"), name, type: defaultType, balance: 0, isSavings: true };
  state.accounts.push(newAcc);
  state.lastSavingsDestAccountId = newAcc.id;
  persistLocalStateEncrypted();
  if (sel) {
    const srcId = sourceSelectId ? (document.getElementById(sourceSelectId)?.value || "") : "";
    sel.innerHTML = buildSavingsDestAccountOptions(srcId, preferDuo);
    sel.value = newAcc.id;
  }
  toggleInlineSavingsCreator(selectId, false);
  if (typeof renderAll === "function") {
    try { renderAccounts(); } catch {}
  }
  showQuickToast(`✓ ${name}`);
}

function handleSavingsDestSelectChange(selectId, sourceSelectId = "", preferDuo = false) {
  const sel = document.getElementById(selectId);
  if (!sel || sel.value !== "__create_savings__") return;
  toggleInlineSavingsCreator(selectId, true);
}

function refreshSavingsDestOptions(sourceSelectId, destSelectId, preferDuo = false) {
  const srcId = document.getElementById(sourceSelectId)?.value || "";
  const destSel = document.getElementById(destSelectId);
  if (!destSel) return;
  const prev = destSel.value;
  destSel.innerHTML = buildSavingsDestAccountOptions(srcId, preferDuo);
  if (prev && prev !== srcId && prev !== "__create_savings__" && Array.from(destSel.options).some(o => o.value === prev)) {
    destSel.value = prev;
  }
}

function quickAllocatePayrollSavings(amountToSave) {
  const amt = Math.max(0, Math.round(Number(amountToSave) || 0));
  if (!amt) return;
  const fundedAccounts = getFundedSourceAccounts(false);
  if (!fundedAccounts.length) {
    openFundingRequiredModal(t("purpose_save_btn"));
    return;
  }
  const preferredAcc = findPreferredPayrollSourceAccount(amt);
  const accOptions = fundedAccounts.map((a) => `
    <option value="${escapeHtml(a.id)}" ${preferredAcc && preferredAcc.id === a.id ? "selected" : ""}>${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>
  `).join("");
  const destOptions = buildSavingsDestAccountOptions(preferredAcc ? preferredAcc.id : "", false);
  const pockets = Array.isArray(state.savingsPockets) ? state.savingsPockets : [];
  const pocketOptions = `<option value="">${escapeHtml(tx("purpose_dest_general"))}</option>` + pockets.map((p) => `
    <option value="${escapeHtml(p.id)}">${escapeHtml(p.icon || "🛡️")} ${escapeHtml(p.name)}</option>
  `).join("");

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(t("purpose_save_btn"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <label class="row-sub">${escapeHtml(tx("pockets_amount_lbl"))}</label>
      <input id="payrollSaveAmtInput" class="input" type="text" inputmode="text" data-money-input="1" value="${amt}" />
      ${fundedAccounts.length ? `
        <label class="row-sub">${escapeHtml(tx("purpose_from_acc_lbl"))}</label>
        <select id="payrollSaveAccSelect" class="select" onchange="refreshSavingsDestOptions('payrollSaveAccSelect','payrollSaveDestAccSelect',false)">${accOptions}</select>
        <label class="row-sub">${escapeHtml(tx("purpose_to_acc_lbl"))}</label>
        ${renderSavingsDestPicker("payrollSaveDestAccSelect", "payrollSaveAccSelect", false, preferredAcc ? preferredAcc.id : "")}
      ` : `
        <div class="row-sub" style="color:var(--red);">${escapeHtml(tx("no_funded_accounts_msg"))}</div>
      `}
      ${pockets.length ? `
        <label class="row-sub">${escapeHtml(tx("purpose_dest_lbl"))}</label>
        <select id="payrollSavePocketSelect" class="select">${pocketOptions}</select>
      ` : ""}
      <div id="payrollSaveErr" class="row-sub hidden" style="color:var(--red);"></div>
      <button type="button" class="btn-dark" ${!fundedAccounts.length && state.accounts.length ? "disabled" : ""} onclick="confirmQuickPayrollSaving()">${t("save_btn")}</button>
    </div>
  `);
}

function confirmQuickPayrollSaving() {
  const amt = Math.max(0, Math.round(parseRawNumberInput(document.getElementById("payrollSaveAmtInput")?.value || "") || 0));
  if (!amt) return;
  const accSel = document.getElementById("payrollSaveAccSelect");
  const accId = accSel ? accSel.value : "";
  const acc = accId ? state.accounts.find(a => a.id === accId) : null;
  const destSel = document.getElementById("payrollSaveDestAccSelect");
  const rawDestId = destSel ? destSel.value : "";
  const toAccountId = (rawDestId && rawDestId !== "__create_savings__" && rawDestId !== accId) ? rawDestId : "";
  const destAcc = toAccountId ? state.accounts.find(a => a.id === toAccountId) : null;
  const pocketSel = document.getElementById("payrollSavePocketSelect");
  const pocketId = pocketSel ? pocketSel.value : "";
  const pocket = pocketId && Array.isArray(state.savingsPockets)
    ? state.savingsPockets.find(p => p.id === pocketId)
    : null;

  if (acc && amt > (Number(acc.balance) || 0)) {
    const errEl = document.getElementById("payrollSaveErr");
    const msg = tx("insufficient_balance_err").replace("{acc}", acc.name).replace("{bal}", formatMoney(acc.balance));
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.remove("hidden");
    } else {
      showQuickToast(msg);
    }
    return;
  }

  let savCat = state.categories.find(c => c.bucket === "ahorros");
  if (!savCat) {
    savCat = { id: uid("cat"), bucket: "ahorros", name: t("savings"), budget: amt, isFixed: false, paidMonths: {} };
    state.categories.push(savCat);
  }

  const cycleLabel = state.periodFrequency === "monthly"
    ? t("months")[state.selectedMonth]
    : (state.period === "q1" ? t("payroll_1") : t("payroll_2"));
  const movId = uid("mov");

  let actualDeducted = amt;
  if (acc) {
    actualDeducted = deductFromAccountSafe(acc.id, amt).actualDeducted;
  }
  if (destAcc) {
    applyAccountDelta(destAcc.id, actualDeducted);
    state.lastSavingsDestAccountId = destAcc.id;
  }
  if (pocket) {
    pocket.saved = (Number(pocket.saved) || 0) + amt;
  }

  const newMov = {
    id: movId,
    type: "saving",
    title: pocket ? `${pocket.icon || "🛡️"} ${pocket.name}` : `${t("savings")} (${cycleLabel})`,
    amount: amt,
    actualDeducted,
    year: state.year,
    month: state.selectedMonth,
    period: state.periodFrequency === "monthly" ? "q1" : state.period,
    day: new Date().getDate(),
    accountId: acc ? acc.id : "",
    toAccountId: destAcc ? destAcc.id : "",
    categoryId: savCat.id,
    pocketId: pocket ? pocket.id : ""
  };
  state.movements.unshift(newMov);
  closeModal();
  saveState();
  const feedbackShown = typeof showInAppBudgetFeedback === "function" ? showInAppBudgetFeedback(newMov, () => deleteMovement(movId)) : false;
  if (!feedbackShown) {
    showQuickToast(
      `✓ ${formatMoney(amt)} · ${destAcc ? destAcc.name : cycleLabel}`,
      () => deleteMovement(movId),
      tx("undo_btn")
    );
  }
}

/* Header & navigation */
function shiftYearMonth(yr, mo, deltaMonths) {
  const total = yr * 12 + mo + deltaMonths;
  const nextYr = Math.floor(total / 12);
  const nextMo = ((total % 12) + 12) % 12;
  return { year: nextYr, month: nextMo };
}

function closeHeaderDateMenu() {
  const menu = document.getElementById("monthDropdownMenu");
  const btn = document.getElementById("monthSelectBtn");
  if (menu) menu.classList.add("hidden");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function toggleHeaderDateMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById("monthDropdownMenu");
  const btn = document.getElementById("monthSelectBtn");
  if (!menu || !btn) return;
  const willOpen = menu.classList.contains("hidden");
  if (willOpen) {
    menu.classList.remove("hidden");
    btn.setAttribute("aria-expanded", "true");
  } else {
    closeHeaderDateMenu();
  }
}

function selectHeaderDateOption(val) {
  closeHeaderDateMenu();
  changeMonth(val);
}

document.addEventListener("click", (e) => {
  const wrap = document.getElementById("dateDropdownWrap");
  if (wrap && !wrap.contains(e.target)) {
    closeHeaderDateMenu();
  }
});

function syncHeaderDateSelector() {
  const labelEl = document.getElementById("monthSelectLabel");
  const menuEl = document.getElementById("monthDropdownMenu");
  if (!labelEl || !menuEl) return;

  const isPureAnnual = state.activeTab === "anual" && annualViewMode === "annual";
  if (isPureAnnual) {
    const years = [state.year - 1, state.year, state.year + 1];
    labelEl.textContent = String(state.year);
    menuEl.innerHTML = years.map(yr => {
      const active = yr === state.year;
      return `<button type="button" class="date-dropdown-item ${active ? "active" : ""}" role="option" aria-selected="${active}" onclick="selectHeaderDateOption('${yr}')"><span>${yr}</span>${active ? '<span class="date-dropdown-check">✓</span>' : ""}</button>`;
    }).join("");
  } else {
    const months = t("months");
    const rawPairs = [
      shiftYearMonth(state.year, state.selectedMonth, -1),
      { year: state.year, month: state.selectedMonth },
      shiftYearMonth(state.year, state.selectedMonth, 1)
    ];
    const uniqueMap = new Map();
    rawPairs.forEach(p => {
      const key = `${p.year}-${p.month}`;
      if (!uniqueMap.has(key)) uniqueMap.set(key, p);
    });
    const sortedPairs = [...uniqueMap.values()].sort((a, b) => (a.year * 12 + a.month) - (b.year * 12 + b.month));
    const curKey = `${state.year}-${state.selectedMonth}`;
    labelEl.textContent = `${months[state.selectedMonth].slice(0, 3)} ${state.year}`;

    menuEl.innerHTML = sortedPairs.map(p => {
      const k = `${p.year}-${p.month}`;
      const active = k === curKey;
      const lbl = `${months[p.month].slice(0, 3)} ${p.year}`;
      return `<button type="button" class="date-dropdown-item ${active ? "active" : ""}" role="option" aria-selected="${active}" onclick="selectHeaderDateOption('${k}')"><span>${lbl}</span>${active ? '<span class="date-dropdown-check">✓</span>' : ""}</button>`;
    }).join("");
  }
}

function changeMonth(val) {
  if (state.activeTab === "anual" && annualViewMode === "annual") {
    state.year = Number(val);
    saveState();
    return;
  }
  if (typeof val === "string" && val.includes("-")) {
    const [yrStr, moStr] = val.split("-");
    const parsedYr = Number(yrStr);
    const parsedMo = Number(moStr);
    if (!Number.isNaN(parsedYr) && !Number.isNaN(parsedMo)) {
      state.year = parsedYr;
      state.selectedMonth = parsedMo;
      if (state.periodFrequency !== "monthly" && !hasSecondPayrollIncome(parsedYr, parsedMo)) {
        state.period = "q1";
      }
      saveState();
      return;
    }
  }
  state.selectedMonth = Number(val);
  if (state.periodFrequency !== "monthly" && !hasSecondPayrollIncome(state.year, state.selectedMonth)) {
    state.period = "q1";
  }
  saveState();
}

function hasSecondPayrollIncome(yr = state.year, mo = state.selectedMonth) {
  return state.movements.some(m =>
    m.type === "income" &&
    !isBonusOrExtraIncomeTitle(m.title) &&
    (m.year || state.year) === yr &&
    m.month === mo &&
    m.period === "q2"
  );
}

function togglePayrollCycle() {
  if (state.period === "q2") {
    state.period = "q1";
    saveState();
    return;
  }
  const hasQ2Cats = Array.isArray(state.categories) && state.categories.some(c => c && c.payrollScope === "q2");
  if (!hasSecondPayrollIncome(state.year, state.selectedMonth) && !hasQ2Cats) {
    showQuickToast(t("no_movements"), () => openMovementModal("income"));
    return;
  }
  state.period = "q2";
  saveState();
}

function scrollAppToTop() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  } catch (_) {
    window.scrollTo(0, 0);
  }
  if (document.documentElement) document.documentElement.scrollTop = 0;
  if (document.body) document.body.scrollTop = 0;
}

const TAB_ORDER = ["resumen", "presupuesto", "deudas", "duo", "anual"];

function switchTab(tab, swipeDir = "") {
  if (!TAB_ORDER.includes(tab)) return;
  state.activeTab = tab;
  document.querySelectorAll(".tab-view").forEach(el => {
    el.classList.add("hidden");
    el.classList.remove("swipe-from-right", "swipe-from-left", "swiping");
    el.style.transform = "";
    el.style.transition = "";
  });
  const target = document.getElementById("tab-" + tab);
  if (target) {
    if (swipeDir === "from-right") target.classList.add("swipe-from-right");
    else if (swipeDir === "from-left") target.classList.add("swipe-from-left");
    target.classList.remove("hidden");
  }
  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === tab));
  render();
  scrollAppToTop();
}

function setBudgetBucket(b) {
  state.budgetBucket = b;
  document.querySelectorAll("#tab-presupuesto .seg-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.bucket === b));
  render();
}

function setDebtFilter(f) {
  state.debtFilter = f;
  document.querySelectorAll("#tab-deudas .seg-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.debtfilter === f));
  renderDeudas();
}

function setDuoView(v) {
  state.duoView = v;
  document.querySelectorAll("#tab-duo .seg-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.duoview === v));
  document.getElementById("duo-mercado-view").classList.toggle("hidden", v !== "mercado");
  document.getElementById("duo-metas-view").classList.toggle("hidden", v !== "metas");
  render();
}

function toggleAccountFilter(accId) {
  state.selectedAccountFilter = state.selectedAccountFilter === accId ? null : accId;
  render();
}

/* Accounts */
function openAccountModal(accId = null) {
  const acc = accId ? state.accounts.find(a => a.id === accId) : null;
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${acc ? t("edit_account_title") : t("new_account_title")}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <input id="accName" class="input" type="text" placeholder="${t("acc_name_ph")}" value="${acc ? escapeHtml(acc.name) : ""}" />
      <div class="row-2">
        <select id="accType" class="select">
          <option value="Nómina" ${acc && acc.type === "Nómina" ? "selected" : ""}>${escapeHtml(translateAccountTypeSafe("Nómina"))}</option>
          <option value="Débito" ${acc && acc.type === "Débito" ? "selected" : ""}>${escapeHtml(translateAccountTypeSafe("Débito"))}</option>
          <option value="Efectivo" ${acc && acc.type === "Efectivo" ? "selected" : ""}>${escapeHtml(translateAccountTypeSafe("Efectivo"))}</option>
          <option value="Ahorros" ${acc && acc.type === "Ahorros" ? "selected" : ""}>${escapeHtml(translateAccountTypeSafe("Ahorros"))}</option>
          <option value="Ahorro Dúo" ${acc && acc.type === "Ahorro Dúo" ? "selected" : ""}>${escapeHtml(translateAccountTypeSafe("Ahorro Dúo"))}</option>
        </select>
        <input id="accBalance" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${t("acc_bal_ph")}" value="${acc ? acc.balance : ""}" />
      </div>
      <button class="btn-dark" onclick="saveAccount('${acc ? acc.id : ""}')">${t("save_btn")}</button>
      ${acc ? `<button class="btn-danger" onclick="deleteAccount('${acc.id}')">${t("delete_btn")}</button>` : ""}
    </div>
  `);
}

function saveAccount(accId) {
  const name = document.getElementById("accName").value.trim();
  const type = document.getElementById("accType").value;
  const balance = parseRawNumberInput(document.getElementById("accBalance").value);
  if (!name) return;
  const isSavings = isSavingsAccount({ type });
  if (accId) {
    const idx = state.accounts.findIndex(a => a.id === accId);
    if (idx >= 0) state.accounts[idx] = { ...state.accounts[idx], name, type, balance, isSavings };
  } else {
    state.accounts.push({ id: uid("acc"), name, type, balance, isSavings });
  }
  closeModal();
  saveState();
}

function deleteAccount(accId) {
  state.accounts = state.accounts.filter(a => a.id !== accId);
  if (state.selectedAccountFilter === accId) state.selectedAccountFilter = null;
  closeModal();
  saveState();
}

/* Rollover */
function getRolloverKey() {
  return state.periodFrequency === "monthly"
    ? `${state.year}-${state.selectedMonth}-monthly`
    : `${state.year}-${state.selectedMonth}-${state.period}`;
}

function getPreviousRolloverAvailable() {
  const key = getRolloverKey();
  if (state.rollovers[key]) return 0;
  const cardDebtIds = getCardPurchaseDebtIdsSet();
  if (state.periodFrequency === "monthly") {
    const prevMonth = state.selectedMonth === 0 ? 11 : state.selectedMonth - 1;
    const prevYear = state.selectedMonth === 0 ? state.year - 1 : state.year;
    const prevItems = state.movements.filter(m => (Number(m.year) || state.year) === prevYear && m.month === prevMonth);
    const inc = prevItems.filter(m => m.type === "income").reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const out = prevItems.filter(m => m.type === "expense" && !isExcludedFromExpenses(m, cardDebtIds)).reduce((s, m) => s + (Number(m.amount) || 0), 0) + computeNetSavings(prevItems);
    return Math.max(0, inc - out);
  }
  let prevYear = state.year;
  let prevMonth = state.selectedMonth;
  let prevPeriod = state.period === "q2" ? "q1" : "q2";
  if (state.period === "q1") {
    if (state.selectedMonth === 0) {
      prevMonth = 11;
      prevYear = state.year - 1;
    } else {
      prevMonth = state.selectedMonth - 1;
    }
  }
  const prevItems = state.movements.filter(m => (Number(m.year) || state.year) === prevYear && m.month === prevMonth && m.period === prevPeriod);
  const inc = prevItems.filter(m => m.type === "income").reduce((s, m) => s + (Number(m.amount) || 0), 0);
  const out = prevItems.filter(m => m.type === "expense" && !isExcludedFromExpenses(m, cardDebtIds)).reduce((s, m) => s + (Number(m.amount) || 0), 0) + computeNetSavings(prevItems);
  return Math.max(0, inc - out);
}

function openRolloverModal() {
  const key = getRolloverKey();
  const prevBal = getPreviousRolloverAvailable();
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${t("available_total")}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <p style="font-size:13.5px; color:var(--ink-soft);"><strong>${formatMoney(prevBal)}</strong></p>
    <button class="btn-dark" onclick="applyRollover('${key}', ${prevBal})">+ ${formatMoney(prevBal)}</button>
  `);
}

function applyRollover(key, amount) {
  state.rollovers[key] = amount;
  closeModal();
  saveState();
}

/* Categories */
function selectCatPayrollScope(scope) {
  const safeScope = (scope === "q1" || scope === "q2") ? scope : "both";
  const hidden = document.getElementById("catPayrollScopeVal");
  if (hidden) hidden.value = safeScope;
  ["both", "q1", "q2"].forEach(k => {
    const btn = document.getElementById(`catScopeBtn_${k}`);
    if (btn) btn.classList.toggle("active", k === safeScope);
  });
  const repeatLbl = document.getElementById("catRepeatLabel");
  if (repeatLbl && state.periodFrequency !== "monthly") {
    repeatLbl.textContent = safeScope === "both"
      ? tx("repeat_next_biweekly_lbl")
      : tx("repeat_monthly_payroll_lbl");
  }
}

function openCategoryModal(catId = null) {
  const cat = catId ? state.categories.find(c => c.id === catId) : null;
  const bucket = cat ? cat.bucket : state.budgetBucket;
  const isBiweekly = state.periodFrequency !== "monthly";
  const scopeInitial = (cat && (cat.payrollScope === "q1" || cat.payrollScope === "q2")) ? cat.payrollScope : "both";
  const repeatVal = cat ? (cat.repeatNextMonths !== false) : (state.categoryRepeatDefault !== false);
  const isFixedInitial = Boolean(cat && cat.isFixed);
  const dueDayInitial = cat && cat.dueDay ? cat.dueDay : "";
  const fixedOptionLabel = isBiweekly ? tx("fixed_short_lbl") : t("fixed_monthly_lbl");
  const repeatLabelText = !isBiweekly
    ? t("repeat_next_months_lbl")
    : (scopeInitial === "both" ? tx("repeat_next_biweekly_lbl") : tx("repeat_monthly_payroll_lbl"));

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${cat ? t("edit_category_title") : t("new_category_title")}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <select id="catBucket" class="select">
        <option value="necesidades" ${bucket === "necesidades" ? "selected" : ""}>${t("needs")}</option>
        <option value="deseos" ${bucket === "deseos" ? "selected" : ""}>${t("wants")}</option>
        <option value="ahorros" ${bucket === "ahorros" ? "selected" : ""}>${t("savings")}</option>
      </select>
      <input id="catName" class="input" type="text" placeholder="${t("cat_name_ph")}" value="${cat ? escapeHtml(cat.name) : ""}" />
      <div class="row-2">
        <input id="catAmount" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${t("budget_cut")}" value="${cat ? cat.budget : ""}" />
        <select id="catRecurrence" class="select" onchange="document.getElementById('catDueDayWrap').classList.toggle('hidden', this.value !== 'fixed')">
          <option value="variable" ${!isFixedInitial ? "selected" : ""}>${t("variable_lbl")}</option>
          <option value="fixed" ${isFixedInitial ? "selected" : ""}>${escapeHtml(fixedOptionLabel)}</option>
        </select>
      </div>
      ${isBiweekly ? `
        <div>
          <label class="field-label">${escapeHtml(tx("cat_scope_lbl"))}</label>
          <input id="catPayrollScopeVal" type="hidden" value="${scopeInitial}" />
          <div class="segmented cols-3">
            <button type="button" id="catScopeBtn_both" class="seg-btn ${scopeInitial === "both" ? "active" : ""}" onclick="selectCatPayrollScope('both')">${escapeHtml(tx("cat_scope_both"))}</button>
            <button type="button" id="catScopeBtn_q1" class="seg-btn ${scopeInitial === "q1" ? "active" : ""}" onclick="selectCatPayrollScope('q1')">${escapeHtml(tx("cat_scope_q1"))}</button>
            <button type="button" id="catScopeBtn_q2" class="seg-btn ${scopeInitial === "q2" ? "active" : ""}" onclick="selectCatPayrollScope('q2')">${escapeHtml(tx("cat_scope_q2"))}</button>
          </div>
        </div>
      ` : ""}
      <div id="catDueDayWrap" class="${isFixedInitial ? "" : "hidden"}">
        <span class="sec-meta">${t("pay_day_lbl")} (1-31)</span>
        <input id="catDueDay" class="input" type="number" min="1" max="31" placeholder="1 - 31" value="${dueDayInitial}" />
      </div>
      <div class="toggle-row">
        <span id="catRepeatLabel" style="font-size:13px; color:var(--ink-soft);">${escapeHtml(repeatLabelText)}</span>
        <label class="switch">
          <input id="catRepeatNext" type="checkbox" ${repeatVal ? "checked" : ""} />
          <span class="slider"></span>
        </label>
      </div>
      <button class="btn-dark" onclick="saveCategory('${cat ? cat.id : ""}')">${t("save_btn")}</button>
      ${cat ? `<button class="btn-danger" onclick="deleteCategory('${cat.id}')">${t("delete_btn")}</button>` : ""}
    </div>
  `);
}

function saveCategory(catId) {
  const bucket = document.getElementById("catBucket").value;
  const name = document.getElementById("catName").value.trim();
  const budget = parseRawNumberInput(document.getElementById("catAmount").value);
  const isFixed = document.getElementById("catRecurrence").value === "fixed";
  const rawDue = Number(document.getElementById("catDueDay")?.value || 0);
  const dueDay = isFixed && rawDue >= 1 && rawDue <= 31 ? Math.round(rawDue) : (isFixed ? 1 : 0);
  const repeatNextMonths = Boolean(document.getElementById("catRepeatNext").checked);
  const scopeInput = document.getElementById("catPayrollScopeVal");
  const rawScope = scopeInput ? scopeInput.value : null;
  if (!name) return;
  if (catId) {
    const c = state.categories.find(x => x.id === catId);
    if (c) {
      const payrollScope = rawScope
        ? ((rawScope === "q1" || rawScope === "q2") ? rawScope : "both")
        : (c.payrollScope || "both");
      Object.assign(c, { bucket, name, budget, isFixed, dueDay, repeatNextMonths, payrollScope });
    }
  } else {
    const payrollScope = (rawScope === "q1" || rawScope === "q2") ? rawScope : "both";
    state.categories.push({
      id: uid("cat"),
      bucket,
      name,
      budget,
      isFixed,
      dueDay,
      repeatNextMonths,
      payrollScope,
      createdYear: state.year,
      createdMonth: state.selectedMonth,
      createdPeriod: state.period,
      paidMonths: {}
    });
  }
  closeModal();
  saveState();
}

function deleteCategory(catId) {
  const cat = state.categories.find(c => c.id === catId);
  if (cat && cat.bucket === "ahorros") {
    const linkedSavings = (state.movements || []).filter(m => m && m.type === "saving" && m.categoryId === catId && matchesCurrentPeriod(m));
    linkedSavings.forEach(m => deleteMovement(m.id, true));
  }
  (state.movements || []).forEach(m => {
    if (m && m.categoryId === catId) m.categoryId = "";
  });
  state.categories = state.categories.filter(c => c.id !== catId);
  closeModal();
  saveState();
}

function isCategoryActiveInSelectedMonth(cat) {
  if (!cat) return false;
  const isBiweekly = state.periodFrequency !== "monthly";
  if (isBiweekly && (cat.payrollScope === "q1" || cat.payrollScope === "q2") && cat.payrollScope !== state.period) {
    return false;
  }
  if (cat.repeatNextMonths === false && cat.createdYear !== undefined && cat.createdMonth !== undefined) {
    const curIdx = state.year * 12 + state.selectedMonth;
    const origIdx = Number(cat.createdYear) * 12 + Number(cat.createdMonth);
    if (curIdx > origIdx) return false;
    if (isBiweekly && curIdx === origIdx && (!cat.payrollScope || cat.payrollScope === "both") && cat.createdPeriod && state.period !== cat.createdPeriod) {
      return false;
    }
  }
  return true;
}

function getFixedPaidKey() {
  return state.periodFrequency === "monthly"
    ? `${state.year}-${state.selectedMonth}-monthly`
    : `${state.year}-${state.selectedMonth}-${state.period}`;
}

function payFixedCategoryWithAmount(catId, payAmt, preferredAccId = "") {
  const cat = state.categories.find(c => c.id === catId);
  if (!cat) return;
  const amount = Math.max(0, Number(payAmt) || Number(cat.budget) || 0);
  if (!amount) return;
  const mKey = getFixedPaidKey();
  if (!cat.paidMonths) cat.paidMonths = {};

  let acc = preferredAccId ? state.accounts.find(a => a.id === preferredAccId && (Number(a.balance) || 0) > 0) : null;
  if (!acc) {
    const fundedOp = getFundedSourceAccounts(true);
    acc = fundedOp.find(a => (Number(a.balance) || 0) >= amount) || fundedOp[0] || getFundedSourceAccounts(false)[0] || null;
  }
  if (state.accounts.length > 0 && !acc) {
    showQuickToast(tx("no_funded_accounts_msg"));
    return;
  }

  const movId = uid("mov");
  cat.paidMonths[mKey] = movId;
  const actualDeducted = acc ? deductFromAccountSafe(acc.id, amount).actualDeducted : amount;
  const newMov = {
    id: movId,
    type: cat.bucket === "ahorros" ? "saving" : "expense",
    title: cat.name,
    amount,
    actualDeducted,
    year: state.year,
    month: state.selectedMonth,
    period: state.period,
    day: new Date().getDate(),
    accountId: acc ? acc.id : "",
    categoryId: cat.id
  };
  state.movements.unshift(newMov);
  saveState();
  if (typeof showInAppBudgetFeedback === "function") {
    showInAppBudgetFeedback(newMov, () => deleteMovement(movId));
  }
}

function toggleFixedPaid(catId, e) {
  if (e) e.stopPropagation();
  const cat = state.categories.find(c => c.id === catId);
  if (!cat) return;
  const mKey = getFixedPaidKey();
  if (!cat.paidMonths) cat.paidMonths = {};
  if (cat.paidMonths[mKey]) {
    const movId = cat.paidMonths[mKey];
    delete cat.paidMonths[mKey];
    deleteMovement(movId);
    return;
  }
  const fundedOp = getFundedSourceAccounts(true);
  if (fundedOp.length > 1) {
    const preferred = fundedOp.find(a => (Number(a.balance) || 0) >= (Number(cat.budget) || 0)) || fundedOp[0];
    const accOptions = fundedOp.map(a =>
      `<option value="${escapeHtml(a.id)}" ${preferred && preferred.id === a.id ? "selected" : ""}>${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`
    ).join("");
    showModalHtml(`
      <div class="modal-head">
        <span class="modal-title">✅ ${escapeHtml(cat.name)}</span>
        <button class="icon-btn" onclick="closeModal()">✕</button>
      </div>
      <div class="field-group">
        <input id="fixedQuickPayAmt" class="input" type="text" inputmode="text" data-money-input="1" value="${cat.budget}" />
        <label class="row-sub">${escapeHtml(tx("purpose_from_acc_lbl"))}</label>
        <select id="fixedQuickPayAcc" class="select">${accOptions}</select>
        <button type="button" class="btn-dark" onclick="const a=parseRawNumberInput(document.getElementById('fixedQuickPayAmt').value)||${Number(cat.budget)||0}; const acc=document.getElementById('fixedQuickPayAcc').value; closeModal(); payFixedCategoryWithAmount('${escapeHtml(cat.id)}', a, acc);">${t("save_btn")}</button>
      </div>
    `);
    return;
  }
  payFixedCategoryWithAmount(catId, cat.budget, fundedOp[0] ? fundedOp[0].id : "");
}

/* Clean Debts & Peer Loans */
function openDebtModal(debtId = null, forcedType = null) {
  const d = debtId ? state.debts.find(x => x.id === debtId) : null;
  const debtType = d ? (d.debtType || "card") : (forcedType || (state.debtFilter === "peer" ? "lent" : "card"));
  const isLent = debtType === "lent";
  const isPeer = isLent || debtType === "borrowed";

  const totalVal = d ? (d.totalAmount !== undefined ? d.totalAmount : ((Number(d.balance) || 0) + (Number(d.alreadyPaid) || 0))) : "";
  const instVal = (!isLent && d && d.installments) ? d.installments : "";
  const paidVal = d && d.alreadyPaid ? d.alreadyPaid : "";
  const hasInitialPaid = Number(paidVal) > 0;

  const askLabel = isLent ? t("debt_already_paid_lent_toggle") : t("debt_already_paid_toggle");
  const actionBtnLabel = isLent ? t("debt_add_lent_btn") : t("debt_add_btn");

  const fundedOpAccs = getFundedSourceAccounts(true);
  const lentSourceOpts = `<option value="">${escapeHtml(tx("debt_lent_no_deduct"))}</option>` +
    fundedOpAccs.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`).join("");

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${d ? t("edit_debt_title") : t("new_debt")}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <select id="debtType" class="select" onchange="toggleDebtTypeFields(this.value)">
        <option value="card" ${debtType === "card" ? "selected" : ""}>${t("debt_type_card")}</option>
        <option value="lent" ${debtType === "lent" ? "selected" : ""}>${t("debt_type_lent")}</option>
        <option value="borrowed" ${debtType === "borrowed" ? "selected" : ""}>${t("debt_type_borrowed")}</option>
        <option value="loan" ${debtType === "loan" ? "selected" : ""}>${t("debt_type_loan")}</option>
      </select>
      <input id="debtName" class="input" type="text" placeholder="${t("debt_name_ph")}" value="${d ? d.name : ""}" />
      <div id="debtAmountRow" class="${isLent ? "" : "row-2"}">
        <input id="debtTotalAmount" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${t("debt_total_amount_ph")}" value="${totalVal}" oninput="updateDebtPreviewCalc()" />
        <input id="debtInstallments" class="input ${isLent ? "hidden" : ""}" type="number" min="1" max="120" placeholder="${t("debt_installments_ph")}" value="${instVal}" oninput="updateDebtPreviewCalc()" />
      </div>
      ${!d && fundedOpAccs.length ? `
      <div id="debtLentSourceWrap" class="${isLent ? "" : "hidden"}" style="display:flex; flex-direction:column; gap:4px;">
        <label class="row-sub">${escapeHtml(tx("debt_lent_source_lbl"))}</label>
        <select id="debtLentSourceAcc" class="select">${lentSourceOpts}</select>
      </div>
      ` : ""}
      <div class="folded-account-bar">
        <span id="debtPreviewSummary" style="font-size:12px;">${askLabel}</span>
        <button type="button" id="debtOpenPaidBtn" class="btn-outline" style="padding:4px 10px; font-size:11px;" onclick="openDebtPaidEditor()">${actionBtnLabel}</button>
      </div>
      <div id="debtPaidWrap" class="${hasInitialPaid ? "" : "hidden"}" style="flex-direction:column; gap:6px;">
        <input id="debtAlreadyPaid" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${t("debt_already_paid_ph")}" value="${paidVal}" oninput="updateDebtPreviewCalc()" />
        <div id="debtQuotaChips" class="chips-wrap hidden" style="margin-top:0;"></div>
      </div>
      <div id="debtDatesRow" class="${debtType === "card" ? "row-2" : ""} ${isPeer ? "hidden" : ""}">
        <div id="debtCutFieldWrap" class="${debtType === "card" ? "" : "hidden"}">
          <span class="sec-meta">${t("cut_day_lbl")} (1-31)</span>
          <input id="debtCutDay" class="input" type="number" min="1" max="31" value="${d && d.cutDay ? d.cutDay : 20}" />
        </div>
        <div id="debtDueFieldWrap">
          <span class="sec-meta">${t("pay_day_lbl")} (1-31)</span>
          <input id="debtDueDay" class="input" type="number" min="1" max="31" value="${d && d.dueDay ? d.dueDay : 5}" />
        </div>
      </div>
      <button class="btn-dark" onclick="saveDebt('${d ? d.id : ""}')">${t("save_btn")}</button>
      ${d ? `<button class="btn-danger" onclick="deleteDebt('${d.id}')">${t("delete_btn")}</button>` : ""}
    </div>
  `);
  updateDebtPreviewCalc();
}

function openDebtPaidEditor() {
  const wrap = document.getElementById("debtPaidWrap");
  const inp = document.getElementById("debtAlreadyPaid");
  if (!wrap) return;
  const willOpen = wrap.classList.contains("hidden");
  wrap.classList.toggle("hidden", !willOpen);
  if (willOpen && inp) inp.focus();
  updateDebtPreviewCalc();
}

function applyDebtQuotaPreset(quotasCount) {
  const totalEl = document.getElementById("debtTotalAmount");
  const instEl = document.getElementById("debtInstallments");
  const paidEl = document.getElementById("debtAlreadyPaid");
  if (!totalEl || !instEl || !paidEl) return;
  const totalAmt = parseRawNumberInput(totalEl.value);
  const installments = Math.max(1, Number(instEl.value) || 1);
  if (totalAmt > 0 && installments > 1) {
    const perQuota = totalAmt / installments;
    const val = Math.round(perQuota * quotasCount);
    paidEl.value = String(val);
    updateDebtPreviewCalc();
  }
}

function updateDebtPreviewCalc() {
  const typeEl = document.getElementById("debtType");
  const isLent = typeEl && typeEl.value === "lent";
  const totalEl = document.getElementById("debtTotalAmount");
  const instEl = document.getElementById("debtInstallments");
  const paidEl = document.getElementById("debtAlreadyPaid");
  const summaryEl = document.getElementById("debtPreviewSummary");
  const chipsEl = document.getElementById("debtQuotaChips");
  if (!totalEl || !summaryEl) return;

  const totalAmt = parseRawNumberInput(totalEl.value);
  const installments = isLent ? 1 : Math.max(1, Number(instEl && instEl.value) || 1);
  const paidAmt = paidEl ? parseRawNumberInput(paidEl.value) : 0;

  if (chipsEl) {
    if (!isLent && totalAmt > 0 && installments > 1) {
      chipsEl.classList.remove("hidden");
      const presets = [1, 2].filter(n => n < installments);
      chipsEl.innerHTML = presets.map(n =>
        `<button type="button" class="chip" onclick="applyDebtQuotaPreset(${n})">${n} ${t("debt_installments_unit").slice(0, -1)}${n > 1 ? "s" : ""}</button>`
      ).join("");
    } else {
      chipsEl.classList.add("hidden");
      chipsEl.innerHTML = "";
    }
  }

  const defaultPrompt = isLent ? t("debt_already_paid_lent_toggle") : t("debt_already_paid_toggle");
  if (totalAmt > 0) {
    const remaining = Math.max(0, totalAmt - paidAmt);
    const parts = [`${t("left")}: ${formatMoney(remaining)}`];
    if (!isLent && installments > 1) {
      const perQuota = Math.round(totalAmt / installments);
      parts.push(`${installments} ${t("debt_installments_unit")} (~${formatMoney(perQuota)})`);
    }
    if (paidAmt > 0) parts.push(`${t("debt_paid_progress_lbl")}: ${formatMoney(paidAmt)}`);
    summaryEl.innerHTML = parts.join(" · ");
  } else {
    summaryEl.textContent = defaultPrompt;
  }
}

function toggleDebtTypeFields(dtype) {
  const isLent = dtype === "lent";
  const isCard = dtype === "card";
  const isPeer = isLent || dtype === "borrowed";
  const datesRow = document.getElementById("debtDatesRow");
  const cutWrap = document.getElementById("debtCutFieldWrap");
  const amtRow = document.getElementById("debtAmountRow");
  const instEl = document.getElementById("debtInstallments");
  const openBtn = document.getElementById("debtOpenPaidBtn");
  const paidWrap = document.getElementById("debtPaidWrap");
  const paidInp = document.getElementById("debtAlreadyPaid");
  const lentSrcWrap = document.getElementById("debtLentSourceWrap");
  if (datesRow) {
    datesRow.classList.toggle("hidden", isPeer);
    datesRow.classList.toggle("row-2", isCard && !isPeer);
  }
  if (cutWrap) cutWrap.classList.toggle("hidden", !isCard);
  if (amtRow) {
    amtRow.classList.remove("hidden");
    amtRow.classList.toggle("row-2", !isLent);
  }
  if (instEl) {
    instEl.classList.toggle("hidden", isLent);
    if (isLent) instEl.value = "";
  }
  if (lentSrcWrap) lentSrcWrap.classList.toggle("hidden", !isLent);
  if (paidInp) paidInp.value = "";
  if (paidWrap) paidWrap.classList.add("hidden");
  if (openBtn) openBtn.textContent = isLent ? t("debt_add_lent_btn") : t("debt_add_btn");
  updateDebtPreviewCalc();
}

function saveDebt(debtId) {
  const debtType = document.getElementById("debtType").value;
  const isLent = debtType === "lent";
  const name = document.getElementById("debtName").value.trim();
  const totalAmount = parseRawNumberInput(document.getElementById("debtTotalAmount").value);
  const instEl = document.getElementById("debtInstallments");
  const installments = isLent ? 1 : Math.max(1, Number(instEl && instEl.value) || 1);
  const alreadyPaid = parseRawNumberInput(document.getElementById("debtAlreadyPaid").value);
  const cutInput = document.getElementById("debtCutDay");
  const dueInput = document.getElementById("debtDueDay");
  const cutDay = cutInput ? Math.min(31, Math.max(1, Number(cutInput.value) || 20)) : 20;
  const dueDay = dueInput ? Math.min(31, Math.max(1, Number(dueInput.value) || 5)) : 5;
  if (!name) return;

  const balance = Math.max(0, totalAmount - alreadyPaid);
  const quota = (!isLent && installments > 1) ? Math.round(totalAmount / installments) : balance;

  if (debtId) {
    const d = state.debts.find(x => x.id === debtId);
    if (d) Object.assign(d, { debtType, name, totalAmount, installments, alreadyPaid, balance, quota, cutDay, dueDay });
  } else {
    const newDebtId = uid("debt");
    state.debts.push({ id: newDebtId, debtType, name, totalAmount, installments, alreadyPaid, balance, quota, cutDay, dueDay, paidHistory: [] });
    if (isLent && balance > 0) {
      const lentSrcEl = document.getElementById("debtLentSourceAcc");
      const lentSrcAccId = lentSrcEl ? lentSrcEl.value : "";
      if (lentSrcAccId) {
        const deducted = deductFromAccountSafe(lentSrcAccId, balance).actualDeducted;
        if (deducted > 0) {
          state.movements.unshift({
            id: uid("mov"),
            type: "transfer",
            title: `${name} (${t("debt_type_lent")})`,
            amount: balance,
            actualDeducted: deducted,
            year: state.year,
            month: state.selectedMonth,
            period: state.periodFrequency === "monthly" ? "q1" : state.period,
            day: new Date().getDate(),
            accountId: lentSrcAccId,
            toAccountId: "",
            categoryId: "",
            debtId: newDebtId,
            isLoanOutflow: true
          });
        }
      }
    }
  }
  closeModal();
  saveState();
}

function openCardPurchaseModal(debtId) {
  const d = state.debts.find(x => x.id === debtId);
  if (!d) return;
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${t("card_buy_btn")} · ${escapeHtml(d.name)}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <input id="cardBuyTitle" class="input" type="text" placeholder="${t("card_buy_title_ph")}" />
      <input id="cardBuyAmt" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${t("debt_total_amount_ph")}" />
      <button class="btn-dark" onclick="confirmCardPurchase('${d.id}')">${t("save_btn")}</button>
    </div>
  `);
}

function confirmCardPurchase(debtId) {
  const d = state.debts.find(x => x.id === debtId);
  const title = (document.getElementById("cardBuyTitle").value || "").trim() || d.name;
  const amount = parseRawNumberInput(document.getElementById("cardBuyAmt").value);
  if (!d || !amount) return;
  d.totalAmount = (Number(d.totalAmount !== undefined ? d.totalAmount : d.balance) || 0) + amount;
  d.balance = (Number(d.balance) || 0) + amount;
  state.movements.unshift({
    id: uid("mov"),
    type: "expense",
    title: `${title} (${d.name})`,
    amount,
    year: state.year,
    month: state.selectedMonth,
    period: state.period,
    day: new Date().getDate(),
    accountId: "",
    categoryId: "",
    debtId: d.id,
    isCardPurchase: true
  });
  closeModal();
  saveState();
}

function deleteDebt(debtId) {
  state.debts = state.debts.filter(d => d.id !== debtId);
  closeModal();
  saveState();
}

function openPayDebtModal(debtId) {
  const d = state.debts.find(x => x.id === debtId);
  if (!d) return;
  const isLent = d.debtType === "lent";
  const opAccs = (state.accounts || []).filter(a => !isSavingsAccount(a));
  const fundedOp = getFundedSourceAccounts(true);
  const fundedAny = getFundedSourceAccounts(false);
  const selectable = isLent
    ? (opAccs.length ? opAccs : (state.accounts || []))
    : (fundedOp.length ? fundedOp : fundedAny);
  const noFunded = !isLent && state.accounts.length > 0 && selectable.length === 0;
  const accOptions = selectable.length
    ? selectable.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`).join("")
    : `<option value="">—</option>`;
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(d.name)}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <input id="payDebtAmt" class="input" type="text" inputmode="text" data-money-input="1" value="${Math.min(d.quota || d.balance, d.balance)}" />
      ${noFunded
        ? `<div class="row-sub" style="color:var(--red);">${escapeHtml(tx("no_funded_accounts_msg"))}</div><select id="payDebtAcc" class="select hidden"></select>`
        : `<select id="payDebtAcc" class="select">${accOptions}</select>`}
      <div id="payDebtErr" class="row-sub hidden" style="color:var(--red);"></div>
      <button class="btn-dark" ${noFunded ? "disabled" : ""} onclick="confirmPayDebt('${d.id}')">${t("save_btn")}</button>
    </div>
  `);
}

function confirmPayDebt(debtId) {
  const d = state.debts.find(x => x.id === debtId);
  const amount = parseRawNumberInput(document.getElementById("payDebtAmt").value);
  const accountId = document.getElementById("payDebtAcc")?.value || "";
  if (!d || !amount || amount <= 0) return;
  const isLent = d.debtType === "lent";
  if (!isLent && accountId) {
    const acc = state.accounts.find(a => a.id === accountId);
    const bal = acc ? Math.max(0, Number(acc.balance) || 0) : 0;
    if (acc && amount > bal) {
      const errEl = document.getElementById("payDebtErr");
      if (errEl) {
        errEl.textContent = tx("insufficient_balance_err").replace("{acc}", acc.name).replace("{bal}", formatMoney(bal));
        errEl.classList.remove("hidden");
      }
      return;
    }
  }
  const movId = uid("mov");
  d.alreadyPaid = (Number(d.alreadyPaid) || 0) + amount;
  d.balance = Math.max(0, d.balance - amount);
  if (!d.paidHistory) d.paidHistory = [];
  d.paidHistory.push({ movId, year: state.year, month: state.selectedMonth, amount });
  let actualDeducted = amount;
  if (accountId) {
    if (isLent) applyAccountDelta(accountId, amount);
    else actualDeducted = deductFromAccountSafe(accountId, amount).actualDeducted;
  }
  if (isLent) {
    // v3.4.0: Neutral reimbursement — restores account balance without inflating income or 50/30/20
    state.movements.unshift({
      id: movId,
      type: "transfer",
      title: `${tx("reimbursement_lbl")} · ${d.name}`,
      amount,
      actualDeducted: amount,
      year: state.year,
      month: state.selectedMonth,
      period: state.periodFrequency === "monthly" ? "q1" : state.period,
      day: new Date().getDate(),
      accountId: "",
      toAccountId: accountId,
      categoryId: "",
      debtId: d.id,
      isReimbursement: true
    });
  } else {
    state.movements.unshift({
      id: movId,
      type: "expense",
      title: d.name,
      amount,
      actualDeducted,
      year: state.year,
      month: state.selectedMonth,
      period: state.period,
      day: new Date().getDate(),
      accountId,
      categoryId: "",
      debtId: d.id,
      isCardPayment: d.debtType === "card" || !d.debtType,
      isDebtPayment: d.debtType === "borrowed" || d.debtType === "loan"
    });
  }
  closeModal();
  saveState();
}

/* Dúo */
function quickAddMarket(name) {
  state.marketItems.unshift({ id: uid("mkt"), name, qty: "1 und", addedBy: state.userName, checked: false });
  saveState(true);
}

function addMarketItem() {
  const name = document.getElementById("marketItemName").value.trim();
  const qty = document.getElementById("marketItemQty").value.trim() || "1 und";
  const addedBy = document.getElementById("marketItemBy").value || state.userName;
  if (!name) return;
  state.marketItems.unshift({ id: uid("mkt"), name, qty, addedBy, checked: false });
  document.getElementById("marketItemName").value = "";
  document.getElementById("marketItemQty").value = "";
  saveState(true);
}

function toggleMarketItem(id) {
  const item = state.marketItems.find(i => i.id === id);
  if (item) { item.checked = !item.checked; saveState(true); }
}

function deleteMarketItem(id, e) {
  e.stopPropagation();
  state.marketItems = state.marketItems.filter(i => i.id !== id);
  saveState(true);
}

function clearCheckedMarket() {
  state.marketItems = state.marketItems.filter(i => !i.checked);
  saveState(true);
}

const DUO_GOAL_ICONS = ["✈️", "🏠", "🚗", "💍", "🌴", "🎓", "💻", "🎉", "🛡️", "🐾", "🛋️", "🎯"];
let activeDuoGoalIcon = "🎯";

function selectDuoGoalIcon(icon) {
  activeDuoGoalIcon = icon || "🎯";
  document.querySelectorAll(".duo-goal-icon-opt").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-icon") === activeDuoGoalIcon);
  });
}

function openGoalModal(goalId = null) {
  const g = goalId ? state.duoGoals.find(x => x.id === goalId) : null;
  activeDuoGoalIcon = (g && g.icon) ? g.icon : "🎯";
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${g ? t("edit_record_title") : t("create_goal")}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <label class="row-sub">${escapeHtml(tx("duo_goal_icon_lbl"))}</label>
      <div class="pocket-icon-grid">
        ${DUO_GOAL_ICONS.map((ico) => `
          <button type="button" class="pocket-icon-opt duo-goal-icon-opt ${ico === activeDuoGoalIcon ? "active" : ""}" data-icon="${ico}" onclick="selectDuoGoalIcon('${ico}')">${ico}</button>
        `).join("")}
      </div>
      <input id="goalTitle" class="input" type="text" placeholder="${t("goal_title_ph")}" value="${g ? escapeHtml(g.title) : ""}" />
      <input id="goalTarget" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${t("goal_target_ph")}" value="${g ? g.target : ""}" />
      <label class="row-sub">${escapeHtml(tx("duo_goal_date_lbl"))}</label>
      <input id="goalTargetDate" class="input" type="date" value="${g && g.targetDate ? escapeHtml(g.targetDate) : ""}" />
      <input id="goalQuickAmt" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("duo_goal_quick_lbl"))}" value="${g && g.quickAmount ? g.quickAmount : ""}" />
      <button type="button" class="btn-dark" onclick="saveGoal('${g ? g.id : ""}')">${t("save_btn")}</button>
      ${g ? `<button type="button" class="btn-outline block" onclick="toggleDuoGoalCompleted('${g.id}')">${escapeHtml(g.completed ? tx("duo_goal_reopen") : tx("duo_goal_mark_done"))}</button>` : ""}
      ${g ? `<button type="button" class="btn-danger" onclick="deleteGoal('${g.id}')">${t("delete_btn")}</button>` : ""}
    </div>
  `);
}

function saveGoal(goalId) {
  const title = document.getElementById("goalTitle").value.trim();
  const target = parseRawNumberInput(document.getElementById("goalTarget").value);
  const targetDate = (document.getElementById("goalTargetDate")?.value || "").trim();
  const quickAmount = Math.max(0, parseRawNumberInput(document.getElementById("goalQuickAmt")?.value || "") || 0);
  if (!title || !target) return;
  if (goalId) {
    const g = state.duoGoals.find(x => x.id === goalId);
    if (g) Object.assign(g, { title, target, icon: activeDuoGoalIcon || "🎯", targetDate, quickAmount });
  } else {
    state.duoGoals.push({
      id: uid("goal"),
      title,
      target,
      icon: activeDuoGoalIcon || "🎯",
      targetDate,
      quickAmount,
      completed: false
    });
  }
  closeModal();
  saveState(true);
}

function toggleDuoGoalCompleted(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  g.completed = !g.completed;
  closeModal();
  saveState(true);
}

function deleteGoal(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const savedAmt = Math.max(0, state.duoContributions.filter(c => c.goalId === g.id).reduce((s, c) => s + (Number(c.amount) || 0), 0));
  if (savedAmt > 0 && state.accounts.length > 0) {
    const accOpts = state.accounts.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`).join("");
    showModalHtml(`
      <div class="modal-head">
        <span class="modal-title">${escapeHtml(tx("return_balance_title"))}</span>
        <button class="icon-btn" onclick="closeModal()">✕</button>
      </div>
      <div class="field-group">
        <p class="row-sub">${escapeHtml(tx("return_balance_desc").replace("{name}", g.title).replace("{amt}", formatMoney(savedAmt)))}</p>
        <select id="returnGoalAcc" class="select">${accOpts}</select>
        <button type="button" class="btn-danger" onclick="confirmDeleteGoalWithRefund('${escapeHtml(g.id)}')">${t("delete_btn")}</button>
      </div>
    `);
    return;
  }
  state.movements = (state.movements || []).filter(m => !(m && m.type === "saving" && m.duoGoalId === goalId));
  state.duoGoals = state.duoGoals.filter(x => x.id !== goalId);
  state.duoContributions = state.duoContributions.filter(c => c.goalId !== goalId);
  if (computeNetSavings(state.movements.filter(matchesCurrentPeriod)) <= 0 && state.monthlyChallengeProgress) {
    state.monthlyChallengeProgress.payFirst = 0;
  }
  closeModal();
  saveState(true);
}

function confirmDeleteGoalWithRefund(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const savedAmt = Math.max(0, state.duoContributions.filter(c => c.goalId === g.id).reduce((s, c) => s + (Number(c.amount) || 0), 0));
  const accId = document.getElementById("returnGoalAcc")?.value || "";
  if (accId && savedAmt > 0) {
    applyAccountDelta(accId, savedAmt);
    state.movements.unshift({
      id: uid("mov"),
      type: "transfer",
      title: `${tx("withdrawal_history_prefix")} · ${g.icon || "🎯"} ${g.title}`,
      amount: savedAmt,
      actualDeducted: savedAmt,
      year: state.year,
      month: state.selectedMonth,
      period: state.periodFrequency === "monthly" ? "q1" : state.period,
      day: new Date().getDate(),
      accountId: "",
      toAccountId: accId,
      categoryId: "",
      isNeutralWithdrawal: true
    });
  }
  state.movements = (state.movements || []).filter(m => !(m && m.type === "saving" && m.duoGoalId === goalId));
  state.duoGoals = state.duoGoals.filter(x => x.id !== goalId);
  state.duoContributions = state.duoContributions.filter(c => c.goalId !== goalId);
  if (computeNetSavings(state.movements.filter(matchesCurrentPeriod)) <= 0 && state.monthlyChallengeProgress) {
    state.monthlyChallengeProgress.payFirst = 0;
  }
  closeModal();
  saveState(true);
}

function purgeOrphanGoalSavings() {
  if (!Array.isArray(state.movements) || !state.movements.length) return false;
  const goalIds = new Set((state.duoGoals || []).map(g => g && g.id).filter(Boolean));
  const contribIds = new Set((state.duoContributions || []).map(c => c && c.id).filter(Boolean));
  const pocketIds = new Set((state.savingsPockets || []).map(p => p && p.id).filter(Boolean));
  const before = state.movements.length;
  state.movements = state.movements.filter((m) => {
    if (!m || m.type !== "saving") return true;
    if (m.duoContributionId && !contribIds.has(m.duoContributionId)) return false;
    if (m.duoGoalId && !goalIds.has(m.duoGoalId)) return false;
    if (m.pocketId && !pocketIds.has(m.pocketId)) return false;
    return true;
  });
  if (state.movements.length !== before) {
    if (computeNetSavings(state.movements.filter(matchesCurrentPeriod)) <= 0 && state.monthlyChallengeProgress) {
      state.monthlyChallengeProgress.payFirst = 0;
    }
    return true;
  }
  return false;
}

let contribNoteManuallyEdited = false;

function getDuoSuggestedMessage(pct) {
  if (pct >= 100) return tx("duo_chip_4");
  if (pct >= 75) return state.language === "en" ? "🔥 75% done, almost there!" : (state.language === "pt" ? "🔥 Já passamos de 75%, falta pouco!" : (state.language === "ja" ? "🔥 75%達成、あと少し！" : "🔥 ¡Ya llevamos el 75%, falta muy poco!"));
  if (pct >= 50) return state.language === "en" ? "Halfway there! 🎯" : (state.language === "pt" ? "Já chegamos na metade! 🎯" : (state.language === "ja" ? "半分まで来たよ！🎯" : "¡Ya vamos por la mitad! 🎯"));
  if (pct >= 25) return tx("duo_chip_2");
  return "";
}

function updateDuoContribSuggestion(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const target = Math.max(0, Number(g.target) || 0);
  const currentSaved = Math.max(0, state.duoContributions.filter(c => c.goalId === g.id).reduce((s, c) => s + (Number(c.amount) || 0), 0));
  const amt = parseRawNumberInput(document.getElementById("contribAmt")?.value || "") || 0;
  const hintEl = document.getElementById("contribNoteHint");
  const noteEl = document.getElementById("contribNote");
  if (target <= 0 || amt <= 0) {
    if (hintEl) hintEl.textContent = tx("duo_msg_hint");
    return;
  }
  const prevPct = Math.min(100, Math.round((currentSaved / target) * 100));
  const nextPct = Math.min(100, Math.round(((currentSaved + amt) / target) * 100));
  const suggested = getDuoSuggestedMessage(nextPct);
  if (suggested && nextPct >= 25 && !contribNoteManuallyEdited && noteEl) {
    noteEl.value = suggested;
  }
  if (hintEl) {
    hintEl.textContent = (suggested && nextPct >= 25)
      ? tx("duo_msg_suggested").replace("{pct}", String(nextPct))
      : tx("duo_msg_hint");
  }
  const pillEl = document.getElementById("contribProgressPill");
  if (pillEl) pillEl.textContent = `${prevPct}% → ${nextPct}%`;
}

function pickDuoNoteChip(btn) {
  const noteEl = document.getElementById("contribNote");
  if (noteEl && btn) {
    noteEl.value = btn.textContent || "";
    contribNoteManuallyEdited = true;
  }
}

function openContributeModal(goalId, presetAmount = 0) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const fundedAccounts = getFundedSourceAccounts(false);
  if (!fundedAccounts.length) {
    openFundingRequiredModal(`${g.icon || "🎯"} ${g.title}`);
    return;
  }
  contribNoteManuallyEdited = false;
  const defaultAmt = presetAmount > 0 ? presetAmount : (Number(g.quickAmount) || "");
  const preferredSrc = findPreferredPayrollSourceAccount(Number(defaultAmt) || 0);
  const accOptions = fundedAccounts.map((a) => `
    <option value="${escapeHtml(a.id)}" ${preferredSrc && preferredSrc.id === a.id ? "selected" : ""}>${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>
  `).join("");
  const destOptions = buildSavingsDestAccountOptions(preferredSrc ? preferredSrc.id : "", true);
  const accSelectHtml = state.accounts.length
    ? (fundedAccounts.length
      ? `
        <label class="row-sub">${escapeHtml(tx("purpose_from_acc_lbl"))}</label>
        <select id="contribAcc" class="select" onchange="refreshSavingsDestOptions('contribAcc','contribDestAcc',true)">${accOptions}</select>
        <label class="row-sub">${escapeHtml(tx("purpose_to_acc_lbl"))}</label>
        ${renderSavingsDestPicker("contribDestAcc", "contribAcc", true, preferredSrc ? preferredSrc.id : "")}
      `
      : `<div class="row-sub" style="color:var(--red);">${escapeHtml(tx("no_funded_accounts_msg"))}</div>`)
    : "";

  const currentSaved = Math.max(0, state.duoContributions.filter(c => c.goalId === g.id).reduce((s, c) => s + (Number(c.amount) || 0), 0));
  const curPct = (Number(g.target) || 0) > 0 ? Math.min(100, Math.round((currentSaved / Number(g.target)) * 100)) : 0;

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(g.icon || "🎯")} ${escapeHtml(g.title)}</span>
      <div style="display:flex; align-items:center; gap:8px;">
        ${(Number(g.target) || 0) > 0 ? `<span id="contribProgressPill" class="sec-meta">${curPct}%</span>` : ""}
        <button class="icon-btn" onclick="closeModal()">✕</button>
      </div>
    </div>
    <div class="field-group">
      <input id="contribAmt" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${t("contrib_amt_ph")}" value="${defaultAmt}" oninput="updateDuoContribSuggestion('${escapeHtml(g.id)}')" />
      ${accSelectHtml}
      <label class="row-sub">${escapeHtml(tx("duo_msg_label"))}</label>
      <input id="contribNote" class="input" type="text" maxlength="90" placeholder="${escapeHtml(tx("duo_goal_note_ph"))}" oninput="contribNoteManuallyEdited=true" />
      <div id="contribNoteHint" class="sec-meta">${escapeHtml(tx("duo_msg_hint"))}</div>
      <div class="chips-wrap" style="margin-top:0;">
        <button type="button" class="chip" onclick="pickDuoNoteChip(this)">${escapeHtml(tx("duo_chip_1"))}</button>
        <button type="button" class="chip" onclick="pickDuoNoteChip(this)">${escapeHtml(tx("duo_chip_2"))}</button>
        <button type="button" class="chip" onclick="pickDuoNoteChip(this)">${escapeHtml(tx("duo_chip_3"))}</button>
        <button type="button" class="chip" onclick="pickDuoNoteChip(this)">${escapeHtml(tx("duo_chip_4"))}</button>
      </div>
      <div id="contribErr" class="row-sub hidden" style="color:var(--red);"></div>
      <button type="button" class="btn-dark" ${state.accounts.length && !fundedAccounts.length ? "disabled" : ""} onclick="saveContribution('${escapeHtml(g.id)}')">${t("save_btn")}</button>
    </div>
  `);
  if (defaultAmt) updateDuoContribSuggestion(g.id);
}

function saveContribution(goalId) {
  const amount = parseRawNumberInput(document.getElementById("contribAmt").value);
  const note = (document.getElementById("contribNote")?.value || "").trim();
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!amount || amount <= 0 || !g) return;

  const accSel = document.getElementById("contribAcc");
  const primaryAcc = accSel ? accSel.value : "";
  const srcAcc = primaryAcc ? state.accounts.find(a => a.id === primaryAcc) : null;
  if (srcAcc && amount > (Number(srcAcc.balance) || 0)) {
    const errEl = document.getElementById("contribErr");
    const msg = tx("insufficient_balance_err").replace("{acc}", srcAcc.name).replace("{bal}", formatMoney(srcAcc.balance));
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.remove("hidden");
    } else {
      showQuickToast(msg);
    }
    return;
  }

  const destSel = document.getElementById("contribDestAcc");
  const rawDestId = destSel ? destSel.value : "";
  if (rawDestId && rawDestId !== "__create_savings__" && primaryAcc && rawDestId === primaryAcc) {
    const errEl = document.getElementById("contribErr");
    const msg = tx("same_account_err");
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.remove("hidden");
    } else {
      showQuickToast(msg);
    }
    return;
  }
  const toAccountId = (rawDestId && rawDestId !== "__create_savings__" && rawDestId !== primaryAcc) ? rawDestId : "";
  const destAcc = toAccountId ? state.accounts.find(a => a.id === toAccountId) : null;

  // Idea 5: Check if this contribution crosses a 25/50/75/100% milestone
  const target = Math.max(0, Number(g.target) || 0);
  const beforeSaved = Math.max(0, state.duoContributions.filter(c => c.goalId === g.id).reduce((s, c) => s + (Number(c.amount) || 0), 0));
  const afterSaved = beforeSaved + amount;
  let milestonePct = 0;
  if (target > 0) {
    const prevPct = Math.floor((beforeSaved / target) * 100);
    const nextPct = Math.floor((afterSaved / target) * 100);
    for (const m of [100, 75, 50, 25]) {
      if (prevPct < m && nextPct >= m) {
        milestonePct = m;
        break;
      }
    }
  }

  const contribId = uid("cnt");
  const day = new Date().getDate();
  const authorName = (state.userName || "").trim() || tx("author_me");
  const routeLabel = srcAcc && destAcc ? `${srcAcc.name} → ${destAcc.name}` : (srcAcc ? srcAcc.name : "");

  state.duoContributions.unshift({
    id: contribId,
    goalId,
    goalTitle: g.title,
    amount,
    author: authorName,
    note,
    routeLabel,
    milestonePct,
    milestoneTotal: afterSaved,
    milestoneTarget: target,
    reactions: [],
    updatedAt: Date.now(),
    month: state.selectedMonth,
    dateLabel: `${day} ${t("months")[state.selectedMonth].slice(0, 3).toLowerCase()}`
  });

  // Idea 4: Store partner alert metadata in Duo state so partner's device shows a personalized notification
  state.duoLastPartnerEvent = {
    id: contribId,
    type: "contrib",
    author: authorName,
    goalTitle: g.title,
    amount,
    note,
    ts: Date.now()
  };

  const actualDeducted = srcAcc ? deductFromAccountSafe(srcAcc.id, amount).actualDeducted : amount;
  if (destAcc) {
    applyAccountDelta(destAcc.id, actualDeducted);
    state.lastSavingsDestAccountId = destAcc.id;
  }

  const savCat = state.categories.find(c => c.bucket === "ahorros");
  const newMov = {
    id: uid("mov"),
    type: "saving",
    title: `${g.icon || "🎯"} ${g.title}`,
    amount,
    actualDeducted,
    year: state.year,
    month: state.selectedMonth,
    period: state.periodFrequency === "monthly" ? "q1" : state.period,
    day,
    accountId: primaryAcc,
    toAccountId: destAcc ? destAcc.id : "",
    categoryId: savCat ? savCat.id : "",
    duoGoalId: goalId,
    duoContributionId: contribId
  };
  state.movements.unshift(newMov);
  closeModal();
  saveState(true);
  if (typeof showInAppBudgetFeedback === "function") {
    showInAppBudgetFeedback(newMov, () => deleteMovement(newMov.id));
  }
}

function openDuoWithdrawModal(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const saved = Math.max(0, state.duoContributions.filter(c => c.goalId === g.id).reduce((s, c) => s + (Number(c.amount) || 0), 0));
  const fundedSavings = (state.accounts || []).filter(a => isSavingsAccount(a) && (Number(a.balance) || 0) > 0);
  const linkedGoalMov = (state.movements || []).find(m => m && m.duoGoalId === g.id && m.toAccountId);
  const preferredFromId = (linkedGoalMov && fundedSavings.some(a => a.id === linkedGoalMov.toAccountId))
    ? linkedGoalMov.toAccountId
    : (fundedSavings.find(a => String(a.type || "").toLowerCase().includes("dúo") || String(a.type || "").toLowerCase().includes("duo")) || fundedSavings[0])?.id || "";
  const fromSavOpts = fundedSavings.length
    ? fundedSavings.map(a => `<option value="${escapeHtml(a.id)}" ${a.id === preferredFromId ? "selected" : ""}>🐷 ${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`).join("") +
      `<option value="">${escapeHtml(tx("duo_withdraw_no_source"))}</option>`
    : `<option value="">${escapeHtml(tx("duo_withdraw_no_source"))}</option>`;

  const opAccs = (state.accounts || []).filter(a => !isSavingsAccount(a));
  const destPool = opAccs.length ? opAccs : (state.accounts || []);
  const accOptions = destPool.map((a) => `
    <option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>
  `).join("");
  const fromSelectHtml = fundedSavings.length
    ? `
      <label class="row-sub">${escapeHtml(tx("duo_withdraw_from_lbl"))}</label>
      <select id="duoWithdrawFromAcc" class="select">${fromSavOpts}</select>
    `
    : `<input type="hidden" id="duoWithdrawFromAcc" value="" />`;
  const accSelectHtml = destPool.length
    ? `
      <label class="row-sub">${escapeHtml(tx("purpose_to_acc_lbl"))}</label>
      <select id="duoWithdrawAcc" class="select">${accOptions}</select>
    `
    : "";
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(g.icon || "🎯")} ${escapeHtml(tx("duo_goal_withdraw_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="row-sub">${escapeHtml(g.title)} · <strong>${formatMoney(saved)}</strong></div>
      <input id="duoWithdrawAmt" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("pockets_amount_lbl"))}" />
      ${fromSelectHtml}
      ${accSelectHtml}
      <input id="duoWithdrawNote" class="input" type="text" maxlength="90" placeholder="${escapeHtml(tx("duo_withdraw_note_ph"))}" />
      <div id="duoWithdrawErr" class="row-sub hidden" style="color:var(--red);"></div>
      <button type="button" class="btn-dark" onclick="confirmDuoWithdraw('${g.id}')">${t("save_btn")}</button>
    </div>
  `);
}

function confirmDuoWithdraw(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const amount = parseRawNumberInput(document.getElementById("duoWithdrawAmt")?.value || "");
  if (!amount || amount <= 0) return;
  const saved = Math.max(0, state.duoContributions.filter(c => c.goalId === g.id).reduce((s, c) => s + (Number(c.amount) || 0), 0));
  if (amount > saved) {
    const errEl = document.getElementById("duoWithdrawErr");
    if (errEl) {
      errEl.textContent = tx("duo_goal_withdraw_err");
      errEl.classList.remove("hidden");
    }
    return;
  }
  const fromAccId = document.getElementById("duoWithdrawFromAcc")?.value || "";
  const accSel = document.getElementById("duoWithdrawAcc");
  const accId = accSel ? accSel.value : (state.accounts[0] ? state.accounts[0].id : "");
  if (fromAccId && accId && fromAccId === accId) {
    const errEl = document.getElementById("duoWithdrawErr");
    if (errEl) {
      errEl.textContent = tx("same_account_err");
      errEl.classList.remove("hidden");
    }
    return;
  }
  const note = (document.getElementById("duoWithdrawNote")?.value || "").trim();
  const day = new Date().getDate();
  const authorName = (state.userName || "").trim() || tx("author_me");
  const contribId = uid("cnt");
  state.duoContributions.unshift({
    id: contribId,
    goalId,
    goalTitle: g.title,
    amount: -amount,
    isWithdraw: true,
    author: authorName,
    note,
    reactions: [],
    updatedAt: Date.now(),
    month: state.selectedMonth,
    dateLabel: `${day} ${t("months")[state.selectedMonth].slice(0, 3).toLowerCase()}`
  });
  let actualMoved = amount;
  if (fromAccId) {
    actualMoved = deductFromAccountSafe(fromAccId, amount).actualDeducted;
  }
  if (accId) applyAccountDelta(accId, fromAccId ? actualMoved : amount);
  // Correction F: record neutral withdrawal in history
  state.movements.unshift({
    id: uid("mov"),
    type: "transfer",
    title: `${tx("withdrawal_history_prefix")} · ${g.icon || "🎯"} ${g.title}`,
    amount,
    actualDeducted: fromAccId ? actualMoved : amount,
    year: state.year,
    month: state.selectedMonth,
    period: state.periodFrequency === "monthly" ? "q1" : state.period,
    day,
    accountId: fromAccId,
    toAccountId: accId,
    categoryId: "",
    duoGoalId: goalId,
    duoContributionId: contribId,
    isNeutralWithdrawal: true
  });
  closeModal();
  saveState(true);
  showQuickToast(tx("duo_goal_withdraw_toast").replace("{name}", g.title));
}

function toggleDuoContributionReaction(contribId, emoji, e) {
  if (e) e.stopPropagation();
  const item = state.duoContributions.find(c => c.id === contribId);
  if (!item) return;
  if (!Array.isArray(item.reactions)) item.reactions = [];
  if (item.reactions.includes(emoji)) {
    item.reactions = item.reactions.filter(r => r !== emoji);
  } else {
    item.reactions.push(emoji);
  }
  item.updatedAt = Date.now();
  saveState(true);
}

function deleteDuoContribution(contribId, e) {
  if (e) e.stopPropagation();
  // Point 6: If a linked movement exists, delete via deleteMovement so account balances & challenge revert completely
  const linkedMov = (state.movements || []).find(m => m && m.duoContributionId === contribId);
  if (linkedMov) {
    deleteMovement(linkedMov.id);
    return;
  }
  state.duoContributions = state.duoContributions.filter(c => c.id !== contribId);
  saveState(true);
}

/* --- v3.6.0: Duo Goal "En uso" Mode (Only for 100% reached Duo goals) --- */
function getDuoGoalUsageStats(g) {
  const contribs = (state.duoContributions || []).filter(c => c.goalId === g.id);
  const saved = Math.max(0, contribs.reduce((s, c) => s + (Number(c.amount) || 0), 0));
  const budgetTotal = Number(g.usageBudgetTotal) > 0 ? Number(g.usageBudgetTotal) : saved;
  const expenses = Array.isArray(g.usageExpenses) ? g.usageExpenses : [];
  const spent = expenses.reduce((s, x) => s + Math.max(0, Number(x.amount) || 0), 0);
  const movedToPersonal = Math.max(0, Number(g.usageMovedToPersonal) || 0);
  const remaining = Math.max(0, budgetTotal - spent - movedToPersonal);
  const meName = (state.userName || "").trim() || tx("author_me");
  const meKey = meName.toLowerCase();
  let myPaid = 0;
  let partnerPaid = 0;
  let partnerName = tx("duo_goal_partner_lbl");
  expenses.forEach((x) => {
    const a = Math.max(0, Number(x.amount) || 0);
    if (x.payerKey === "partner" || (x.payer && x.payer.toLowerCase() !== meKey && x.payer.toLowerCase() !== tx("author_me").toLowerCase() && x.payer.toLowerCase() !== tx("duo_use_exp_me").toLowerCase())) {
      partnerPaid += a;
      if (x.payer && x.payer !== tx("duo_use_exp_partner")) partnerName = x.payer;
    } else {
      myPaid += a;
    }
  });
  return { saved, budgetTotal, expenses, spent, movedToPersonal, remaining, myPaid, partnerPaid, meName, partnerName };
}

function computeDuoGoalEffectiveBalance(g) {
  if (!g) return 0;
  const stats = getDuoGoalUsageStats(g);
  if (g.usageMode === "in_use" || g.usageMode === "closed" || g.completed) {
    return stats.remaining;
  }
  return stats.saved;
}

function openDuoStartUsageModal(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const stats = getDuoGoalUsageStats(g);
  const target = Math.max(0, Number(g.target) || 0);
  const earlyNote = target > 0 && stats.saved < target
    ? `<div class="security-pill info" style="font-size:12px;">${escapeHtml(tx("use_goal_early_note").replace("{saved}", formatMoney(stats.saved)).replace("{target}", formatMoney(target)))}</div>`
    : "";
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(g.icon || "🎯")} ${escapeHtml(tx("duo_use_modal_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="row-sub">${escapeHtml(g.title)} · <strong>${formatMoney(stats.saved)}</strong></div>
      ${earlyNote}
      <div class="row-sub" style="line-height:1.45;">${escapeHtml(tx("duo_use_modal_sub"))}</div>
      <label class="field-label">${escapeHtml(tx("duo_use_days_lbl"))}</label>
      <input id="duoUseDaysInput" class="input" type="number" min="0" max="365" placeholder="${escapeHtml(tx("duo_use_days_ph"))}" value="${g.usageDays ? Number(g.usageDays) : ""}" />
      <button type="button" class="btn-dark" onclick="confirmDuoStartUsage('${escapeHtml(g.id)}')">${escapeHtml(tx("duo_use_start_btn"))}</button>
    </div>
  `);
}

function confirmDuoStartUsage(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const stats = getDuoGoalUsageStats(g);
  const days = Math.max(0, Math.min(365, parseInt(document.getElementById("duoUseDaysInput")?.value || "0", 10) || 0));
  g.usageMode = "in_use";
  g.usageBudgetTotal = stats.saved;
  g.usageDays = days;
  if (!Array.isArray(g.usageExpenses)) g.usageExpenses = [];
  if (!Number.isFinite(Number(g.usageMovedToPersonal))) g.usageMovedToPersonal = 0;
  g.updatedAt = Date.now();
  closeModal();
  saveState(true);
}

function openDuoGoalExpenseModal(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const stats = getDuoGoalUsageStats(g);
  const fundedAccs = (state.accounts || []).filter(a => (Number(a.balance) || 0) > 0);
  const linkedGoalMov = (state.movements || []).find(m => m && m.duoGoalId === g.id && m.toAccountId);
  const preferredAccId = (linkedGoalMov && fundedAccs.some(a => a.id === linkedGoalMov.toAccountId))
    ? linkedGoalMov.toAccountId
    : ((fundedAccs.find(a => isSavingsAccount(a) && (String(a.type || "").toLowerCase().includes("dúo") || String(a.type || "").toLowerCase().includes("duo"))) || fundedAccs[0])?.id || "");
  const accOpts = fundedAccs.map(a =>
    `<option value="${escapeHtml(a.id)}" ${a.id === preferredAccId ? "selected" : ""}>${isSavingsAccount(a) ? "🐷 " : ""}${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`
  ).join("") + `<option value="">${escapeHtml(tx("duo_use_exp_partner_acc"))}</option>`;
  const rubros = Array.isArray(g.usageRubros) ? g.usageRubros : [];
  const rubroSelectHtml = rubros.length
    ? `
      <label class="field-label">${escapeHtml(tx("sp_rubro_select_lbl"))}</label>
      <select id="duoGoalExpRubro" class="select">
        <option value="">${escapeHtml(tx("sp_rubro_none"))}</option>
        ${rubros.map(r => `<option value="${escapeHtml(r.id)}">${escapeHtml(r.name)} (${formatMoney(r.budget)})</option>`).join("")}
      </select>
    `
    : "";

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(g.icon || "🎯")} ${escapeHtml(tx("duo_use_exp_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:12.5px;">
        <span class="row-sub">${escapeHtml(g.title)}</span>
        <strong style="color:var(--green);">${escapeHtml(tx("duo_use_avail_lbl"))}: ${formatMoney(stats.remaining)}</strong>
      </div>
      <input id="duoGoalExpConcept" class="input" type="text" maxlength="80" placeholder="${escapeHtml(tx("duo_use_exp_concept_ph"))}" />
      <input id="duoGoalExpAmt" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("pockets_amount_lbl"))}" oninput="syncDuoGoalExpensePreview('${escapeHtml(g.id)}')" />
      ${rubroSelectHtml}
      <div class="row-2">
        <div>
          <label class="field-label">${escapeHtml(tx("duo_use_exp_who_lbl"))}</label>
          <select id="duoGoalExpWho" class="select" onchange="onDuoGoalExpWhoChange(this.value)">
            <option value="me">${escapeHtml(stats.meName)} (${escapeHtml(tx("duo_use_exp_me"))})</option>
            <option value="partner">${escapeHtml(tx("duo_use_exp_partner"))}</option>
          </select>
        </div>
        <div>
          <label class="field-label">${escapeHtml(tx("duo_use_exp_acc_lbl"))}</label>
          <select id="duoGoalExpAcc" class="select">${accOpts}</select>
        </div>
      </div>
      <div id="duoGoalExpNotice" class="security-pill ok" style="font-size:12px;">${escapeHtml(tx("duo_use_exp_covered_note"))}</div>
      <div id="duoGoalExpErr" class="row-sub hidden" style="color:var(--red);"></div>
      <button type="button" class="btn-dark" onclick="confirmDuoGoalExpense('${escapeHtml(g.id)}')">${t("save_btn")}</button>
    </div>
  `);
}

function onDuoGoalExpWhoChange(val) {
  const accEl = document.getElementById("duoGoalExpAcc");
  if (!accEl) return;
  if (val === "partner") {
    accEl.value = "";
  } else if (!accEl.value && accEl.options.length > 1) {
    accEl.selectedIndex = 0;
  }
}

function syncDuoGoalExpensePreview(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  const notice = document.getElementById("duoGoalExpNotice");
  if (!g || !notice) return;
  const stats = getDuoGoalUsageStats(g);
  const amt = parseRawNumberInput(document.getElementById("duoGoalExpAmt")?.value || "");
  if (amt > stats.remaining) {
    const extra = amt - stats.remaining;
    notice.className = "security-pill warn";
    notice.textContent = tx("duo_use_exp_excess_note").replace("{extra}", formatMoney(extra));
  } else {
    notice.className = "security-pill ok";
    notice.textContent = tx("duo_use_exp_covered_note");
  }
}

function confirmDuoGoalExpense(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const concept = (document.getElementById("duoGoalExpConcept")?.value || "").trim() || g.title;
  const amt = parseRawNumberInput(document.getElementById("duoGoalExpAmt")?.value || "");
  if (!amt || amt <= 0) return;

  const whoKey = document.getElementById("duoGoalExpWho")?.value || "me";
  const accId = document.getElementById("duoGoalExpAcc")?.value || "";
  const rubroId = document.getElementById("duoGoalExpRubro")?.value || "";
  const rubroObj = rubroId && Array.isArray(g.usageRubros) ? g.usageRubros.find(r => r.id === rubroId) : null;
  const errEl = document.getElementById("duoGoalExpErr");

  if (accId) {
    const acc = (state.accounts || []).find(a => a.id === accId);
    const avail = Number(acc && acc.balance) || 0;
    if (acc && amt > avail) {
      if (errEl) {
        errEl.textContent = tx("insufficient_balance_err").replace("{acc}", acc.name).replace("{bal}", formatMoney(avail));
        errEl.classList.remove("hidden");
      }
      return;
    }
  }

  const stats = getDuoGoalUsageStats(g);
  const coveredAmt = Math.min(amt, stats.remaining);
  const excessAmt = Math.max(0, amt - stats.remaining);
  const expId = uid("dexp");
  const now = new Date();
  const day = now.getDate();
  const dateLabel = `${day} ${t("months")[state.selectedMonth].slice(0, 3).toLowerCase()}`;
  const accObj = accId ? (state.accounts || []).find(a => a.id === accId) : null;
  const payerName = whoKey === "partner" ? tx("duo_use_exp_partner") : stats.meName;

  if (!Array.isArray(g.usageExpenses)) g.usageExpenses = [];
  g.usageExpenses.unshift({
    id: expId,
    title: concept,
    amount: amt,
    coveredAmt,
    excessAmt,
    rubroId: rubroObj ? rubroObj.id : "",
    rubroName: rubroObj ? rubroObj.name : "",
    payerKey: whoKey,
    payer: payerName,
    accountId: accId,
    accountName: accObj ? accObj.name : "",
    dateLabel,
    createdAt: Date.now()
  });
  g.updatedAt = Date.now();

  if (accId) {
    if (coveredAmt > 0) {
      applyAccountDelta(accId, -coveredAmt);
      state.movements.unshift({
        id: uid("mov"),
        type: "transfer",
        title: `${g.icon || "🎯"} ${g.title} · ${concept}`,
        amount: coveredAmt,
        actualDeducted: coveredAmt,
        year: state.year,
        month: state.selectedMonth,
        period: state.periodFrequency === "monthly" ? "q1" : state.period,
        day,
        accountId: accId,
        toAccountId: "",
        categoryId: "",
        duoGoalId: g.id,
        duoGoalExpenseId: expId,
        isDuoGoalExpense: true
      });
    }
    if (excessAmt > 0) {
      applyAccountDelta(accId, -excessAmt);
      state.movements.unshift({
        id: uid("mov"),
        type: "expense",
        title: `${g.icon || "🎯"} ${concept} (${tx("duo_use_extra_tag")})`,
        amount: excessAmt,
        actualDeducted: excessAmt,
        year: state.year,
        month: state.selectedMonth,
        period: state.periodFrequency === "monthly" ? "q1" : state.period,
        day,
        accountId: accId,
        categoryId: "",
        duoGoalId: g.id,
        duoGoalExpenseId: expId
      });
    }
  }

  closeModal();
  saveState(true);
  showQuickToast(tx("duo_use_exp_saved_toast").replace("{name}", g.title));
}

function deleteDuoGoalExpense(goalId, expId, e) {
  if (e) e.stopPropagation();
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g || !Array.isArray(g.usageExpenses)) return;
  g.usageExpenses = g.usageExpenses.filter(x => x.id !== expId);
  g.updatedAt = Date.now();
  const linked = (state.movements || []).filter(m => m && m.duoGoalExpenseId === expId);
  linked.forEach((m) => {
    const refund = Number(m.actualDeducted) || Number(m.amount) || 0;
    if (m.accountId && refund > 0) applyAccountDelta(m.accountId, refund);
  });
  state.movements = (state.movements || []).filter(m => !m || m.duoGoalExpenseId !== expId);
  saveState(true);
  showQuickToast(tx("duo_use_exp_deleted_toast"));
}

function openDuoGoalToPersonalModal(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const stats = getDuoGoalUsageStats(g);
  const fundedSavings = (state.accounts || []).filter(a => isSavingsAccount(a) && (Number(a.balance) || 0) > 0);
  const linkedGoalMov = (state.movements || []).find(m => m && m.duoGoalId === g.id && m.toAccountId);
  const preferredFromId = (linkedGoalMov && fundedSavings.some(a => a.id === linkedGoalMov.toAccountId))
    ? linkedGoalMov.toAccountId
    : ((fundedSavings.find(a => String(a.type || "").toLowerCase().includes("dúo") || String(a.type || "").toLowerCase().includes("duo")) || fundedSavings[0])?.id || "");
  const fromSavOpts = fundedSavings.map(a =>
    `<option value="${escapeHtml(a.id)}" ${a.id === preferredFromId ? "selected" : ""}>🐷 ${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`
  ).join("") + `<option value="">${escapeHtml(tx("duo_withdraw_no_source"))}</option>`;

  const opAccs = (state.accounts || []).filter(a => !isSavingsAccount(a));
  const destPool = opAccs.length ? opAccs : (state.accounts || []);
  const destOpts = destPool.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`).join("");

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">↩️ ${escapeHtml(tx("duo_use_personal_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="row-sub">${escapeHtml(g.icon || "🎯")} ${escapeHtml(g.title)} · <strong>${formatMoney(stats.remaining)}</strong></div>
      <label class="field-label">${escapeHtml(tx("duo_use_personal_amt_lbl"))}</label>
      <input id="duoToPersonalAmt" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("pockets_amount_lbl"))}" value="${stats.remaining > 0 ? stats.remaining : ""}" />
      <div style="display:flex; gap:8px;">
        <button type="button" class="btn-outline" style="flex:1; font-size:12px;" onclick="setDuoPersonalAmtRatio('${escapeHtml(g.id)}', 0.5)">${escapeHtml(tx("duo_use_personal_half"))}</button>
        <button type="button" class="btn-outline" style="flex:1; font-size:12px;" onclick="setDuoPersonalAmtRatio('${escapeHtml(g.id)}', 1)">${escapeHtml(tx("duo_use_personal_all"))}</button>
      </div>
      ${fundedSavings.length ? `
        <label class="field-label">${escapeHtml(tx("duo_withdraw_from_lbl"))}</label>
        <select id="duoToPersonalFromAcc" class="select">${fromSavOpts}</select>
      ` : `<input type="hidden" id="duoToPersonalFromAcc" value="" />`}
      ${destPool.length ? `
        <label class="field-label">${escapeHtml(tx("duo_use_personal_to_lbl"))}</label>
        <select id="duoToPersonalToAcc" class="select">${destOpts}</select>
      ` : ""}
      <div class="row-sub" style="font-size:12px; line-height:1.4;">${escapeHtml(tx("duo_use_personal_hint"))}</div>
      <div id="duoToPersonalErr" class="row-sub hidden" style="color:var(--red);"></div>
      <button type="button" class="btn-dark" onclick="confirmDuoGoalToPersonal('${escapeHtml(g.id)}')">${escapeHtml(tx("duo_use_personal_btn"))}</button>
    </div>
  `);
}

function setDuoPersonalAmtRatio(goalId, ratio) {
  const g = state.duoGoals.find(x => x.id === goalId);
  const inp = document.getElementById("duoToPersonalAmt");
  if (!g || !inp) return;
  const stats = getDuoGoalUsageStats(g);
  inp.value = String(Math.round(stats.remaining * ratio));
}

function confirmDuoGoalToPersonal(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const stats = getDuoGoalUsageStats(g);
  const amount = parseRawNumberInput(document.getElementById("duoToPersonalAmt")?.value || "");
  const errEl = document.getElementById("duoToPersonalErr");
  if (!amount || amount <= 0 || amount > stats.remaining) {
    if (errEl) {
      errEl.textContent = tx("duo_goal_withdraw_err");
      errEl.classList.remove("hidden");
    }
    return;
  }
  const fromAccId = document.getElementById("duoToPersonalFromAcc")?.value || "";
  const toAccId = document.getElementById("duoToPersonalToAcc")?.value || "";
  if (fromAccId && toAccId && fromAccId === toAccId) {
    if (errEl) {
      errEl.textContent = tx("same_account_err");
      errEl.classList.remove("hidden");
    }
    return;
  }

  g.usageMovedToPersonal = (Number(g.usageMovedToPersonal) || 0) + amount;
  g.updatedAt = Date.now();

  let actualMoved = amount;
  if (fromAccId) {
    actualMoved = deductFromAccountSafe(fromAccId, amount).actualDeducted;
  }
  if (toAccId) {
    applyAccountDelta(toAccId, fromAccId ? actualMoved : amount);
  }
  const day = new Date().getDate();
  state.movements.unshift({
    id: uid("mov"),
    type: "transfer",
    title: `${tx("withdrawal_history_prefix")} · ${g.icon || "🎯"} ${g.title}`,
    amount,
    actualDeducted: fromAccId ? actualMoved : amount,
    year: state.year,
    month: state.selectedMonth,
    period: state.periodFrequency === "monthly" ? "q1" : state.period,
    day,
    accountId: fromAccId,
    toAccountId: toAccId,
    categoryId: "",
    duoGoalId: g.id,
    isNeutralWithdrawal: true
  });

  closeModal();
  saveState(true);
  showQuickToast(tx("duo_use_personal_toast").replace("{amt}", formatMoney(amount)));
}

function openDuoGoalCloseModal(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  const stats = getDuoGoalUsageStats(g);
  const otherGoals = (state.duoGoals || []).filter(x => x.id !== g.id && !x.completed);
  const otherOpts = otherGoals.map(x => `<option value="${escapeHtml(x.id)}">${escapeHtml(x.icon || "🎯")} ${escapeHtml(x.title)}</option>`).join("");

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(g.icon || "🎯")} ${escapeHtml(tx("duo_use_close_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="card-box" style="padding:12px; margin:0;">
        <div style="font-size:14px; font-weight:700; color:var(--ink); margin-bottom:4px;">${escapeHtml(g.title)}</div>
        <div class="row-sub">${escapeHtml(tx("duo_use_close_summary").replace("{spent}", formatMoney(stats.spent)).replace("{n}", String(stats.expenses.length)))}</div>
        ${(stats.myPaid > 0 || stats.partnerPaid > 0) ? `
          <div class="row-sub" style="margin-top:4px;">${escapeHtml(stats.meName)}: <strong>${formatMoney(stats.myPaid)}</strong>${stats.partnerPaid > 0 ? ` · ${escapeHtml(stats.partnerName)}: <strong>${formatMoney(stats.partnerPaid)}</strong>` : ""}</div>
        ` : ""}
      </div>
      ${stats.remaining > 0 ? `
        <div class="security-pill info" style="font-size:12.5px;">${escapeHtml(tx("duo_use_close_leftover").replace("{rem}", formatMoney(stats.remaining)))}</div>
        <button type="button" class="btn-outline block" onclick="openDuoGoalToPersonalModal('${escapeHtml(g.id)}')">${escapeHtml(tx("duo_use_to_personal_btn"))}</button>
        ${otherGoals.length ? `
          <label class="field-label">${escapeHtml(tx("duo_use_move_other_lbl"))}</label>
          <select id="duoMoveOtherGoalSel" class="select">${otherOpts}</select>
          <button type="button" class="btn-outline block" onclick="moveDuoGoalRemainingToOther('${escapeHtml(g.id)}')">${escapeHtml(tx("duo_use_move_other_btn"))}</button>
        ` : ""}
      ` : ""}
      <button type="button" class="btn-dark" onclick="confirmDuoGoalClose('${escapeHtml(g.id)}')">${escapeHtml(tx("duo_use_finish_btn"))}</button>
    </div>
  `);
}

function moveDuoGoalRemainingToOther(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  const targetId = document.getElementById("duoMoveOtherGoalSel")?.value || "";
  const targetGoal = state.duoGoals.find(x => x.id === targetId);
  if (!g || !targetGoal) return;
  const stats = getDuoGoalUsageStats(g);
  if (stats.remaining <= 0) return;

  g.usageMovedToPersonal = (Number(g.usageMovedToPersonal) || 0) + stats.remaining;
  g.completed = true;
  g.usageMode = "closed";
  g.updatedAt = Date.now();

  const day = new Date().getDate();
  const authorName = (state.userName || "").trim() || tx("author_me");
  state.duoContributions.unshift({
    id: uid("cnt"),
    goalId: targetGoal.id,
    goalTitle: targetGoal.title,
    amount: stats.remaining,
    author: authorName,
    note: `${g.icon || "🎯"} ${g.title}`,
    reactions: [],
    updatedAt: Date.now(),
    month: state.selectedMonth,
    dateLabel: `${day} ${t("months")[state.selectedMonth].slice(0, 3).toLowerCase()}`
  });

  closeModal();
  saveState(true);
  showQuickToast(tx("duo_use_move_other_toast").replace("{name}", targetGoal.title));
}

function confirmDuoGoalClose(goalId) {
  const g = state.duoGoals.find(x => x.id === goalId);
  if (!g) return;
  g.completed = true;
  g.usageMode = "closed";
  g.updatedAt = Date.now();
  closeModal();
  saveState(true);
  showQuickToast(tx("duo_use_finished_toast"));
}

/* =========================================================================
   v3.8.0: Plan de gasto (Rubros) & Personal Pocket "En uso" Mode
   ========================================================================= */
function getUsageContainerItem(kind, itemId) {
  if (kind === "duo") return (state.duoGoals || []).find(x => x.id === itemId) || null;
  return (state.savingsPockets || []).find(x => x.id === itemId) || null;
}

function getPocketUsageStats(p) {
  const saved = Math.max(0, Number(p && p.saved) || 0);
  const budgetTotal = Number(p && p.usageBudgetTotal) > 0 ? Number(p.usageBudgetTotal) : saved;
  const expenses = Array.isArray(p && p.usageExpenses) ? p.usageExpenses : [];
  const spent = expenses.reduce((s, x) => s + Math.max(0, Number(x.amount) || 0), 0);
  const movedToPersonal = Math.max(0, Number(p && p.usageMovedToPersonal) || 0);
  const remaining = Math.max(0, budgetTotal - spent - movedToPersonal);
  return { saved, budgetTotal, expenses, spent, movedToPersonal, remaining };
}

function getSpendingPlanTemplates(budgetTotal) {
  const total = Math.max(0, Math.round(Number(budgetTotal) || 0));
  const split = (pcts, names) => names.map((name, idx) => ({
    id: uid("rub"),
    name,
    budget: total > 0 ? Math.round((total * pcts[idx]) / 100) : 0
  }));
  return {
    trip: split([40, 25, 25, 10], [tx("sp_tpl_lodging"), tx("sp_tpl_transport"), tx("sp_tpl_food"), tx("sp_tpl_extras")]),
    home: split([50, 30, 20], [tx("sp_tpl_materials"), tx("sp_tpl_labor"), tx("sp_tpl_decor")]),
    event: split([50, 25, 25], [tx("sp_tpl_venue_food"), tx("sp_tpl_music_photo"), tx("sp_tpl_details")])
  };
}

function renderSpendingPlanHtml(kind, item, stats) {
  const rubros = Array.isArray(item && item.usageRubros) ? item.usageRubros : [];
  const expenses = Array.isArray(stats && stats.expenses) ? stats.expenses : [];
  if (!rubros.length) {
    return `
      <button type="button" class="btn-outline block" style="font-size:12px; padding:7px 10px;" onclick="event.stopPropagation(); openSpendingPlanModal('${escapeHtml(kind)}', '${escapeHtml(item.id)}')">
        📋 ${escapeHtml(tx("sp_plan_cta"))}
      </button>
    `;
  }
  const rowsHtml = rubros.map((r) => {
    const rSpent = expenses.filter(ex => ex && ex.rubroId === r.id).reduce((s, ex) => s + (Number(ex.amount) || 0), 0);
    const rCap = Math.max(0, Number(r.budget) || 0);
    const rPct = rCap > 0 ? Math.min(100, Math.round((rSpent / rCap) * 100)) : (rSpent > 0 ? 100 : 0);
    const rOver = rCap > 0 && rSpent > rCap ? (rSpent - rCap) : 0;
    return `
      <div class="spending-plan-row">
        <div class="spending-plan-row-top">
          <span style="font-weight:600; color:var(--ink);">${escapeHtml(r.name)}</span>
          <span class="${rOver > 0 ? "rubro-over" : ""}" style="color:${rOver > 0 ? "var(--red)" : "var(--ink-soft)"};">
            ${formatMoney(rSpent)} / ${formatMoney(rCap)}${rOver > 0 ? ` · +${formatMoney(rOver)}` : ""}
          </span>
        </div>
        <div class="bar-track" style="height:5px;"><div class="bar-fill ${rOver > 0 ? "over" : "ok"}" style="width:${rPct}%"></div></div>
      </div>
    `;
  }).join("");
  return `
    <div class="spending-plan-box" onclick="event.stopPropagation()">
      <div class="spending-plan-head">
        <span>📋 ${escapeHtml(tx("sp_plan_title"))}</span>
        <button type="button" class="btn-outline" style="padding:2px 9px; font-size:11px;" onclick="openSpendingPlanModal('${escapeHtml(kind)}', '${escapeHtml(item.id)}')">${escapeHtml(tx("sp_plan_edit_btn"))}</button>
      </div>
      ${rowsHtml}
    </div>
  `;
}

let spendingPlanDraft = { kind: "duo", itemId: "", budgetTotal: 0, rubros: [] };

function openSpendingPlanModal(kind, itemId) {
  const item = getUsageContainerItem(kind, itemId);
  if (!item) return;
  const stats = kind === "duo" ? getDuoGoalUsageStats(item) : getPocketUsageStats(item);
  const existing = Array.isArray(item.usageRubros) && item.usageRubros.length
    ? item.usageRubros.map(r => ({ id: r.id || uid("rub"), name: r.name || "", budget: Number(r.budget) || 0 }))
    : [{ id: uid("rub"), name: "", budget: 0 }];
  spendingPlanDraft = { kind, itemId, budgetTotal: stats.budgetTotal, rubros: existing };
  renderSpendingPlanModalBody();
}

function renderSpendingPlanModalBody() {
  const d = spendingPlanDraft;
  const item = getUsageContainerItem(d.kind, d.itemId);
  if (!item) return;
  const title = item.title || item.name || "";
  const assigned = d.rubros.reduce((s, r) => s + Math.max(0, Number(r.budget) || 0), 0);
  const diff = d.budgetTotal - assigned;
  const rowsHtml = d.rubros.map((r, idx) => `
    <div class="spending-plan-item-edit">
      <input class="input" type="text" maxlength="40" placeholder="${escapeHtml(tx("sp_rubro_name_ph"))}" value="${escapeHtml(r.name)}" oninput="spendingPlanDraft.rubros[${idx}].name = this.value" />
      <input class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("pockets_amount_lbl"))}" value="${r.budget || ""}" oninput="spendingPlanDraft.rubros[${idx}].budget = Math.max(0, Math.round(parseRawNumberInput(this.value) || 0)); updateSpendingPlanSummaryLine()" />
      <button type="button" class="wish-del-btn" aria-label="Eliminar" onclick="removeSpendingPlanRow(${idx})">✕</button>
    </div>
  `).join("");

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">📋 ${escapeHtml(tx("sp_plan_title"))} · ${escapeHtml(title)}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="row-sub">${escapeHtml(tx("sp_plan_sub"))}</div>
      <div class="spending-plan-tpl-row">
        <button type="button" class="chip" onclick="applySpendingPlanTemplate('trip')">✈️ ${escapeHtml(tx("sp_tpl_trip"))}</button>
        <button type="button" class="chip" onclick="applySpendingPlanTemplate('home')">🏠 ${escapeHtml(tx("sp_tpl_home"))}</button>
        <button type="button" class="chip" onclick="applySpendingPlanTemplate('event')">🎉 ${escapeHtml(tx("sp_tpl_event"))}</button>
      </div>
      <div id="spSummaryLine" class="security-pill ${diff < 0 ? "warn" : "info"}" style="font-size:12px;">
        ${escapeHtml(tx("sp_assigned_lbl"))}: <strong>${formatMoney(assigned)}</strong> / ${formatMoney(d.budgetTotal)}
      </div>
      <div style="display:flex; flex-direction:column; gap:7px;">
        ${rowsHtml}
      </div>
      <button type="button" class="btn-outline block" onclick="addSpendingPlanRow()">+ ${escapeHtml(tx("sp_add_rubro_btn"))}</button>
      <button type="button" class="btn-dark" onclick="saveSpendingPlan()">${t("save_btn")}</button>
    </div>
  `);
}

function updateSpendingPlanSummaryLine() {
  const el = document.getElementById("spSummaryLine");
  if (!el) return;
  const assigned = spendingPlanDraft.rubros.reduce((s, r) => s + Math.max(0, Number(r.budget) || 0), 0);
  const diff = spendingPlanDraft.budgetTotal - assigned;
  el.className = `security-pill ${diff < 0 ? "warn" : "info"}`;
  el.innerHTML = `${escapeHtml(tx("sp_assigned_lbl"))}: <strong>${formatMoney(assigned)}</strong> / ${formatMoney(spendingPlanDraft.budgetTotal)}`;
}

function applySpendingPlanTemplate(tplKey) {
  const tpls = getSpendingPlanTemplates(spendingPlanDraft.budgetTotal);
  if (!tpls[tplKey]) return;
  spendingPlanDraft.rubros = tpls[tplKey];
  renderSpendingPlanModalBody();
}

function addSpendingPlanRow() {
  spendingPlanDraft.rubros.push({ id: uid("rub"), name: "", budget: 0 });
  renderSpendingPlanModalBody();
}

function removeSpendingPlanRow(idx) {
  spendingPlanDraft.rubros.splice(idx, 1);
  renderSpendingPlanModalBody();
}

function saveSpendingPlan() {
  const item = getUsageContainerItem(spendingPlanDraft.kind, spendingPlanDraft.itemId);
  if (!item) return;
  item.usageRubros = spendingPlanDraft.rubros
    .map(r => ({ id: r.id || uid("rub"), name: String(r.name || "").trim(), budget: Math.max(0, Math.round(Number(r.budget) || 0)) }))
    .filter(r => r.name.length > 0);
  item.updatedAt = Date.now();
  closeModal();
  saveState(spendingPlanDraft.kind === "duo");
  showQuickToast(tx("sp_saved_toast"));
}

/* --- Personal Savings Pocket "En uso" Mode (mirrors Duo Goal En uso) --- */
function openPocketStartUsageModal(pocketId) {
  const p = (state.savingsPockets || []).find(x => x.id === pocketId);
  if (!p) return;
  const saved = Math.max(0, Number(p.saved) || 0);
  const target = Math.max(0, Number(p.target) || 0);
  const earlyNote = target > 0 && saved < target
    ? `<div class="security-pill info" style="font-size:12px;">${escapeHtml(tx("use_goal_early_note").replace("{saved}", formatMoney(saved)).replace("{target}", formatMoney(target)))}</div>`
    : "";
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(p.icon || "🛡️")} ${escapeHtml(tx("duo_use_modal_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="row-sub">${escapeHtml(p.name)} · <strong>${formatMoney(saved)}</strong></div>
      ${earlyNote}
      <div class="row-sub" style="line-height:1.45;">${escapeHtml(tx("duo_use_modal_sub"))}</div>
      <label class="field-label">${escapeHtml(tx("duo_use_days_lbl"))}</label>
      <input id="pocketUseDaysInput" class="input" type="number" min="0" max="365" placeholder="${escapeHtml(tx("duo_use_days_ph"))}" value="${p.usageDays ? Number(p.usageDays) : ""}" />
      <button type="button" class="btn-dark" onclick="confirmPocketStartUsage('${escapeHtml(p.id)}')">${escapeHtml(tx("duo_use_start_btn"))}</button>
    </div>
  `);
}

function confirmPocketStartUsage(pocketId) {
  const p = (state.savingsPockets || []).find(x => x.id === pocketId);
  if (!p) return;
  const saved = Math.max(0, Number(p.saved) || 0);
  if (saved <= 0) return;
  const days = Math.max(0, Math.min(365, parseInt(document.getElementById("pocketUseDaysInput")?.value || "0", 10) || 0));
  p.usageMode = "in_use";
  p.usageBudgetTotal = saved;
  p.usageDays = days;
  if (!Array.isArray(p.usageExpenses)) p.usageExpenses = [];
  if (!Number.isFinite(Number(p.usageMovedToPersonal))) p.usageMovedToPersonal = 0;
  closeModal();
  saveState();
}

function openPocketUsageExpenseModal(pocketId) {
  const p = (state.savingsPockets || []).find(x => x.id === pocketId);
  if (!p) return;
  const stats = getPocketUsageStats(p);
  const fundedAccs = (state.accounts || []).filter(a => (Number(a.balance) || 0) > 0);
  const linkedMov = (state.movements || []).find(m => m && m.pocketId === p.id && m.toAccountId);
  const preferredAccId = (linkedMov && fundedAccs.some(a => a.id === linkedMov.toAccountId))
    ? linkedMov.toAccountId
    : ((fundedAccs.find(a => isSavingsAccount(a)) || fundedAccs[0])?.id || "");
  const accOpts = fundedAccs.map(a =>
    `<option value="${escapeHtml(a.id)}" ${a.id === preferredAccId ? "selected" : ""}>${isSavingsAccount(a) ? "🐷 " : ""}${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`
  ).join("");
  const rubros = Array.isArray(p.usageRubros) ? p.usageRubros : [];
  const rubroSelectHtml = rubros.length
    ? `
      <label class="field-label">${escapeHtml(tx("sp_rubro_select_lbl"))}</label>
      <select id="pocketUsageExpRubro" class="select">
        <option value="">${escapeHtml(tx("sp_rubro_none"))}</option>
        ${rubros.map(r => `<option value="${escapeHtml(r.id)}">${escapeHtml(r.name)} (${formatMoney(r.budget)})</option>`).join("")}
      </select>
    `
    : "";

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(p.icon || "🛡️")} ${escapeHtml(tx("duo_use_exp_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:12.5px;">
        <span class="row-sub">${escapeHtml(p.name)}</span>
        <strong style="color:var(--green);">${escapeHtml(tx("duo_use_avail_lbl"))}: ${formatMoney(stats.remaining)}</strong>
      </div>
      <input id="pocketUsageExpConcept" class="input" type="text" maxlength="80" placeholder="${escapeHtml(tx("duo_use_exp_concept_ph"))}" />
      <input id="pocketUsageExpAmt" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("pockets_amount_lbl"))}" oninput="syncPocketUsageExpensePreview('${escapeHtml(p.id)}')" />
      ${rubroSelectHtml}
      ${fundedAccs.length ? `
        <label class="field-label">${escapeHtml(tx("duo_use_exp_acc_lbl"))}</label>
        <select id="pocketUsageExpAcc" class="select">${accOpts}</select>
      ` : ""}
      <div id="pocketUsageExpNotice" class="security-pill ok" style="font-size:12px;">${escapeHtml(tx("duo_use_exp_covered_note"))}</div>
      <div id="pocketUsageExpErr" class="row-sub hidden" style="color:var(--red);"></div>
      <button type="button" class="btn-dark" onclick="confirmPocketUsageExpense('${escapeHtml(p.id)}')">${t("save_btn")}</button>
    </div>
  `);
}

function syncPocketUsageExpensePreview(pocketId) {
  const p = (state.savingsPockets || []).find(x => x.id === pocketId);
  const notice = document.getElementById("pocketUsageExpNotice");
  if (!p || !notice) return;
  const stats = getPocketUsageStats(p);
  const amt = parseRawNumberInput(document.getElementById("pocketUsageExpAmt")?.value || "");
  if (amt > stats.remaining) {
    const extra = amt - stats.remaining;
    notice.className = "security-pill warn";
    notice.textContent = tx("duo_use_exp_excess_note").replace("{extra}", formatMoney(extra));
  } else {
    notice.className = "security-pill ok";
    notice.textContent = tx("duo_use_exp_covered_note");
  }
}

function confirmPocketUsageExpense(pocketId) {
  const p = (state.savingsPockets || []).find(x => x.id === pocketId);
  if (!p) return;
  const concept = (document.getElementById("pocketUsageExpConcept")?.value || "").trim() || p.name;
  const amt = parseRawNumberInput(document.getElementById("pocketUsageExpAmt")?.value || "");
  if (!amt || amt <= 0) return;

  const accId = document.getElementById("pocketUsageExpAcc")?.value || "";
  const rubroId = document.getElementById("pocketUsageExpRubro")?.value || "";
  const rubroObj = rubroId && Array.isArray(p.usageRubros) ? p.usageRubros.find(r => r.id === rubroId) : null;
  const errEl = document.getElementById("pocketUsageExpErr");

  if (accId) {
    const acc = (state.accounts || []).find(a => a.id === accId);
    const avail = Number(acc && acc.balance) || 0;
    if (acc && amt > avail) {
      if (errEl) {
        errEl.textContent = tx("insufficient_balance_err").replace("{acc}", acc.name).replace("{bal}", formatMoney(avail));
        errEl.classList.remove("hidden");
      }
      return;
    }
  }

  const stats = getPocketUsageStats(p);
  const coveredAmt = Math.min(amt, stats.remaining);
  const excessAmt = Math.max(0, amt - stats.remaining);
  const expId = uid("pexp");
  const now = new Date();
  const day = now.getDate();
  const dateLabel = `${day} ${t("months")[state.selectedMonth].slice(0, 3).toLowerCase()}`;
  const accObj = accId ? (state.accounts || []).find(a => a.id === accId) : null;

  if (!Array.isArray(p.usageExpenses)) p.usageExpenses = [];
  p.usageExpenses.unshift({
    id: expId,
    title: concept,
    amount: amt,
    coveredAmt,
    excessAmt,
    rubroId: rubroObj ? rubroObj.id : "",
    rubroName: rubroObj ? rubroObj.name : "",
    accountId: accId,
    accountName: accObj ? accObj.name : "",
    dateLabel,
    createdAt: Date.now()
  });

  if (accId) {
    if (coveredAmt > 0) {
      applyAccountDelta(accId, -coveredAmt);
      state.movements.unshift({
        id: uid("mov"),
        type: "transfer",
        title: `${p.icon || "🛡️"} ${p.name} · ${concept}`,
        amount: coveredAmt,
        actualDeducted: coveredAmt,
        year: state.year,
        month: state.selectedMonth,
        period: state.periodFrequency === "monthly" ? "q1" : state.period,
        day,
        accountId: accId,
        toAccountId: "",
        categoryId: "",
        pocketId: p.id,
        pocketExpenseId: expId,
        isPocketUsageExpense: true
      });
    }
    if (excessAmt > 0) {
      applyAccountDelta(accId, -excessAmt);
      state.movements.unshift({
        id: uid("mov"),
        type: "expense",
        title: `${p.icon || "🛡️"} ${concept} (${tx("duo_use_extra_tag")})`,
        amount: excessAmt,
        actualDeducted: excessAmt,
        year: state.year,
        month: state.selectedMonth,
        period: state.periodFrequency === "monthly" ? "q1" : state.period,
        day,
        accountId: accId,
        categoryId: "",
        pocketId: p.id,
        pocketExpenseId: expId
      });
    }
  }

  closeModal();
  saveState();
  showQuickToast(tx("duo_use_exp_saved_toast").replace("{name}", p.name));
}

function deletePocketUsageExpense(pocketId, expId, e) {
  if (e) e.stopPropagation();
  const p = (state.savingsPockets || []).find(x => x.id === pocketId);
  if (!p || !Array.isArray(p.usageExpenses)) return;
  p.usageExpenses = p.usageExpenses.filter(x => x.id !== expId);
  const linked = (state.movements || []).filter(m => m && m.pocketExpenseId === expId);
  linked.forEach((m) => {
    const refund = Number(m.actualDeducted) || Number(m.amount) || 0;
    if (m.accountId && refund > 0) applyAccountDelta(m.accountId, refund);
  });
  state.movements = (state.movements || []).filter(m => !m || m.pocketExpenseId !== expId);
  saveState();
  showQuickToast(tx("duo_use_exp_deleted_toast"));
}

function openPocketToPersonalModal(pocketId) {
  const p = (state.savingsPockets || []).find(x => x.id === pocketId);
  if (!p) return;
  const stats = getPocketUsageStats(p);
  const fundedSavings = (state.accounts || []).filter(a => isSavingsAccount(a) && (Number(a.balance) || 0) > 0);
  const linkedMov = (state.movements || []).find(m => m && m.pocketId === p.id && m.toAccountId);
  const preferredFromId = (linkedMov && fundedSavings.some(a => a.id === linkedMov.toAccountId))
    ? linkedMov.toAccountId
    : (fundedSavings[0]?.id || "");
  const opAccs = (state.accounts || []).filter(a => !isSavingsAccount(a));
  const destList = opAccs.length ? opAccs : (state.accounts || []);
  const fromOpts = fundedSavings.map(a =>
    `<option value="${escapeHtml(a.id)}" ${a.id === preferredFromId ? "selected" : ""}>🐷 ${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`
  ).join("");
  const toOpts = destList.map(a =>
    `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`
  ).join("");

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(p.icon || "🛡️")} ${escapeHtml(tx("duo_use_personal_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="row-sub">${escapeHtml(p.name)} · ${escapeHtml(tx("duo_use_avail_lbl"))}: <strong>${formatMoney(stats.remaining)}</strong></div>
      <input id="pocketToPersonalAmt" class="input" type="text" inputmode="text" data-money-input="1" value="${stats.remaining}" />
      ${fundedSavings.length ? `
        <label class="field-label">${escapeHtml(tx("purpose_from_acc_lbl"))}</label>
        <select id="pocketToPersonalFromAcc" class="select">${fromOpts}</select>
      ` : ""}
      ${destList.length ? `
        <label class="field-label">${escapeHtml(tx("purpose_to_acc_lbl"))}</label>
        <select id="pocketToPersonalToAcc" class="select">${toOpts}</select>
      ` : ""}
      <div id="pocketToPersonalErr" class="row-sub hidden" style="color:var(--red);"></div>
      <button type="button" class="btn-dark" onclick="confirmPocketToPersonal('${escapeHtml(p.id)}')">${t("save_btn")}</button>
    </div>
  `);
}

function confirmPocketToPersonal(pocketId) {
  const p = (state.savingsPockets || []).find(x => x.id === pocketId);
  if (!p) return;
  const stats = getPocketUsageStats(p);
  const amount = parseRawNumberInput(document.getElementById("pocketToPersonalAmt")?.value || "");
  const errEl = document.getElementById("pocketToPersonalErr");
  if (!amount || amount <= 0 || amount > stats.remaining) {
    if (errEl) {
      errEl.textContent = tx("duo_goal_withdraw_err");
      errEl.classList.remove("hidden");
    }
    return;
  }
  const fromAccId = document.getElementById("pocketToPersonalFromAcc")?.value || "";
  const toAccId = document.getElementById("pocketToPersonalToAcc")?.value || "";
  if (fromAccId && toAccId && fromAccId === toAccId) {
    if (errEl) {
      errEl.textContent = tx("same_account_err");
      errEl.classList.remove("hidden");
    }
    return;
  }
  p.usageMovedToPersonal = (Number(p.usageMovedToPersonal) || 0) + amount;
  let actualMoved = amount;
  if (fromAccId) actualMoved = deductFromAccountSafe(fromAccId, amount).actualDeducted;
  if (toAccId) applyAccountDelta(toAccId, fromAccId ? actualMoved : amount);
  state.movements.unshift({
    id: uid("mov"),
    type: "transfer",
    title: `${tx("withdrawal_history_prefix")} · ${p.icon || "🛡️"} ${p.name}`,
    amount,
    actualDeducted: fromAccId ? actualMoved : amount,
    year: state.year,
    month: state.selectedMonth,
    period: state.periodFrequency === "monthly" ? "q1" : state.period,
    day: new Date().getDate(),
    accountId: fromAccId,
    toAccountId: toAccId,
    categoryId: "",
    pocketId: p.id,
    isNeutralWithdrawal: true
  });
  closeModal();
  saveState();
  showQuickToast(tx("duo_use_personal_toast").replace("{amt}", formatMoney(amount)));
}

function openPocketCloseModal(pocketId) {
  const p = (state.savingsPockets || []).find(x => x.id === pocketId);
  if (!p) return;
  const stats = getPocketUsageStats(p);
  const others = (state.savingsPockets || []).filter(x => x.id !== p.id && !x.completed);
  const otherOpts = others.map(x => `<option value="${escapeHtml(x.id)}">${escapeHtml(x.icon || "🛡️")} ${escapeHtml(x.name)}</option>`).join("");
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(p.icon || "🛡️")} ${escapeHtml(tx("duo_use_close_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="card-box" style="padding:12px; margin:0;">
        <div style="font-size:14px; font-weight:700; color:var(--ink); margin-bottom:4px;">${escapeHtml(p.name)}</div>
        <div class="row-sub">${escapeHtml(tx("duo_use_close_summary").replace("{spent}", formatMoney(stats.spent)).replace("{n}", String(stats.expenses.length)))}</div>
      </div>
      ${stats.remaining > 0 ? `
        <div class="security-pill info" style="font-size:12.5px;">${escapeHtml(tx("duo_use_close_leftover").replace("{rem}", formatMoney(stats.remaining)))}</div>
        <button type="button" class="btn-outline block" onclick="openPocketToPersonalModal('${escapeHtml(p.id)}')">${escapeHtml(tx("duo_use_to_personal_btn"))}</button>
        ${others.length ? `
          <label class="field-label">${escapeHtml(tx("duo_use_move_other_lbl"))}</label>
          <select id="pocketMoveOtherSel" class="select">${otherOpts}</select>
          <button type="button" class="btn-outline block" onclick="movePocketRemainingToOther('${escapeHtml(p.id)}')">${escapeHtml(tx("duo_use_move_other_btn"))}</button>
        ` : ""}
      ` : ""}
      <button type="button" class="btn-dark" onclick="confirmPocketClose('${escapeHtml(p.id)}')">${escapeHtml(tx("duo_use_finish_btn"))}</button>
    </div>
  `);
}

function movePocketRemainingToOther(pocketId) {
  const p = (state.savingsPockets || []).find(x => x.id === pocketId);
  const targetId = document.getElementById("pocketMoveOtherSel")?.value || "";
  const targetPocket = (state.savingsPockets || []).find(x => x.id === targetId);
  if (!p || !targetPocket) return;
  const stats = getPocketUsageStats(p);
  if (stats.remaining <= 0) return;
  p.usageMovedToPersonal = (Number(p.usageMovedToPersonal) || 0) + stats.remaining;
  p.completed = true;
  p.usageMode = "closed";
  targetPocket.saved = (Number(targetPocket.saved) || 0) + stats.remaining;
  closeModal();
  saveState();
  showQuickToast(tx("duo_use_move_other_toast").replace("{name}", targetPocket.name));
}

function confirmPocketClose(pocketId) {
  const p = (state.savingsPockets || []).find(x => x.id === pocketId);
  if (!p) return;
  p.completed = true;
  p.usageMode = "closed";
  closeModal();
  saveState();
  showQuickToast(tx("duo_use_finished_toast"));
}

/* Private End-to-End Encrypted Duo Cloud Sync (Supabase + AES-256-GCM + Realtime) */
let lastNotifiedPartnerEventId = "";

function mergeDuoListById(localArr, remoteArr, remoteIsNewer) {
  const local = Array.isArray(localArr) ? localArr : [];
  const remote = Array.isArray(remoteArr) ? remoteArr : [];
  if (!remote.length) return remoteIsNewer ? [] : local;
  if (!local.length) return remote;
  const byId = new Map();
  const order = [];
  for (const r of remote) {
    if (!r || !r.id) continue;
    byId.set(r.id, r);
    order.push(r.id);
  }
  for (const l of local) {
    if (!l || !l.id) continue;
    const existing = byId.get(l.id);
    if (!existing) {
      // Preserve brand-new local items created very recently (within last 2 min) so simultaneous edits aren't lost
      if (l.updatedAt && Date.now() - Number(l.updatedAt) < 120000) {
        byId.set(l.id, l);
        order.unshift(l.id);
      }
    } else if (Number(l.updatedAt || 0) > Number(existing.updatedAt || 0)) {
      byId.set(l.id, l);
    }
  }
  return order.map(id => byId.get(id)).filter(Boolean);
}

async function pushDuoToCloud() {
  if (!state.duoRoomCode || !window.CompiCloud) return;
  if (!window.CompiCloud.getConfig().configured || !window.CompiCloud.getCurrentUser()) return;
  try {
    await window.CompiCloud.pushDuoEncrypted(state.duoRoomCode, {
      marketItems: state.marketItems,
      duoGoals: state.duoGoals,
      duoContributions: state.duoContributions,
      duoLastPartnerEvent: state.duoLastPartnerEvent || null,
      updatedAt: state.duoLastUpdated || Date.now()
    });
  } catch (_) {}
}

function applyIncomingDuoData(data, remoteUpdatedAt) {
  if (!data || typeof data !== "object") return;
  const ts = Number(remoteUpdatedAt || data.updatedAt) || 0;
  const isNewer = ts > (state.duoLastUpdated || 0);
  if (!isNewer) return;
  if (Array.isArray(data.marketItems)) state.marketItems = mergeDuoListById(state.marketItems, data.marketItems, true);
  if (Array.isArray(data.duoGoals)) state.duoGoals = mergeDuoListById(state.duoGoals, data.duoGoals, true);
  if (Array.isArray(data.duoContributions)) state.duoContributions = mergeDuoListById(state.duoContributions, data.duoContributions, true);

  // Idea 4: Notify partner with personalized message when a new Duo contribution arrives
  const ev = data.duoLastPartnerEvent;
  if (ev && ev.id && ev.id !== lastNotifiedPartnerEventId && ev.author && ev.author !== (state.userName || "").trim()) {
    lastNotifiedPartnerEventId = ev.id;
    const L = window.CompiBackground && typeof window.CompiBackground.getLangPack === "function"
      ? window.CompiBackground.getLangPack(state.language)
      : null;
    if (L && L.duo_contrib_title) {
      const title = L.duo_contrib_title.replace("{goal}", ev.goalTitle || "");
      const body = (ev.note ? L.duo_contrib_body : L.duo_contrib_body_no_note)
        .replace("{author}", ev.author)
        .replace("{amt}", formatMoney(ev.amount))
        .replace("{note}", ev.note || "");
      if (document.hidden && window.CompiBackground) {
        window.CompiBackground.showNotification(6000 + (Date.now() % 3000), "compi_duo", title, body);
      } else {
        showQuickToast(`${title} · ${body}`);
      }
    }
  }

  state.duoLastUpdated = ts;
  persistLocalStateEncrypted();
  scheduleNativeBackgroundSync();
  render();
}

async function pullDuoFromCloud() {
  if (!state.duoRoomCode || !window.CompiCloud) return;
  if (!window.CompiCloud.getConfig().configured || !window.CompiCloud.getCurrentUser()) return;
  try {
    const res = await window.CompiCloud.pullDuoEncrypted(state.duoRoomCode);
    if (res && res.data) {
      applyIncomingDuoData(res.data, res.clientUpdatedAt);
    }
  } catch (_) {}
}

function startSyncLoop() {
  if (syncTimer) {
    clearInterval(syncTimer);
    syncTimer = null;
  }
  if (window.CompiCloud) window.CompiCloud.disconnectDuoRealtime();
  if (!state.duoRoomCode) return;
  if (!window.CompiCloud || !window.CompiCloud.getConfig().configured || !window.CompiCloud.getCurrentUser()) return;

  pullDuoFromCloud();
  window.CompiCloud.subscribeDuoRealtime(state.duoRoomCode, (decrypted, ts) => {
    applyIncomingDuoData(decrypted, ts);
  });
  // Fallback poll every 30s in case mobile WebSocket suspends
  syncTimer = setInterval(pullDuoFromCloud, 30000);
}

function generateNewDuoCode() {
  if (window.CompiCrypto && typeof window.CompiCrypto.generateSecureDuoCode === "function") {
    return window.CompiCrypto.generateSecureDuoCode();
  }
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 12; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return `CP-${out.slice(0, 4)}-${out.slice(4, 8)}-${out.slice(8, 12)}`;
}

function openDuoSyncModal() {
  const hasCode = Boolean(state.duoRoomCode);
  const cloudCfg = window.CompiCloud ? window.CompiCloud.getConfig() : { configured: false };
  const sbUser = window.CompiCloud ? window.CompiCloud.getCurrentUser() : null;
  const readyForCloud = cloudCfg.configured && Boolean(sbUser);
  const e2eeNote = readyForCloud ? tx("duo_note_connected") : tx("duo_note_need_login");

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${t("duo_modal_title")}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <p style="font-size:13px; color:var(--ink-soft); line-height:1.45;">${t("duo_modal_desc")}</p>
    <div class="security-pill ${readyForCloud ? "ok" : "warn"}">${escapeHtml(e2eeNote)}</div>
    <div class="field-group">
      <div>
        <label class="field-label">${t("opt1_generate")}</label>
        ${hasCode ? `
          <div class="code-display-box">
            <span class="code-value" style="font-size:14px; letter-spacing:0.06em;">${escapeHtml(state.duoRoomCode)}</span>
            <button type="button" class="btn-outline" onclick="regenerateDuoCode()">↻</button>
          </div>
        ` : `
          <button type="button" class="btn-outline block" onclick="createAppDuoCode()">${t("opt1_generate")}</button>
        `}
      </div>
      <div class="divider-or">${t("or_sep")}</div>
      <div>
        <label class="field-label">${t("opt2_enter")}</label>
        <input id="partnerCodeInput" class="input" type="text" placeholder="CP-84K2-9M3P-7X4Q" style="text-transform:uppercase;" />
      </div>
      <button class="btn-dark" onclick="saveDuoSync()">${t("connect_partner")}</button>
      ${hasCode ? `<button type="button" class="btn-danger" onclick="disconnectDuoCode()">${t("disconnect_partner")}</button>` : ""}
    </div>
  `);
}

function createAppDuoCode() {
  state.duoRoomCode = generateNewDuoCode();
  saveState(true);
  startSyncLoop();
  openDuoSyncModal();
}

function regenerateDuoCode() {
  const prev = state.duoRoomCode;
  if (prev && window.CompiCloud) window.CompiCloud.leaveDuoRoom(prev);
  state.duoRoomCode = generateNewDuoCode();
  saveState(true);
  startSyncLoop();
  openDuoSyncModal();
}

function disconnectDuoCode() {
  const prev = state.duoRoomCode;
  if (prev && window.CompiCloud) window.CompiCloud.leaveDuoRoom(prev);
  state.duoRoomCode = "";
  if (syncTimer) {
    clearInterval(syncTimer);
    syncTimer = null;
  }
  closeModal();
  saveState(false);
}

async function saveDuoSync() {
  const inp = document.getElementById("partnerCodeInput");
  const raw = inp ? inp.value : "";
  const code = window.CompiSecurity ? window.CompiSecurity.normalizeDuoCode(raw) : raw.trim().toUpperCase();
  if (code) {
    state.duoRoomCode = code;
    state.duoLastUpdated = 0; // Allow pulling partner's existing encrypted room first
    if (window.CompiCloud && window.CompiCloud.getConfig().configured && window.CompiCloud.getCurrentUser()) {
      try { await window.CompiCloud.joinDuoRoom(code); } catch (_) {}
    }
  }
  closeModal();
  saveState(false);
  startSyncLoop();
}

/* Fullscreen Settings: draft-only until "Guardar ajustes" is clicked */
let settingsDraft = null;
let authUiMode = "signin"; // "signin" | "signup" | "reset"
let emailAuthFormOpen = false;
let settingsOpenSection = "account"; // exclusive open section in Ajustes
let authStatusFeedback = "";

const SETTINGS_EXTRA_I18N = {
  es: {
    auth_signin_tab: "Iniciar sesión",
    auth_signup_tab: "Crear cuenta",
    auth_reset_btn: "¿Olvidaste tu contraseña?",
    auth_email_ph: "tu@correo.com",
    auth_pass_ph: "Contraseña (mín. 8 caracteres)",
    auth_vault_ph: "Clave opcional (si la dejas vacía usa tu contraseña)",
    auth_signin_btn: "Entrar con correo",
    auth_signup_btn: "Crear cuenta privada",
    auth_reset_send: "Enviar enlace de recuperación",
    auth_sync_now: "Sincronizar ahora",
    auth_google_btn: "Continuar con Google",
    auth_or_email: "o con tu correo",
    auth_google_active: "Cuenta de Google · Respaldo privado activo",
    auth_private_active: "Respaldo privado activo",
    auth_google_unavailable: "El inicio de sesión con Google no está disponible todavía en esta versión.",
    auth_google_open_err: "No se pudo abrir el acceso con Google. Revisa tu conexión e inténtalo de nuevo.",
    auth_google_ok: "✓ Sesión iniciada con Google. Tu respaldo privado ya está activo.",
    auth_google_ok_toast: "✓ Sesión iniciada con Google",
    auth_google_disabled: "Falta activar el acceso con Google en la configuración del proyecto.",
    auth_google_fail: "No se pudo completar el inicio con Google. Inténtalo de nuevo.",
    auth_cloud_unavailable: "⚠️ El servicio de cuentas no está disponible en esta versión. Verifica tu conexión o actualiza la app.",
    auth_reset_sent: "✓ Revisa tu correo para restablecer tu contraseña.",
    auth_signup_confirm: "✓ Cuenta creada. Confirma tu correo y luego inicia sesión.",
    auth_signup_ok: "✓ Cuenta creada y respaldo privado activado.",
    auth_signin_ok: "✓ Sesión iniciada y datos sincronizados.",
    auth_generic_err: "Error de autenticación",
    auth_synced_now: "✓ Sincronizado",
    auth_sync_err: "No se pudo sincronizar",
    auth_signed_out: "✓ Sesión cerrada. Tus datos siguen seguros en la nube; vuelve a iniciar sesión cuando quieras.",
    group_profile: "Perfil y apariencia",
    your_name_ph: "Tu nombre",
    group_cycle: "Ciclo de ingresos y 50/30/20",
    group_privacy: "Privacidad y bloqueo",
    privacy_sub: "Tus datos financieros siempre se guardan en privado.",
    group_reminders: "Recordatorios",
    group_more: "Más",
    backup_menu: "Copia de seguridad",
    backup_desc: "Guarda una copia protegida con contraseña en tu dispositivo o restaura una copia anterior.",
    backup_save_btn: "Guardar copia protegida",
    backup_restore_btn: "Restaurar copia",
    backup_export_desc: "Tu copia quedará protegida con contraseña antes de guardarse. Guárdala en un lugar seguro para poder restaurarla.",
    backup_pass_ph: "Contraseña de la copia (mín. 6 caracteres)",
    backup_export_confirm: "Guardar copia",
    backup_pass_short: "Usa al menos 6 caracteres para proteger tu copia.",
    backup_decrypt_title: "🔓 Abrir copia protegida",
    backup_decrypt_ph: "Contraseña de la copia",
    backup_decrypt_btn: "Restaurar",
    backup_invalid_file: "⚠️ Archivo de copia inválido",
    backup_restored_ok: "✓ Copia restaurada",
    backup_wrong_pass: "⚠️ Contraseña incorrecta o archivo dañado",
    pin_status_on: "Bloqueo con PIN activo",
    pin_status_off: "Sin bloqueo de pantalla",
    pin_enable_btn: "Activar PIN (4-6 dígitos)",
    pin_disable_btn: "Desactivar PIN",
    pin_change_btn: "Cambiar PIN",
    pin_lock_now: "Bloquear ahora",
    pin_bio_lbl: "Desbloquear con huella o rostro",
    pin_instant: "Al salir",
    pin_start_discreet: "Ocultar saldos al abrir",
    pin_privacy_screen: "Ocultar vista previa en apps recientes",
    pin_new_ph: "PIN (4 a 6 dígitos)",
    pin_confirm_ph: "Confirmar PIN",
    pin_save_btn: "Guardar PIN",
    pin_invalid_toast: "El PIN debe tener entre 4 y 6 dígitos numéricos.",
    pin_mismatch_toast: "Los PIN no coinciden.",
    pin_enabled_toast: "🔐 PIN activado",
    pin_current_ph: "Ingresa tu PIN actual",
    pin_disable_confirm: "Desactivar bloqueo",
    pin_wrong_toast: "PIN incorrecto",
    pin_disabled_toast: "🔓 Bloqueo desactivado",
    pin_new_change_ph: "Nuevo PIN (4 a 6 dígitos)",
    pin_confirm_change_ph: "Confirmar nuevo PIN",
    pin_update_btn: "Actualizar PIN",
    pin_updated_toast: "🔐 PIN actualizado",
    bio_toggle_lbl: "Desbloqueo con huella o rostro",
    autolock_lbl: "Bloquear al salir de la app",
    bg_payday_lbl: "Recordatorios de quincena / inicio de mes",
    bg_debt_lbl: "Alertas de fecha de corte y vencimiento de deudas",
    bg_streak_lbl: "Recordatorio diario de racha y gastos",
    bg_streak_time_lbl: "Hora del recordatorio diario",
    bg_morning_lbl: "☀️ Resumen de la mañana (presupuesto del día y pagos)",
    bg_morning_time_lbl: "Hora del aviso de la mañana",
    bg_night_lbl: "🌙 Revisión de la noche (pendientes y cierre del día)",
    bg_night_time_lbl: "Hora del aviso de la noche",
    notif_enabled_toast: "🔔 Notificaciones activadas",
    notif_check_toast: "🔔 Revisa permisos del sistema",
    clean_start_btn: "Empezar cuenta desde cero",
    clean_start_desc: "Se limpiarán las cuentas, movimientos y deudas para empezar con tus datos desde cero.",
    clean_start_confirm: "Sí, empezar limpio",
    clean_start_ok: "✓ Cuenta limpia lista",
    cancel_btn: "Cancelar",
    empty_resumen_title: "¡Tu Compi! está listo desde cero",
    empty_resumen_sub: "Agrega tu primera cuenta o registra tu primer ingreso para activar tu plan 50/30/20.",
    empty_add_account: "Crear cuenta",
    empty_budget_title: "Aún no tienes categorías aquí",
    empty_budget_sub: "Crea tus categorías con tope y Compi! te avisará al llegar al 80%.",
    empty_debt_sub: "Registra tarjetas, préstamos o dinero prestado y Compi! te recordará antes de cada vencimiento.",
    empty_add_debt: "Registrar tarjeta o deuda",
    author_me: "Yo",
    duo_note_connected: "🔒 Sala privada y protegida. Solo quienes tengan este código pueden verla o editarla.",
    duo_note_need_login: "🔒 Inicia sesión con tu cuenta en Ajustes para sincronizar Dúo en privado.",
    streak_modal_title: "🔥 Tu racha diaria",
    streak_modal_desc: "Tu racha se completa automáticamente cada día que abres Compi!. Los escudos protegen tu racha si olvidas abrirla 1 día.",
    streak_current: "Actual",
    streak_best: "Mejor",
    streak_shields: "Escudos",
    streak_today_pill: "Día de hoy completado · {n} días activos en total",
    got_it_btn: "Entendido",
    streak_shield_toast: "🛡️ ¡Escudo protegió tu racha! {n} días seguidos",
    streak_updated_one: "🔥 ¡Racha completada! 1 día seguido",
    streak_updated_many: "🔥 ¡Racha completada! {n} días seguidos",
    delete_account_btn: "Eliminar mi cuenta",
    delete_account_title: "Eliminar cuenta",
    delete_account_desc: "Esta acción eliminará de forma permanente tu cuenta, tu respaldo en la nube y todos tus registros en este dispositivo. No se puede deshacer.",
    delete_account_confirm: "Sí, eliminar permanentemente",
    delete_account_working: "Eliminando cuenta…",
    delete_account_ok: "✓ Tu cuenta y datos fueron eliminados.",
    delete_account_err: "No se pudo eliminar tu cuenta. Revisa tu conexión e inténtalo de nuevo.",
    reports_menu: "Reportes financieros (PDF / Excel)",
    reports_btn_short: "Reportes",
    reports_modal_title: "Reportes financieros",
    reports_modal_sub: "Genera tu resumen con gráficas y recomendaciones según tus resultados reales.",
    report_period_weekly: "Semanal",
    report_period_biweekly: "Quincenal",
    report_period_monthly: "Mensual",
    report_period_annual: "Anual",
    report_export_pdf: "Guardar / imprimir en PDF",
    report_open_sheets: "Abrir en Google Sheets o Excel",
    report_export_excel: "Exportar Excel / Sheets (.xlsx)",
    report_pdf_ready: "📄 Vista previa PDF lista para guardar",
    report_xlsx_ready: "📊 Reporte Excel / Google Sheets generado",
    afford_title: "¿Me alcanza?",
    afford_sub: "Simula una compra antes de hacerla y cuida tu próximo pago.",
    afford_cta: "Simular",
    afford_item_ph: "¿Qué tienes en mente? (ej. Audífonos, tenis...)",
    afford_price_ph: "Precio",
    afford_cash_tab: "De contado",
    afford_inst_tab: "A cuotas",
    afford_inst_lbl: "Número de cuotas (meses)",
    afford_metric_daily: "Margen diario",
    afford_metric_after: "Libre tras compra",
    afford_metric_next: "Próximo pago",
    afford_days_to: "{n} días al {date}",
    afford_debt_ratio: "{pct}% en deudas",
    afford_per_day: "/día",
    afford_save_wish: "Guardar en deseos",
    afford_update_wish: "Actualizar deseo",
    afford_buy_now: "Registrar compra",
    afford_wish_saved: "✓ Guardado en tus deseos",
    afford_wish_bought: "✓ Compra registrada",
    afford_wishlist_title: "Deseos en mente",
    afford_buy_chip: "Comprar",
    afford_prompt_price: "Ingresa el precio para ver si te alcanza sin apretar tu próximo pago o mes.",
    afford_inst_short: "{n} cuotas · {quota}/mes",
    capture_voice_btn: "Por voz",
    capture_photo_btn: "Por foto",
    capture_voice_listening: "🎙️ Escuchando… di el monto y el concepto",
    capture_voice_unavailable: "El dictado por voz no está disponible en este navegador.",
    capture_voice_parsed: "🎙️ Detectado por voz: \"{txt}\"",
    capture_voice_err: "No se pudo entender el dictado. Inténtalo de nuevo.",
    capture_photo_title: "Escanear recibo o factura",
    capture_photo_sub: "Toma una foto o elige una imagen de tu galería. Compi! lee el total y el comercio en tu teléfono sin subir la foto.",
    capture_photo_camera: "Tomar foto del recibo",
    capture_photo_gallery: "Elegir foto de galería",
    capture_photo_scanning: "📷 Leyendo recibo…",
    capture_photo_no_text: "No se detectó texto legible en la imagen. Intenta con mejor luz.",
    capture_photo_err: "No se pudo leer la foto del recibo.",
    capture_photo_parsed: "📷 Recibo leído automáticamente. Revisa y guarda.",
    capture_photo_web_note: "El escáner de cámara funciona en la app de Android. En web puedes pegar el texto de un recibo aquí:",
    capture_photo_paste_ph: "Pega aquí el texto del recibo o notificación…",
    capture_photo_parse_btn: "Leer texto",
    group_smart_capture: "Registro automático (Bancos)",
    bank_push_enable_lbl: "Detectar gastos desde notificaciones de bancos",
    bank_push_autosave_lbl: "Guardar automáticamente sin confirmar",
    bank_push_perm_ok: "Permiso de notificaciones activo",
    bank_push_perm_needed: "Falta activar el permiso de acceso a notificaciones en Android",
    bank_push_open_perm_btn: "Activar permiso en Android",
    bank_push_note: "Solo detecta gastos (incluye Bre-B, aprende tus categorías e ignora ingresos, errores, duplicados y transferencias entre tus propias cuentas). Todo se procesa en tu teléfono.",
    bank_push_web_note: "La detección automática de notificaciones de bancos está disponible en la app de Android.",
    bank_inbox_title: "Detectados del banco",
    bank_inbox_confirm: "Confirmar",
    bank_inbox_confirmed_toast: "✓ Gasto bancario registrado",
    bank_inbox_autosaved_toast: "🔔 Gasto bancario guardado automáticamente",
    bank_badge_transfer: "Entre tus cuentas",
    bank_badge_recurring: "↻ Recurrente",
    bank_badge_hike: "↑ Subió +{pct}%",
    bank_badge_double: "⚠️ Posible cobro doble",
    bank_move_balance_btn: "Mover saldo",
    bank_transfer_done_toast: "🔄 Saldo movido entre tus cuentas (sin contar como gasto)",
    widget_balance_lbl: "Disponible",
    widget_streak_short: "🔥 {n} d",
    widget_voice_lbl: "🎙 Voz",
    widget_photo_lbl: "📷 Foto",
    widget_expense_lbl: "+ Gasto",
    ant_title: "Gastos hormiga",
    ant_sub_biweekly: "Esta quincena",
    ant_sub_monthly: "Este mes",
    ant_alert_line: "Llevas {total} en gastos hormigas ({count} pagos) · Al año: {annual}",
    ant_alert_cta: "Ver detalle",
    ant_cycle_lbl: "Este ciclo",
    ant_monthly_est_lbl: "Al mes",
    ant_annual_est_lbl: "Al año",
    ant_top_title: "Lo que más se repite",
    ant_times_short: "{n} veces",
    ant_times_one: "1 vez",
    debt_plan_month_one: "1 mes",
    debt_strip_lent_only: "Te deben {amt} ({n})",
    debt_strip_lent_suffix: " · Te deben {amt}",
    debt_strip_collect_btn: "Cobrar",
    voice_btn_aria: "Registrar por voz",
    photo_btn_aria: "Foto o galería de recibo",
    ant_subs_title: "Suscripciones detectadas",
    ant_subs_summary: "{monthly}/mes · {annual}/año",
    ant_subs_hike: "↑ Subió +{pct}%",
    ant_subs_payroll_tag: "Cobrada en {payroll}",
    ant_empty_msg: "¡Todo tranquilo! Aún no detectamos gastos hormigas ni suscripciones activas en este período.",
    pockets_title: "Bolsillos de ahorro",
    pockets_sub: "Separa tu ahorro por metas personales y lleva el control sin mezclarlo.",
    pockets_new_btn: "+ Nuevo bolsillo",
    pockets_total_saved: "Guardado en bolsillos",
    pockets_deposit_btn: "+ Abonar",
    pockets_withdraw_btn: "Retirar",
    pockets_modal_new: "Nuevo bolsillo de ahorro",
    pockets_modal_edit: "Editar bolsillo",
    pockets_name_ph: "Ej. Fondo de emergencia, SOAT, Viaje...",
    pockets_target_lbl: "Meta de ahorro",
    pockets_date_lbl: "Fecha objetivo (opcional)",
    pockets_icon_lbl: "Ícono",
    pockets_plan_biweekly: "Ritmo sugerido: {amt} por quincena ({n} quincenas)",
    pockets_plan_monthly: "Ritmo sugerido: {amt} al mes ({n} meses)",
    pockets_done_badge: "¡Meta lograda!",
    pockets_deposit_toast: "✓ Abonado a {name}",
    pockets_withdraw_toast: "✓ Retirado de {name}",
    pockets_transfer_acc_lbl: "Cuenta vinculada",
    pockets_amount_lbl: "Monto",
    pockets_presets_lbl: "Ideas rápidas",
    pockets_preset_emergency: "Fondo de emergencia",
    pockets_preset_vehicle: "SOAT / Vehículo",
    pockets_preset_trip: "Vacaciones",
    pockets_preset_edu: "Educación",
    pockets_insufficient: "El monto supera lo guardado en este bolsillo.",
    voice_stop_btn: "Detener",
    voice_processing: "Procesando lo que dijiste...",
    capture_gallery_btn: "Elegir de galería",
    widget_synced_toast: "✓ {n} gasto(s) del widget sincronizados",
    duo_goal_icon_lbl: "Ícono",
    duo_goal_date_lbl: "Fecha objetivo (opcional)",
    duo_goal_quick_lbl: "Aporte habitual sugerido (opcional)",
    duo_goal_pace_biweekly: "Cada uno: {amt}/quincena ({n} quincenas)",
    duo_goal_pace_monthly: "Cada uno: {amt}/mes ({n} meses)",
    duo_goal_remaining: "Faltan {amt}",
    duo_goal_ms_25: "✨ ¡Buen arranque!",
    duo_goal_ms_50: "🔥 ¡Ya van por la mitad!",
    duo_goal_ms_75: "🚀 ¡Último empujón!",
    duo_goal_ms_100: "🎉 ¡Meta lograda!",
    duo_goal_completed_badge: "🏆 Cumplida",
    duo_goal_mark_done: "Marcar cumplida",
    duo_goal_reopen: "Reabrir meta",
    duo_goal_partner_lbl: "Pareja",
    duo_goal_contrib_btn: "+ Aportar",
    duo_goal_withdraw_btn: "Retirar",
    duo_goal_note_ph: "Nota o mensaje de ánimo (opcional)",
    duo_goal_withdraw_title: "Retirar / Usar meta",
    duo_goal_withdraw_err: "El monto supera lo ahorrado en esta meta.",
    duo_goal_withdraw_toast: "✓ Retiro registrado en {name}",
    undo_btn: "Deshacer",
    mov_deleted_refund_toast: "✓ Eliminado · {amt} devueltos a {acc}",
    purpose_from_acc_lbl: "Sale de la cuenta",
    purpose_dest_lbl: "Destino del ahorro",
    purpose_dest_general: "Ahorro general",
    saldo_libre_lbl: "Saldo libre",
    saldo_libre_per_day: "{amt}/día",
    saldo_libre_modal_title: "Tu Saldo libre",
    saldo_libre_avail: "Disponible total",
    saldo_libre_committed: "Comprometido próximo",
    saldo_libre_days: "Días hasta tu próximo pago",
    saldo_libre_daily_tip: "Margen diario sugerido",
    saldo_libre_upcoming: "Pagos pendientes antes de cobrar",
    saldo_libre_none: "No tienes pagos fijos ni cuotas pendientes en este ciclo.",
    saldo_libre_kind_fixed: "Pago fijo",
    saldo_libre_kind_debt: "Cuota deuda",
    saldo_libre_kind_sub: "Suscripción",
    mov_search_ph: "Buscar por comercio, cuenta o categoría...",
    mov_search_summary: "{n} resultados · Total: {total}",
    mov_search_empty: "No encontramos movimientos con esa búsqueda.",
    split_btn_short: "Dividir",
    split_title: "Dividir cuenta",
    split_concept_ph: "Ej. Cena con amigos, Pizza, Regalo...",
    split_total_ph: "Total de la cuenta",
    split_people_lbl: "Total de personas (incluyéndote)",
    split_tip_lbl: "Propina",
    split_friends_ph: "Amigos separados por coma (opcional)",
    split_your_share: "Tu parte (gasto)",
    split_each_friend: "Cada amigo te debe",
    split_save_btn: "Guardar y crear cobros",
    split_saved_title: "✓ Cuenta dividida",
    split_wa_msg: "Hola! La cuenta de {title} quedó en {total} ({each} cada uno). ¡Gracias! 🙌",
    split_copy_wa: "Copiar mensaje para WhatsApp",
    split_copied_toast: "✓ Mensaje copiado para WhatsApp",
    comp_down: "👏 Gastaste {pct}% menos que el mes pasado ({amt} menos).",
    comp_up: "📊 Llevas {pct}% más en gastos que el mes pasado (+{amt}).",
    comp_best_cat: "Bajaste {pct}% en {cat}.",
    debt_plan_title: "Plan para salir de deudas",
    debt_plan_snowball: "Bola de nieve",
    debt_plan_avalanche: "Cuota más alta",
    debt_plan_extra_ph: "Abono extra mensual (ej. 50000)",
    debt_plan_first: "Ataca primero",
    debt_plan_time: "Tiempo estimado",
    debt_plan_months: "{n} meses",
    debt_plan_saved_months: "¡Ahorras {n} mes(es)!",
    card_cut_good: "🟢 Buen día para comprar (más plazo)",
    card_cut_ok: "🔵 Plazo normal · Corte en {n} d",
    card_cut_wait: "🟠 Espera {n} d al corte para más plazo",
    wrapped_btn: "Tu mes",
    wrapped_title: "Tu mes en 1 tarjeta",
    wrapped_score: "Puntaje {n}/100",
    wrapped_hide_amounts: "Ocultar montos",
    wrapped_save_img: "Guardar imagen",
    wrapped_saved_lbl: "Ahorrado",
    wrapped_rate_lbl: "Tasa de ahorro",
    wrapped_streak_lbl: "Días activos",
    wrapped_moves_lbl: "Movimientos",
    wrapped_img_toast: "✓ Tarjeta lista para compartir",
    hero_flip_avail: "Disponible",
    hero_committed_short: "Comprometido",
    hero_per_day_short: "Por día",
    hero_next_pay_short: "Próximo pago",
    hero_tap_detail: "Toca para ver Saldo libre",
    xfer_btn_short: "Transferir",
    xfer_modal_title: "Transferir entre cuentas",
    xfer_modal_edit: "Editar transferencia",
    xfer_from_lbl: "Desde",
    xfer_to_lbl: "Hacia",
    xfer_swap_btn: "Invertir",
    xfer_note_ph: "Nota opcional (ej. Para efectivo)",
    xfer_note_lbl: "Nota",
    purpose_to_acc_lbl: "Va hacia",
    purpose_create_sav_acc: "+ Crear cuenta de ahorro",
    no_funded_accounts_msg: "No tienes cuentas con saldo disponible",
    mov_expense_title_ph: "Concepto libre (ej. Almuerzo, Uber, Mercado...)",
    split_loan_outflow_lbl: "Préstamo amigos",
    reimbursement_lbl: "Reembolso",
    debt_lent_source_lbl: "¿Salió de alguna cuenta hoy? (opcional)",
    debt_lent_no_deduct: "No descontar (préstamo anterior)",
    duo_withdraw_from_lbl: "Sale de (cuenta de ahorro)",
    duo_withdraw_no_source: "Sin cuenta de ahorro vinculada",
    duo_withdraw_note_ph: "Nota opcional (ej. Compra de vuelos)",
    same_account_err: "Elige una cuenta diferente para origen y destino",
    debt_strip_one: "1 deuda este mes · {amt}",
    debt_strip_many: "{n} deudas este mes · {amt}",
    debt_strip_pay_btn: "Abonar",
    mov_deleted_toast: "✓ Movimiento eliminado",
    mov_restored_toast: "↩ Movimiento restaurado",
    record_singular: "registro",
    times_singular: "vez",
    days_singular: "día",
    penalty_a_banner: "⚡ Recuperando {amt} de ayer",
    penalty_b_banner: "🐷 Multa a tu ahorro: aparta {amt}",
    penalty_b_btn: "Apartar {amt}",
    penalty_b_done: "✓ Multa ahorrada: {amt}",
    penalty_d_banner: "❄️ Día de recuperación · cupo reducido",
    widget_green_lbl: "Vas bien hoy",
    widget_amber_lbl: "Cuidado hoy",
    widget_red_lbl: "Te pasaste hoy",
    widget_today_lbl: "Hoy",
    widget_left_today: "Te quedan {amt} de {cap}",
    widget_careful_today: "Solo te quedan {amt} hoy",
    widget_over_today: "Te pasaste {amt}",
    widget_last_lbl: "Último registro",
    widget_next_lbl: "Próximo pago",
    widget_none_lbl: "Ninguno",
    purpose_view_detail: "Ver",
    show_daily_tip_lbl: "Mostrar consejo diario",
    daily_penalty_toggle_lbl: "Activar castigos rotativos diarios",
    daily_penalty_next_lbl: "Siguiente castigo si te pasas: {label}",
    penalty_name_a: "Descuento al día siguiente",
    penalty_name_b: "Multa a tu ahorro",
    penalty_name_d: "Día de recuperación",
    settings_group_widget: "Widget y control diario",
    settings_group_help: "Ayuda",
    settings_cloud_ok: "☁️ Copia en la nube al día",
    settings_cloud_save_now: "Guardar ahora",
    settings_export_phone: "Exportar copia al celular",
    settings_import_phone: "Importar copia desde el celular",
    bank_perm_short_notice: "Activa Compi! para registrar con las notificaciones de tus bancos",
    welcome_health_msg: "Bienvenido a tu salud financiera 💙",
    welcome_hello_name: "¡Hola, {name}!",
    welcome_ask_name: "¿Cómo te gustaría que te llamemos?",
    welcome_google_ready: "Tu cuenta de Google quedó conectada y tu copia en la nube está activa.",
    welcome_google_restored: "Recuperamos tu copia de la nube.",
    welcome_continue_btn: "Continuar",
    bank_prompt_title: "Registra tus gastos sin esfuerzo",
    bank_prompt_body: "¿Quieres que Compi! lea las notificaciones de tus bancos para ayudarte a anotar tus movimientos automáticamente?",
    bank_prompt_yes: "Sí, activar",
    bank_prompt_no: "Ahora no",
    bank_prompt_privacy: "🔒 Solo lee avisos de tus bancos en tu celular; nunca lee chats ni mensajes personales.",
    bank_perm_enabled_toast: "✅ ¡Listo! Compi! ya puede leer las notificaciones de tus bancos para registrar tus movimientos.",
    settings_account_short: "Cuenta",
    auth_continue_email_btn: "Continuar con correo",
    auth_back_btn: "← Volver",
    welcome_email_ready: "Tu cuenta quedó creada y tu copia en la nube está activa.",
    bank_xfer_detected_title: "Transferencia detectada",
    bank_xfer_detected_ask: "¿Cómo quieres registrarla?",
    bank_xfer_as_saving_btn: "🐷 Es ahorro",
    bank_xfer_as_transfer_btn: "⇄ Transferencia",
    bank_xfer_notif_title: "⇄ Transferencia detectada ({amt})",
    bank_xfer_notif_body: "{route} · Toca para indicar si es ahorro o transferencia.",
    bank_xfer_saved_as_saving_toast: "🐷 Guardado como ahorro del período",
    bank_xfer_saved_as_transfer_toast: "⇄ Registrado como transferencia entre cuentas",
    duo_use_goal_btn: "🎉 Usar meta",
    duo_in_use_badge: "🔓 En uso",
    duo_use_modal_title: "Empezar a usar esta meta",
    duo_use_modal_sub: "Lleva el control de tus gastos sin afectar tu Saldo libre de la quincena.",
    duo_use_days_lbl: "¿Cuántos días dura el plan? (opcional, para ver cuánto gastar por día)",
    duo_use_days_ph: "Ej. 4 días",
    duo_use_start_btn: "🎉 Activar modo En uso",
    duo_use_avail_lbl: "Disponible de la meta",
    duo_use_spent_lbl: "Gastado",
    duo_use_per_day_lbl: "Por día ({n} días)",
    duo_use_paid_by_lbl: "Pagado en Dúo",
    duo_use_add_exp_btn: "+ Gasto",
    duo_use_to_personal_btn: "↩️ A personal",
    duo_use_close_btn: "✅ Cerrar",
    duo_use_exp_title: "Gasto de la meta",
    duo_use_exp_concept_ph: "Ej. Hotel, cena, entradas...",
    duo_use_exp_who_lbl: "¿Quién paga?",
    duo_use_exp_me: "Yo",
    duo_use_exp_partner: "Mi pareja",
    duo_use_exp_acc_lbl: "Sale de la cuenta",
    duo_use_exp_partner_acc: "Cuenta de mi pareja (no afecta mis saldos)",
    duo_use_exp_covered_note: "✅ Cubierto por la meta · No afecta tu Saldo libre de la quincena.",
    capy_res_calm: "🟢 En calma · Vas súper bien hoy",
    capy_res_warn: "🟡 Ojo ({pct}%) · Cerca de tu límite",
    capy_res_over: "🔴 Te pasaste · Frenemos un poco",
    capy_res_win: "🎉 ¡Ahorro cumplido! Tu compi celebra",
    capy_bud_calm: "🟢 Vas al {pct}% · Todo bajo control",
    capy_bud_warn: "🟡 Llevas el {pct}% · Cuida el cierre",
    capy_bud_over: "🔴 Pasado por {extra}",
    capy_bud_sav_prog: "🟢 Llevas el {pct}% de tu meta",
    capy_bud_sav_win: "🎉 ¡Ahorro cumplido! Bien hecho",
    capy_bud_empty_needs: "✨ Agrega tus gastos esenciales",
    capy_bud_empty_wants: "✨ Define un tope para tus gustos",
    capy_bud_empty_savings: "✨ Crea tu primer bolsillo de ahorro",
    capy_duo_empty: "✨ Crea su primera meta juntos",
    duo_goal_pace_biweekly_one: "Tu ritmo: {amt} esta quincena",
    duo_goal_pace_biweekly_many: "Tu ritmo: {amt} × {n} quincenas",
    duo_goal_pace_monthly_one: "Tu ritmo: {amt} este mes",
    duo_goal_pace_monthly_many: "Tu ritmo: {amt} × {n} meses",
    funding_need_account_title: "Primero crea una cuenta",
    funding_need_account_desc: "Crea primero tu cuenta con el saldo que tienes para saber de dónde sale el dinero.",
    funding_need_income_desc: "Tus cuentas están en $0. Registra primero un ingreso o actualiza el saldo de una cuenta.",
    funding_create_acc_btn: "+ Crear cuenta",
    funding_add_income_btn: "+ Registrar ingreso",
    savings_month_accum: "Acumulado de {month}",
    setup_step_tag: "Paso final · 20 seg",
    setup_title: "Configura tu ritmo",
    setup_desc: "Así Compi! adapta tus fechas, presupuestos y alertas desde el primer día. Podrás cambiarlo cuando quieras.",
    setup_skip_btn: "Omitir",
    setup_cur_lbl: "1. Tu moneda",
    setup_freq_lbl: "2. ¿Cómo recibes tus ingresos?",
    setup_biweekly_title: "📅 Quincenal",
    setup_biweekly_sub: "2 pagos al mes (Q1 y Q2)",
    setup_monthly_title: "🗓️ Mensual",
    setup_monthly_sub: "1 ciclo por mes",
    setup_paydays_lbl: "3. Tus fechas de pago",
    setup_payday1_lbl: "Pago Q1 (Día)",
    setup_payday2_lbl: "Pago Q2 (Día)",
    setup_monthly_day_lbl: "Día principal de pago",
    setup_split_lbl: "Distribución",
    setup_split_custom: "Personalizar ▾",
    setup_split_hide: "Ocultar ▴",
    setup_acc_lbl: "4. Tu cuenta principal (opcional)",
    setup_acc_name_ph: "Nombre de tu banco o cuenta",
    setup_acc_bal_ph: "Saldo actual",
    setup_acc_type_payroll: "Nómina",
    setup_acc_type_debit: "Débito",
    setup_acc_type_cash: "Efectivo",
    setup_save_btn: "Guardar y empezar ✨",
    setup_saved_toast: "✓ Todo listo para empezar",
    capy_res_funded_empty: "✨ Registra tu primer gasto o ahorro",
    empty_resumen_funded_title: "Tu saldo ya está listo",
    empty_resumen_funded_sub: "Registra tu primer gasto, ingreso o ahorro para ver tu avance en tiempo real.",
    capy_debt_free: "🎉 ¡Libre de deudas! Disfruta tu paz",
    capy_debt_calm: "🟢 Al día con tus cuotas este mes",
    capy_debt_warn: "🟡 Tienes cuotas pendientes este mes",
    capy_debt_over: "🔴 Cuota vencida · Prioriza este pago",
    capy_mkt_start: "🛒 Nada por comprar todavía",
    boot_tagline: "Tu plata en calma",
    capy_res_empty: "👋 Sin movimientos aún · Registra tu primer ingreso",
    capy_ann_empty: "📊 Sin actividad en {year} · Empieza registrando un movimiento",
    use_goal_early_btn: "🔓 Usar ahorro",
    use_goal_early_note: "Llevas {saved} de {target}. Puedes usar lo que ya ahorraste sin afectar tu presupuesto del mes.",
    sp_plan_title: "Plan de gasto",
    sp_plan_cta: "Planear cómo gastarlo",
    sp_plan_edit_btn: "Editar",
    sp_plan_sub: "Divide el dinero ahorrado en rubros (opcional) para llevar el control al gastarlo.",
    sp_assigned_lbl: "Asignado",
    sp_rubro_name_ph: "Ej. Hospedaje, Comida...",
    sp_add_rubro_btn: "Agregar rubro",
    sp_saved_toast: "📋 Plan de gasto guardado",
    sp_rubro_select_lbl: "Rubro del plan (opcional)",
    sp_rubro_none: "Sin rubro específico",
    sp_tpl_trip: "Viaje",
    sp_tpl_home: "Hogar",
    sp_tpl_event: "Evento",
    sp_tpl_lodging: "🏨 Hospedaje",
    sp_tpl_transport: "✈️ Transporte",
    sp_tpl_food: "🍽️ Comida",
    sp_tpl_extras: "🎟️ Tours y extras",
    sp_tpl_materials: "🧱 Materiales",
    sp_tpl_labor: "🛠️ Mano de obra",
    sp_tpl_decor: "🛋️ Decoración",
    sp_tpl_venue_food: "🍽️ Lugar y comida",
    sp_tpl_music_photo: "🎶 Música y fotos",
    sp_tpl_details: "🎁 Detalles",
    capy_mkt_prog: "🟢 Comprando juntos · Faltan {n}",
    capy_mkt_done: "🎉 ¡Mercado completo!",
    capy_duo_start: "💛 Buen comienzo · Cada aporte cuenta",
    capy_duo_prog: "🟢 Van al {pct}% · ¡Ya casi llegan!",
    capy_duo_win: "🎉 ¡Meta alcanzada juntos!",
    capy_duo_use: "🔓 Disfrutando su meta en uso",
    capy_ann_calm: "🟢 Balance positivo · Vas por buen camino",
    capy_ann_warn: "🟡 Margen ajustado · Cerca del límite",
    capy_ann_over: "🔴 Gastaste más de lo que ingresó",
    capy_ann_win: "🎉 ¡Gran cierre! Ahorras más del 20%",
    duo_use_exp_excess_note: "⚠️ Supera la meta por {extra} · Solo ese extra afectará tu Saldo libre.",
    duo_use_exp_saved_toast: "✅ Gasto registrado en {name}",
    duo_use_exp_deleted_toast: "↩️ Gasto eliminado y saldo restaurado",
    duo_use_personal_title: "Pasar monto a cuenta personal",
    duo_use_personal_amt_lbl: "Monto a pasar",
    duo_use_personal_half: "Mitad (50%)",
    duo_use_personal_all: "Todo lo que queda",
    duo_use_personal_to_lbl: "Va hacia tu cuenta personal",
    duo_use_personal_hint: "💡 Se descuenta del fondo de la meta y suma a tu cuenta personal sin inflar tus ingresos.",
    duo_use_personal_btn: "↩️ Pasar monto",
    duo_use_personal_toast: "↩️ {amt} pasados a tu cuenta personal",
    duo_use_close_title: "Cerrar meta",
    duo_use_close_summary: "Total gastado: {spent} en {n} gasto(s)",
    duo_use_close_leftover: "Aún quedan {rem} sin usar. ¿Qué quieres hacer con este sobrante?",
    duo_use_move_other_lbl: "Mover sobrante a otra meta Dúo",
    duo_use_move_other_btn: "🎯 Mover a otra meta",
    duo_use_move_other_toast: "🎯 Sobrante movido a {name}",
    duo_use_finish_btn: "✅ Finalizar meta",
    duo_use_finished_toast: "🏆 Meta finalizada correctamente",
    duo_use_extra_tag: "extra meta",
    insufficient_balance_err: "Saldo insuficiente en {acc} (disponible: {bal})",
    saved_accounts_pill: "🐷 Ahorrado: {amt}",
    duo_msg_label: "💬 Mensaje para tu pareja (opcional)",
    duo_msg_hint: "Lo verá en el historial de aportes de Dúo",
    duo_msg_suggested: "✨ Sugerido porque llegan al {pct}% · Lo verá en el historial Dúo",
    duo_chip_1: "💪 ¡Vamos!",
    duo_chip_2: "✈️ Un paso más cerca",
    duo_chip_3: "❤️ Por nosotros",
    duo_chip_4: "🎉 ¡Lo logramos!",
    duo_milestone_25: "🌱 ¡Hito del 25% alcanzado!",
    duo_milestone_50: "🎯 ¡Hito del 50% alcanzado!",
    duo_milestone_75: "🔥 ¡Hito del 75% alcanzado!",
    duo_milestone_100: "🏆 ¡Meta completada al 100%!",
    cat_detected_hint: "✨ Detectado: {cat}",
    cat_fixed_match_prompt: "¿Marcar \"{name}\" como pagado?",
    cat_fixed_match_btn: "✅ Marcar pagado",
    uncat_review_title: "🏷️ Tienes {n} gasto(s) sin categoría hoy",
    uncat_review_cta: "Clasificar de un toque",
    chip_bonus: "Bono",
    chip_extra: "Extra",
    friend_prefix: "Amigo",
    delete_aria: "Eliminar",
    no_account_opt: "Sin cuenta",
    return_balance_title: "Devolver saldo antes de eliminar",
    return_balance_desc: "\"{name}\" tiene {amt}. Elige a qué cuenta regresa el dinero:",
    split_100_err: "Los porcentajes deben sumar 100% (actual: {sum}%)",
    discreet_export_confirm: "El modo discreto está activo. ¿Exportar el reporte con tus cifras reales visibles?",
    signout_sync_failed: "No pudimos subir tus últimos cambios a la nube. Conéctate a internet e intenta cerrar sesión de nuevo para no perder datos.",
    decrypt_fail_warning: "No pudimos leer tus datos locales cifrados. Se pausó el autoguardado para proteger tu información.",
    withdrawal_history_prefix: "Retiro",
    xfer_same_acc_err: "Elige dos cuentas diferentes.",
    xfer_need_two_err: "Crea al menos 2 cuentas para transferir saldo.",
    xfer_saved_toast: "⇄ Transferencia guardada sin afectar tus gastos",
    xfer_deleted_toast: "✓ Transferencia revertida en ambas cuentas",
    xfer_mark_as_transfer: "Es transferencia entre mis cuentas",
    xfer_mark_as_expense: "Registrar como gasto normal",
    xfer_bank_title: "Transferencia detectada",
    xfer_atm_badge: "Cajero → Efectivo",
    bills_title: "Pagos pendientes",
    bills_pay_btn: "Pagué",
    bills_overdue: "Vencido",
    bills_today: "Hoy",
    bills_in_days: "En {n} d",
    bills_day_n: "Día {n}",
    bills_confirm_title: "Confirmar pago",
    bills_confirm_btn: "Confirmar pago",
    bills_paid_toast: "✓ {name} marcado como pagado",
    bills_sub_tag: "Suscripción",
    cal_title: "Calendario del mes",
    cal_btn_title: "Calendario financiero",
    cal_payday_1: "Día de pago · Nómina 1",
    cal_payday_2: "Día de pago · Nómina 2",
    cal_payday_monthly: "Día de pago mensual",
    cal_legend_pay: "Pago",
    cal_legend_bill: "Fijos",
    cal_legend_debt: "Deudas",
    cal_legend_mov: "Movimientos",
    cal_heavy_banner: "Días pesados ({d1}–{d2}): se juntan {n} pagos por {total}.",
    cal_heavy_shortfall: "Te faltan {gap} respecto a tu saldo actual; apártalo con tiempo.",
    cal_day_empty: "Sin compromisos ni registros este día.",
    cal_debt_cut: "Fecha de corte",
    cal_debt_due: "Vencimiento de cuota",
    cal_paid_badge: "Pagado",
    pockets_days_left: "Faltan {n} días",
    pockets_quick_quota_btn: "+ Cuota ({amt})",
    tags_title: "Viajes y proyectos",
    tags_btn_title: "Etiquetas y proyectos",
    tag_input_ph: "#Etiqueta opcional (ej. #Vacaciones)",
    tag_preset_trip: "Vacaciones",
    tag_preset_home: "Casa",
    tag_preset_holiday: "Navidad",
    tag_preset_car: "Carro",
    tags_empty: "Aún no tienes etiquetas. Escribe #Viaje o elige una etiqueta al guardar un gasto.",
    tags_view_btn: "Ver gastos",
    tags_cap_btn: "Tope",
    tags_cap_ph: "Presupuesto opcional para #{tag}",
    tags_filter_lbl: "Mostrando #{tag}",
    tags_clear_btn: "Quitar filtro",
    tags_count_lbl: "{n} registros",
    debt_plan_empty_hint: "Al agregar una tarjeta o préstamo, aquí se activa tu plan para salir de deudas y el semáforo de fecha de corte.",
    fixed_short_lbl: "Fijo",
    cat_scope_lbl: "Cuándo aplica",
    cat_scope_both: "Ambas quincenas",
    cat_scope_both_short: "Ambas",
    cat_scope_q1: "Solo Nómina 1",
    cat_scope_q2: "Solo Nómina 2",
    repeat_next_biweekly_lbl: "Repetir en próximas quincenas",
    repeat_monthly_payroll_lbl: "Repetir cada mes en esta nómina",
    repeat_cats_default_biweekly_lbl: "Repetir categorías en próximas quincenas por defecto",
    reports_export_short: "Exportar",
    new_loan_btn: "+ Nuevo préstamo"
  },
  en: {
    auth_signin_tab: "Sign in",
    auth_signup_tab: "Create account",
    auth_reset_btn: "Forgot password?",
    auth_email_ph: "you@email.com",
    auth_pass_ph: "Password (min. 8 chars)",
    auth_vault_ph: "Optional vault key (defaults to password)",
    auth_signin_btn: "Sign in with email",
    auth_signup_btn: "Create private account",
    auth_reset_send: "Send recovery link",
    auth_sync_now: "Sync now",
    auth_google_btn: "Continue with Google",
    auth_or_email: "or with email",
    auth_google_active: "Google account · Private backup active",
    auth_private_active: "Private backup active",
    auth_google_unavailable: "Google sign-in is not available in this build yet.",
    auth_google_open_err: "Could not open Google sign-in. Check your connection and try again.",
    auth_google_ok: "✓ Signed in with Google. Private backup is active.",
    auth_google_ok_toast: "✓ Signed in with Google",
    auth_google_disabled: "Google sign-in needs to be enabled in your project settings.",
    auth_google_fail: "Could not finish Google sign-in. Please try again.",
    auth_cloud_unavailable: "⚠️ Cloud accounts are not available in this build. Check your connection or update the app.",
    auth_reset_sent: "✓ Check your email to reset your password.",
    auth_signup_confirm: "✓ Account created. Confirm your email and then sign in.",
    auth_signup_ok: "✓ Account created and private backup enabled.",
    auth_signin_ok: "✓ Signed in and data synced.",
    auth_generic_err: "Authentication error",
    auth_synced_now: "✓ Synced",
    auth_sync_err: "Could not sync",
    auth_signed_out: "✓ Signed out. Your data stays safe in the cloud — sign back in anytime.",
    group_profile: "Profile & appearance",
    your_name_ph: "Your name",
    group_cycle: "Income cycle & 50/30/20",
    group_privacy: "Privacy & lock",
    privacy_sub: "Your financial data is always kept private.",
    group_reminders: "Reminders",
    group_more: "More",
    backup_menu: "Backup & restore",
    backup_desc: "Save a password-protected backup file on your device or restore a previous copy.",
    backup_save_btn: "Save protected backup",
    backup_restore_btn: "Restore backup file",
    backup_export_desc: "Your backup will be password-protected before saving. Keep it in a safe place so you can restore it later.",
    backup_pass_ph: "Backup password (min. 6 chars)",
    backup_export_confirm: "Save backup",
    backup_pass_short: "Use at least 6 characters to protect your backup.",
    backup_decrypt_title: "🔓 Open protected backup",
    backup_decrypt_ph: "Backup password",
    backup_decrypt_btn: "Restore",
    backup_invalid_file: "⚠️ Invalid backup file",
    backup_restored_ok: "✓ Backup restored",
    backup_wrong_pass: "⚠️ Incorrect password or damaged file",
    pin_status_on: "PIN lock enabled",
    pin_status_off: "No screen lock",
    pin_enable_btn: "Enable PIN (4-6 digits)",
    pin_disable_btn: "Disable PIN",
    pin_change_btn: "Change PIN",
    pin_lock_now: "Lock now",
    pin_bio_lbl: "Unlock with fingerprint or face",
    pin_instant: "Instant",
    pin_start_discreet: "Hide amounts when opening",
    pin_privacy_screen: "Hide preview in recent apps",
    pin_new_ph: "PIN (4 to 6 digits)",
    pin_confirm_ph: "Confirm PIN",
    pin_save_btn: "Save PIN",
    pin_invalid_toast: "PIN must be 4 to 6 numeric digits.",
    pin_mismatch_toast: "PINs do not match.",
    pin_enabled_toast: "🔐 PIN enabled",
    pin_current_ph: "Enter your current PIN",
    pin_disable_confirm: "Disable lock",
    pin_wrong_toast: "Incorrect PIN",
    pin_disabled_toast: "🔓 Lock disabled",
    pin_new_change_ph: "New PIN (4 to 6 digits)",
    pin_confirm_change_ph: "Confirm new PIN",
    pin_update_btn: "Update PIN",
    pin_updated_toast: "🔐 PIN updated",
    bio_toggle_lbl: "Unlock with fingerprint or face",
    autolock_lbl: "Auto-lock when leaving app",
    bg_payday_lbl: "Payday / monthly cycle reminders",
    bg_debt_lbl: "Debt closing & due date alerts",
    bg_streak_lbl: "Daily streak & expense reminder",
    bg_streak_time_lbl: "Daily reminder time",
    bg_morning_lbl: "☀️ Morning brief (daily budget & upcoming bills)",
    bg_morning_time_lbl: "Morning alert time",
    bg_night_lbl: "🌙 Night review (pending items & end-of-day check)",
    bg_night_time_lbl: "Night alert time",
    notif_enabled_toast: "🔔 Notifications enabled",
    notif_check_toast: "🔔 Check system notification permissions",
    clean_start_btn: "Start fresh",
    clean_start_desc: "Existing accounts, movements and debts will be cleared so you can start fresh.",
    clean_start_confirm: "Yes, start clean",
    clean_start_ok: "✓ Clean account ready",
    cancel_btn: "Cancel",
    empty_resumen_title: "Your Compi! is ready from scratch",
    empty_resumen_sub: "Add your first account or log your first income to unlock your 50/30/20 plan.",
    empty_add_account: "Add account",
    empty_budget_title: "No categories here yet",
    empty_budget_sub: "Create your own categories with limits and Compi! will alert you at 80%.",
    empty_debt_sub: "Add credit cards, loans, or money lent so Compi! reminds you before every due date.",
    empty_add_debt: "Add card or debt",
    author_me: "Me",
    duo_note_connected: "🔒 Private protected room. Only people with this code can view or edit it.",
    duo_note_need_login: "🔒 Sign in to your account in Settings to sync Duo privately.",
    streak_modal_title: "🔥 Daily streak",
    streak_modal_desc: "Your streak updates automatically every day you open Compi!. Shields protect your streak if you miss 1 day.",
    streak_current: "Current",
    streak_best: "Best",
    streak_shields: "Shields",
    streak_today_pill: "Today completed · {n} total active days",
    got_it_btn: "Got it",
    streak_shield_toast: "🛡️ Shield protected your streak! {n} days",
    streak_updated_one: "🔥 Daily streak updated: 1 day",
    streak_updated_many: "🔥 Daily streak updated: {n} days",
    delete_account_btn: "Delete my account",
    delete_account_title: "Delete account",
    delete_account_desc: "This will permanently delete your account, your cloud backup, and all records on this device. This action cannot be undone.",
    delete_account_confirm: "Yes, delete permanently",
    delete_account_working: "Deleting account…",
    delete_account_ok: "✓ Your account and data have been deleted.",
    delete_account_err: "Could not delete your account. Check your connection and try again.",
    reports_menu: "Financial reports (PDF / Excel)",
    reports_btn_short: "Reports",
    reports_modal_title: "Financial reports",
    reports_modal_sub: "Generate a visual report with charts and personalized guidance based on your real numbers.",
    report_period_weekly: "Weekly",
    report_period_biweekly: "Biweekly",
    report_period_monthly: "Monthly",
    report_period_annual: "Annual",
    report_export_pdf: "Save / print as PDF",
    report_open_sheets: "Open in Google Sheets or Excel",
    report_export_excel: "Export Excel / Sheets (.xlsx)",
    report_pdf_ready: "📄 PDF preview ready to save",
    report_xlsx_ready: "📊 Excel / Google Sheets report ready",
    afford_title: "Can I afford it?",
    afford_sub: "Simulate a purchase before buying and protect your next payday.",
    afford_cta: "Check",
    afford_item_ph: "What are you thinking of buying?",
    afford_price_ph: "Price",
    afford_cash_tab: "Pay in full",
    afford_inst_tab: "Installments",
    afford_inst_lbl: "Number of installments (months)",
    afford_metric_daily: "Daily cushion",
    afford_metric_after: "Left after purchase",
    afford_metric_next: "Next payday",
    afford_days_to: "{n} days to {date}",
    afford_debt_ratio: "{pct}% debt load",
    afford_per_day: "/day",
    afford_save_wish: "Save to wish list",
    afford_update_wish: "Update wish",
    afford_buy_now: "Log purchase",
    afford_wish_saved: "✓ Saved to your wish list",
    afford_wish_bought: "✓ Purchase logged",
    afford_wishlist_title: "Wishes in mind",
    afford_buy_chip: "Buy",
    afford_prompt_price: "Enter a price to see if it fits without straining your next paycheck or month.",
    afford_inst_short: "{n} installments · {quota}/mo",
    capture_voice_btn: "By voice",
    capture_photo_btn: "By photo",
    capture_voice_listening: "🎙️ Listening… say the amount and concept",
    capture_voice_unavailable: "Voice dictation is not available in this browser.",
    capture_voice_parsed: "🎙️ Voice detected: \"{txt}\"",
    capture_voice_err: "Could not understand voice input. Please try again.",
    capture_photo_title: "Scan receipt or invoice",
    capture_photo_sub: "Take a photo or pick one from your gallery. Compi! reads the total and merchant on your device without uploading the image.",
    capture_photo_camera: "Take receipt photo",
    capture_photo_gallery: "Choose from gallery",
    capture_photo_scanning: "📷 Scanning receipt…",
    capture_photo_no_text: "No readable text found in the image. Try better lighting.",
    capture_photo_err: "Could not read the receipt photo.",
    capture_photo_parsed: "📷 Receipt scanned automatically. Review and save.",
    capture_photo_web_note: "Camera receipt scanning runs in the Android app. On web, paste receipt text below:",
    capture_photo_paste_ph: "Paste receipt or bank alert text here…",
    capture_photo_parse_btn: "Extract details",
    group_smart_capture: "Automatic bank capture",
    bank_push_enable_lbl: "Detect expenses from bank push notifications",
    bank_push_autosave_lbl: "Save automatically without confirmation",
    bank_push_perm_ok: "Notification access active",
    bank_push_perm_needed: "Notification access permission is needed in Android",
    bank_push_open_perm_btn: "Enable permission in Android",
    bank_push_note: "Detects expenses only (learns your categories and filters out income, failed charges, duplicates & transfers between your own accounts) 100% on-device.",
    bank_push_web_note: "Automatic bank push detection is available in the Android app.",
    bank_inbox_title: "Detected from bank",
    bank_inbox_confirm: "Confirm",
    bank_inbox_confirmed_toast: "✓ Bank expense logged",
    bank_inbox_autosaved_toast: "🔔 Bank expense auto-saved",
    bank_badge_transfer: "Between your accounts",
    bank_badge_recurring: "↻ Recurring",
    bank_badge_hike: "↑ Up +{pct}%",
    bank_badge_double: "⚠️ Possible double charge",
    bank_move_balance_btn: "Move balance",
    bank_transfer_done_toast: "🔄 Balance moved between your accounts (not counted as expense)",
    widget_balance_lbl: "Available",
    widget_streak_short: "🔥 {n} d",
    widget_voice_lbl: "🎙 Voice",
    widget_photo_lbl: "📷 Photo",
    widget_expense_lbl: "+ Expense",
    ant_title: "Small daily leaks",
    ant_sub_biweekly: "This payday cycle",
    ant_sub_monthly: "This month",
    ant_alert_line: "{total} in small leaks ({count} payments) · Yearly pace: {annual}",
    ant_alert_cta: "View details",
    ant_cycle_lbl: "This cycle",
    ant_monthly_est_lbl: "Monthly",
    ant_annual_est_lbl: "Yearly",
    ant_top_title: "Most repeated",
    ant_times_short: "{n}x",
    ant_times_one: "1 time",
    debt_plan_month_one: "1 month",
    debt_strip_lent_only: "Owed to you {amt} ({n})",
    debt_strip_lent_suffix: " · Owed to you {amt}",
    debt_strip_collect_btn: "Collect",
    voice_btn_aria: "Record by voice",
    photo_btn_aria: "Receipt photo or gallery",
    ant_subs_title: "Detected subscriptions",
    ant_subs_summary: "{monthly}/mo · {annual}/yr",
    ant_subs_hike: "↑ Up +{pct}%",
    ant_subs_payroll_tag: "Charged in {payroll}",
    ant_empty_msg: "All clear! No small leaks or active subscriptions detected in this period yet.",
    pockets_title: "Savings pockets",
    pockets_sub: "Set aside savings for personal goals and track every deposit cleanly.",
    pockets_new_btn: "+ New pocket",
    pockets_total_saved: "Saved in pockets",
    pockets_deposit_btn: "+ Deposit",
    pockets_withdraw_btn: "Withdraw",
    pockets_modal_new: "New savings pocket",
    pockets_modal_edit: "Edit pocket",
    pockets_name_ph: "e.g. Emergency fund, Car, Trip...",
    pockets_target_lbl: "Savings target",
    pockets_date_lbl: "Target date (optional)",
    pockets_icon_lbl: "Icon",
    pockets_plan_biweekly: "Suggested pace: {amt} per payday ({n} cycles)",
    pockets_plan_monthly: "Suggested pace: {amt} per month ({n} months)",
    pockets_done_badge: "Goal reached!",
    pockets_deposit_toast: "✓ Deposited to {name}",
    pockets_withdraw_toast: "✓ Withdrawn from {name}",
    pockets_transfer_acc_lbl: "Linked account",
    pockets_amount_lbl: "Amount",
    pockets_presets_lbl: "Quick ideas",
    pockets_preset_emergency: "Emergency fund",
    pockets_preset_vehicle: "Car & insurance",
    pockets_preset_trip: "Vacation",
    pockets_preset_edu: "Education",
    pockets_insufficient: "Amount exceeds the balance in this pocket.",
    voice_stop_btn: "Stop",
    voice_processing: "Processing what you said...",
    capture_gallery_btn: "Choose from gallery",
    widget_synced_toast: "✓ Synced {n} widget expense(s)",
    duo_goal_icon_lbl: "Icon",
    duo_goal_date_lbl: "Target date (optional)",
    duo_goal_quick_lbl: "Suggested deposit (optional)",
    duo_goal_pace_biweekly: "Each: {amt}/payday ({n} cycles)",
    duo_goal_pace_monthly: "Each: {amt}/month ({n} months)",
    duo_goal_remaining: "{amt} left",
    duo_goal_ms_25: "✨ Great start!",
    duo_goal_ms_50: "🔥 Halfway there!",
    duo_goal_ms_75: "🚀 Almost there!",
    duo_goal_ms_100: "🎉 Goal reached!",
    duo_goal_completed_badge: "🏆 Completed",
    duo_goal_mark_done: "Mark completed",
    duo_goal_reopen: "Reopen goal",
    duo_goal_partner_lbl: "Partner",
    duo_goal_contrib_btn: "+ Contribute",
    duo_goal_withdraw_btn: "Withdraw",
    duo_goal_note_ph: "Short note or cheer (optional)",
    duo_goal_withdraw_title: "Withdraw / Use goal",
    duo_goal_withdraw_err: "Amount exceeds this goal's saved balance.",
    duo_goal_withdraw_toast: "✓ Withdrawal logged in {name}",
    undo_btn: "Undo",
    mov_deleted_refund_toast: "✓ Deleted · {amt} returned to {acc}",
    purpose_from_acc_lbl: "From account",
    purpose_dest_lbl: "Savings destination",
    purpose_dest_general: "General savings",
    saldo_libre_lbl: "Free balance",
    saldo_libre_per_day: "{amt}/day",
    saldo_libre_modal_title: "Your Free balance",
    saldo_libre_avail: "Total available",
    saldo_libre_committed: "Upcoming commitments",
    saldo_libre_days: "Days until next payday",
    saldo_libre_daily_tip: "Suggested daily budget",
    saldo_libre_upcoming: "Pending bills before payday",
    saldo_libre_none: "No pending fixed bills or quotas left in this cycle.",
    saldo_libre_kind_fixed: "Fixed bill",
    saldo_libre_kind_debt: "Debt quota",
    saldo_libre_kind_sub: "Subscription",
    mov_search_ph: "Search by merchant, account, or category...",
    mov_search_summary: "{n} matches · Total: {total}",
    mov_search_empty: "No movements match that search.",
    split_btn_short: "Split",
    split_title: "Split bill",
    split_concept_ph: "e.g. Dinner with friends, Pizza, Gift...",
    split_total_ph: "Total bill amount",
    split_people_lbl: "Total people (including you)",
    split_tip_lbl: "Tip",
    split_friends_ph: "Friends' names, comma-separated",
    split_your_share: "Your share",
    split_each_friend: "Each friend owes",
    split_save_btn: "Save & create IOUs",
    split_saved_title: "✓ Bill split",
    split_wa_msg: "Hi! The bill for {title} came to {total} ({each} each). Thanks! 🙌",
    split_copy_wa: "Copy message for WhatsApp",
    split_copied_toast: "✓ WhatsApp message copied",
    comp_down: "👏 You spent {pct}% less than last month ({amt} less).",
    comp_up: "📊 Spending is {pct}% higher than last month (+{amt}).",
    comp_best_cat: "Down {pct}% in {cat}.",
    debt_plan_title: "Debt payoff plan",
    debt_plan_snowball: "Snowball",
    debt_plan_avalanche: "Highest quota",
    debt_plan_extra_ph: "Extra monthly payment (e.g. 50000)",
    debt_plan_first: "Focus first on",
    debt_plan_time: "Estimated time",
    debt_plan_months: "{n} months",
    debt_plan_saved_months: "You save {n} month(s)!",
    card_cut_good: "🟢 Great day to buy (longest grace period)",
    card_cut_ok: "🔵 Normal window · Cutoff in {n} d",
    card_cut_wait: "🟠 Wait {n} d for cutoff to get more time",
    wrapped_btn: "Your month",
    wrapped_title: "Your month in 1 card",
    wrapped_score: "Score {n}/100",
    wrapped_hide_amounts: "Hide amounts",
    wrapped_save_img: "Save image",
    wrapped_saved_lbl: "Saved",
    wrapped_rate_lbl: "Savings rate",
    wrapped_streak_lbl: "Active days",
    wrapped_moves_lbl: "Transactions",
    wrapped_img_toast: "✓ Card ready to share",
    hero_flip_avail: "Available",
    hero_committed_short: "Committed",
    hero_per_day_short: "Per day",
    hero_next_pay_short: "Next payday",
    hero_tap_detail: "Tap for Free balance",
    xfer_btn_short: "Transfer",
    xfer_modal_title: "Transfer between accounts",
    xfer_modal_edit: "Edit transfer",
    xfer_from_lbl: "From",
    xfer_to_lbl: "To",
    xfer_swap_btn: "Swap",
    xfer_note_ph: "Optional note (e.g. Cash withdrawal)",
    xfer_note_lbl: "Note",
    purpose_to_acc_lbl: "Goes to",
    purpose_create_sav_acc: "+ Create savings account",
    no_funded_accounts_msg: "You have no accounts with available balance",
    mov_expense_title_ph: "Free concept (e.g. Lunch, Uber, Groceries...)",
    split_loan_outflow_lbl: "Friends' share",
    reimbursement_lbl: "Reimbursement",
    debt_lent_source_lbl: "Paid from an account today? (optional)",
    debt_lent_no_deduct: "Do not deduct (previous loan)",
    duo_withdraw_from_lbl: "From (savings account)",
    duo_withdraw_no_source: "No linked savings account",
    duo_withdraw_note_ph: "Optional note (e.g. Flight tickets)",
    same_account_err: "Pick a different source and destination account",
    debt_strip_one: "1 debt this month · {amt}",
    debt_strip_many: "{n} debts this month · {amt}",
    debt_strip_pay_btn: "Pay",
    mov_deleted_toast: "✓ Movement deleted",
    mov_restored_toast: "↩ Movement restored",
    record_singular: "record",
    times_singular: "time",
    days_singular: "day",
    penalty_a_banner: "⚡ Recovering {amt} from yesterday",
    penalty_b_banner: "🐷 Savings fine: set aside {amt}",
    penalty_b_btn: "Save {amt}",
    penalty_b_done: "✓ Fine saved: {amt}",
    penalty_d_banner: "❄️ Recovery day · reduced daily cap",
    widget_green_lbl: "On track today",
    widget_amber_lbl: "Careful today",
    widget_red_lbl: "Over today's cap",
    widget_today_lbl: "Today",
    widget_left_today: "{amt} left of {cap}",
    widget_careful_today: "Only {amt} left today",
    widget_over_today: "Over by {amt}",
    widget_last_lbl: "Last entry",
    widget_next_lbl: "Next bill",
    widget_none_lbl: "None",
    purpose_view_detail: "View",
    show_daily_tip_lbl: "Show daily tip",
    daily_penalty_toggle_lbl: "Enable rotating daily penalties",
    daily_penalty_next_lbl: "Next penalty if you go over: {label}",
    penalty_name_a: "Next-day deduction",
    penalty_name_b: "Savings fine",
    penalty_name_d: "Recovery day",
    settings_group_widget: "Widget & daily control",
    settings_group_help: "Help",
    settings_cloud_ok: "☁️ Cloud backup up to date",
    settings_cloud_save_now: "Save now",
    settings_export_phone: "Export backup to phone",
    settings_import_phone: "Import backup from phone",
    bank_perm_short_notice: "Enable Compi! to log with your bank notifications",
    welcome_health_msg: "Welcome to your financial health 💙",
    welcome_hello_name: "Hi, {name}!",
    welcome_ask_name: "What would you like us to call you?",
    welcome_google_ready: "Your Google account is connected and cloud backup is active.",
    welcome_google_restored: "We restored your cloud backup.",
    welcome_continue_btn: "Continue",
    bank_prompt_title: "Log expenses effortlessly",
    bank_prompt_body: "Would you like Compi! to read notifications from your banks to help log your transactions automatically?",
    bank_prompt_yes: "Yes, enable",
    bank_prompt_no: "Not now",
    bank_prompt_privacy: "🔒 Only reads alerts from your banks on your phone; never reads chats or personal messages.",
    bank_perm_enabled_toast: "✅ All set! Compi! can now read your bank notifications to log your transactions.",
    settings_account_short: "Account",
    auth_continue_email_btn: "Continue with email",
    auth_back_btn: "← Back",
    welcome_email_ready: "Your account is ready and cloud backup is active.",
    bank_xfer_detected_title: "Transfer detected",
    bank_xfer_detected_ask: "How would you like to log it?",
    bank_xfer_as_saving_btn: "🐷 It's savings",
    bank_xfer_as_transfer_btn: "⇄ Transfer",
    bank_xfer_notif_title: "⇄ Transfer detected ({amt})",
    bank_xfer_notif_body: "{route} · Tap to mark as savings or transfer.",
    bank_xfer_saved_as_saving_toast: "🐷 Saved as period savings",
    bank_xfer_saved_as_transfer_toast: "⇄ Logged as transfer between accounts",
    duo_use_goal_btn: "🎉 Use goal",
    duo_in_use_badge: "🔓 In use",
    duo_use_modal_title: "Start using this goal",
    duo_use_modal_sub: "Track expenses from this fund without affecting your regular Free balance.",
    duo_use_days_lbl: "How many days? (optional, to see daily allowance)",
    duo_use_days_ph: "e.g. 4 days",
    duo_use_start_btn: "🎉 Enable In use mode",
    duo_use_avail_lbl: "Goal balance left",
    duo_use_spent_lbl: "Spent",
    duo_use_per_day_lbl: "Per day ({n} days)",
    duo_use_paid_by_lbl: "Paid in Duo",
    duo_use_add_exp_btn: "+ Expense",
    duo_use_to_personal_btn: "↩️ To personal",
    duo_use_close_btn: "✅ Close",
    duo_use_exp_title: "Goal expense",
    duo_use_exp_concept_ph: "e.g. Hotel, dinner, tickets...",
    duo_use_exp_who_lbl: "Who pays?",
    duo_use_exp_me: "Me",
    duo_use_exp_partner: "My partner",
    duo_use_exp_acc_lbl: "From account",
    duo_use_exp_partner_acc: "Partner's account (doesn't change my balances)",
    duo_use_exp_covered_note: "✅ Covered by goal · Does not affect your regular Free balance.",
    capy_res_calm: "🟢 All calm · Doing great today",
    capy_res_warn: "🟡 Heads up ({pct}%) · Near your limit",
    capy_res_over: "🔴 Over limit · Let's slow down",
    capy_res_win: "🎉 Savings goal met! Your compi celebrates",
    capy_bud_calm: "🟢 At {pct}% · Everything under control",
    capy_bud_warn: "🟡 At {pct}% · Watch the close",
    capy_bud_over: "🔴 Over by {extra}",
    capy_bud_sav_prog: "🟢 {pct}% of your savings goal",
    capy_bud_sav_win: "🎉 Savings goal met! Well done",
    capy_bud_empty_needs: "✨ Add your essential expenses",
    capy_bud_empty_wants: "✨ Set a cap for your wants",
    capy_bud_empty_savings: "✨ Create your first savings pocket",
    capy_duo_empty: "✨ Create your first shared goal",
    duo_goal_pace_biweekly_one: "Your pace: {amt} this cycle",
    duo_goal_pace_biweekly_many: "Your pace: {amt} × {n} cycles",
    duo_goal_pace_monthly_one: "Your pace: {amt} this month",
    duo_goal_pace_monthly_many: "Your pace: {amt} × {n} months",
    funding_need_account_title: "Create an account first",
    funding_need_account_desc: "Create your first account with your current balance so Compi! knows where the money comes from.",
    funding_need_income_desc: "Your accounts are at $0. Log an income first or update an account balance.",
    funding_create_acc_btn: "+ Add account",
    funding_add_income_btn: "+ Log income",
    savings_month_accum: "Total for {month}",
    setup_step_tag: "Final step · 20 sec",
    setup_title: "Set your pace",
    setup_desc: "Compi! adapts your paydays, budgets and alerts from day one. You can change this anytime.",
    setup_skip_btn: "Skip",
    setup_cur_lbl: "1. Your currency",
    setup_freq_lbl: "2. How do you get paid?",
    setup_biweekly_title: "📅 Biweekly",
    setup_biweekly_sub: "2 paydays/month (Q1 & Q2)",
    setup_monthly_title: "🗓️ Monthly",
    setup_monthly_sub: "1 cycle per month",
    setup_paydays_lbl: "3. Your paydays",
    setup_payday1_lbl: "Payday 1 (Day)",
    setup_payday2_lbl: "Payday 2 (Day)",
    setup_monthly_day_lbl: "Main payday",
    setup_split_lbl: "Split rule",
    setup_split_custom: "Customize ▾",
    setup_split_hide: "Hide ▴",
    setup_acc_lbl: "4. Your main account (optional)",
    setup_acc_name_ph: "Bank or account name",
    setup_acc_bal_ph: "Current balance",
    setup_acc_type_payroll: "Payroll",
    setup_acc_type_debit: "Debit",
    setup_acc_type_cash: "Cash",
    setup_save_btn: "Save & start ✨",
    setup_saved_toast: "✓ All set to start",
    capy_res_funded_empty: "✨ Log your first expense or saving",
    empty_resumen_funded_title: "Your balance is ready",
    empty_resumen_funded_sub: "Log your first expense, income or saving to track your progress in real time.",
    capy_debt_free: "🎉 Debt-free! Enjoy your peace",
    capy_debt_calm: "🟢 On track with payments this month",
    capy_debt_warn: "🟡 Payments pending this month",
    capy_debt_over: "🔴 Overdue payment · Prioritize this",
    capy_mkt_start: "🛒 Nothing to buy yet",
    boot_tagline: "Your money at ease",
    capy_res_empty: "👋 No activity yet · Log your first income",
    capy_ann_empty: "📊 No activity in {year} · Start by logging a movement",
    use_goal_early_btn: "🔓 Use savings",
    use_goal_early_note: "You have {saved} of {target}. You can use what you already saved without affecting your monthly budget.",
    sp_plan_title: "Spending plan",
    sp_plan_cta: "Plan how to spend it",
    sp_plan_edit_btn: "Edit",
    sp_plan_sub: "Split your saved money into items (optional) to track how you spend it.",
    sp_assigned_lbl: "Assigned",
    sp_rubro_name_ph: "e.g. Lodging, Food...",
    sp_add_rubro_btn: "Add item",
    sp_saved_toast: "📋 Spending plan saved",
    sp_rubro_select_lbl: "Plan item (optional)",
    sp_rubro_none: "No specific item",
    sp_tpl_trip: "Trip",
    sp_tpl_home: "Home",
    sp_tpl_event: "Event",
    sp_tpl_lodging: "🏨 Lodging",
    sp_tpl_transport: "✈️ Transport",
    sp_tpl_food: "🍽️ Food",
    sp_tpl_extras: "🎟️ Tours & extras",
    sp_tpl_materials: "🧱 Materials",
    sp_tpl_labor: "🛠️ Labor",
    sp_tpl_decor: "🛋️ Decor",
    sp_tpl_venue_food: "🍽️ Venue & food",
    sp_tpl_music_photo: "🎶 Music & photo",
    sp_tpl_details: "🎁 Details",
    capy_mkt_prog: "🟢 Shopping together · {n} left",
    capy_mkt_done: "🎉 Grocery list complete!",
    capy_duo_start: "💛 Great start · Every bit counts",
    capy_duo_prog: "🟢 At {pct}% · Almost there!",
    capy_duo_win: "🎉 Shared goal reached together!",
    capy_duo_use: "🔓 Enjoying your goal in use",
    capy_ann_calm: "🟢 Positive balance · On the right track",
    capy_ann_warn: "🟡 Tight margin · Close to limit",
    capy_ann_over: "🔴 Spent more than income",
    capy_ann_win: "🎉 Great wrap! Saving over 20%",
    duo_use_exp_excess_note: "⚠️ Exceeds goal by {extra} · Only the extra will count against Free balance.",
    duo_use_exp_saved_toast: "✅ Expense logged in {name}",
    duo_use_exp_deleted_toast: "↩️ Expense removed and balance restored",
    duo_use_personal_title: "Move amount to personal account",
    duo_use_personal_amt_lbl: "Amount to move",
    duo_use_personal_half: "Half (50%)",
    duo_use_personal_all: "All remaining",
    duo_use_personal_to_lbl: "To your personal account",
    duo_use_personal_hint: "💡 Deducted from the Duo goal and added to your personal account without inflating income.",
    duo_use_personal_btn: "↩️ Move amount",
    duo_use_personal_toast: "↩️ {amt} moved to your personal account",
    duo_use_close_title: "Close goal",
    duo_use_close_summary: "Total spent: {spent} across {n} expense(s)",
    duo_use_close_leftover: "{rem} remaining. What would you like to do with it?",
    duo_use_move_other_lbl: "Move remaining to another Duo goal",
    duo_use_move_other_btn: "🎯 Move to another goal",
    duo_use_move_other_toast: "🎯 Remaining moved to {name}",
    duo_use_finish_btn: "✅ Finish goal",
    duo_use_finished_toast: "🏆 Goal completed!",
    duo_use_extra_tag: "goal extra",
    insufficient_balance_err: "Insufficient balance in {acc} (available: {bal})",
    saved_accounts_pill: "🐷 Saved: {amt}",
    duo_msg_label: "💬 Message for your partner (optional)",
    duo_msg_hint: "They'll see it in Duo's contribution history",
    duo_msg_suggested: "✨ Suggested for reaching {pct}% · Visible in Duo history",
    duo_chip_1: "💪 Let's go!",
    duo_chip_2: "✈️ One step closer",
    duo_chip_3: "❤️ For us",
    duo_chip_4: "🎉 We did it!",
    duo_milestone_25: "🌱 25% milestone reached!",
    duo_milestone_50: "🎯 50% milestone reached!",
    duo_milestone_75: "🔥 75% milestone reached!",
    duo_milestone_100: "🏆 Goal 100% completed!",
    cat_detected_hint: "✨ Detected: {cat}",
    cat_fixed_match_prompt: "Mark \"{name}\" as paid?",
    cat_fixed_match_btn: "✅ Mark paid",
    uncat_review_title: "🏷️ You have {n} uncategorized expense(s) today",
    uncat_review_cta: "Classify in 1 tap",
    chip_bonus: "Bonus",
    chip_extra: "Extra",
    friend_prefix: "Friend",
    delete_aria: "Delete",
    no_account_opt: "No account",
    return_balance_title: "Return balance before deleting",
    return_balance_desc: "\"{name}\" has {amt}. Choose which account to return the money to:",
    split_100_err: "Percentages must add up to 100% (current: {sum}%)",
    discreet_export_confirm: "Discreet mode is on. Export report with real amounts visible?",
    signout_sync_failed: "Couldn't upload your latest changes to the cloud. Connect to the internet and try signing out again so you don't lose data.",
    decrypt_fail_warning: "Couldn't read your encrypted local data. Auto-save was paused to protect your information.",
    withdrawal_history_prefix: "Withdrawal",
    xfer_same_acc_err: "Pick two different accounts.",
    xfer_need_two_err: "Add at least 2 accounts to transfer funds.",
    xfer_saved_toast: "⇄ Transfer saved without changing expenses",
    xfer_deleted_toast: "✓ Transfer reversed on both accounts",
    xfer_mark_as_transfer: "Transfer between my accounts",
    xfer_mark_as_expense: "Save as regular expense",
    xfer_bank_title: "Transfer detected",
    xfer_atm_badge: "ATM → Cash",
    bills_title: "Upcoming bills",
    bills_pay_btn: "Paid",
    bills_overdue: "Overdue",
    bills_today: "Today",
    bills_in_days: "In {n} d",
    bills_day_n: "Day {n}",
    bills_confirm_title: "Confirm payment",
    bills_confirm_btn: "Confirm payment",
    bills_paid_toast: "✓ {name} marked as paid",
    bills_sub_tag: "Subscription",
    cal_title: "Monthly calendar",
    cal_btn_title: "Financial calendar",
    cal_payday_1: "Payday · Payroll 1",
    cal_payday_2: "Payday · Payroll 2",
    cal_payday_monthly: "Monthly payday",
    cal_legend_pay: "Payday",
    cal_legend_bill: "Bills",
    cal_legend_debt: "Debts",
    cal_legend_mov: "Activity",
    cal_heavy_banner: "Heavy days ({d1}–{d2}): {n} payments totaling {total}.",
    cal_heavy_shortfall: "Short by {gap} vs. current balance; set it aside early.",
    cal_day_empty: "No scheduled bills or entries on this day.",
    cal_debt_cut: "Statement cutoff",
    cal_debt_due: "Payment due",
    cal_paid_badge: "Paid",
    pockets_days_left: "{n} days left",
    pockets_quick_quota_btn: "+ Quota ({amt})",
    tags_title: "Trips & projects",
    tags_btn_title: "Tags & projects",
    tag_input_ph: "Optional #tag (e.g. #Vacation)",
    tag_preset_trip: "Vacation",
    tag_preset_home: "Home",
    tag_preset_holiday: "Holiday",
    tag_preset_car: "Car",
    tags_empty: "No tags yet. Type #Trip or pick a tag when saving an expense.",
    tags_view_btn: "View expenses",
    tags_cap_btn: "Budget",
    tags_cap_ph: "Optional budget for #{tag}",
    tags_filter_lbl: "Showing #{tag}",
    tags_clear_btn: "Clear filter",
    tags_count_lbl: "{n} entries",
    debt_plan_empty_hint: "Add a credit card or loan to unlock your debt payoff plan and cutoff date advisor.",
    fixed_short_lbl: "Fixed",
    cat_scope_lbl: "Applies to",
    cat_scope_both: "Both paydays",
    cat_scope_both_short: "Both",
    cat_scope_q1: "Payroll 1 only",
    cat_scope_q2: "Payroll 2 only",
    repeat_next_biweekly_lbl: "Repeat in upcoming paydays",
    repeat_monthly_payroll_lbl: "Repeat monthly on this payroll",
    repeat_cats_default_biweekly_lbl: "Repeat categories in upcoming paydays by default",
    reports_export_short: "Export",
    new_loan_btn: "+ New loan"
  },
  pt: {
    auth_signin_tab: "Entrar",
    auth_signup_tab: "Criar conta",
    auth_reset_btn: "Esqueceu a senha?",
    auth_email_ph: "voce@email.com",
    auth_pass_ph: "Senha (mín. 8 caracteres)",
    auth_vault_ph: "Chave opcional (padrão: sua senha)",
    auth_signin_btn: "Entrar com e-mail",
    auth_signup_btn: "Criar conta privada",
    auth_reset_send: "Enviar link de recuperação",
    auth_sync_now: "Sincronizar agora",
    auth_google_btn: "Continuar com o Google",
    auth_or_email: "ou com seu e-mail",
    auth_google_active: "Conta Google · Backup privado ativo",
    auth_private_active: "Backup privado ativo",
    auth_google_unavailable: "O login com Google ainda não está disponível nesta versão.",
    auth_google_open_err: "Não foi possível abrir o login com Google. Verifique sua conexão e tente novamente.",
    auth_google_ok: "✓ Sessão iniciada com Google. Seu backup privado está ativo.",
    auth_google_ok_toast: "✓ Sessão iniciada com Google",
    auth_google_disabled: "É necessário ativar o login com Google nas configurações do projeto.",
    auth_google_fail: "Não foi possível concluir o login com Google. Tente novamente.",
    auth_cloud_unavailable: "⚠️ O serviço de contas não está disponível nesta versão. Verifique sua conexão ou atualize o app.",
    auth_reset_sent: "✓ Verifique seu e-mail para redefinir sua senha.",
    auth_signup_confirm: "✓ Conta criada. Confirme seu e-mail e depois faça login.",
    auth_signup_ok: "✓ Conta criada e backup privado ativado.",
    auth_signin_ok: "✓ Sessão iniciada e dados sincronizados.",
    auth_generic_err: "Erro de autenticação",
    auth_synced_now: "✓ Sincronizado",
    auth_sync_err: "Não foi possível sincronizar",
    auth_signed_out: "✓ Sessão encerrada. Seus dados continuam seguros na nuvem; entre novamente quando quiser.",
    group_profile: "Perfil e aparência",
    your_name_ph: "Seu nome",
    group_cycle: "Ciclo de renda e 50/30/20",
    group_privacy: "Privacidade e bloqueio",
    privacy_sub: "Seus dados financeiros ficam sempre guardados em privado.",
    group_reminders: "Lembretes",
    group_more: "Mais",
    backup_menu: "Cópia de segurança",
    backup_desc: "Salve uma cópia protegida por senha no seu dispositivo ou restaure uma cópia anterior.",
    backup_save_btn: "Salvar cópia protegida",
    backup_restore_btn: "Restaurar cópia",
    backup_export_desc: "Sua cópia ficará protegida por senha antes de salvar. Guarde-a em local seguro para restaurar depois.",
    backup_pass_ph: "Senha da cópia (mín. 6 caracteres)",
    backup_export_confirm: "Salvar cópia",
    backup_pass_short: "Use pelo menos 6 caracteres para proteger sua cópia.",
    backup_decrypt_title: "🔓 Abrir cópia protegida",
    backup_decrypt_ph: "Senha da cópia",
    backup_decrypt_btn: "Restaurar",
    backup_invalid_file: "⚠️ Arquivo de backup inválido",
    backup_restored_ok: "✓ Cópia restaurada",
    backup_wrong_pass: "⚠️ Senha incorreta ou arquivo danificado",
    pin_status_on: "Bloqueio por PIN ativo",
    pin_status_off: "Sem bloqueio de tela",
    pin_enable_btn: "Ativar PIN (4-6 dígitos)",
    pin_disable_btn: "Desativar PIN",
    pin_change_btn: "Alterar PIN",
    pin_lock_now: "Bloquear agora",
    pin_bio_lbl: "Desbloquear com digital ou rosto",
    pin_instant: "Ao sair",
    pin_start_discreet: "Ocultar valores ao abrir",
    pin_privacy_screen: "Ocultar prévia em apps recentes",
    pin_new_ph: "PIN (4 a 6 dígitos)",
    pin_confirm_ph: "Confirmar PIN",
    pin_save_btn: "Salvar PIN",
    pin_invalid_toast: "O PIN deve ter entre 4 e 6 dígitos numéricos.",
    pin_mismatch_toast: "Os PINs não coincidem.",
    pin_enabled_toast: "🔐 PIN ativado",
    pin_current_ph: "Digite seu PIN atual",
    pin_disable_confirm: "Desativar bloqueio",
    pin_wrong_toast: "PIN incorreto",
    pin_disabled_toast: "🔓 Bloqueio desativado",
    pin_new_change_ph: "Novo PIN (4 a 6 dígitos)",
    pin_confirm_change_ph: "Confirmar novo PIN",
    pin_update_btn: "Atualizar PIN",
    pin_updated_toast: "🔐 PIN atualizado",
    bio_toggle_lbl: "Desbloquear com digital ou rosto",
    autolock_lbl: "Bloquear ao sair do app",
    bg_payday_lbl: "Lembretes de pagamento / início do mês",
    bg_debt_lbl: "Alertas de fechamento e vencimento de dívidas",
    bg_streak_lbl: "Lembrete diário de sequência e gastos",
    bg_streak_time_lbl: "Horário do lembrete diário",
    bg_morning_lbl: "☀️ Resumo da manhã (limite do dia e contas)",
    bg_morning_time_lbl: "Horário do aviso da manhã",
    bg_night_lbl: "🌙 Revisão da noite (pendências e fechamento)",
    bg_night_time_lbl: "Horário do aviso da noite",
    notif_enabled_toast: "🔔 Notificações ativadas",
    notif_check_toast: "🔔 Verifique as permissões do sistema",
    clean_start_btn: "Começar do zero",
    clean_start_desc: "As contas, lançamentos e dívidas serão limpos para começar com seus dados reais.",
    clean_start_confirm: "Sim, começar limpo",
    clean_start_ok: "✓ Conta limpa pronta",
    cancel_btn: "Cancelar",
    empty_resumen_title: "Seu Compi! está pronto do zero",
    empty_resumen_sub: "Adicione sua primeira conta ou registre sua primeira entrada para ativar seu plano 50/30/20.",
    empty_add_account: "Criar conta",
    empty_budget_title: "Ainda não há categorias aqui",
    empty_budget_sub: "Crie suas categorias com limite e o Compi! avisará ao chegar em 80%.",
    empty_debt_sub: "Cadastre cartões, empréstimos ou valores emprestados para receber alertas antes do vencimento.",
    empty_add_debt: "Cadastrar cartão ou dívida",
    author_me: "Eu",
    duo_note_connected: "🔒 Sala privada e protegida. Somente quem tiver este código pode ver ou editar.",
    duo_note_need_login: "🔒 Faça login na sua conta em Ajustes para sincronizar o Duo em privado.",
    streak_modal_title: "🔥 Sua sequência diária",
    streak_modal_desc: "Sua sequência é registrada automaticamente todo dia que você abre o Compi!. Os escudos protegem sua sequência se esquecer 1 dia.",
    streak_current: "Atual",
    streak_best: "Melhor",
    streak_shields: "Escudos",
    streak_today_pill: "Hoje concluído · {n} dias ativos no total",
    got_it_btn: "Entendi",
    streak_shield_toast: "🛡️ O escudo protegeu sua sequência! {n} dias seguidos",
    streak_updated_one: "🔥 Sequência atualizada! 1 dia seguido",
    streak_updated_many: "🔥 Sequência atualizada! {n} dias seguidos",
    delete_account_btn: "Excluir minha conta",
    delete_account_title: "Excluir conta",
    delete_account_desc: "Esta ação excluirá permanentemente sua conta, seu backup na nuvem e todos os registros neste dispositivo. Não pode ser desfeita.",
    delete_account_confirm: "Sim, excluir permanentemente",
    delete_account_working: "Excluindo conta…",
    delete_account_ok: "✓ Sua conta e seus dados foram excluídos.",
    delete_account_err: "Não foi possível excluir sua conta. Verifique sua conexão e tente novamente.",
    reports_menu: "Relatórios financeiros (PDF / Excel)",
    reports_btn_short: "Relatórios",
    reports_modal_title: "Relatórios financeiros",
    reports_modal_sub: "Gere seu resumo com gráficos e recomendações personalizadas com base nos seus números reais.",
    report_period_weekly: "Semanal",
    report_period_biweekly: "Quinzenal",
    report_period_monthly: "Mensal",
    report_period_annual: "Anual",
    report_export_pdf: "Salvar / imprimir em PDF",
    report_open_sheets: "Abrir no Google Sheets ou Excel",
    report_export_excel: "Exportar Excel / Sheets (.xlsx)",
    report_pdf_ready: "📄 Prévia em PDF pronta para salvar",
    report_xlsx_ready: "📊 Relatório Excel / Google Sheets gerado",
    afford_title: "Cabe no bolso?",
    afford_sub: "Simule uma compra antes de decidir e proteja seu próximo pagamento.",
    afford_cta: "Simular",
    afford_item_ph: "O que você tem em mente? (ex. Fones, tênis...)",
    afford_price_ph: "Preço",
    afford_cash_tab: "À vista",
    afford_inst_tab: "Parcelado",
    afford_inst_lbl: "Número de parcelas (meses)",
    afford_metric_daily: "Margem diária",
    afford_metric_after: "Livre após compra",
    afford_metric_next: "Próximo pagamento",
    afford_days_to: "{n} dias até {date}",
    afford_debt_ratio: "{pct}% em dívidas",
    afford_per_day: "/dia",
    afford_save_wish: "Salvar nos desejos",
    afford_update_wish: "Atualizar desejo",
    afford_buy_now: "Registrar compra",
    afford_wish_saved: "✓ Salvo nos seus desejos",
    afford_wish_bought: "✓ Compra registrada",
    afford_wishlist_title: "Desejos em mente",
    afford_buy_chip: "Comprar",
    afford_prompt_price: "Digite o preço para ver se cabe sem apertar seu próximo pagamento ou mês.",
    afford_inst_short: "{n} parcelas · {quota}/mês",
    capture_voice_btn: "Por voz",
    capture_photo_btn: "Por foto",
    capture_voice_listening: "🎙️ Ouvindo… diga o valor e a descrição",
    capture_voice_unavailable: "O ditado por voz não está disponível neste navegador.",
    capture_voice_parsed: "🎙️ Detectado por voz: \"{txt}\"",
    capture_voice_err: "Não foi possível entender o áudio. Tente novamente.",
    capture_photo_title: "Escanear recibo ou nota",
    capture_photo_sub: "Tire uma foto ou escolha da galeria. O Compi! lê o total e o local no seu celular sem enviar a imagem.",
    capture_photo_camera: "Tirar foto do recibo",
    capture_photo_gallery: "Escolher foto da galeria",
    capture_photo_scanning: "📷 Lendo recibo…",
    capture_photo_no_text: "Nenhum texto legível encontrado na imagem. Tente com mais luz.",
    capture_photo_err: "Não foi possível ler a foto do recibo.",
    capture_photo_parsed: "📷 Recibo lido automaticamente. Revise e salve.",
    capture_photo_web_note: "O scanner pela câmera funciona no app Android. Na web, cole o texto do recibo abaixo:",
    capture_photo_paste_ph: "Cole aqui o texto do recibo ou notificação…",
    capture_photo_parse_btn: "Ler texto",
    group_smart_capture: "Registro automático (Bancos)",
    bank_push_enable_lbl: "Detectar gastos por notificações de bancos",
    bank_push_autosave_lbl: "Salvar automaticamente sem confirmar",
    bank_push_perm_ok: "Permissão de notificações ativa",
    bank_push_perm_needed: "É necessário ativar o acesso às notificações no Android",
    bank_push_open_perm_btn: "Ativar permissão no Android",
    bank_push_note: "Detecta apenas gastos (aprende suas categorias e ignora receitas, erros, duplicados e transferências entre suas próprias contas). Tudo é processado no celular.",
    bank_push_web_note: "A detecção automática de notificações bancárias está disponível no app Android.",
    bank_inbox_title: "Detectados do banco",
    bank_inbox_confirm: "Confirmar",
    bank_inbox_confirmed_toast: "✓ Gasto bancário registrado",
    bank_inbox_autosaved_toast: "🔔 Gasto bancário salvo automaticamente",
    bank_badge_transfer: "Entre suas contas",
    bank_badge_recurring: "↻ Recorrente",
    bank_badge_hike: "↑ Subiu +{pct}%",
    bank_badge_double: "⚠️ Possível cobrança dupla",
    bank_move_balance_btn: "Mover saldo",
    bank_transfer_done_toast: "🔄 Saldo movido entre suas contas (sem contar como gasto)",
    widget_balance_lbl: "Disponível",
    widget_streak_short: "🔥 {n} d",
    widget_voice_lbl: "🎙 Voz",
    widget_photo_lbl: "📷 Foto",
    widget_expense_lbl: "+ Gasto",
    ant_title: "Gastos formiga",
    ant_sub_biweekly: "Esta quinzena",
    ant_sub_monthly: "Este mês",
    ant_alert_line: "Você soma {total} em gastos formiga ({count} compras) · Ao ano: {annual}",
    ant_alert_cta: "Ver detalhe",
    ant_cycle_lbl: "Neste ciclo",
    ant_monthly_est_lbl: "Ao mês",
    ant_annual_est_lbl: "Ao ano",
    ant_top_title: "O que mais se repete",
    ant_times_short: "{n} vezes",
    ant_times_one: "1 vez",
    debt_plan_month_one: "1 mês",
    debt_strip_lent_only: "A receber {amt} ({n})",
    debt_strip_lent_suffix: " · A receber {amt}",
    debt_strip_collect_btn: "Cobrar",
    voice_btn_aria: "Registrar por voz",
    photo_btn_aria: "Foto ou galeria do recibo",
    ant_subs_title: "Assinaturas detectadas",
    ant_subs_summary: "{monthly}/mês · {annual}/ano",
    ant_subs_hike: "↑ Subiu +{pct}%",
    ant_subs_payroll_tag: "Cobrada na {payroll}",
    ant_empty_msg: "Tudo tranquilo! Ainda não detectamos gastos formiga nem assinaturas neste período.",
    pockets_title: "Bolsos de poupança",
    pockets_sub: "Separe sua poupança por objetivos pessoais e acompanhe tudo sem misturar.",
    pockets_new_btn: "+ Novo bolso",
    pockets_total_saved: "Guardado nos bolsos",
    pockets_deposit_btn: "+ Depositar",
    pockets_withdraw_btn: "Retirar",
    pockets_modal_new: "Novo bolso de poupança",
    pockets_modal_edit: "Editar bolso",
    pockets_name_ph: "Ex. Reserva de emergência, Carro, Viagem...",
    pockets_target_lbl: "Meta de poupança",
    pockets_date_lbl: "Data objetivo (opcional)",
    pockets_icon_lbl: "Ícone",
    pockets_plan_biweekly: "Ritmo sugerido: {amt} por quinzena ({n} quinzenas)",
    pockets_plan_monthly: "Ritmo sugerido: {amt} por mês ({n} meses)",
    pockets_done_badge: "Meta alcançada!",
    pockets_deposit_toast: "✓ Depositado em {name}",
    pockets_withdraw_toast: "✓ Retirado de {name}",
    pockets_transfer_acc_lbl: "Conta vinculada",
    pockets_amount_lbl: "Valor",
    pockets_presets_lbl: "Ideias rápidas",
    pockets_preset_emergency: "Reserva de emergência",
    pockets_preset_vehicle: "Carro / Seguro",
    pockets_preset_trip: "Férias",
    pockets_preset_edu: "Educação",
    pockets_insufficient: "O valor excede o saldo deste bolso.",
    voice_stop_btn: "Parar",
    voice_processing: "Processando o que você disse...",
    capture_gallery_btn: "Escolher da galeria",
    widget_synced_toast: "✓ {n} gasto(s) do widget sincronizados",
    duo_goal_icon_lbl: "Ícone",
    duo_goal_date_lbl: "Data objetivo (opcional)",
    duo_goal_quick_lbl: "Aporte sugerido (opcional)",
    duo_goal_pace_biweekly: "Cada um: {amt}/quinzena ({n} quinzenas)",
    duo_goal_pace_monthly: "Cada um: {amt}/mês ({n} meses)",
    duo_goal_remaining: "Faltam {amt}",
    duo_goal_ms_25: "✨ Ótimo começo!",
    duo_goal_ms_50: "🔥 Já passaram da metade!",
    duo_goal_ms_75: "🚀 Reta final!",
    duo_goal_ms_100: "🎉 Meta alcançada!",
    duo_goal_completed_badge: "🏆 Concluída",
    duo_goal_mark_done: "Marcar concluída",
    duo_goal_reopen: "Reabrir meta",
    duo_goal_partner_lbl: "Parceiro(a)",
    duo_goal_contrib_btn: "+ Contribuir",
    duo_goal_withdraw_btn: "Retirar",
    duo_goal_note_ph: "Recado ou mensagem de incentivo (opcional)",
    duo_goal_withdraw_title: "Retirar / Usar meta",
    duo_goal_withdraw_err: "O valor excede o saldo guardado nesta meta.",
    duo_goal_withdraw_toast: "✓ Retirada registrada em {name}",
    undo_btn: "Desfazer",
    mov_deleted_refund_toast: "✓ Excluído · {amt} devolvidos para {acc}",
    purpose_from_acc_lbl: "Sai da conta",
    purpose_dest_lbl: "Destino da poupança",
    purpose_dest_general: "Poupança geral",
    saldo_libre_lbl: "Saldo livre",
    saldo_libre_per_day: "{amt}/dia",
    saldo_libre_modal_title: "Seu Saldo livre",
    saldo_libre_avail: "Disponível total",
    saldo_libre_committed: "Comprometido próximo",
    saldo_libre_days: "Dias até o próximo pagamento",
    saldo_libre_daily_tip: "Margem diária sugerida",
    saldo_libre_upcoming: "Pagamentos pendentes antes de receber",
    saldo_libre_none: "Você não tem contas fixas nem parcelas pendentes neste ciclo.",
    saldo_libre_kind_fixed: "Conta fixa",
    saldo_libre_kind_debt: "Parcela dívida",
    saldo_libre_kind_sub: "Assinatura",
    mov_search_ph: "Buscar por loja, conta ou categoria...",
    mov_search_summary: "{n} resultados · Total: {total}",
    mov_search_empty: "Não encontramos movimentos com essa busca.",
    split_btn_short: "Dividir",
    split_title: "Dividir conta",
    split_concept_ph: "Ex. Jantar com amigos, Pizza, Presente...",
    split_total_ph: "Valor total da conta",
    split_people_lbl: "Total de pessoas (incluindo você)",
    split_tip_lbl: "Gorjeta",
    split_friends_ph: "Amigos separados por vírgula (opcional)",
    split_your_share: "Sua parte (gasto)",
    split_each_friend: "Cada amigo te deve",
    split_save_btn: "Salvar e criar cobranças",
    split_saved_title: "✓ Conta dividida",
    split_wa_msg: "Oi! A conta de {title} ficou em {total} ({each} cada um). Obrigado! 🙌",
    split_copy_wa: "Copiar mensagem para WhatsApp",
    split_copied_toast: "✓ Mensagem copiada para WhatsApp",
    comp_down: "👏 Você gastou {pct}% menos que no mês passado ({amt} a menos).",
    comp_up: "📊 Seus gastos estão {pct}% maiores que no mês passado (+{amt}).",
    comp_best_cat: "Você reduziu {pct}% em {cat}.",
    debt_plan_title: "Plano para sair das dívidas",
    debt_plan_snowball: "Bola de neve",
    debt_plan_avalanche: "Parcela mais alta",
    debt_plan_extra_ph: "Extra mensal (ex. 50000)",
    debt_plan_first: "Foque primeiro em",
    debt_plan_time: "Tempo estimado",
    debt_plan_months: "{n} meses",
    debt_plan_saved_months: "Você economiza {n} mês(es)!",
    card_cut_good: "🟢 Bom dia para comprar (mais prazo)",
    card_cut_ok: "🔵 Prazo normal · Fechamento em {n} d",
    card_cut_wait: "🟠 Espere {n} d pelo fechamento para mais prazo",
    wrapped_btn: "Seu mês",
    wrapped_title: "Seu mês em 1 cartão",
    wrapped_score: "Nota {n}/100",
    wrapped_hide_amounts: "Ocultar valores",
    wrapped_save_img: "Salvar imagem",
    wrapped_saved_lbl: "Poupado",
    wrapped_rate_lbl: "Taxa de poupança",
    wrapped_streak_lbl: "Dias ativos",
    wrapped_moves_lbl: "Movimentos",
    wrapped_img_toast: "✓ Cartão pronto para compartilhar",
    hero_flip_avail: "Disponível",
    hero_committed_short: "Comprometido",
    hero_per_day_short: "Por dia",
    hero_next_pay_short: "Próx. pago",
    hero_tap_detail: "Toque para Saldo livre",
    xfer_btn_short: "Transferir",
    xfer_modal_title: "Transferir entre contas",
    xfer_modal_edit: "Editar transferência",
    xfer_from_lbl: "De",
    xfer_to_lbl: "Para",
    xfer_swap_btn: "Inverter",
    xfer_note_ph: "Nota opcional (ex. Saque em dinheiro)",
    xfer_note_lbl: "Nota",
    purpose_to_acc_lbl: "Vai para",
    purpose_create_sav_acc: "+ Criar conta poupança",
    no_funded_accounts_msg: "Você não tem contas com saldo disponível",
    mov_expense_title_ph: "Conceito livre (ex. Almoço, Uber, Mercado...)",
    split_loan_outflow_lbl: "Parte dos amigos",
    reimbursement_lbl: "Reembolso",
    debt_lent_source_lbl: "Saiu de alguma conta hoje? (opcional)",
    debt_lent_no_deduct: "Não descontar (empréstimo anterior)",
    duo_withdraw_from_lbl: "Sai de (conta poupança)",
    duo_withdraw_no_source: "Sem conta poupança vinculada",
    duo_withdraw_note_ph: "Nota opcional (ex. Passagens aéreas)",
    same_account_err: "Escolha contas diferentes para origem e destino",
    debt_strip_one: "1 dívida este mês · {amt}",
    debt_strip_many: "{n} dívidas este mês · {amt}",
    debt_strip_pay_btn: "Pagar",
    mov_deleted_toast: "✓ Registro excluído",
    mov_restored_toast: "↩ Registro restaurado",
    record_singular: "registro",
    times_singular: "vez",
    days_singular: "dia",
    penalty_a_banner: "⚡ Recuperando {amt} de ontem",
    penalty_b_banner: "🐷 Multa na poupança: guarde {amt}",
    penalty_b_btn: "Guardar {amt}",
    penalty_b_done: "✓ Multa guardada: {amt}",
    penalty_d_banner: "❄️ Dia de recuperação · limite reduzido",
    widget_green_lbl: "No ritmo hoje",
    widget_amber_lbl: "Cuidado hoje",
    widget_red_lbl: "Passou do limite",
    widget_today_lbl: "Hoje",
    widget_left_today: "Faltam {amt} de {cap}",
    widget_careful_today: "Só restam {amt} hoje",
    widget_over_today: "Passou {amt}",
    widget_last_lbl: "Último registro",
    widget_next_lbl: "Próxima conta",
    widget_none_lbl: "Nenhum",
    purpose_view_detail: "Ver",
    show_daily_tip_lbl: "Mostrar dica diária",
    daily_penalty_toggle_lbl: "Ativar penalidades rotativas diárias",
    daily_penalty_next_lbl: "Próxima penalidade se ultrapassar: {label}",
    penalty_name_a: "Desconto no dia seguinte",
    penalty_name_b: "Multa na poupança",
    penalty_name_d: "Dia de recuperação",
    settings_group_widget: "Widget e controle diário",
    settings_group_help: "Ajuda",
    settings_cloud_ok: "☁️ Cópia na nuvem em dia",
    settings_cloud_save_now: "Salvar agora",
    settings_export_phone: "Exportar cópia para o celular",
    settings_import_phone: "Importar cópia do celular",
    bank_perm_short_notice: "Ative o Compi! para registrar com as notificações dos seus bancos",
    welcome_health_msg: "Bem-vindo à sua saúde financeira 💙",
    welcome_hello_name: "Olá, {name}!",
    welcome_ask_name: "Como gostaria que chamássemos você?",
    welcome_google_ready: "Sua conta Google foi conectada e sua cópia na nuvem está ativa.",
    welcome_google_restored: "Recuperamos sua cópia da nuvem.",
    welcome_continue_btn: "Continuar",
    bank_prompt_title: "Registre seus gastos sem esforço",
    bank_prompt_body: "Quer que o Compi! leia as notificações dos seus bancos para ajudar a anotar seus movimentos automaticamente?",
    bank_prompt_yes: "Sim, ativar",
    bank_prompt_no: "Agora não",
    bank_prompt_privacy: "🔒 Lê apenas avisos dos seus bancos no celular; nunca lê conversas nem mensagens pessoais.",
    bank_perm_enabled_toast: "✅ Pronto! O Compi! já pode ler as notificações dos seus bancos para registrar seus movimentos.",
    settings_account_short: "Conta",
    auth_continue_email_btn: "Continuar com e-mail",
    auth_back_btn: "← Voltar",
    welcome_email_ready: "Sua conta foi criada e sua cópia na nuvem está ativa.",
    bank_xfer_detected_title: "Transferência detectada",
    bank_xfer_detected_ask: "Como você quer registrá-la?",
    bank_xfer_as_saving_btn: "🐷 É poupança",
    bank_xfer_as_transfer_btn: "⇄ Transferência",
    bank_xfer_notif_title: "⇄ Transferência detectada ({amt})",
    bank_xfer_notif_body: "{route} · Toque para indicar se é poupança ou transferência.",
    bank_xfer_saved_as_saving_toast: "🐷 Guardado como poupança do período",
    bank_xfer_saved_as_transfer_toast: "⇄ Registrado como transferência entre contas",
    duo_use_goal_btn: "🎉 Usar meta",
    duo_in_use_badge: "🔓 Em uso",
    duo_use_modal_title: "Começar a usar esta meta",
    duo_use_modal_sub: "Controle seus gastos sem afetar seu Saldo livre do período.",
    duo_use_days_lbl: "Quantos dias dura o plano? (opcional, para ver o valor por dia)",
    duo_use_days_ph: "Ex. 4 dias",
    duo_use_start_btn: "🎉 Ativar modo Em uso",
    duo_use_avail_lbl: "Disponível da meta",
    duo_use_spent_lbl: "Gasto",
    duo_use_per_day_lbl: "Por dia ({n} dias)",
    duo_use_paid_by_lbl: "Pago no Duo",
    duo_use_add_exp_btn: "+ Gasto",
    duo_use_to_personal_btn: "↩️ Para pessoal",
    duo_use_close_btn: "✅ Encerrar",
    duo_use_exp_title: "Gasto da meta",
    duo_use_exp_concept_ph: "Ex. Hotel, jantar, ingressos...",
    duo_use_exp_who_lbl: "Quem paga?",
    duo_use_exp_me: "Eu",
    duo_use_exp_partner: "Meu par",
    duo_use_exp_acc_lbl: "Sai da conta",
    duo_use_exp_partner_acc: "Conta do meu par (não altera meus saldos)",
    duo_use_exp_covered_note: "✅ Coberto pela meta · Não afeta seu Saldo livre do período.",
    capy_res_calm: "🟢 Tudo calmo · Você está indo muito bem",
    capy_res_warn: "🟡 Atenção ({pct}%) · Perto do limite",
    capy_res_over: "🔴 Passou do limite · Vamos desacelerar",
    capy_res_win: "🎉 Meta de economia cumprida!",
    capy_bud_calm: "🟢 Em {pct}% · Tudo sob controle",
    capy_bud_warn: "🟡 Em {pct}% · Cuide do fechamento",
    capy_bud_over: "🔴 Passou por {extra}",
    capy_bud_sav_prog: "🟢 {pct}% da sua meta de economia",
    capy_bud_sav_win: "🎉 Meta de economia cumprida!",
    capy_bud_empty_needs: "✨ Adicione seus gastos essenciais",
    capy_bud_empty_wants: "✨ Defina um limite para seus desejos",
    capy_bud_empty_savings: "✨ Crie seu primeiro cofrinho",
    capy_duo_empty: "✨ Crie a primeira meta juntos",
    duo_goal_pace_biweekly_one: "Seu ritmo: {amt} nesta quinzena",
    duo_goal_pace_biweekly_many: "Seu ritmo: {amt} × {n} quinzenas",
    duo_goal_pace_monthly_one: "Seu ritmo: {amt} neste mês",
    duo_goal_pace_monthly_many: "Seu ritmo: {amt} × {n} meses",
    funding_need_account_title: "Crie uma conta primeiro",
    funding_need_account_desc: "Crie primeiro sua conta com o saldo atual para sabermos de onde sai o dinheiro.",
    funding_need_income_desc: "Suas contas estão zeradas. Registre primeiro uma renda ou atualize seu saldo.",
    funding_create_acc_btn: "+ Criar conta",
    funding_add_income_btn: "+ Registrar renda",
    savings_month_accum: "Acumulado de {month}",
    setup_step_tag: "Passo final · 20 seg",
    setup_title: "Configure seu ritmo",
    setup_desc: "Assim o Compi! adapta datas, orçamentos e alertas desde o primeiro dia. Você pode mudar quando quiser.",
    setup_skip_btn: "Pular",
    setup_cur_lbl: "1. Sua moeda",
    setup_freq_lbl: "2. Como você recebe?",
    setup_biweekly_title: "📅 Quinzenal",
    setup_biweekly_sub: "2 pagamentos/mês (Q1 e Q2)",
    setup_monthly_title: "🗓️ Mensal",
    setup_monthly_sub: "1 ciclo por mês",
    setup_paydays_lbl: "3. Suas datas de pagamento",
    setup_payday1_lbl: "Pagamento Q1 (Dia)",
    setup_payday2_lbl: "Pagamento Q2 (Dia)",
    setup_monthly_day_lbl: "Dia principal de pagamento",
    setup_split_lbl: "Distribuição",
    setup_split_custom: "Personalizar ▾",
    setup_split_hide: "Ocultar ▴",
    setup_acc_lbl: "4. Sua conta principal (opcional)",
    setup_acc_name_ph: "Nome do banco ou conta",
    setup_acc_bal_ph: "Saldo atual",
    setup_acc_type_payroll: "Salário",
    setup_acc_type_debit: "Débito",
    setup_acc_type_cash: "Dinheiro",
    setup_save_btn: "Salvar e começar ✨",
    setup_saved_toast: "✓ Tudo pronto para começar",
    capy_res_funded_empty: "✨ Registre seu primeiro gasto ou poupança",
    empty_resumen_funded_title: "Seu saldo já está pronto",
    empty_resumen_funded_sub: "Registre seu primeiro gasto, entrada ou poupança para acompanhar seu progresso em tempo real.",
    capy_debt_free: "🎉 Livre de dívidas! Aproveite a paz",
    capy_debt_calm: "🟢 Em dia com as parcelas do mês",
    capy_debt_warn: "🟡 Você tem parcelas pendentes neste mês",
    capy_debt_over: "🔴 Parcela vencida · Priorize este pagamento",
    capy_mkt_start: "🛒 Nada para comprar ainda",
    boot_tagline: "Seu dinheiro em paz",
    capy_res_empty: "👋 Sem movimentos ainda · Registre sua primeira renda",
    capy_ann_empty: "📊 Sem atividade em {year} · Comece registrando um movimento",
    use_goal_early_btn: "🔓 Usar poupança",
    use_goal_early_note: "Você já tem {saved} de {target}. Pode usar o que economizou sem afetar o orçamento do mês.",
    sp_plan_title: "Plano de gasto",
    sp_plan_cta: "Planejar como gastar",
    sp_plan_edit_btn: "Editar",
    sp_plan_sub: "Divida o valor economizado em itens (opcional) para acompanhar cada gasto.",
    sp_assigned_lbl: "Alocado",
    sp_rubro_name_ph: "Ex. Hospedagem, Comida...",
    sp_add_rubro_btn: "Adicionar item",
    sp_saved_toast: "📋 Plano de gasto salvo",
    sp_rubro_select_lbl: "Item do plano (opcional)",
    sp_rubro_none: "Sem item específico",
    sp_tpl_trip: "Viagem",
    sp_tpl_home: "Casa",
    sp_tpl_event: "Evento",
    sp_tpl_lodging: "🏨 Hospedagem",
    sp_tpl_transport: "✈️ Transporte",
    sp_tpl_food: "🍽️ Alimentação",
    sp_tpl_extras: "🎟️ Passeios e extras",
    sp_tpl_materials: "🧱 Materiais",
    sp_tpl_labor: "🛠️ Mão de obra",
    sp_tpl_decor: "🛋️ Decoração",
    sp_tpl_venue_food: "🍽️ Local e comida",
    sp_tpl_music_photo: "🎶 Música e fotos",
    sp_tpl_details: "🎁 Detalhes",
    capy_mkt_prog: "🟢 Comprando juntos · Faltam {n}",
    capy_mkt_done: "🎉 Mercado completo!",
    capy_duo_start: "💛 Bom começo · Cada aporte conta",
    capy_duo_prog: "🟢 Em {pct}% · Quase lá!",
    capy_duo_win: "🎉 Meta alcançada juntos!",
    capy_duo_use: "🔓 Aproveitando a meta em uso",
    capy_ann_calm: "🟢 Saldo positivo · No caminho certo",
    capy_ann_warn: "🟡 Margem apertada · Perto do limite",
    capy_ann_over: "🔴 Gastou mais do que entrou",
    capy_ann_win: "🎉 Ótimo fechamento! Poupando mais de 20%",
    duo_use_exp_excess_note: "⚠️ Passa da meta em {extra} · Apenas esse extra afetará seu Saldo livre.",
    duo_use_exp_saved_toast: "✅ Gasto registrado em {name}",
    duo_use_exp_deleted_toast: "↩️ Gasto removido e saldo restaurado",
    duo_use_personal_title: "Passar valor para conta pessoal",
    duo_use_personal_amt_lbl: "Valor a passar",
    duo_use_personal_half: "Metade (50%)",
    duo_use_personal_all: "Tudo o que resta",
    duo_use_personal_to_lbl: "Vai para sua conta pessoal",
    duo_use_personal_hint: "💡 Desconta do fundo da meta e soma à sua conta pessoal sem inflar sua renda.",
    duo_use_personal_btn: "↩️ Passar valor",
    duo_use_personal_toast: "↩️ {amt} passados para sua conta pessoal",
    duo_use_close_title: "Encerrar meta",
    duo_use_close_summary: "Total gasto: {spent} em {n} gasto(s)",
    duo_use_close_leftover: "Restam {rem} sem uso. O que deseja fazer?",
    duo_use_move_other_lbl: "Mover sobra para outra meta Duo",
    duo_use_move_other_btn: "🎯 Mover para outra meta",
    duo_use_move_other_toast: "🎯 Sobra movida para {name}",
    duo_use_finish_btn: "✅ Finalizar meta",
    duo_use_finished_toast: "🏆 Meta finalizada!",
    duo_use_extra_tag: "extra meta",
    insufficient_balance_err: "Saldo insuficiente em {acc} (disponível: {bal})",
    saved_accounts_pill: "🐷 Guardado: {amt}",
    duo_msg_label: "💬 Mensagem para seu par (opcional)",
    duo_msg_hint: "Seu par verá no histórico de aportes do Duo",
    duo_msg_suggested: "✨ Sugerido ao chegar a {pct}% · Visível no histórico Duo",
    duo_chip_1: "💪 Vamos lá!",
    duo_chip_2: "✈️ Um passo mais perto",
    duo_chip_3: "❤️ Por nós",
    duo_chip_4: "🎉 Conseguimos!",
    duo_milestone_25: "🌱 Marco de 25% alcançado!",
    duo_milestone_50: "🎯 Marco de 50% alcançado!",
    duo_milestone_75: "🔥 Marco de 75% alcançado!",
    duo_milestone_100: "🏆 Meta 100% concluída!",
    cat_detected_hint: "✨ Detectado: {cat}",
    cat_fixed_match_prompt: "Marcar \"{name}\" como pago?",
    cat_fixed_match_btn: "✅ Marcar pago",
    uncat_review_title: "🏷️ Você tem {n} gasto(s) sem categoria hoje",
    uncat_review_cta: "Classificar em 1 toque",
    chip_bonus: "Bônus",
    chip_extra: "Extra",
    friend_prefix: "Amigo",
    delete_aria: "Excluir",
    no_account_opt: "Sem conta",
    return_balance_title: "Devolver saldo antes de excluir",
    return_balance_desc: "\"{name}\" tem {amt}. Escolha para qual conta devolver o dinheiro:",
    split_100_err: "As porcentagens devem somar 100% (atual: {sum}%)",
    discreet_export_confirm: "O modo discreto está ativo. Exportar relatório com valores reais visíveis?",
    signout_sync_failed: "Não foi possível enviar suas últimas alterações. Conecte-se à internet e tente sair novamente para não perder dados.",
    decrypt_fail_warning: "Não foi possível ler seus dados locais criptografados. O salvamento automático foi pausado para proteger seus dados.",
    withdrawal_history_prefix: "Saque",
    xfer_same_acc_err: "Escolha duas contas diferentes.",
    xfer_need_two_err: "Crie pelo menos 2 contas para transferir saldo.",
    xfer_saved_toast: "⇄ Transferência salva sem alterar seus gastos",
    xfer_deleted_toast: "✓ Transferência estornada nas duas contas",
    xfer_mark_as_transfer: "É transferência entre minhas contas",
    xfer_mark_as_expense: "Registrar como gasto normal",
    xfer_bank_title: "Transferência detectada",
    xfer_atm_badge: "Caixa → Dinheiro",
    bills_title: "Contas pendentes",
    bills_pay_btn: "Paguei",
    bills_overdue: "Vencida",
    bills_today: "Hoje",
    bills_in_days: "Em {n} d",
    bills_day_n: "Dia {n}",
    bills_confirm_title: "Confirmar pagamento",
    bills_confirm_btn: "Confirmar pagamento",
    bills_paid_toast: "✓ {name} marcado como pago",
    bills_sub_tag: "Assinatura",
    cal_title: "Calendário do mês",
    cal_btn_title: "Calendário financeiro",
    cal_payday_1: "Dia de pagamento · 1ª quinzena",
    cal_payday_2: "Dia de pagamento · 2ª quinzena",
    cal_payday_monthly: "Dia de pagamento mensal",
    cal_legend_pay: "Pagamento",
    cal_legend_bill: "Fixas",
    cal_legend_debt: "Dívidas",
    cal_legend_mov: "Registros",
    cal_heavy_banner: "Dias pesados ({d1}–{d2}): {n} pagamentos somando {total}.",
    cal_heavy_shortfall: "Faltam {gap} frente ao saldo atual; separe com antecedência.",
    cal_day_empty: "Sem compromissos ou registros neste dia.",
    cal_debt_cut: "Dia de fechamento",
    cal_debt_due: "Vencimento da parcela",
    cal_paid_badge: "Pago",
    pockets_days_left: "Faltam {n} dias",
    pockets_quick_quota_btn: "+ Cota ({amt})",
    tags_title: "Viagens e projetos",
    tags_btn_title: "Etiquetas e projetos",
    tag_input_ph: "#Etiqueta opcional (ex. #Ferias)",
    tag_preset_trip: "Ferias",
    tag_preset_home: "Casa",
    tag_preset_holiday: "Natal",
    tag_preset_car: "Carro",
    tags_empty: "Sem etiquetas ainda. Digite #Viagem ou escolha uma etiqueta ao salvar um gasto.",
    tags_view_btn: "Ver gastos",
    tags_cap_btn: "Limite",
    tags_cap_ph: "Orçamento opcional para #{tag}",
    tags_filter_lbl: "Mostrando #{tag}",
    tags_clear_btn: "Limpar filtro",
    tags_count_lbl: "{n} registros",
    debt_plan_empty_hint: "Ao adicionar um cartão ou empréstimo, seu plano de quitação e semáforo de fechamento são ativados aqui.",
    fixed_short_lbl: "Fixo",
    cat_scope_lbl: "Quando aplica",
    cat_scope_both: "Ambas quinzenas",
    cat_scope_both_short: "Ambas",
    cat_scope_q1: "Só 1ª quinzena",
    cat_scope_q2: "Só 2ª quinzena",
    repeat_next_biweekly_lbl: "Repetir nas próximas quinzenas",
    repeat_monthly_payroll_lbl: "Repetir todo mês nesta quinzena",
    repeat_cats_default_biweekly_lbl: "Repetir categorias nas próximas quinzenas por padrão",
    reports_export_short: "Exportar",
    new_loan_btn: "+ Novo empréstimo"
  },
  ja: {
    auth_signin_tab: "ログイン",
    auth_signup_tab: "アカウント作成",
    auth_reset_btn: "パスワードを忘れた場合",
    auth_email_ph: "you@email.com",
    auth_pass_ph: "パスワード（8文字以上）",
    auth_vault_ph: "任意キー（空欄ならパスワードを使用）",
    auth_signin_btn: "メールでログイン",
    auth_signup_btn: "プライベートアカウント作成",
    auth_reset_send: "リセットメールを送信",
    auth_sync_now: "今すぐ同期",
    auth_google_btn: "Googleで続ける",
    auth_or_email: "またはメールで",
    auth_google_active: "Googleアカウント · プライベートバックアップ有効",
    auth_private_active: "プライベートバックアップ有効",
    auth_google_unavailable: "このバージョンではGoogleログインはまだ利用できません。",
    auth_google_open_err: "Googleログインを開けませんでした。接続を確認してもう一度お試しください。",
    auth_google_ok: "✓ Googleでログインしました。プライベートバックアップが有効です。",
    auth_google_ok_toast: "✓ Googleでログインしました",
    auth_google_disabled: "プロジェクト設定でGoogleログインを有効にする必要があります。",
    auth_google_fail: "Googleログインを完了できませんでした。もう一度お試しください。",
    auth_cloud_unavailable: "⚠️ このバージョンではクラウドアカウントを利用できません。接続を確認するかアプリを更新してください。",
    auth_reset_sent: "✓ パスワード再設定メールを確認してください。",
    auth_signup_confirm: "✓ アカウントを作成しました。メール認証後にログインしてください。",
    auth_signup_ok: "✓ アカウント作成とプライベートバックアップが完了しました。",
    auth_signin_ok: "✓ ログインしてデータを同期しました。",
    auth_generic_err: "認証エラー",
    auth_synced_now: "✓ 同期完了",
    auth_sync_err: "同期できませんでした",
    auth_signed_out: "✓ ログアウトしました。データはクラウドに安全に保存されているため、いつでも再ログインできます。",
    group_profile: "プロフィールと外観",
    your_name_ph: "お名前",
    group_cycle: "収入サイクルと50/30/20",
    group_privacy: "プライバシーとロック",
    privacy_sub: "家計データは常にプライベートに保護されます。",
    group_reminders: "リマインダー",
    group_more: "その他",
    backup_menu: "バックアップと復元",
    backup_desc: "パスワード保護されたバックアップを保存するか、以前のコピーを復元します。",
    backup_save_btn: "保護されたバックアップを保存",
    backup_restore_btn: "バックアップを復元",
    backup_export_desc: "保存前にパスワードで保護されます。後で復元できるよう安全な場所に保管してください。",
    backup_pass_ph: "バックアップ用パスワード（6文字以上）",
    backup_export_confirm: "バックアップを保存",
    backup_pass_short: "バックアップ保護には6文字以上を入力してください。",
    backup_decrypt_title: "🔓 保護されたバックアップを開く",
    backup_decrypt_ph: "バックアップのパスワード",
    backup_decrypt_btn: "復元する",
    backup_invalid_file: "⚠️ 無効なバックアップファイルです",
    backup_restored_ok: "✓ バックアップを復元しました",
    backup_wrong_pass: "⚠️ パスワードが違うかファイルが破損しています",
    pin_status_on: "PINロック有効",
    pin_status_off: "画面ロックなし",
    pin_enable_btn: "PINを設定 (4〜6桁)",
    pin_disable_btn: "PINを解除",
    pin_change_btn: "PINを変更",
    pin_lock_now: "今すぐロック",
    pin_bio_lbl: "指紋・顔認証でロック解除",
    pin_instant: "即時",
    pin_start_discreet: "起動時に金額を隠す",
    pin_privacy_screen: "アプリ一覧でプレビューを隠す",
    pin_new_ph: "PIN（4〜6桁の数字）",
    pin_confirm_ph: "PINを確認",
    pin_save_btn: "PINを保存",
    pin_invalid_toast: "PINは4〜6桁の数字で入力してください。",
    pin_mismatch_toast: "PINが一致しません。",
    pin_enabled_toast: "🔐 PINを有効にしました",
    pin_current_ph: "現在のPINを入力",
    pin_disable_confirm: "ロックを解除",
    pin_wrong_toast: "PINが正しくありません",
    pin_disabled_toast: "🔓 ロックを解除しました",
    pin_new_change_ph: "新しいPIN（4〜6桁）",
    pin_confirm_change_ph: "新しいPINを確認",
    pin_update_btn: "PINを更新",
    pin_updated_toast: "🔐 PINを更新しました",
    bio_toggle_lbl: "指紋・顔認証でロック解除",
    autolock_lbl: "バックグラウンド移行時の自動ロック",
    bg_payday_lbl: "給料日・月初リマインダー",
    bg_debt_lbl: "締め日・支払日アラート",
    bg_streak_lbl: "毎日の連続記録・支出リマインダー",
    bg_streak_time_lbl: "毎日の通知時刻",
    bg_morning_lbl: "☀️ 朝のサマリー（今日の予算と支払い予定）",
    bg_morning_time_lbl: "朝の通知時刻",
    bg_night_lbl: "🌙 夜のふりかえり（未確認項目と1日の締め）",
    bg_night_time_lbl: "夜の通知時刻",
    notif_enabled_toast: "🔔 通知を有効にしました",
    notif_check_toast: "🔔 端末の通知権限を確認してください",
    clean_start_btn: "最初から始める",
    clean_start_desc: "口座・取引・ローンデータを消去してゼロから始めます。",
    clean_start_confirm: "はい、リセットする",
    clean_start_ok: "✓ 初期化しました",
    cancel_btn: "キャンセル",
    empty_resumen_title: "Compi! の準備が整いました",
    empty_resumen_sub: "最初の口座を追加するか収入を登録して、50/30/20プランを始めましょう。",
    empty_add_account: "口座を追加",
    empty_budget_title: "まだカテゴリがありません",
    empty_budget_sub: "上限付きカテゴリを作成すると、80%到達時にCompi!がお知らせします。",
    empty_debt_sub: "カードやローン、貸し借りを登録すると支払日前に通知が届きます。",
    empty_add_debt: "カードやローンを追加",
    author_me: "自分",
    duo_note_connected: "🔒 プライベート保護ルームです。このコードを持つ人だけが閲覧・編集できます。",
    duo_note_need_login: "🔒 デュオをプライベート同期するには、設定でアカウントにログインしてください。",
    streak_modal_title: "🔥 毎日の連続記録",
    streak_modal_desc: "Compi!を開くだけで毎日自動で記録されます。1日忘れてもシールドが連続記録を守ります。",
    streak_current: "現在",
    streak_best: "最長",
    streak_shields: "シールド",
    streak_today_pill: "本日達成 · 合計 {n} 日アクティブ",
    got_it_btn: "了解",
    streak_shield_toast: "🛡️ シールドが連続記録を守りました！ {n}日連続",
    streak_updated_one: "🔥 連続記録を更新しました：1日",
    streak_updated_many: "🔥 連続記録を更新しました：{n}日連続",
    delete_account_btn: "アカウントを削除",
    delete_account_title: "アカウントを削除",
    delete_account_desc: "アカウント、クラウドバックアップ、この端末上のすべての記録を完全に削除します。この操作は取り消せません。",
    delete_account_confirm: "完全に削除する",
    delete_account_working: "アカウントを削除中…",
    delete_account_ok: "✓ アカウントとデータを削除しました。",
    delete_account_err: "アカウントを削除できませんでした。接続を確認してもう一度お試しください。",
    reports_menu: "家計レポート (PDF / Excel)",
    reports_btn_short: "レポート",
    reports_modal_title: "家計レポート",
    reports_modal_sub: "実績データをもとにグラフとパーソナル改善アドバイス付きレポートを作成します。",
    report_period_weekly: "週間",
    report_period_biweekly: "隔週",
    report_period_monthly: "月間",
    report_period_annual: "年間",
    report_export_pdf: "PDFとして保存・印刷",
    report_open_sheets: "Googleスプレッドシート / Excelで開く",
    report_export_excel: "Excel / Sheets出力 (.xlsx)",
    report_pdf_ready: "📄 PDFプレビューの準備ができました",
    report_xlsx_ready: "📊 Excel / Googleスプレッドシート用レポートを作成しました",
    afford_title: "買っても大丈夫？",
    afford_sub: "購入前にシミュレーションして次の給料日や来月を守りましょう。",
    afford_cta: "チェック",
    afford_item_ph: "検討中のアイテム（例：イヤホン、靴…）",
    afford_price_ph: "価格",
    afford_cash_tab: "一括払い",
    afford_inst_tab: "分割払い",
    afford_inst_lbl: "分割回数（か月）",
    afford_metric_daily: "1日の余裕",
    afford_metric_after: "購入後の残高",
    afford_metric_next: "次の給料日",
    afford_days_to: "{date}まで{n}日",
    afford_debt_ratio: "返済率 {pct}%",
    afford_per_day: "/日",
    afford_save_wish: "ほしい物に保存",
    afford_update_wish: "内容を更新",
    afford_buy_now: "購入を記録",
    afford_wish_saved: "✓ ほしい物リストに保存しました",
    afford_wish_bought: "✓ 購入を記録しました",
    afford_wishlist_title: "検討中のほしい物",
    afford_buy_chip: "購入",
    afford_prompt_price: "価格を入力すると、次の給料日や来月を圧迫しないか診断します。",
    afford_inst_short: "{n}回払い · 月{quota}",
    capture_voice_btn: "音声で入力",
    capture_photo_btn: "写真で読取",
    capture_voice_listening: "🎙️ 聞き取り中…金額と内容を話してください",
    capture_voice_unavailable: "このブラウザでは音声入力を利用できません。",
    capture_voice_parsed: "🎙️ 音声認識: 「{txt}」",
    capture_voice_err: "音声を認識できませんでした。もう一度お試しください。",
    capture_photo_title: "レシート・領収書をスキャン",
    capture_photo_sub: "撮影するかアルバムから選ぶと、端末内で合計金額と店名を自動で読み取ります（画像は送信されません）。",
    capture_photo_camera: "レシートを撮影",
    capture_photo_gallery: "写真から選ぶ",
    capture_photo_scanning: "📷 レシートを読み取り中…",
    capture_photo_no_text: "文字を読み取れませんでした。明るい場所で再度お試しください。",
    capture_photo_err: "レシート画像の読み取りに失敗しました。",
    capture_photo_parsed: "📷 レシートを自動で読み取りました。内容を確認して保存してください。",
    capture_photo_web_note: "カメラ読取はAndroidアプリで利用できます。Web版では下にテキストを貼り付けて読み取れます：",
    capture_photo_paste_ph: "レシートや通知のテキストを貼り付け…",
    capture_photo_parse_btn: "内容を読み取る",
    group_smart_capture: "銀行通知からの自動記録",
    bank_push_enable_lbl: "銀行のプッシュ通知から支出を検出",
    bank_push_autosave_lbl: "確認なしで自動保存する",
    bank_push_perm_ok: "通知アクセス許可が有効です",
    bank_push_perm_needed: "Androidの通知アクセス許可を有効にしてください",
    bank_push_open_perm_btn: "Androidで許可を有効にする",
    bank_push_note: "支出のみを検出し（カテゴリを学習し、収入・エラー・重複・自分の口座間移動を自動除外）、すべて端末内で処理します。",
    bank_push_web_note: "銀行通知の自動検出はAndroidアプリで利用できます。",
    bank_inbox_title: "銀行通知の検出",
    bank_inbox_confirm: "確定",
    bank_inbox_confirmed_toast: "✓ 銀行支出を記録しました",
    bank_inbox_autosaved_toast: "🔔 銀行支出を自動保存しました",
    bank_badge_transfer: "自分の口座間移動",
    bank_badge_recurring: "↻ 定期",
    bank_badge_hike: "↑ +{pct}%値上がり",
    bank_badge_double: "⚠️ 二重請求の可能性",
    bank_move_balance_btn: "残高移動",
    bank_transfer_done_toast: "🔄 口座間で残高を移動しました（支出には含まれません）",
    widget_balance_lbl: "利用可能残高",
    widget_streak_short: "🔥 {n}日",
    widget_voice_lbl: "🎙 音声",
    widget_photo_lbl: "📷 写真",
    widget_expense_lbl: "+ 支出",
    ant_title: "小さな出費",
    ant_sub_biweekly: "今サイクル",
    ant_sub_monthly: "今月",
    ant_alert_line: "小さな出費が{total}（{count}回）· 年間換算: {annual}",
    ant_alert_cta: "詳細を見る",
    ant_cycle_lbl: "今サイクル",
    ant_monthly_est_lbl: "月間換算",
    ant_annual_est_lbl: "年間換算",
    ant_top_title: "よくある小さな出費",
    ant_times_short: "{n}回",
    ant_times_one: "1回",
    debt_plan_month_one: "1か月",
    debt_strip_lent_only: "受取予定 {amt} ({n}件)",
    debt_strip_lent_suffix: " · 受取予定 {amt}",
    debt_strip_collect_btn: "回収",
    voice_btn_aria: "音声で記録",
    photo_btn_aria: "レシート写真・ギャラリー",
    ant_subs_title: "検出された定期支払い",
    ant_subs_summary: "{monthly}/月 · {annual}/年",
    ant_subs_hike: "↑ +{pct}%値上がり",
    ant_subs_payroll_tag: "{payroll}に請求",
    ant_empty_msg: "この期間では小さな出費や定期支払いはまだ検出されていません。",
    pockets_title: "貯金ポケット",
    pockets_sub: "目的別に貯金を分けて、目標達成までわかりやすく管理しましょう。",
    pockets_new_btn: "+ 新しいポケット",
    pockets_total_saved: "ポケット合計",
    pockets_deposit_btn: "+ 入金",
    pockets_withdraw_btn: "引き出す",
    pockets_modal_new: "新しい貯金ポケット",
    pockets_modal_edit: "ポケットを編集",
    pockets_name_ph: "例: 緊急資金、旅行、車検...",
    pockets_target_lbl: "目標金額",
    pockets_date_lbl: "目標日（任意）",
    pockets_icon_lbl: "アイコン",
    pockets_plan_biweekly: "目安: サイクルあたり {amt}（残り{n}回）",
    pockets_plan_monthly: "目安: 毎月 {amt}（残り{n}か月）",
    pockets_done_badge: "目標達成！",
    pockets_deposit_toast: "✓ {name}に入金しました",
    pockets_withdraw_toast: "✓ {name}から引き出しました",
    pockets_transfer_acc_lbl: "連携口座",
    pockets_amount_lbl: "金額",
    pockets_presets_lbl: "おすすめ",
    pockets_preset_emergency: "緊急資金",
    pockets_preset_vehicle: "車・保険",
    pockets_preset_trip: "旅行",
    pockets_preset_edu: "学び・教育",
    pockets_insufficient: "金額がこのポケットの残高を超えています。",
    voice_stop_btn: "停止",
    voice_processing: "音声を解析中...",
    capture_gallery_btn: "ギャラリーから選択",
    widget_synced_toast: "✓ ウィジェットから{n}件の支出を同期しました",
    duo_goal_icon_lbl: "アイコン",
    duo_goal_date_lbl: "目標日（任意）",
    duo_goal_quick_lbl: "いつもの入金額（任意）",
    duo_goal_pace_biweekly: "1人あたり: {amt}/サイクル（残り{n}回）",
    duo_goal_pace_monthly: "1人あたり: {amt}/月（残り{n}か月）",
    duo_goal_remaining: "残り {amt}",
    duo_goal_ms_25: "✨ いいスタート！",
    duo_goal_ms_50: "🔥 半分達成！",
    duo_goal_ms_75: "🚀 あと少し！",
    duo_goal_ms_100: "🎉 目標達成！",
    duo_goal_completed_badge: "🏆 達成済み",
    duo_goal_mark_done: "達成済みにする",
    duo_goal_reopen: "目標を再開",
    duo_goal_partner_lbl: "パートナー",
    duo_goal_contrib_btn: "+ 入金",
    duo_goal_withdraw_btn: "引き出す",
    duo_goal_note_ph: "ひとことメモや応援（任意）",
    duo_goal_withdraw_title: "引き出す / 目標を使う",
    duo_goal_withdraw_err: "金額がこの目標の貯蓄額を超えています。",
    duo_goal_withdraw_toast: "✓ {name}から引き出しを記録しました",
    undo_btn: "元に戻す",
    mov_deleted_refund_toast: "✓ 削除しました · {amt}を{acc}に戻しました",
    purpose_from_acc_lbl: "引き落とし口座",
    purpose_dest_lbl: "貯金の移動先",
    purpose_dest_general: "一般貯蓄",
    saldo_libre_lbl: "自由残高",
    saldo_libre_per_day: "{amt}/日",
    saldo_libre_modal_title: "自由残高の内訳",
    saldo_libre_avail: "利用可能合計",
    saldo_libre_committed: "予定されている支払い",
    saldo_libre_days: "次の収入日までの日数",
    saldo_libre_daily_tip: "1日あたりの目安",
    saldo_libre_upcoming: "次回収入までに予定されている支払い",
    saldo_libre_none: "このサイクルに未払いの固定費や返済はありません。",
    saldo_libre_kind_fixed: "固定費",
    saldo_libre_kind_debt: "返済",
    saldo_libre_kind_sub: "定期支払い",
    mov_search_ph: "お店・口座・カテゴリで検索...",
    mov_search_summary: "{n}件 · 合計: {total}",
    mov_search_empty: "一致する履歴がありません。",
    split_btn_short: "割り勘",
    split_title: "割り勘計算",
    split_concept_ph: "例: 食事会、ピザ、プレゼント...",
    split_total_ph: "合計金額",
    split_people_lbl: "人数（自分を含む）",
    split_tip_lbl: "チップ",
    split_friends_ph: "友達の名前をカンマ区切りで入力（任意）",
    split_your_share: "あなたの負担（支出に記録）",
    split_each_friend: "1人あたりの請求額（貸しに追加）",
    split_save_btn: "保存して請求を作成",
    split_saved_title: "✓ 割り勘を保存しました",
    split_wa_msg: "{title}の合計は{total}（1人{each}）でした！よろしくお願いします 🙌",
    split_copy_wa: "メッセージをコピー",
    split_copied_toast: "✓ メッセージをコピーしました",
    comp_down: "👏 先月より支出が{pct}%減少しました（{amt}節約）。",
    comp_up: "📊 先月より支出が{pct}%増加しています（+{amt}）。",
    comp_best_cat: "{cat}が{pct}%減少しました。",
    debt_plan_title: "完済プラン",
    debt_plan_snowball: "少額優先",
    debt_plan_avalanche: "月額優先",
    debt_plan_extra_ph: "毎月の追加返済（例: 10000）",
    debt_plan_first: "優先返済",
    debt_plan_time: "完済予定",
    debt_plan_months: "{n}か月",
    debt_plan_saved_months: "{n}か月短縮できます！",
    card_cut_good: "🟢 買いどき（支払猶予が最長）",
    card_cut_ok: "🔵 通常期間 · 締め日まで{n}日",
    card_cut_wait: "🟠 締め日まであと{n}日待つとお得",
    wrapped_btn: "今月まとめ",
    wrapped_title: "今月のまとめカード",
    wrapped_score: "スコア {n}/100",
    wrapped_hide_amounts: "金額を隠す",
    wrapped_save_img: "画像を保存",
    wrapped_saved_lbl: "貯蓄額",
    wrapped_rate_lbl: "貯蓄率",
    wrapped_streak_lbl: "アクティブ日数",
    wrapped_moves_lbl: "記録数",
    wrapped_img_toast: "✓ シェア用カードを保存しました",
    hero_flip_avail: "利用可能",
    hero_committed_short: "予定支出",
    hero_per_day_short: "1日あたり",
    hero_next_pay_short: "次回収入",
    hero_tap_detail: "タップで自由残高を表示",
    xfer_btn_short: "振替",
    xfer_modal_title: "口座間の振替",
    xfer_modal_edit: "振替を編集",
    xfer_from_lbl: "出金元",
    xfer_to_lbl: "入金先",
    xfer_swap_btn: "入替",
    xfer_note_ph: "メモ（任意・例：ATM引き出し）",
    xfer_note_lbl: "メモ",
    purpose_to_acc_lbl: "貯蓄先",
    purpose_create_sav_acc: "+ 貯蓄口座を作成",
    no_funded_accounts_msg: "残高のある口座がありません",
    mov_expense_title_ph: "内容（例：ランチ、移動、買い物…）",
    split_loan_outflow_lbl: "友人の立替分",
    reimbursement_lbl: "精算",
    debt_lent_source_lbl: "今日口座から出金しましたか？（任意）",
    debt_lent_no_deduct: "差し引かない（以前の貸付）",
    duo_withdraw_from_lbl: "出金元（貯蓄口座）",
    duo_withdraw_no_source: "連携する貯蓄口座なし",
    duo_withdraw_note_ph: "メモ（任意）",
    same_account_err: "出金元と入金先は別の口座を選んでください",
    debt_strip_one: "今月の支払い 1件 · {amt}",
    debt_strip_many: "今月の支払い {n}件 · {amt}",
    debt_strip_pay_btn: "支払う",
    mov_deleted_toast: "✓ 履歴を削除しました",
    mov_restored_toast: "↩ 履歴を元に戻しました",
    record_singular: "件",
    times_singular: "回",
    days_singular: "日",
    penalty_a_banner: "⚡ 昨日の超過分 {amt} を調整中",
    penalty_b_banner: "🐷 貯蓄ペナルティ：{amt} を貯蓄へ",
    penalty_b_btn: "{amt} を貯蓄",
    penalty_b_done: "✓ {amt} を貯蓄しました",
    penalty_d_banner: "❄️ リカバリーデー · 1日の上限を縮小",
    widget_green_lbl: "今日は順調",
    widget_amber_lbl: "今日は注意",
    widget_red_lbl: "上限を超過",
    widget_today_lbl: "今日",
    widget_left_today: "残り {amt} / {cap}",
    widget_careful_today: "今日の残り {amt}",
    widget_over_today: "{amt} 超過",
    widget_last_lbl: "最新の記録",
    widget_next_lbl: "次の支払い",
    widget_none_lbl: "なし",
    purpose_view_detail: "見る",
    show_daily_tip_lbl: "今日のヒントを表示",
    daily_penalty_toggle_lbl: "日次ローテーションペナルティを有効化",
    daily_penalty_next_lbl: "超過時の次回ペナルティ: {label}",
    penalty_name_a: "翌日の上限から差し引き",
    penalty_name_b: "貯蓄ペナルティ",
    penalty_name_d: "リカバリーデー",
    settings_group_widget: "ウィジェットと日次管理",
    settings_group_help: "ヘルプ",
    settings_cloud_ok: "☁️ クラウドバックアップは最新です",
    settings_cloud_save_now: "今すぐ保存",
    settings_export_phone: "スマホにコピーを保存",
    settings_import_phone: "スマホからコピーを読み込む",
    bank_perm_short_notice: "銀行通知で自動記録するにはCompi!を有効にしてください",
    welcome_health_msg: "健全な家計管理へようこそ 💙",
    welcome_hello_name: "こんにちは、{name}さん！",
    welcome_ask_name: "お名前を教えてください",
    welcome_google_ready: "Googleアカウントが連携され、クラウド保存が有効になりました。",
    welcome_google_restored: "クラウドからデータを復元しました。",
    welcome_continue_btn: "続ける",
    bank_prompt_title: "支出をかんたん自動記録",
    bank_prompt_body: "銀行の通知を読み取って、支出の記録を自動でサポートしますか？",
    bank_prompt_yes: "はい、有効にする",
    bank_prompt_no: "あとで",
    bank_prompt_privacy: "🔒 スマホ内の銀行通知のみを読み取り、チャットや個人メッセージは一切読みません。",
    bank_perm_enabled_toast: "✅ 準備完了！銀行通知から自動で記録できるようになりました。",
    settings_account_short: "アカウント",
    auth_continue_email_btn: "メールで続ける",
    auth_back_btn: "← 戻る",
    welcome_email_ready: "アカウントが作成され、クラウド保存が有効になりました。",
    bank_xfer_detected_title: "振替を検出しました",
    bank_xfer_detected_ask: "どのように記録しますか？",
    bank_xfer_as_saving_btn: "🐷 貯蓄にする",
    bank_xfer_as_transfer_btn: "⇄ 振替にする",
    bank_xfer_notif_title: "⇄ 振替を検出 ({amt})",
    bank_xfer_notif_body: "{route} · タップして貯蓄か振替かを選んでください。",
    bank_xfer_saved_as_saving_toast: "🐷 今期の貯蓄として記録しました",
    bank_xfer_saved_as_transfer_toast: "⇄ 口座間の振替として記録しました",
    duo_use_goal_btn: "🎉 目標を使う",
    duo_in_use_badge: "🔓 利用中",
    duo_use_modal_title: "この目標を使い始める",
    duo_use_modal_sub: "通常の自由残高に影響せず、この目標の支出を管理できます。",
    duo_use_days_lbl: "何日間の予定ですか？（任意・1日あたりの目安表示用）",
    duo_use_days_ph: "例: 4日間",
    duo_use_start_btn: "🎉 利用中モードにする",
    duo_use_avail_lbl: "目標の残り予算",
    duo_use_spent_lbl: "使用済み",
    duo_use_per_day_lbl: "1日あたり（{n}日）",
    duo_use_paid_by_lbl: "デュオ支払い内訳",
    duo_use_add_exp_btn: "+ 支出",
    duo_use_to_personal_btn: "↩️ 個人口座へ",
    duo_use_close_btn: "✅ 終了",
    duo_use_exp_title: "目標の支出",
    duo_use_exp_concept_ph: "例: ホテル、夕食、チケット...",
    duo_use_exp_who_lbl: "誰が払いますか？",
    duo_use_exp_me: "自分",
    duo_use_exp_partner: "パートナー",
    duo_use_exp_acc_lbl: "出金口座",
    duo_use_exp_partner_acc: "パートナーの口座（自分の残高は変えない）",
    duo_use_exp_covered_note: "✅ 目標予算内 · 通常の自由残高には影響しません。",
    capy_res_calm: "🟢 順調です · 今日もいいペース",
    capy_res_warn: "🟡 注意 ({pct}%) · 上限に近づいています",
    capy_res_over: "🔴 予算超過 · 少し控えめにしましょう",
    capy_res_win: "🎉 貯蓄目標達成！おめでとう",
    capy_bud_calm: "🟢 現在 {pct}% · すべて順調です",
    capy_bud_warn: "🟡 現在 {pct}% · 残りに気をつけて",
    capy_bud_over: "🔴 {extra} オーバー",
    capy_bud_sav_prog: "🟢 貯蓄目標の {pct}% 達成",
    capy_bud_sav_win: "🎉 貯蓄目標達成！よくできました",
    capy_bud_empty_needs: "✨ 必須の支出を追加しましょう",
    capy_bud_empty_wants: "✨ ほしいものの上限を決めましょう",
    capy_bud_empty_savings: "✨ 最初の貯蓄ポケットを作りましょう",
    capy_duo_empty: "✨ ふたりの最初の目標を作りましょう",
    duo_goal_pace_biweekly_one: "あなたのペース: 今期 {amt}",
    duo_goal_pace_biweekly_many: "あなたのペース: {amt} × {n}回",
    duo_goal_pace_monthly_one: "あなたのペース: 今月 {amt}",
    duo_goal_pace_monthly_many: "あなたのペース: {amt} × {n}か月",
    funding_need_account_title: "まず口座を作成しましょう",
    funding_need_account_desc: "お金の出どころを記録するため、まず現在の残高で口座を作成してください。",
    funding_need_income_desc: "すべての口座残高が0です。先に収入を記録するか、残高を更新してください。",
    funding_create_acc_btn: "+ 口座を追加",
    funding_add_income_btn: "+ 収入を記録",
    savings_month_accum: "{month}の累計",
    setup_step_tag: "最後のステップ · 20秒",
    setup_title: "ペースを設定",
    setup_desc: "初日から給料日・予算・アラートを合わせます。いつでも変更できます。",
    setup_skip_btn: "スキップ",
    setup_cur_lbl: "1. 通貨",
    setup_freq_lbl: "2. 収入のサイクル",
    setup_biweekly_title: "📅 隔週",
    setup_biweekly_sub: "月2回（前半・後半）",
    setup_monthly_title: "🗓️ 月次",
    setup_monthly_sub: "月1サイクル",
    setup_paydays_lbl: "3. 給料日",
    setup_payday1_lbl: "前半の給料日",
    setup_payday2_lbl: "後半の給料日",
    setup_monthly_day_lbl: "毎月の給料日",
    setup_split_lbl: "配分ルール",
    setup_split_custom: "カスタマイズ ▾",
    setup_split_hide: "閉じる ▴",
    setup_acc_lbl: "4. メイン口座（任意）",
    setup_acc_name_ph: "銀行名または口座名",
    setup_acc_bal_ph: "現在の残高",
    setup_acc_type_payroll: "給与",
    setup_acc_type_debit: "デビット",
    setup_acc_type_cash: "現金",
    setup_save_btn: "保存して始める ✨",
    setup_saved_toast: "✓ 準備ができました",
    capy_res_funded_empty: "✨ 最初の支出や貯蓄を記録しましょう",
    empty_resumen_funded_title: "残高の準備ができました",
    empty_resumen_funded_sub: "最初の支出・収入・貯蓄を記録して、リアルタイムに進捗を確認しましょう。",
    capy_debt_free: "🎉 借入ゼロ！安心ですね",
    capy_debt_calm: "🟢 今月の返済は順調です",
    capy_debt_warn: "🟡 今月の返済が予定されています",
    capy_debt_over: "🔴 延滞中の支払いがあります",
    capy_mkt_start: "🛒 まだ買うものはありません",
    boot_tagline: "お金を、おだやかに",
    capy_res_empty: "👋 まだ記録がありません · 最初の収入を登録しましょう",
    capy_ann_empty: "📊 {year}年の記録はまだありません · 最初の記録を始めましょう",
    use_goal_early_btn: "🔓 貯蓄を使う",
    use_goal_early_note: "{target}のうち{saved}貯まっています。毎月の予算に影響せずに使えます。",
    sp_plan_title: "使い道プラン",
    sp_plan_cta: "使い道を計画する",
    sp_plan_edit_btn: "編集",
    sp_plan_sub: "貯めたお金を項目ごとに分けて（任意）、使い道を管理できます。",
    sp_assigned_lbl: "配分済み",
    sp_rubro_name_ph: "例: 宿泊、食事...",
    sp_add_rubro_btn: "項目を追加",
    sp_saved_toast: "📋 使い道プランを保存しました",
    sp_rubro_select_lbl: "プラン項目（任意）",
    sp_rubro_none: "指定なし",
    sp_tpl_trip: "旅行",
    sp_tpl_home: "住まい",
    sp_tpl_event: "イベント",
    sp_tpl_lodging: "🏨 宿泊",
    sp_tpl_transport: "✈️ 交通",
    sp_tpl_food: "🍽️ 食事",
    sp_tpl_extras: "🎟️ 観光・その他",
    sp_tpl_materials: "🧱 材料",
    sp_tpl_labor: "🛠️ 工事費",
    sp_tpl_decor: "🛋️ インテリア",
    sp_tpl_venue_food: "🍽️ 会場・食事",
    sp_tpl_music_photo: "🎶 音楽・写真",
    sp_tpl_details: "🎁 小物・準備",
    capy_mkt_prog: "🟢 一緒にお買い物 · 残り {n} 件",
    capy_mkt_done: "🎉 買い物リスト完了！",
    capy_duo_start: "💛 いいスタート · コツコツ積み上げよう",
    capy_duo_prog: "🟢 現在 {pct}% · もうすぐ達成！",
    capy_duo_win: "🎉 二人の目標を達成しました！",
    capy_duo_use: "🔓 目標を利用中です",
    capy_ann_calm: "🟢 黒字です · いいペースです",
    capy_ann_warn: "🟡 余裕が少なめ · 上限に近いです",
    capy_ann_over: "🔴 収入より支出が多い状態です",
    capy_ann_win: "🎉 素晴らしい結果！20%以上貯蓄中",
    duo_use_exp_excess_note: "⚠️ 目標を {extra} 超過 · 超過分のみ自由残高に反映されます。",
    duo_use_exp_saved_toast: "✅ {name} に支出を記録しました",
    duo_use_exp_deleted_toast: "↩️ 支出を削除し残高を戻しました",
    duo_use_personal_title: "個人口座へ移す",
    duo_use_personal_amt_lbl: "移す金額",
    duo_use_personal_half: "半分 (50%)",
    duo_use_personal_all: "残額すべて",
    duo_use_personal_to_lbl: "入金先の個人口座",
    duo_use_personal_hint: "💡 デュオ目標から差し引き、収入を増やさず個人口座に加算します。",
    duo_use_personal_btn: "↩️ 金額を移す",
    duo_use_personal_toast: "↩️ {amt} を個人口座へ移しました",
    duo_use_close_title: "目標を終了する",
    duo_use_close_summary: "合計支出: {spent}（{n}件）",
    duo_use_close_leftover: "残り {rem} あります。どうしますか？",
    duo_use_move_other_lbl: "残額を別のデュオ目標へ移す",
    duo_use_move_other_btn: "🎯 別の目標へ移す",
    duo_use_move_other_toast: "🎯 残額を {name} へ移しました",
    duo_use_finish_btn: "✅ 目標を完了にする",
    duo_use_finished_toast: "🏆 目標を完了しました！",
    duo_use_extra_tag: "目標超過分",
    insufficient_balance_err: "{acc}の残高不足（残高: {bal}）",
    saved_accounts_pill: "🐷 貯蓄口座: {amt}",
    duo_msg_label: "💬 パートナーへのメッセージ（任意）",
    duo_msg_hint: "デュオの履歴に表示されます",
    duo_msg_suggested: "✨ {pct}%達成のおすすめ · デュオ履歴に表示",
    duo_chip_1: "💪 がんばろう！",
    duo_chip_2: "✈️ あと一歩！",
    duo_chip_3: "❤️ ふたりのために",
    duo_chip_4: "🎉 達成したよ！",
    duo_milestone_25: "🌱 25%達成！",
    duo_milestone_50: "🎯 50%達成！",
    duo_milestone_75: "🔥 75%達成！",
    duo_milestone_100: "🏆 目標100%達成！",
    cat_detected_hint: "✨ 自動検出: {cat}",
    cat_fixed_match_prompt: "「{name}」を支払済みにしますか？",
    cat_fixed_match_btn: "✅ 支払済みにする",
    uncat_review_title: "🏷️ 本日未分類の支出が{n}件あります",
    uncat_review_cta: "ワンタップで分類",
    chip_bonus: "ボーナス",
    chip_extra: "臨時収入",
    friend_prefix: "友人",
    delete_aria: "削除",
    no_account_opt: "口座なし",
    return_balance_title: "削除前に残高を戻す",
    return_balance_desc: "「{name}」に{amt}あります。戻す口座を選択してください：",
    split_100_err: "割合の合計は100%にしてください（現在: {sum}%）",
    discreet_export_confirm: "シークレットモード中です。実際の金額を含めて出力しますか？",
    signout_sync_failed: "最新データをクラウドに保存できませんでした。データ保護のためネット接続後に再度ログアウトしてください。",
    decrypt_fail_warning: "暗号化されたローカルデータを読み込めませんでした。保護のため自動保存を一時停止しました。",
    withdrawal_history_prefix: "引き出し",
    xfer_same_acc_err: "異なる2つの口座を選択してください。",
    xfer_need_two_err: "振替するには口座を2つ以上作成してください。",
    xfer_saved_toast: "⇄ 支出に影響せず振替を記録しました",
    xfer_deleted_toast: "✓ 両口座の残高を元に戻しました",
    xfer_mark_as_transfer: "自分の口座間の振替にする",
    xfer_mark_as_expense: "通常の支出として記録",
    xfer_bank_title: "振替を検出しました",
    xfer_atm_badge: "ATM → 現金",
    bills_title: "予定の支払い",
    bills_pay_btn: "支払済",
    bills_overdue: "期限超過",
    bills_today: "今日",
    bills_in_days: "あと{n}日",
    bills_day_n: "{n}日",
    bills_confirm_title: "支払いを確認",
    bills_confirm_btn: "支払いを確定",
    bills_paid_toast: "✓ {name} を支払済にしました",
    bills_sub_tag: "サブスク",
    cal_title: "今月のカレンダー",
    cal_btn_title: "家計カレンダー",
    cal_payday_1: "給料日 · 第1回",
    cal_payday_2: "給料日 · 第2回",
    cal_payday_monthly: "毎月の給料日",
    cal_legend_pay: "給料",
    cal_legend_bill: "固定費",
    cal_legend_debt: "返済",
    cal_legend_mov: "記録",
    cal_heavy_banner: "支払い集中日（{d1}〜{d2}日）: {n}件で合計 {total}",
    cal_heavy_shortfall: "現在残高より {gap} 不足しています。早めに備えましょう。",
    cal_day_empty: "この日の予定や記録はありません。",
    cal_debt_cut: "締め日",
    cal_debt_due: "支払日",
    cal_paid_badge: "支払済",
    pockets_days_left: "あと{n}日",
    pockets_quick_quota_btn: "+ 目標額 ({amt})",
    tags_title: "旅行・プロジェクト",
    tags_btn_title: "タグとプロジェクト",
    tag_input_ph: "#タグ（任意・例：#旅行）",
    tag_preset_trip: "旅行",
    tag_preset_home: "住まい",
    tag_preset_holiday: "イベント",
    tag_preset_car: "車",
    tags_empty: "タグはまだありません。支出入力時に #旅行 のように追加できます。",
    tags_view_btn: "支出を見る",
    tags_cap_btn: "予算",
    tags_cap_ph: "#{tag} の予算上限（任意）",
    tags_filter_lbl: "#{tag} を表示中",
    tags_clear_btn: "解除",
    tags_count_lbl: "{n}件",
    debt_plan_empty_hint: "カードやローンを追加すると、完済プランと締め日ガイドが自動的に表示されます。",
    fixed_short_lbl: "固定",
    cat_scope_lbl: "適用サイクル",
    cat_scope_both: "両方の給料日",
    cat_scope_both_short: "両方",
    cat_scope_q1: "第1回のみ",
    cat_scope_q2: "第2回のみ",
    repeat_next_biweekly_lbl: "次回以降のサイクルも繰り返す",
    repeat_monthly_payroll_lbl: "毎月この給料日で繰り返す",
    repeat_cats_default_biweekly_lbl: "次回以降のサイクルもカテゴリを引き継ぐ",
    reports_export_short: "出力",
    new_loan_btn: "+ 新規貸借"
  }
};

function st(key) {
  const lang = (settingsDraft && settingsDraft.language) || state.language || "es";
  const pack = SETTINGS_EXTRA_I18N[lang] || SETTINGS_EXTRA_I18N.es;
  return pack[key] !== undefined ? pack[key] : (SETTINGS_EXTRA_I18N.es[key] || key);
}

function tx(key) {
  const lang = state.language || "es";
  const pack = SETTINGS_EXTRA_I18N[lang] || SETTINGS_EXTRA_I18N.es;
  return pack[key] !== undefined ? pack[key] : (SETTINGS_EXTRA_I18N.es[key] || key);
}

function dt(key) {
  const lang = (settingsDraft && settingsDraft.language) || state.language;
  const pack = I18N[lang] || I18N.es;
  return pack[key] !== undefined ? pack[key] : (I18N.es[key] || key);
}

function snapshotCurrentSettingsDraft() {
  return {
    userName: state.userName,
    language: state.language,
    currency: state.currency,
    periodFrequency: state.periodFrequency,
    payday1: state.payday1 ?? 15,
    payday2: state.payday2 ?? 30,
    paydayWindowDays: state.paydayWindowDays ?? 5,
    monthlyStartDay: state.monthlyStartDay ?? 1,
    themeMode: state.themeMode,
    splitNeeds: state.splitNeeds,
    splitWants: state.splitWants,
    splitSavings: state.splitSavings,
    alert80: Boolean(state.alert80),
    showDailyTip: state.showDailyTip !== false,
    dailyPenaltyEnabled: state.dailyPenaltyEnabled !== false,
    categoryRepeatDefault: state.categoryRepeatDefault !== false,
    debtAutoProjectInstallments: state.debtAutoProjectInstallments !== false,
    bgPaydayReminders: state.bgPaydayReminders !== false,
    bgDebtReminders: state.bgDebtReminders !== false,
    bgDailyStreakReminder: state.bgDailyStreakReminder !== false,
    bgStreakHour: Number.isFinite(state.bgStreakHour) ? state.bgStreakHour : 20,
    bgStreakMinute: Number.isFinite(state.bgStreakMinute) ? state.bgStreakMinute : 0,
    bgMorningBrief: state.bgMorningBrief !== false,
    bgMorningHour: Number.isFinite(state.bgMorningHour) ? state.bgMorningHour : 8,
    bgMorningMinute: Number.isFinite(state.bgMorningMinute) ? state.bgMorningMinute : 0,
    bgNightReview: state.bgNightReview !== false,
    bgNightHour: Number.isFinite(state.bgNightHour) ? state.bgNightHour : 20,
    bgNightMinute: Number.isFinite(state.bgNightMinute) ? state.bgNightMinute : 30,
    bgAutoSync: state.bgAutoSync !== false,
    authUser: state.authUser ? structuredClone(state.authUser) : null
  };
}

let settingsBaselineSnapshot = null;

function isSettingsDraftDirty() {
  if (!settingsDraft || !settingsBaselineSnapshot) return false;
  const keys = [
    "userName", "language", "currency", "periodFrequency", "payday1", "payday2",
    "paydayWindowDays", "monthlyStartDay", "themeMode", "splitNeeds", "splitWants",
    "splitSavings", "alert80", "showDailyTip", "dailyPenaltyEnabled",
    "categoryRepeatDefault", "debtAutoProjectInstallments", "bgPaydayReminders",
    "bgDebtReminders", "bgDailyStreakReminder", "bgStreakHour", "bgStreakMinute",
    "bgMorningBrief", "bgMorningHour", "bgMorningMinute",
    "bgNightReview", "bgNightHour", "bgNightMinute"
  ];
  return keys.some((k) => String(settingsDraft[k]) !== String(settingsBaselineSnapshot[k]));
}

function updateSettingsDirtyBar() {
  syncDraftFromInputs();
  const bar = document.getElementById("settingsStickySaveBar");
  if (!bar) return;
  bar.classList.toggle("hidden", !isSettingsDraftDirty());
}

function syncDraftFromInputs() {
  if (!settingsDraft) return;
  const uEl = document.getElementById("setGlobalUserName");
  const lEl = document.getElementById("setLanguage");
  const cEl = document.getElementById("setCurrency");
  const p1El = document.getElementById("setPayday1");
  const p2El = document.getElementById("setPayday2");
  const pwEl = document.getElementById("setPaydayWindow");
  const msEl = document.getElementById("setMonthlyStartDay");
  const snEl = document.getElementById("setSplitNeeds");
  const swEl = document.getElementById("setSplitWants");
  const ssEl = document.getElementById("setSplitSavings");
  const a80El = document.getElementById("setAlert80");
  const tipEl = document.getElementById("setShowDailyTip");
  const penEl = document.getElementById("setDailyPenaltyEnabled");
  const rcdEl = document.getElementById("setRepeatCatsDefault");
  const apdEl = document.getElementById("setAutoProjectDebts");
  const bgPayEl = document.getElementById("setBgPayday");
  const bgDebtEl = document.getElementById("setBgDebt");
  const bgStreakEl = document.getElementById("setBgStreak");
  const bgTimeEl = document.getElementById("setBgStreakTime");
  const bgMorningEl = document.getElementById("setBgMorning");
  const bgMorningTimeEl = document.getElementById("setBgMorningTime");
  const bgNightEl = document.getElementById("setBgNight");
  const bgNightTimeEl = document.getElementById("setBgNightTime");

  if (uEl) settingsDraft.userName = uEl.value;
  if (lEl) settingsDraft.language = lEl.value;
  if (cEl) settingsDraft.currency = cEl.value;
  if (p1El) settingsDraft.payday1 = Math.min(31, Math.max(1, Number(p1El.value) || 15));
  if (p2El) settingsDraft.payday2 = Math.min(31, Math.max(1, Number(p2El.value) || 30));
  if (pwEl) settingsDraft.paydayWindowDays = Math.min(5, Math.max(0, Number(pwEl.value) || 5));
  if (msEl) settingsDraft.monthlyStartDay = Math.min(31, Math.max(1, Number(msEl.value) || 1));
  if (snEl) settingsDraft.splitNeeds = Math.max(0, Number(snEl.value) || 0);
  if (swEl) settingsDraft.splitWants = Math.max(0, Number(swEl.value) || 0);
  if (ssEl) settingsDraft.splitSavings = Math.max(0, Number(ssEl.value) || 0);
  if (a80El) settingsDraft.alert80 = Boolean(a80El.checked);
  if (tipEl) settingsDraft.showDailyTip = Boolean(tipEl.checked);
  if (penEl) settingsDraft.dailyPenaltyEnabled = Boolean(penEl.checked);
  if (rcdEl) settingsDraft.categoryRepeatDefault = Boolean(rcdEl.checked);
  if (apdEl) settingsDraft.debtAutoProjectInstallments = Boolean(apdEl.checked);
  if (bgPayEl) settingsDraft.bgPaydayReminders = Boolean(bgPayEl.checked);
  if (bgDebtEl) settingsDraft.bgDebtReminders = Boolean(bgDebtEl.checked);
  if (bgStreakEl) settingsDraft.bgDailyStreakReminder = Boolean(bgStreakEl.checked);
  if (bgTimeEl && bgTimeEl.value && bgTimeEl.value.includes(":")) {
    const [hh, mm] = bgTimeEl.value.split(":").map((v) => parseInt(v, 10));
    if (Number.isFinite(hh)) settingsDraft.bgStreakHour = Math.min(23, Math.max(0, hh));
    if (Number.isFinite(mm)) settingsDraft.bgStreakMinute = Math.min(59, Math.max(0, mm));
  }
  if (bgMorningEl) settingsDraft.bgMorningBrief = Boolean(bgMorningEl.checked);
  if (bgMorningTimeEl && bgMorningTimeEl.value && bgMorningTimeEl.value.includes(":")) {
    const [hh, mm] = bgMorningTimeEl.value.split(":").map((v) => parseInt(v, 10));
    if (Number.isFinite(hh)) settingsDraft.bgMorningHour = Math.min(23, Math.max(0, hh));
    if (Number.isFinite(mm)) settingsDraft.bgMorningMinute = Math.min(59, Math.max(0, mm));
  }
  if (bgNightEl) settingsDraft.bgNightReview = Boolean(bgNightEl.checked);
  if (bgNightTimeEl && bgNightTimeEl.value && bgNightTimeEl.value.includes(":")) {
    const [hh, mm] = bgNightTimeEl.value.split(":").map((v) => parseInt(v, 10));
    if (Number.isFinite(hh)) settingsDraft.bgNightHour = Math.min(23, Math.max(0, hh));
    if (Number.isFinite(mm)) settingsDraft.bgNightMinute = Math.min(59, Math.max(0, mm));
  }
}

function openSettingsModal(resetDraft = true) {
  if (resetDraft || !settingsDraft) {
    settingsDraft = snapshotCurrentSettingsDraft();
    settingsBaselineSnapshot = snapshotCurrentSettingsDraft();
    authStatusFeedback = "";
    settingsOpenSection = "account";
    emailAuthFormOpen = false;
  }
  const d = settingsDraft;
  const isDraftLight = d.themeMode === "light";

  const langOptions = [
    { val: "es", label: "🇨🇴 Español" },
    { val: "en", label: "🇺🇸 English" },
    { val: "pt", label: "🇧🇷 Português" },
    { val: "ja", label: "🇯🇵 日本語" }
  ].map(o => `<option value="${o.val}" ${d.language === o.val ? "selected" : ""}>${o.label}</option>`).join("");

  const currOptions = Object.values(CURRENCIES).map(c =>
    `<option value="${c.code}" ${d.currency === c.code ? "selected" : ""}>${c.label}</option>`
  ).join("");

  const sbCfg = window.CompiCloud ? window.CompiCloud.getConfig() : { configured: false, url: "", anonKey: "" };
  const sbUser = window.CompiCloud ? window.CompiCloud.getCurrentUser() : null;
  const activeUser = sbUser ? { provider: sbUser.provider || "email", email: sbUser.email, id: sbUser.id, name: sbUser.name || "" } : d.authUser;

  const lockCfg = window.CompiLock ? window.CompiLock.loadConfig() : { enabled: false, biometricEnabled: false, autoLockSeconds: 30 };
  const bioAvailable = window.CompiLock ? window.CompiLock.isNativeBiometricAvailable() : false;

  const googleBtnLabel = st("auth_google_btn");

  const authBlock = activeUser
    ? `<div class="code-display-box" style="align-items:center; gap:10px;">
         <div style="min-width:0;">
           <div style="font-size:13.5px; font-weight:700; color:var(--ink); word-break:break-all;">${escapeHtml(activeUser.email)}</div>
           <div class="status-dot-row"><span class="status-dot-green"></span>${escapeHtml(st("settings_cloud_ok"))}</div>
         </div>
         <div style="display:flex; gap:6px; flex-shrink:0;">
           ${sbCfg.configured ? `<button type="button" class="btn-outline" style="font-size:11.5px; padding:6px 10px;" onclick="manualCloudSyncNow()">${escapeHtml(st("settings_cloud_save_now"))}</button>` : ""}
           <button type="button" class="btn-outline" style="font-size:11.5px; padding:6px 10px;" onclick="signOutSettingsUser()">${dt("signout_btn")}</button>
         </div>
       </div>
       <button type="button" class="settings-link-btn danger" onclick="openDeleteAccountModal()">${escapeHtml(st("delete_account_btn"))}</button>`
    : (!emailAuthFormOpen
      ? `<div class="field-group">
           <button type="button" class="btn-google" onclick="startGoogleSignInAction()">
             ${UI_SVG.googleG}
             <span>${escapeHtml(googleBtnLabel)}</span>
           </button>
           <button type="button" class="btn-outline block" style="padding:11px 14px; font-size:13.5px; font-weight:700;" onclick="openEmailAuthForm('signin')">✉️ ${escapeHtml(st("auth_continue_email_btn"))}</button>
         </div>`
      : `<div class="field-group">
           <div style="display:flex; align-items:center; justify-content:space-between;">
             <button type="button" class="settings-link-btn" style="padding:0; font-size:12.5px;" onclick="closeEmailAuthForm()">${escapeHtml(st("auth_back_btn"))}</button>
           </div>
           <div class="segmented cols-2">
             <button type="button" class="seg-btn ${authUiMode === "signin" ? "active" : ""}" onclick="setAuthUiMode('signin')">${escapeHtml(st("auth_signin_tab"))}</button>
             <button type="button" class="seg-btn ${authUiMode === "signup" ? "active" : ""}" onclick="setAuthUiMode('signup')">${escapeHtml(st("auth_signup_tab"))}</button>
           </div>
           ${authUiMode === "signup" ? `<input id="authNameInput" class="input" type="text" autocomplete="name" placeholder="${escapeHtml(st("your_name_ph"))}" value="${escapeHtml(d.userName || "")}" />` : ""}
           <input id="authEmailInput" class="input" type="email" autocomplete="email" placeholder="${escapeHtml(st("auth_email_ph"))}" />
           ${authUiMode !== "reset" ? `<input id="authPassInput" class="input" type="password" autocomplete="${authUiMode === "signup" ? "new-password" : "current-password"}" placeholder="${escapeHtml(st("auth_pass_ph"))}" />` : ""}
           <button type="button" class="btn-dark" onclick="submitEmailAuthAction()">${escapeHtml(
             authUiMode === "signup" ? st("auth_signup_btn") : (authUiMode === "reset" ? st("auth_reset_send") : st("auth_signin_btn"))
           )}</button>
           ${authUiMode === "signin" ? `<button type="button" class="settings-link-btn" onclick="setAuthUiMode('reset')">${escapeHtml(st("auth_reset_btn"))}</button>` : ""}
         </div>`);

  const pad2 = (n) => String(Math.max(0, Number(n) || 0)).padStart(2, "0");
  const streakTimeVal = `${pad2(d.bgStreakHour ?? 20)}:${pad2(d.bgStreakMinute ?? 0)}`;
  const morningTimeVal = `${pad2(d.bgMorningHour ?? 8)}:${pad2(d.bgMorningMinute ?? 0)}`;
  const nightTimeVal = `${pad2(d.bgNightHour ?? 20)}:${pad2(d.bgNightMinute ?? 30)}`;
  const rotIdx = Math.max(0, Number(state.dailyPenalty && state.dailyPenalty.rotationIndex) || 0) % 3;
  const nextPenKey = rotIdx === 0 ? "penalty_name_a" : (rotIdx === 1 ? "penalty_name_b" : "penalty_name_d");
  const nextPenText = st("daily_penalty_next_lbl").replace("{label}", st(nextPenKey));

  const accSummaryStyle = "list-style:none; display:flex; align-items:center; justify-content:space-between; cursor:pointer; font-size:14px; font-weight:700; color:var(--ink); padding:2px 0;";

  const fsView = document.getElementById("settingsFullscreenView");
  fsView.classList.toggle("light-theme", isDraftLight);
  const isNativeApp = Boolean(window.CompiBackground && window.CompiBackground.isNativeAndroid());
  const dirtyNow = isSettingsDraftDirty();

  fsView.innerHTML = `
    <div class="fs-header">
      <button type="button" class="fs-back-btn" onclick="closeSettingsFullscreen()">←</button>
      <span class="fs-title">${dt("settings_title")}</span>
      <span style="width:40px;"></span>
    </div>

    <details class="card-box field-group" data-sec="account" ${settingsOpenSection === "account" ? "open" : ""} ontoggle="onSettingsAccordionToggle('account', this)">
      <summary style="${accSummaryStyle}"><span>👤 ${escapeHtml(st("settings_account_short"))}</span><span style="color:var(--ink-faint);">▾</span></summary>
      ${authStatusFeedback ? `<div class="security-pill info">${escapeHtml(authStatusFeedback)}</div>` : ""}
      ${authBlock}
      <div style="display:flex; gap:8px; flex-wrap:wrap; padding-top:4px;">
        <button type="button" class="btn-outline" style="flex:1; font-size:12px;" onclick="openBackupModal()">💾 ${escapeHtml(st("settings_export_phone"))}</button>
      </div>
    </details>

    <details class="card-box field-group" data-sec="profile" ${settingsOpenSection === "profile" ? "open" : ""} ontoggle="onSettingsAccordionToggle('profile', this)">
      <summary style="${accSummaryStyle}"><span>🎨 ${escapeHtml(st("group_profile"))}</span><span style="color:var(--ink-faint);">▾</span></summary>
      <div>
        <label class="field-label">${dt("your_name")}</label>
        <input id="setGlobalUserName" class="input" type="text" placeholder="${escapeHtml(st("your_name_ph"))}" value="${escapeHtml(d.userName)}" oninput="updateSettingsDirtyBar()" />
      </div>
      <div class="row-2">
        <div>
          <label class="field-label">${dt("language_label")}</label>
          <select id="setLanguage" class="select" onchange="liveChangeSettingsLang(this.value); updateSettingsDirtyBar();">${langOptions}</select>
        </div>
        <div>
          <label class="field-label">${dt("currency_label")}</label>
          <select id="setCurrency" class="select" onchange="updateSettingsDirtyBar()">${currOptions}</select>
        </div>
      </div>
      <div>
        <label class="field-label">${dt("appearance_lbl")}</label>
        <div class="segmented cols-2">
          <button type="button" id="setThemeDarkBtn" class="seg-btn ${d.themeMode === "dark" ? "active" : ""}" onclick="setThemeFromSettings('dark'); updateSettingsDirtyBar();">${dt("theme_dark")}</button>
          <button type="button" id="setThemeLightBtn" class="seg-btn ${d.themeMode === "light" ? "active" : ""}" onclick="setThemeFromSettings('light'); updateSettingsDirtyBar();">${dt("theme_light")}</button>
        </div>
      </div>
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("show_daily_tip_lbl"))}</span>
        <label class="switch">
          <input id="setShowDailyTip" type="checkbox" ${d.showDailyTip !== false ? "checked" : ""} onchange="updateSettingsDirtyBar()" />
          <span class="slider"></span>
        </label>
      </div>
    </details>

    <details class="card-box field-group" data-sec="cycle" ${settingsOpenSection === "cycle" ? "open" : ""} ontoggle="onSettingsAccordionToggle('cycle', this)">
      <summary style="${accSummaryStyle}"><span>🗓 ${escapeHtml(st("group_cycle"))}</span><span style="color:var(--ink-faint);">▾</span></summary>
      <div>
        <label class="field-label">${dt("period_freq_lbl")}</label>
        <div class="segmented cols-2">
          <button type="button" class="seg-btn ${d.periodFrequency !== "monthly" ? "active" : ""}" onclick="setPeriodFrequencyFromSettings('biweekly'); updateSettingsDirtyBar();">${dt("freq_biweekly")}</button>
          <button type="button" class="seg-btn ${d.periodFrequency === "monthly" ? "active" : ""}" onclick="setPeriodFrequencyFromSettings('monthly'); updateSettingsDirtyBar();">${dt("freq_monthly")}</button>
        </div>
      </div>
      <div class="${d.periodFrequency === "monthly" ? "hidden" : ""}">
        <label class="field-label">${dt("payroll_dates_lbl")}</label>
        <div class="row-3">
          <div><span class="sec-meta">${dt("payday_1_lbl")}</span><input id="setPayday1" class="input" type="number" min="1" max="31" value="${d.payday1 ?? 15}" oninput="updateSettingsDirtyBar()" /></div>
          <div><span class="sec-meta">${dt("payday_2_lbl")}</span><input id="setPayday2" class="input" type="number" min="1" max="31" value="${d.payday2 ?? 30}" oninput="updateSettingsDirtyBar()" /></div>
          <div><span class="sec-meta">${dt("payday_window_lbl")}</span><input id="setPaydayWindow" class="input" type="number" min="0" max="5" value="${d.paydayWindowDays ?? 5}" oninput="updateSettingsDirtyBar()" /></div>
        </div>
      </div>
      <div class="${d.periodFrequency === "monthly" ? "" : "hidden"}">
        <label class="field-label">${dt("monthly_start_day_lbl")}</label>
        <input id="setMonthlyStartDay" class="input" type="number" min="1" max="31" value="${d.monthlyStartDay ?? 1}" oninput="updateSettingsDirtyBar()" />
      </div>
      <div>
        <label class="field-label">${dt("split_title")}</label>
        <div class="row-3">
          <div><span class="sec-meta">${dt("needs")} (%)</span><input id="setSplitNeeds" class="input" type="number" value="${d.splitNeeds}" oninput="updateSettingsDirtyBar()" /></div>
          <div><span class="sec-meta">${dt("wants")} (%)</span><input id="setSplitWants" class="input" type="number" value="${d.splitWants}" oninput="updateSettingsDirtyBar()" /></div>
          <div><span class="sec-meta">${dt("savings")} (%)</span><input id="setSplitSavings" class="input" type="number" value="${d.splitSavings}" oninput="updateSettingsDirtyBar()" /></div>
        </div>
      </div>
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${dt("notify_80")}</span>
        <label class="switch">
          <input id="setAlert80" type="checkbox" ${d.alert80 ? "checked" : ""} onchange="updateSettingsDirtyBar()" />
          <span class="slider"></span>
        </label>
      </div>
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${d.periodFrequency === "monthly" ? dt("repeat_cats_default_lbl") : escapeHtml(st("repeat_cats_default_biweekly_lbl"))}</span>
        <label class="switch">
          <input id="setRepeatCatsDefault" type="checkbox" ${d.categoryRepeatDefault !== false ? "checked" : ""} onchange="updateSettingsDirtyBar()" />
          <span class="slider"></span>
        </label>
      </div>
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${dt("auto_project_debts_lbl")}</span>
        <label class="switch">
          <input id="setAutoProjectDebts" type="checkbox" ${d.debtAutoProjectInstallments !== false ? "checked" : ""} onchange="updateSettingsDirtyBar()" />
          <span class="slider"></span>
        </label>
      </div>
    </details>

    <details class="card-box field-group" data-sec="widget" ${settingsOpenSection === "widget" ? "open" : ""} ontoggle="onSettingsAccordionToggle('widget', this)">
      <summary style="${accSummaryStyle}"><span>📱 ${escapeHtml(st("settings_group_widget"))}</span><span style="color:var(--ink-faint);">▾</span></summary>
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("daily_penalty_toggle_lbl"))}</span>
        <label class="switch">
          <input id="setDailyPenaltyEnabled" type="checkbox" ${d.dailyPenaltyEnabled !== false ? "checked" : ""} onchange="updateSettingsDirtyBar()" />
          <span class="slider"></span>
        </label>
      </div>
      <div class="row-sub" style="font-size:12px;">${escapeHtml(nextPenText)}</div>
    </details>

    <details class="card-box field-group" data-sec="reminders" ${settingsOpenSection === "reminders" ? "open" : ""} ontoggle="onSettingsAccordionToggle('reminders', this)">
      <summary style="${accSummaryStyle}"><span>🔔 ${escapeHtml(st("group_reminders"))}</span><span style="color:var(--ink-faint);">▾</span></summary>
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("bg_morning_lbl"))}</span>
        <label class="switch"><input id="setBgMorning" type="checkbox" ${d.bgMorningBrief !== false ? "checked" : ""} onchange="if(this.checked && window.CompiBackground) window.CompiBackground.requestPermissions(); updateSettingsDirtyBar();" /><span class="slider"></span></label>
      </div>
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("bg_morning_time_lbl"))}</span>
        <input id="setBgMorningTime" class="input" type="time" value="${morningTimeVal}" style="width:auto; min-width:110px;" onchange="updateSettingsDirtyBar()" />
      </div>
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("bg_night_lbl"))}</span>
        <label class="switch"><input id="setBgNight" type="checkbox" ${d.bgNightReview !== false ? "checked" : ""} onchange="if(this.checked && window.CompiBackground) window.CompiBackground.requestPermissions(); updateSettingsDirtyBar();" /><span class="slider"></span></label>
      </div>
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("bg_night_time_lbl"))}</span>
        <input id="setBgNightTime" class="input" type="time" value="${nightTimeVal}" style="width:auto; min-width:110px;" onchange="updateSettingsDirtyBar()" />
      </div>
      <div class="toggle-row" style="border-top:1px solid var(--line); padding-top:8px;">
        <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("bg_payday_lbl"))}</span>
        <label class="switch"><input id="setBgPayday" type="checkbox" ${d.bgPaydayReminders !== false ? "checked" : ""} onchange="if(this.checked && window.CompiBackground) window.CompiBackground.requestPermissions(); updateSettingsDirtyBar();" /><span class="slider"></span></label>
      </div>
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("bg_debt_lbl"))}</span>
        <label class="switch"><input id="setBgDebt" type="checkbox" ${d.bgDebtReminders !== false ? "checked" : ""} onchange="if(this.checked && window.CompiBackground) window.CompiBackground.requestPermissions(); updateSettingsDirtyBar();" /><span class="slider"></span></label>
      </div>
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("bg_streak_lbl"))}</span>
        <label class="switch"><input id="setBgStreak" type="checkbox" ${d.bgDailyStreakReminder !== false ? "checked" : ""} onchange="if(this.checked && window.CompiBackground) window.CompiBackground.requestPermissions(); updateSettingsDirtyBar();" /><span class="slider"></span></label>
      </div>
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("bg_streak_time_lbl"))}</span>
        <input id="setBgStreakTime" class="input" type="time" value="${streakTimeVal}" style="width:auto; min-width:110px;" onchange="updateSettingsDirtyBar()" />
      </div>
      <div style="border-top:1px solid var(--line); padding-top:10px; display:flex; flex-direction:column; gap:8px;">
        ${isNativeApp ? (() => {
          const permGranted = Boolean(window.CompiNative && typeof window.CompiNative.isNotificationListenerEnabled === "function" && window.CompiNative.isNotificationListenerEnabled());
          return `
            <div class="toggle-row">
              <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("bank_push_enable_lbl"))}</span>
              <label class="switch">
                <input id="setBankPushEnabled" type="checkbox" ${state.bankPushEnabled ? "checked" : ""} onchange="toggleBankPushCapture(this.checked)" />
                <span class="slider"></span>
              </label>
            </div>
            ${state.bankPushEnabled ? `
              <div class="security-pill ${permGranted ? "ok" : "warn"}">${escapeHtml(permGranted ? st("bank_push_perm_ok") : st("bank_perm_short_notice"))}</div>
              ${!permGranted ? `<button type="button" class="btn-outline block" onclick="openAndroidBankNotifPermission()">${escapeHtml(st("bank_push_open_perm_btn"))}</button>` : ""}
              <div class="toggle-row">
                <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("bank_push_autosave_lbl"))}</span>
                <label class="switch">
                  <input id="setBankPushAutoSave" type="checkbox" ${state.bankPushAutoSave ? "checked" : ""} onchange="toggleBankPushAutoSave(this.checked)" />
                  <span class="slider"></span>
                </label>
              </div>
            ` : ""}
          `;
        })() : `
          <p style="font-size:12px; color:var(--ink-soft); line-height:1.45;">${escapeHtml(st("bank_push_web_note"))}</p>
        `}
      </div>
    </details>

    <details class="card-box field-group" data-sec="privacy" ${settingsOpenSection === "privacy" ? "open" : ""} ontoggle="onSettingsAccordionToggle('privacy', this)">
      <summary style="${accSummaryStyle}"><span>🛡️ ${escapeHtml(st("group_privacy"))}</span><span style="color:var(--ink-faint);">▾</span></summary>
      <div class="privacy-hero-box ${lockCfg.enabled ? "protected" : ""}">
        <div class="privacy-shield-ico">${lockCfg.enabled ? UI_SVG.lock : UI_SVG.shield}</div>
        <div style="min-width:0; flex:1;">
          <div class="privacy-hero-title">${lockCfg.enabled ? escapeHtml(st("pin_status_on")) : escapeHtml(st("pin_status_off"))}</div>
          <div class="privacy-hero-sub">${escapeHtml(st("privacy_sub"))}</div>
        </div>
      </div>
      ${lockCfg.enabled ? `
        <div class="privacy-actions-row">
          <button type="button" class="btn-outline block" onclick="openChangePinModal()">${escapeHtml(st("pin_change_btn"))}</button>
          <button type="button" class="btn-dark" onclick="lockAppImmediately()">${escapeHtml(st("pin_lock_now"))}</button>
        </div>
        ${bioAvailable ? `
          <div class="toggle-row">
            <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("pin_bio_lbl"))}</span>
            <label class="switch">
              <input id="setLockBio" type="checkbox" ${lockCfg.biometricEnabled ? "checked" : ""} onchange="toggleLockBiometrics(this.checked)" />
              <span class="slider"></span>
            </label>
          </div>
        ` : ""}
        <div>
          <label class="field-label">${escapeHtml(st("autolock_lbl"))}</label>
          <div class="segmented cols-4">
            <button type="button" class="seg-btn ${lockCfg.autoLockSeconds === 0 ? "active" : ""}" onclick="changeLockAutoTimeout(0)">${escapeHtml(st("pin_instant"))}</button>
            <button type="button" class="seg-btn ${lockCfg.autoLockSeconds === 30 ? "active" : ""}" onclick="changeLockAutoTimeout(30)">30s</button>
            <button type="button" class="seg-btn ${lockCfg.autoLockSeconds === 120 ? "active" : ""}" onclick="changeLockAutoTimeout(120)">2m</button>
            <button type="button" class="seg-btn ${lockCfg.autoLockSeconds === 300 ? "active" : ""}" onclick="changeLockAutoTimeout(300)">5m</button>
          </div>
        </div>
        <button type="button" class="settings-link-btn danger" onclick="openDisablePinModal()">${escapeHtml(st("pin_disable_btn"))}</button>
      ` : `
        <button type="button" class="btn-dark" onclick="openSetupPinModal()">${escapeHtml(st("pin_enable_btn"))}</button>
      `}
      <div class="toggle-row">
        <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("pin_start_discreet"))}</span>
        <label class="switch">
          <input id="setStartDiscreet" type="checkbox" ${state.startInDiscreetMode ? "checked" : ""} onchange="toggleStartInDiscreetMode(this.checked)" />
          <span class="slider"></span>
        </label>
      </div>
      ${isNativeApp ? `
        <div class="toggle-row">
          <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("pin_privacy_screen"))}</span>
          <label class="switch">
            <input id="setPrivacyScreen" type="checkbox" ${state.privacyScreenEnabled ? "checked" : ""} onchange="toggleAndroidPrivacyScreen(this.checked)" />
            <span class="slider"></span>
          </label>
        </div>
      ` : ""}
    </details>

    <details class="card-box" style="padding:12px 14px;" data-sec="help" ${settingsOpenSection === "help" ? "open" : ""} ontoggle="onSettingsAccordionToggle('help', this)">
      <summary style="${accSummaryStyle}"><span>💡 ${escapeHtml(st("settings_group_help"))}</span><span style="color:var(--ink-faint);">▾</span></summary>
      <div style="margin-top:8px;">
        <button type="button" class="settings-row-btn" onclick="openFinancialReportModal()">
          <span>${escapeHtml(st("reports_menu"))}</span>
          <span class="settings-row-chevron">›</span>
        </button>
        <button type="button" class="settings-row-btn" onclick="discardSettingsAndOpenTutorial()">
          <span>${dt("view_tutorial_btn")}</span>
          <span class="settings-row-chevron">›</span>
        </button>
      </div>
    </details>

    <div class="settings-version-footer" style="padding-bottom:76px;">Compi! v${escapeHtml(COMPI_APP_VERSION)}</div>
    <div id="settingsStickySaveBar" class="${dirtyNow ? "" : "hidden"}" style="position:sticky; bottom:0; left:0; right:0; padding:10px 0 4px; background:linear-gradient(to top, var(--bg) 75%, transparent); z-index:20;">
      <button type="button" class="btn-dark" style="width:100%;" onclick="saveGlobalSettings()">${dt("save_settings")}</button>
    </div>
  `;
  const prevSettingsScroll = !resetDraft && fsView ? fsView.scrollTop : 0;
  fsView.classList.remove("hidden");
  if (resetDraft) fsView.scrollTop = 0;
  else if (prevSettingsScroll > 0) fsView.scrollTop = prevSettingsScroll;
}

let activeReportPeriod = "monthly";

function openContextualFinancialReport() {
  const targetPeriod = annualViewMode === "monthly" ? "monthly" : "annual";
  openFinancialReportModal(targetPeriod, true);
}

function openFinancialReportModal(period = null, contextualOnly = false) {
  if (!window.CompiReports) return;
  if (period) {
    activeReportPeriod = period;
  } else if (state.activeTab === "anual") {
    activeReportPeriod = annualViewMode === "monthly" ? "monthly" : "annual";
  } else {
    activeReportPeriod = activeReportPeriod || "monthly";
  }

  const report = window.CompiReports.buildReportData(state, activeReportPeriod);
  const hasMovs = Array.isArray(report.movements) && report.movements.length > 0;
  const scoreClass = !hasMovs ? "" : (report.healthScore >= 70 ? "good" : (report.healthScore >= 50 ? "warn" : "alert"));
  const scoreLabel = hasMovs ? `${report.healthScore}/100 · ${report.healthGrade}` : `—/100`;

  const rawSplitSum = report.split.needs.actual + report.split.wants.actual + report.split.savings.actual;
  const wNeeds = rawSplitSum > 0 ? Math.round((report.split.needs.actual / rawSplitSum) * 100) : 0;
  const wWants = rawSplitSum > 0 ? Math.round((report.split.wants.actual / rawSplitSum) * 100) : 0;
  const wSav = rawSplitSum > 0 ? Math.max(0, 100 - wNeeds - wWants) : 0;

  const recsPreviewHtml = (report.recommendations || []).slice(0, 2).map((rec) => `
    <div class="report-rec-item ${escapeHtml(rec.level)}">
      <div class="report-rec-title">${escapeHtml(rec.title)}</div>
      <div class="report-rec-body">${escapeHtml(rec.body)}</div>
    </div>
  `).join("");

  const periodTabsHtml = contextualOnly ? "" : `
    <div class="segmented cols-4">
      <button type="button" class="seg-btn ${activeReportPeriod === "weekly" ? "active" : ""}" onclick="openFinancialReportModal('weekly', false)">${escapeHtml(tx("report_period_weekly"))}</button>
      <button type="button" class="seg-btn ${activeReportPeriod === "biweekly" ? "active" : ""}" onclick="openFinancialReportModal('biweekly', false)">${escapeHtml(tx("report_period_biweekly"))}</button>
      <button type="button" class="seg-btn ${activeReportPeriod === "monthly" ? "active" : ""}" onclick="openFinancialReportModal('monthly', false)">${escapeHtml(tx("report_period_monthly"))}</button>
      <button type="button" class="seg-btn ${activeReportPeriod === "annual" ? "active" : ""}" onclick="openFinancialReportModal('annual', false)">${escapeHtml(tx("report_period_annual"))}</button>
    </div>
  `;

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(tx("reports_modal_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <p style="font-size:12.5px; color:var(--ink-soft); line-height:1.45;">
      ${escapeHtml(tx("reports_modal_sub"))}
    </p>
    ${periodTabsHtml}

    <div class="report-preview-box">
      <div class="report-preview-head">
        <span class="report-period-pill">${escapeHtml(report.periodLabel)}</span>
        <span class="report-score-pill ${scoreClass}">${escapeHtml(scoreLabel)}</span>
      </div>
      <div class="report-mini-kpis">
        <div class="report-mini-kpi">
          <span>${escapeHtml(t("incomes"))}</span>
          <strong style="color:var(--green);">${escapeHtml(formatMoney(report.totalIncome))}</strong>
        </div>
        <div class="report-mini-kpi">
          <span>${escapeHtml(t("expenses"))}</span>
          <strong style="color:var(--red);">${escapeHtml(formatMoney(report.totalExpense))}</strong>
        </div>
        <div class="report-mini-kpi">
          <span>${escapeHtml(t("savings"))}</span>
          <strong style="color:var(--accent);">${escapeHtml(formatMoney(report.totalSaving))}</strong>
        </div>
      </div>
      <div>
        <div class="report-split-bar">
          <div style="width:${wNeeds}%; background:#2563EB;"></div>
          <div style="width:${wWants}%; background:#F59E0B;"></div>
          <div style="width:${wSav}%; background:#10B981;"></div>
        </div>
        <div class="report-split-legend" style="margin-top:5px;">
          <span>${escapeHtml(t("needs"))} ${report.split.needs.pct}%</span>
          <span>${escapeHtml(t("wants"))} ${report.split.wants.pct}%</span>
          <span>${escapeHtml(t("savings"))} ${report.split.savings.pct}%</span>
        </div>
      </div>
      <div style="display:flex; flex-direction:column; gap:7px;">
        ${recsPreviewHtml}
      </div>
    </div>

    <div class="field-group">
      <button type="button" class="btn-dark" onclick="exportFinancialReportPdf()">${escapeHtml(tx("report_export_pdf"))}</button>
      <button type="button" class="btn-outline block" onclick="exportFinancialReportXlsx(false)">${escapeHtml(tx("report_export_excel"))}</button>
    </div>
  `);
}

let _pendingDiscreetExportAction = null;

function openDiscreetExportConfirmModal(actionFn) {
  _pendingDiscreetExportAction = typeof actionFn === "function" ? actionFn : null;
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">👁️ ${escapeHtml(tx("reports_modal_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="row-sub" style="font-size:13px; line-height:1.45;">${escapeHtml(tx("discreet_export_confirm"))}</div>
      <div style="display:flex; gap:8px; margin-top:4px;">
        <button type="button" class="btn-outline" style="flex:1;" onclick="_pendingDiscreetExportAction=null; closeModal();">${escapeHtml(st("cancel_btn"))}</button>
        <button type="button" class="btn-dark" style="flex:1;" onclick="confirmDiscreetExportAction()">${escapeHtml(tx("welcome_continue_btn"))}</button>
      </div>
    </div>
  `);
}

function confirmDiscreetExportAction() {
  const fn = _pendingDiscreetExportAction;
  _pendingDiscreetExportAction = null;
  closeModal();
  if (typeof fn === "function") fn();
}

function exportFinancialReportPdf(bypassDiscreetConfirm = false) {
  if (!window.CompiReports) return;
  if (state.discreetMode && !bypassDiscreetConfirm) {
    openDiscreetExportConfirmModal(() => exportFinancialReportPdf(true));
    return;
  }
  const report = window.CompiReports.buildReportData(state, activeReportPeriod, new Date(), { ignoreDiscreet: true });
  const html = window.CompiReports.generateReportHtml(report);
  const jobTitle = window.CompiReports.buildReportFilename(report, "pdf").replace(/\.pdf$/i, "");

  if (window.CompiNative && typeof window.CompiNative.exportReportPdf === "function") {
    window.CompiNative.exportReportPdf(jobTitle, html);
    showQuickToast(tx("report_pdf_ready"));
    return;
  }

  // Web browser fallback: print-ready hidden iframe (Save as PDF)
  try {
    const iframe = document.createElement("iframe");
    iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;";
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow && iframe.contentWindow.document;
    if (doc) {
      doc.open();
      doc.write(html);
      doc.close();
      setTimeout(() => {
        try {
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
        } catch (_) {}
        setTimeout(() => iframe.remove(), 2000);
      }, 250);
    }
    showQuickToast(tx("report_pdf_ready"));
  } catch (_) {}
}

function exportFinancialReportXlsx(openDirectly = false, bypassDiscreetConfirm = false) {
  if (!window.CompiReports) return;
  if (state.discreetMode && !bypassDiscreetConfirm) {
    openDiscreetExportConfirmModal(() => exportFinancialReportXlsx(openDirectly, true));
    return;
  }
  const report = window.CompiReports.buildReportData(state, activeReportPeriod, new Date(), { ignoreDiscreet: true });
  const filename = window.CompiReports.buildReportFilename(report, "xlsx");
  const mime = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

  if (window.CompiNative) {
    const b64 = window.CompiReports.generateReportXlsxBase64(report);
    if (openDirectly && typeof window.CompiNative.openInSheetsOrExcel === "function") {
      window.CompiNative.openInSheetsOrExcel(filename, b64, mime);
      showQuickToast(tx("report_xlsx_ready"));
      return;
    }
    if (typeof window.CompiNative.saveBinaryFile === "function") {
      window.CompiNative.saveBinaryFile(filename, b64, mime, tx("reports_modal_title"));
      showQuickToast(tx("report_xlsx_ready"));
      return;
    }
  }

  // Web browser download (opens cleanly in Microsoft Excel & Google Sheets)
  const bytes = window.CompiReports.generateReportXlsxBytes(report);
  const blob = new Blob([bytes], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  showQuickToast(tx("report_xlsx_ready"));
}

function openBackupModal() {
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(st("backup_menu"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <p style="font-size:13px; color:var(--ink-soft); line-height:1.45;">
      ${escapeHtml(st("backup_desc"))}
    </p>
    <div class="field-group">
      <button type="button" class="btn-dark" onclick="exportEncryptedCompiBackup()">${escapeHtml(st("backup_save_btn"))}</button>
      <label class="btn-outline block" style="text-align:center; cursor:pointer;">
        ${escapeHtml(st("backup_restore_btn"))}
        <input type="file" accept="application/json,.json,.enc" style="display:none;" onchange="importCompiBackup(this)" />
      </label>
    </div>
  `);
}

function liveChangeSettingsLang(newLang) {
  syncDraftFromInputs();
  settingsDraft.language = newLang;
  state.language = newLang;
  window.__compiLang = newLang;
  document.documentElement.lang = newLang;
  persistLocalStateEncrypted();
  scheduleCloudVaultPush();
  scheduleNativeBackgroundSync();
  render();
  openSettingsModal(false);
}

let _themeTransitionTimer = null;

function setThemeFromSettings(mode) {
  const nextMode = mode === "light" ? "light" : "dark";
  syncDraftFromInputs();
  if (settingsDraft) settingsDraft.themeMode = nextMode;
  if (state.themeMode === nextMode) return;
  state.themeMode = nextMode;
  persistLocalStateEncrypted();

  const darkBtn = document.getElementById("setThemeDarkBtn");
  const lightBtn = document.getElementById("setThemeLightBtn");
  if (darkBtn) darkBtn.classList.toggle("active", nextMode === "dark");
  if (lightBtn) lightBtn.classList.toggle("active", nextMode === "light");

  const rootEl = document.documentElement;
  if (rootEl) {
    rootEl.classList.add("theme-transitioning");
    if (_themeTransitionTimer) clearTimeout(_themeTransitionTimer);
    _themeTransitionTimer = setTimeout(() => {
      rootEl.classList.remove("theme-transitioning");
      _themeTransitionTimer = null;
    }, 280);
  }
  requestAnimationFrame(() => {
    applyThemeClass();
  });
}

function setPeriodFrequencyFromSettings(freq) {
  syncDraftFromInputs();
  settingsDraft.periodFrequency = freq === "monthly" ? "monthly" : "biweekly";
  openSettingsModal(false);
}

function onSettingsAccordionToggle(secKey, el) {
  if (!el) return;
  if (el.open) {
    settingsOpenSection = secKey;
    const fsView = document.getElementById("settingsFullscreenView");
    if (fsView) {
      fsView.querySelectorAll("details[data-sec]").forEach((other) => {
        if (other !== el && other.open) {
          other.open = false;
        }
      });
    }
  } else if (settingsOpenSection === secKey) {
    settingsOpenSection = "";
  }
}

function openEmailAuthForm(mode = "signin") {
  syncDraftFromInputs();
  settingsOpenSection = "account";
  emailAuthFormOpen = true;
  authUiMode = mode;
  authStatusFeedback = "";
  openSettingsModal(false);
}

function closeEmailAuthForm() {
  syncDraftFromInputs();
  settingsOpenSection = "account";
  emailAuthFormOpen = false;
  authStatusFeedback = "";
  openSettingsModal(false);
}

function setAuthUiMode(mode) {
  syncDraftFromInputs();
  settingsOpenSection = "account";
  emailAuthFormOpen = true;
  authUiMode = mode;
  authStatusFeedback = "";
  openSettingsModal(false);
}

async function startGoogleSignInAction() {
  if (settingsDraft) syncDraftFromInputs();
  if (!window.CompiCloud || !window.CompiCloud.getConfig().configured) {
    const msg = st("auth_google_unavailable");
    if (settingsDraft && !document.getElementById("settingsFullscreenView")?.classList.contains("hidden")) {
      authStatusFeedback = msg;
      openSettingsModal(false);
    } else {
      showQuickToast(msg);
    }
    return;
  }
  try {
    await window.CompiCloud.startGoogleOAuth();
  } catch (err) {
    const msg = st("auth_google_open_err");
    if (settingsDraft && !document.getElementById("settingsFullscreenView")?.classList.contains("hidden")) {
      authStatusFeedback = msg;
      openSettingsModal(false);
    } else {
      showQuickToast(msg);
    }
  }
}

async function startGoogleFromTutorial() {
  completeWelcomeTutorial(false, true);
  await startGoogleSignInAction();
}

let oauthCallbackInFlight = false;
window.__compiOnAuthCallback = async function (callbackUrl) {
  if (!callbackUrl || oauthCallbackInFlight || !window.CompiCloud) return;
  oauthCallbackInFlight = true;
  try {
    const res = await window.CompiCloud.completeOAuthCallback(callbackUrl);
    if (res && res.user) {
      const authProfile = {
        provider: res.user.provider || "google",
        email: res.user.email,
        id: res.user.id,
        name: res.user.name || ""
      };
      state.authUser = authProfile;
      if (!state.userName && res.user.name) {
        state.userName = String(res.user.name).trim().split(/\s+/)[0] || "";
      }

      try {
        const remote = await window.CompiCloud.pullEncryptedVault();
        if (remote && !remote.empty && remote.state) {
          if (shouldPreferRemoteVault(state, remote.state, remote.clientUpdatedAt, true)) {
            state = mergeWithDefaults(remote.state);
            state.authUser = authProfile;
            if (!state.userName && res.user.name) {
              state.userName = String(res.user.name).trim().split(/\s+/)[0] || "";
            }
          } else {
            await window.CompiCloud.pushEncryptedVault(state);
          }
        } else {
          await window.CompiCloud.pushEncryptedVault(state);
        }
      } catch (_) {
        // Cloud vault pull/push will retry automatically on next sync
      }

      if (settingsDraft) {
        settingsDraft = snapshotCurrentSettingsDraft();
        settingsDraft.authUser = authProfile;
      }
      persistLocalStateEncrypted();
      startSyncLoop();
      scheduleNativeBackgroundSync();
      authStatusFeedback = tx("auth_google_ok");
      const fsView = document.getElementById("settingsFullscreenView");
      if (fsView && !fsView.classList.contains("hidden")) {
        openSettingsModal(false);
      }
      syncHeaderDateSelector();
      render();
      showQuickToast(tx("auth_google_ok_toast"));
    }
  } catch (err) {
    const rawMsg = (err && err.message) ? String(err.message) : "";
    const friendly = /provider is not enabled|unsupported provider/i.test(rawMsg)
      ? tx("auth_google_disabled")
      : tx("auth_google_fail");
    authStatusFeedback = friendly;
    const fsView = document.getElementById("settingsFullscreenView");
    if (fsView && !fsView.classList.contains("hidden")) {
      openSettingsModal(false);
    } else {
      showQuickToast(friendly);
    }
  } finally {
    oauthCallbackInFlight = false;
  }
};

async function submitEmailAuthAction() {
  syncDraftFromInputs();
  const signupName = (document.getElementById("authNameInput")?.value || "").trim();
  const email = (document.getElementById("authEmailInput")?.value || "").trim();
  const pass = (document.getElementById("authPassInput")?.value || "");
  const vaultKey = "";

  if (!window.CompiCloud || !window.CompiCloud.getConfig().configured) {
    authStatusFeedback = st("auth_cloud_unavailable");
    openSettingsModal(false);
    return;
  }

  try {
    if (authUiMode === "reset") {
      await window.CompiCloud.sendPasswordReset(email);
      authStatusFeedback = st("auth_reset_sent");
      authUiMode = "signin";
      openSettingsModal(false);
      return;
    }

    if (authUiMode === "signup") {
      const res = await window.CompiCloud.signUpWithEmail(email, pass, vaultKey);
      if (signupName) {
        state.userName = signupName;
        settingsDraft.userName = signupName;
      }
      if (res.needsEmailConfirmation) {
        persistLocalStateEncrypted();
        authStatusFeedback = st("auth_signup_confirm");
        authUiMode = "signin";
        openSettingsModal(false);
        return;
      }
      if (res.session && res.session.user) {
        settingsDraft.authUser = { provider: "email", email: res.session.user.email, id: res.session.user.id };
        state.authUser = settingsDraft.authUser;
        if (state.userName === "Luis" && state.accounts.length === 2 && state.accounts[0]?.id === "acc_nomina") {
          state = createCleanStarterState(signupName || (settingsDraft.userName !== "Luis" ? settingsDraft.userName : ""), state.language, res.session.user.email);
          state.authUser = settingsDraft.authUser;
          settingsDraft.userName = state.userName;
        }
        emailAuthFormOpen = false;
        await window.CompiCloud.pushEncryptedVault(state);
        persistLocalStateEncrypted();
        scheduleNativeBackgroundSync();
        authStatusFeedback = st("auth_signup_ok");
        openSettingsModal(false);
        render();
        openGoogleWelcomePopup(state.userName || signupName || "", false, true);
      }
      return;
    }

    // Sign in
    const sess = await window.CompiCloud.signInWithEmail(email, pass, vaultKey);
    settingsDraft.authUser = { provider: "email", email: sess.user.email, id: sess.user.id };
    state.authUser = settingsDraft.authUser;
    const remote = await window.CompiCloud.pullEncryptedVault();
    if (remote && !remote.empty && remote.state) {
      if (shouldPreferRemoteVault(state, remote.state, remote.clientUpdatedAt, true)) {
        state = mergeWithDefaults(remote.state);
        state.authUser = settingsDraft.authUser;
        settingsDraft = snapshotCurrentSettingsDraft();
      } else {
        await window.CompiCloud.pushEncryptedVault(state);
      }
    } else {
      await window.CompiCloud.pushEncryptedVault(state);
    }
    persistLocalStateEncrypted();
    startSyncLoop();
    scheduleNativeBackgroundSync();
    authStatusFeedback = st("auth_signin_ok");
    openSettingsModal(false);
    render();
  } catch (err) {
    authStatusFeedback = "⚠️ " + (err && err.message ? err.message : st("auth_generic_err"));
    openSettingsModal(false);
  }
}

async function manualCloudSyncNow() {
  if (!window.CompiCloud) return;
  try {
    const remote = await window.CompiCloud.pullEncryptedVault();
    if (remote && !remote.empty && remote.state && shouldPreferRemoteVault(state, remote.state, remote.clientUpdatedAt, false)) {
      const curAuth = state.authUser;
      state = mergeWithDefaults(remote.state);
      if (curAuth) state.authUser = curAuth;
      persistLocalStateEncrypted();
      render();
    } else {
      await window.CompiCloud.flushPendingVaultUpload();
      await window.CompiCloud.pushEncryptedVault(state);
    }
    if (state.duoRoomCode) await pullDuoFromCloud();
    authStatusFeedback = `${st("auth_synced_now")} (${new Date().toLocaleTimeString()})`;
  } catch (err) {
    authStatusFeedback = "⚠️ " + (err && err.message ? err.message : st("auth_sync_err"));
  }
  openSettingsModal(false);
}

async function signOutSettingsUser() {
  syncDraftFromInputs();
  if (cloudPushTimer) {
    clearTimeout(cloudPushTimer);
    cloudPushTimer = null;
  }
  if (syncTimer) {
    clearInterval(syncTimer);
    syncTimer = null;
  }
  // Audit #8: Guarantee the latest local changes are safely backed up in the cloud before wiping local device copy
  if (window.CompiCloud && window.CompiCloud.getConfig().configured && window.CompiCloud.getCurrentUser()) {
    try {
      if (hasSubstantiveUserData(state)) {
        const pushRes = await window.CompiCloud.pushEncryptedVault(state);
        if (!pushRes || !pushRes.synced) {
          showQuickToast(tx("signout_sync_failed"));
          return;
        }
      }
      if (state.duoRoomCode) {
        await pushDuoToCloud();
      }
    } catch (_) {
      showQuickToast(tx("signout_sync_failed"));
      return;
    }
    await window.CompiCloud.signOut();
  }
  if (window.CompiBackground && typeof window.CompiBackground.clearSentAlerts === "function") {
    window.CompiBackground.clearSentAlerts();
  }

  const prevLang = (settingsDraft && settingsDraft.language) || state.language || "es";
  const prevTheme = (settingsDraft && settingsDraft.themeMode) || state.themeMode || "dark";
  const prevCurrency = (settingsDraft && settingsDraft.currency) || state.currency || "COP";

  // Clear local device copy for privacy; cloud backup stays safe and restores automatically on next sign-in
  try {
    localStorage.removeItem(ENCRYPTED_LOCAL_KEY);
    localStorage.removeItem(LEGACY_PLAIN_KEY);
  } catch (_) {}

  state = createCleanStarterState("", prevLang, "");
  state.themeMode = prevTheme;
  state.currency = prevCurrency;
  state.tutorialSeen = true;
  settingsDraft = snapshotCurrentSettingsDraft();
  settingsDraft.authUser = null;

  await persistLocalStateEncrypted();
  scheduleNativeBackgroundSync();
  authStatusFeedback = st("auth_signed_out");
  syncHeaderDateSelector();
  render();
  openSettingsModal(false);
}

function openDeleteAccountModal() {
  const sbUser = window.CompiCloud ? window.CompiCloud.getCurrentUser() : null;
  const email = (sbUser && sbUser.email) || (state.authUser && state.authUser.email) || "";
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(st("delete_account_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <p style="font-size:13px; color:var(--ink-soft); line-height:1.5;">
      ${escapeHtml(st("delete_account_desc"))}
    </p>
    ${email ? `<div class="security-pill warn">${escapeHtml(email)}</div>` : ""}
    <div class="field-group">
      <button id="confirmDeleteAccountBtn" type="button" class="btn-danger" onclick="confirmDeleteAccount()">${escapeHtml(st("delete_account_confirm"))}</button>
      <button type="button" class="btn-outline block" onclick="closeModal()">${escapeHtml(st("cancel_btn"))}</button>
    </div>
  `);
}

async function confirmDeleteAccount() {
  const btn = document.getElementById("confirmDeleteAccountBtn");
  if (btn) {
    btn.disabled = true;
    btn.textContent = st("delete_account_working");
  }
  try {
    if (cloudPushTimer) {
      clearTimeout(cloudPushTimer);
      cloudPushTimer = null;
    }
    if (syncTimer) {
      clearInterval(syncTimer);
      syncTimer = null;
    }
    if (window.CompiCloud && window.CompiCloud.getConfig().configured && window.CompiCloud.getCurrentUser()) {
      await window.CompiCloud.deleteOwnAccount();
    } else if (window.CompiCloud) {
      await window.CompiCloud.signOut();
    }

    const prevLang = (settingsDraft && settingsDraft.language) || state.language || "es";
    const prevTheme = state.themeMode || "dark";
    const prevCurrency = state.currency || "COP";

    try {
      localStorage.removeItem(ENCRYPTED_LOCAL_KEY);
      localStorage.removeItem(LEGACY_PLAIN_KEY);
    } catch (_) {}

    state = createCleanStarterState("", prevLang, "");
    state.themeMode = prevTheme;
    state.currency = prevCurrency;
    state.tutorialSeen = true;
    settingsDraft = null;
    authStatusFeedback = "";

    await persistLocalStateEncrypted();
    scheduleNativeBackgroundSync();
    closeModal();
    closeSettingsFullscreen();
    syncHeaderDateSelector();
    render();
    showQuickToast(tx("delete_account_ok"));
  } catch (err) {
    if (btn) {
      btn.disabled = false;
      btn.textContent = st("delete_account_confirm");
    }
    showQuickToast(st("delete_account_err"));
  }
}

/* PIN & Biometric Lock UI Helpers */
function openSetupPinModal() {
  const bioAvail = window.CompiLock && window.CompiLock.isNativeBiometricAvailable();
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">🔐 ${escapeHtml(st("pin_enable_btn"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <input id="newPinInput" class="input" type="password" inputmode="numeric" maxlength="6" placeholder="${escapeHtml(st("pin_new_ph"))}" />
      <input id="confirmPinInput" class="input" type="password" inputmode="numeric" maxlength="6" placeholder="${escapeHtml(st("pin_confirm_ph"))}" />
      ${bioAvail ? `
        <div class="toggle-row">
          <span style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("bio_toggle_lbl"))}</span>
          <label class="switch"><input id="setupPinBio" type="checkbox" checked /><span class="slider"></span></label>
        </div>
      ` : ""}
      <button type="button" class="btn-dark" onclick="confirmSetupPin()">${escapeHtml(st("pin_save_btn"))}</button>
    </div>
  `);
}

async function confirmSetupPin() {
  const p1 = (document.getElementById("newPinInput")?.value || "").trim();
  const p2 = (document.getElementById("confirmPinInput")?.value || "").trim();
  if (!/^\d{4,6}$/.test(p1)) {
    showQuickToast(st("pin_invalid_toast"));
    return;
  }
  if (p1 !== p2) {
    showQuickToast(st("pin_mismatch_toast"));
    return;
  }
  const bio = Boolean(document.getElementById("setupPinBio")?.checked);
  await window.CompiLock.enablePin(p1, { biometricEnabled: bio });
  closeModal();
  openSettingsModal(false);
  showQuickToast(st("pin_enabled_toast"));
}

function openDisablePinModal() {
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">🔓 ${escapeHtml(st("pin_disable_btn"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <input id="currentPinVerifyInput" class="input" type="password" inputmode="numeric" maxlength="6" placeholder="${escapeHtml(st("pin_current_ph"))}" />
      <button type="button" class="btn-danger" onclick="confirmDisablePin()">${escapeHtml(st("pin_disable_confirm"))}</button>
    </div>
  `);
}

async function confirmDisablePin() {
  const pin = (document.getElementById("currentPinVerifyInput")?.value || "").trim();
  const ok = await window.CompiLock.disableLock(pin);
  if (!ok) {
    showQuickToast(st("pin_wrong_toast"));
    return;
  }
  closeModal();
  openSettingsModal(false);
  showQuickToast(st("pin_disabled_toast"));
}

function toggleLockBiometrics(enabled) {
  if (window.CompiLock) window.CompiLock.updateOptions({ biometricEnabled: Boolean(enabled) });
}

function changeLockAutoTimeout(seconds) {
  if (window.CompiLock) {
    window.CompiLock.updateOptions({ autoLockSeconds: Number(seconds) || 0 });
    openSettingsModal(false);
  }
}

function openChangePinModal() {
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">✏️ ${escapeHtml(st("pin_change_btn"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <input id="curPinChangeInput" class="input" type="password" inputmode="numeric" maxlength="6" placeholder="${escapeHtml(st("pin_current_ph"))}" />
      <input id="newPinChangeInput" class="input" type="password" inputmode="numeric" maxlength="6" placeholder="${escapeHtml(st("pin_new_change_ph"))}" />
      <input id="confirmPinChangeInput" class="input" type="password" inputmode="numeric" maxlength="6" placeholder="${escapeHtml(st("pin_confirm_change_ph"))}" />
      <button type="button" class="btn-dark" onclick="confirmChangePin()">${escapeHtml(st("pin_update_btn"))}</button>
    </div>
  `);
}

async function confirmChangePin() {
  const cur = (document.getElementById("curPinChangeInput")?.value || "").trim();
  const n1 = (document.getElementById("newPinChangeInput")?.value || "").trim();
  const n2 = (document.getElementById("confirmPinChangeInput")?.value || "").trim();
  if (!/^\d{4,6}$/.test(n1)) {
    showQuickToast(st("pin_invalid_toast"));
    return;
  }
  if (n1 !== n2) {
    showQuickToast(st("pin_mismatch_toast"));
    return;
  }
  const ok = await window.CompiLock.changePin(cur, n1);
  if (!ok) {
    showQuickToast(st("pin_wrong_toast"));
    return;
  }
  closeModal();
  openSettingsModal(false);
  showQuickToast(st("pin_updated_toast"));
}

function toggleStartInDiscreetMode(enabled) {
  state.startInDiscreetMode = Boolean(enabled);
  if (state.startInDiscreetMode) state.discreetMode = true;
  saveState(false);
}

function toggleAndroidPrivacyScreen(enabled) {
  state.privacyScreenEnabled = Boolean(enabled);
  if (window.CompiNative && typeof window.CompiNative.setPrivacyScreen === "function") {
    try { window.CompiNative.setPrivacyScreen(state.privacyScreenEnabled); } catch (_) {}
  }
  saveState(false);
}

function lockAppImmediately() {
  closeSettingsFullscreen();
  if (window.CompiLock) window.CompiLock.lockNow(true);
}

async function requestAppNotificationPermissions() {
  if (!window.CompiBackground) return;
  const res = await window.CompiBackground.requestPermissions();
  await window.CompiBackground.syncWithNativeBackground(state);
  showQuickToast(res === "granted" || res === "requested" ? st("notif_enabled_toast") : st("notif_check_toast"));
}

function resetToCleanAccountState() {
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(st("clean_start_btn"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <p style="font-size:13px; color:var(--ink-soft); line-height:1.45;">${escapeHtml(st("clean_start_desc"))}</p>
    <div class="field-group">
      <button type="button" class="btn-danger" onclick="confirmResetToCleanState()">${escapeHtml(st("clean_start_confirm"))}</button>
      <button type="button" class="btn-outline block" onclick="closeModal()">${escapeHtml(st("cancel_btn"))}</button>
    </div>
  `);
}

function confirmResetToCleanState() {
  const email = state.authUser ? state.authUser.email : "";
  const authBackup = state.authUser ? structuredClone(state.authUser) : null;
  const cleanName = (settingsDraft && settingsDraft.userName && settingsDraft.userName !== "Luis") ? settingsDraft.userName : "";
  state = createCleanStarterState(cleanName, state.language, email);
  state.authUser = authBackup;
  state.tutorialSeen = true;
  closeModal();
  closeSettingsFullscreen();
  saveState(false);
  showQuickToast(tx("clean_start_ok"));
}

function closeSettingsFullscreen() {
  settingsDraft = null;
  const fsView = document.getElementById("settingsFullscreenView");
  fsView.classList.remove("light-theme");
  fsView.classList.add("hidden");
}

function discardSettingsAndOpenTutorial() {
  closeSettingsFullscreen();
  openWelcomeTutorial(0);
}

function saveGlobalSettings() {
  syncDraftFromInputs();
  if (!settingsDraft) return;
  state.userName = (settingsDraft.userName || "").trim();
  state.language = settingsDraft.language;
  state.currency = settingsDraft.currency;
  state.periodFrequency = settingsDraft.periodFrequency;
  if (state.periodFrequency === "monthly") {
    state.period = "q1";
  } else if (!hasSecondPayrollIncome(state.year, state.selectedMonth) && state.period === "q2") {
    state.period = "q1";
  }
  state.payday1 = settingsDraft.payday1;
  state.payday2 = settingsDraft.payday2;
  state.paydayWindowDays = settingsDraft.paydayWindowDays;
  state.monthlyStartDay = settingsDraft.monthlyStartDay;
  state.themeMode = settingsDraft.themeMode;
  const splitSum = (Number(settingsDraft.splitNeeds) || 0) + (Number(settingsDraft.splitWants) || 0) + (Number(settingsDraft.splitSavings) || 0);
  if (splitSum !== 100) {
    showQuickToast(tx("split_100_err").replace("{sum}", String(splitSum)));
    return;
  }
  state.splitNeeds = settingsDraft.splitNeeds;
  state.splitWants = settingsDraft.splitWants;
  state.splitSavings = settingsDraft.splitSavings;
  state.alert80 = settingsDraft.alert80;
  state.showDailyTip = settingsDraft.showDailyTip !== false;
  state.dailyPenaltyEnabled = settingsDraft.dailyPenaltyEnabled !== false;
  state.categoryRepeatDefault = settingsDraft.categoryRepeatDefault;
  state.debtAutoProjectInstallments = settingsDraft.debtAutoProjectInstallments;
  state.bgPaydayReminders = settingsDraft.bgPaydayReminders;
  state.bgDebtReminders = settingsDraft.bgDebtReminders;
  state.bgDailyStreakReminder = settingsDraft.bgDailyStreakReminder;
  state.bgStreakHour = settingsDraft.bgStreakHour;
  state.bgStreakMinute = settingsDraft.bgStreakMinute;
  state.bgMorningBrief = settingsDraft.bgMorningBrief;
  state.bgMorningHour = settingsDraft.bgMorningHour;
  state.bgMorningMinute = settingsDraft.bgMorningMinute;
  state.bgNightReview = settingsDraft.bgNightReview;
  state.bgNightHour = settingsDraft.bgNightHour;
  state.bgNightMinute = settingsDraft.bgNightMinute;
  state.bgAutoSync = settingsDraft.bgAutoSync;
  state.authUser = settingsDraft.authUser;
  closeSettingsFullscreen();
  saveState();
  const tutEl = document.getElementById("welcomeTutorialOverlay");
  if (tutEl && !tutEl.classList.contains("hidden")) {
    openWelcomeTutorial(currentTutorialSlide);
  }
}

function downloadFilePortable(filename, textContent, mimeType = "application/json") {
  if (window.CompiNative && typeof window.CompiNative.saveFile === "function") {
    try {
      window.CompiNative.saveFile(filename, textContent);
      showQuickToast("✓ " + filename);
      return;
    } catch (_) {}
  }
  const blob = new Blob([textContent], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function exportCompiBackup() {
  downloadFilePortable(
    `compi-backup-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify(state, null, 2)
  );
}

function exportEncryptedCompiBackup() {
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">🔒 ${escapeHtml(st("backup_save_btn"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <p style="font-size:13px; color:var(--ink-soft);">${escapeHtml(st("backup_export_desc"))}</p>
    <div class="field-group">
      <input id="encBackupPass" class="input" type="password" placeholder="${escapeHtml(st("backup_pass_ph"))}" />
      <button type="button" class="btn-dark" onclick="confirmExportEncryptedBackup()">${escapeHtml(st("backup_export_confirm"))}</button>
    </div>
  `);
}

async function confirmExportEncryptedBackup() {
  const pass = document.getElementById("encBackupPass")?.value || "";
  if (pass.length < 6) {
    showQuickToast(st("backup_pass_short"));
    return;
  }
  const envelope = await window.CompiCrypto.encryptJSON(state, pass, {
    type: "compi-encrypted-backup-v1",
    aad: "compi-backup-v1"
  });
  closeModal();
  downloadFilePortable(
    `compi-backup-${new Date().toISOString().slice(0, 10)}.compi.enc.json`,
    JSON.stringify(envelope, null, 2)
  );
}

let pendingEncryptedImportEnvelope = null;

function importCompiBackup(fileInput) {
  const file = fileInput && fileInput.files && fileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    try {
      const parsed = JSON.parse(evt.target.result);
      if (parsed && parsed.type === "compi-encrypted-backup-v1" && parsed.ct && parsed.salt) {
        pendingEncryptedImportEnvelope = parsed;
        showModalHtml(`
          <div class="modal-head">
            <span class="modal-title">${escapeHtml(st("backup_decrypt_title"))}</span>
            <button class="icon-btn" onclick="closeModal()">✕</button>
          </div>
          <div class="field-group">
            <input id="decBackupPass" class="input" type="password" placeholder="${escapeHtml(st("backup_decrypt_ph"))}" />
            <button type="button" class="btn-dark" onclick="confirmDecryptBackupImport()">${escapeHtml(st("backup_decrypt_btn"))}</button>
          </div>
        `);
        return;
      }
      if (parsed && typeof parsed === "object") {
        state = mergeWithDefaults(parsed);
        persistLocalStateEncrypted();
        closeSettingsFullscreen();
        saveState();
        showQuickToast(tx("backup_restored_ok"));
      }
    } catch (err) {
      showQuickToast(tx("backup_invalid_file"));
    }
  };
  reader.readAsText(file);
}

async function confirmDecryptBackupImport() {
  const pass = document.getElementById("decBackupPass")?.value || "";
  if (!pendingEncryptedImportEnvelope || !pass) return;
  try {
    const decrypted = await window.CompiCrypto.decryptJSON(pendingEncryptedImportEnvelope, pass, {
      aad: "compi-backup-v1"
    });
    pendingEncryptedImportEnvelope = null;
    state = mergeWithDefaults(decrypted);
    closeModal();
    closeSettingsFullscreen();
    saveState();
    showQuickToast(tx("backup_restored_ok"));
  } catch (_) {
    showQuickToast(tx("backup_wrong_pass"));
  }
}

let toastTimeout = null;
function showQuickToast(message, editCallback, customBtnLabel = "") {
  const bar = document.getElementById("toastBar");
  const txt = document.getElementById("toastText");
  const btn = document.getElementById("toastEditBtn");
  txt.textContent = message;
  if (editCallback) {
    btn.textContent = customBtnLabel || t("edit_toast");
    btn.classList.remove("hidden");
    btn.onclick = () => {
      bar.classList.add("hidden");
      editCallback();
    };
  } else {
    btn.classList.add("hidden");
    btn.onclick = null;
  }
  bar.classList.remove("hidden");
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => bar.classList.add("hidden"), 4800);
}

let modalCloseTimer = null;

function showModalHtml(html) {
  if (modalCloseTimer) {
    clearTimeout(modalCloseTimer);
    modalCloseTimer = null;
  }
  const backdrop = document.getElementById("modalBackdrop");
  const sheet = document.getElementById("modalContent");
  sheet.style.transform = "";
  sheet.scrollTop = 0;
  sheet.innerHTML = html;
  document.body.classList.add("modal-open");
  backdrop.classList.remove("hidden");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      backdrop.classList.add("open");
    });
  });
}

function closeModal() {
  const backdrop = document.getElementById("modalBackdrop");
  const sheet = document.getElementById("modalContent");
  if (!backdrop || backdrop.classList.contains("hidden")) return;
  if (modalCloseTimer) {
    clearTimeout(modalCloseTimer);
    modalCloseTimer = null;
  }
  backdrop.classList.remove("open");
  document.body.classList.remove("modal-open");
  modalCloseTimer = setTimeout(() => {
    backdrop.classList.add("hidden");
    if (sheet) sheet.style.transform = "";
    modalCloseTimer = null;
  }, 210);
}

function applyStaticTranslations() {
  document.documentElement.lang = state.language;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) el.placeholder = t(key);
  });
  const qi = document.getElementById("quickInput");
  if (qi) qi.placeholder = t("quick_placeholder");
  const segNeeds = document.getElementById("segNeedsBtn");
  const segWants = document.getElementById("segWantsBtn");
  const segSavings = document.getElementById("segSavingsBtn");
  if (segNeeds) segNeeds.textContent = t("needs");
  if (segWants) segWants.textContent = t("wants");
  if (segSavings) segSavings.textContent = t("savings");

  const eyeBtn = document.getElementById("discreetModeBtn");
  if (eyeBtn) {
    eyeBtn.title = t("discreet_title");
    eyeBtn.setAttribute("aria-label", t("discreet_title"));
  }
  const gearBtn = document.getElementById("headerSettingsBtn");
  if (gearBtn) {
    gearBtn.title = t("settings_title_attr");
    gearBtn.setAttribute("aria-label", t("settings_title_attr"));
  }
  const monthSel = document.getElementById("monthSelectBtn");
  if (monthSel) monthSel.setAttribute("aria-label", t("month_aria"));
  const voiceBtn = document.getElementById("quickVoiceBtn");
  if (voiceBtn) {
    voiceBtn.title = tx("voice_btn_aria");
    voiceBtn.setAttribute("aria-label", tx("voice_btn_aria"));
  }
  const photoBtn = document.getElementById("quickPhotoBtn");
  if (photoBtn) {
    photoBtn.title = tx("photo_btn_aria");
    photoBtn.setAttribute("aria-label", tx("photo_btn_aria"));
  }
  const quickSaveBtn = document.querySelector(".quick-icon");
  if (quickSaveBtn) {
    quickSaveBtn.title = t("save_icon_title");
    quickSaveBtn.setAttribute("aria-label", t("save_icon_title"));
  }

  const tutOverlay = document.getElementById("welcomeTutorialOverlay");
  if (tutOverlay && !tutOverlay.classList.contains("hidden")) {
    openWelcomeTutorial(currentTutorialSlide);
  }
}


function cleanDailyMessageText(txt) {
  return String(txt || "")
    .replace(/\s*\(Ritmo #\d+\)/gi, "")
    .replace(/^(?:Enfoque del día|Hoy recuerda):\s*/i, "")
    .trim();
}

function translateAccountType(typeStr) {
  const map = {
    "Nómina": { es: "Nómina", en: "Payroll", pt: "Folha", ja: "給与" },
    "Débito": { es: "Débito", en: "Debit", pt: "Débito", ja: "デビット" },
    "Efectivo": { es: "Efectivo", en: "Cash", pt: "Dinheiro", ja: "現金" },
    "Ahorros": { es: "Ahorros", en: "Savings", pt: "Poupança", ja: "貯蓄" }
  };
  const entry = map[typeStr];
  if (!entry) return typeStr || "";
  return entry[state.language] || entry.es;
}

function getDayOfYearIndex(dateObj) {
  const start = new Date(dateObj.getFullYear(), 0, 1);
  const diff = dateObj - start;
  return Math.max(0, Math.floor(diff / 86400000));
}

function getDailyBankMessage(bankKey, bankOffset = 1, dateObj = new Date()) {
  const langPack = ANNUAL_DAILY_BANKS_BY_LANG[state.language] || ANNUAL_DAILY_BANKS_BY_LANG.es;
  const list = langPack[bankKey] || ANNUAL_DAILY_BANKS_BY_LANG.es.greetMorning;
  const doy = getDayOfYearIndex(dateObj);
  const yr = Number(dateObj.getFullYear()) || 2026;
  const idx = (doy + (yr * (Number(bankOffset) || 1))) % list.length;
  return cleanDailyMessageText(list[idx]);
}

let _lastAppliedStaticLang = "";

function render() {
  const curLang = state.language || "es";
  if (_lastAppliedStaticLang !== curLang) {
    applyStaticTranslations();
    _lastAppliedStaticLang = curLang;
  }
  applyThemeClass();
  const currCfg = CURRENCIES[state.currency] || CURRENCIES.COP;
  const setCurr = (id) => { const el = document.getElementById(id); if (el && el.textContent !== currCfg.code) el.textContent = currCfg.code; };
  setCurr("heroCurrencyCode");
  setCurr("budgetCurrencyCode");
  setCurr("debtCurrencyCode");
  setCurr("duoCurrencyCode");
  setCurr("annualCurrencyCode");

  const isResumen = state.activeTab === "resumen";
  // Independent clean greeting block (only in Resumen)
  const greetBlock = document.getElementById("greetingBlock");
  if (greetBlock) greetBlock.classList.toggle("hidden", !isResumen);
  if (isResumen) {
    const now = new Date();
    const hour = now.getHours();
    const greetLead = hour < 12 ? t("greet_morning") : (hour < 19 ? t("greet_afternoon") : t("greet_evening"));
    const rawDateStr = now.toLocaleDateString(t("dateLocale"), { weekday: "long", day: "numeric", month: "long" });
    const dateStr = rawDateStr ? rawDateStr.charAt(0).toUpperCase() + rawDateStr.slice(1) : "";
    document.getElementById("greetingDate").textContent = dateStr;
    const cleanName = ((state.userName || "").trim() === "Compi") ? "" : (state.userName || "").trim();
    let greetingText = greetLead;
    if (curLang === "es") {
      greetingText = cleanName ? `¡${greetLead}, ${cleanName}!` : `¡${greetLead}!`;
    } else if (curLang === "ja") {
      greetingText = cleanName ? `${greetLead}、${cleanName}さん` : greetLead;
    } else {
      greetingText = cleanName ? `${greetLead}, ${cleanName}!` : `${greetLead}!`;
    }
    document.getElementById("greetingTitle").textContent = greetingText;
    const greetBankKey = hour < 12 ? "greetMorning" : (hour < 19 ? "greetAfternoon" : "greetEvening");
    const greetBankOffset = hour < 12 ? 3 : (hour < 19 ? 7 : 11);
    const tipEl = document.getElementById("greetingSub");
    if (tipEl) {
      const showTip = state.showDailyTip !== false;
      tipEl.classList.toggle("hidden", !showTip);
      if (showTip) {
        tipEl.innerHTML = `<span class="greeting-sub-ico" aria-hidden="true">💡</span><span>${escapeHtml(getDailyBankMessage(greetBankKey, greetBankOffset, now))}</span>`;
      }
    }
  }

  // Independent Payroll 1 / Payroll 2 switcher row or Monthly indicator in Resumen
  const pRow = document.getElementById("payrollToggleRow");
  const pBtn = document.getElementById("payrollCycleToggleBtn");
  const pLabel = document.getElementById("payrollCycleLabel");
  const mBadge = document.getElementById("monthlyCycleBadge");
  const isMonthlyFreq = state.periodFrequency === "monthly";
  if (pRow) pRow.classList.toggle("hidden", !isResumen);
  if (isResumen) {
    if (pBtn) pBtn.classList.toggle("hidden", isMonthlyFreq);
    if (pLabel) pLabel.textContent = getActiveCycleRangeLabel(state.year, state.selectedMonth, state.period);
    if (mBadge) {
      mBadge.classList.toggle("hidden", !isMonthlyFreq);
      mBadge.textContent = t("freq_monthly");
    }
  }

  const gearBtn = document.getElementById("headerSettingsBtn");
  if (gearBtn) gearBtn.classList.toggle("hidden", !isResumen);

  syncHeaderDateSelector();

  // Render only the active tab for buttery-smooth 60fps navigation and low CPU overhead
  if (state.activeTab === "presupuesto") renderPresupuesto();
  else if (state.activeTab === "deudas") renderDeudas();
  else if (state.activeTab === "duo") renderDuo();
  else if (state.activeTab === "anual") renderAnual();
  else renderResumen();
}

function triggerBrandCapyHop() {
  const img = document.getElementById("brandCapyIcon");
  if (!img) return;
  img.classList.remove("hop");
  void img.offsetWidth;
  img.classList.add("hop");
}

function getCapyFaceSvg(mood) {
  let eyes = "";
  let mouth = "";
  let extra = "";
  if (mood === "warn") {
    eyes = `<circle cx="17.5" cy="22.5" r="2.1" fill="#2D1B0E"/><circle cx="30.5" cy="22.5" r="2.1" fill="#2D1B0E"/><path d="M14.5 18.5 L20 19.8 M33.5 18.5 L28 19.8" stroke="#2D1B0E" stroke-width="1.6" stroke-linecap="round"/>`;
    mouth = `<line x1="21.5" y1="32" x2="26.5" y2="32" stroke="#2D1B0E" stroke-width="1.6" stroke-linecap="round"/>`;
  } else if (mood === "over") {
    eyes = `<path d="M15 20.5 L20 22.5 M15 24 L20 22.5" stroke="#2D1B0E" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M33 20.5 L28 22.5 M33 24 L28 22.5" stroke="#2D1B0E" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    mouth = `<path d="M21 33 Q24 30.5 27 33" stroke="#2D1B0E" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    extra = `<path d="M36 16 Q38 19.5 36 21 Q34 19.5 36 16 Z" fill="#60A5FA"/>`;
  } else if (mood === "win") {
    eyes = `<path d="M15 22 Q17.5 19 20 22" stroke="#2D1B0E" stroke-width="1.9" fill="none" stroke-linecap="round"/><path d="M28 22 Q30.5 19 33 22" stroke="#2D1B0E" stroke-width="1.9" fill="none" stroke-linecap="round"/>`;
    mouth = `<path d="M20.5 31 Q24 34.8 27.5 31" stroke="#2D1B0E" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    extra = `<circle cx="24" cy="9" r="3.6" fill="#F59E0B"/><path d="M26.5 6.5 Q29 4 30 6.5 Q28 8 26.5 6.5 Z" fill="#10B981"/>`;
  } else {
    eyes = `<circle cx="17.5" cy="22" r="2.1" fill="#2D1B0E"/><circle cx="30.5" cy="22" r="2.1" fill="#2D1B0E"/><circle cx="18.2" cy="21.2" r="0.7" fill="#fff"/><circle cx="31.2" cy="21.2" r="0.7" fill="#fff"/>`;
    mouth = `<path d="M21 31 Q24 34 27 31" stroke="#2D1B0E" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="13" cy="15" r="4.3" fill="#A67C52"/>
    <circle cx="35" cy="15" r="4.3" fill="#A67C52"/>
    <rect x="8" y="14" width="32" height="24" rx="12" fill="#C69C6D"/>
    <ellipse cx="24" cy="29.5" rx="8.5" ry="6" fill="#8C6239"/>
    <circle cx="21.2" cy="28" r="1.1" fill="#2D1B0E"/>
    <circle cx="26.8" cy="28" r="1.1" fill="#2D1B0E"/>
    ${eyes}${mouth}${extra}
  </svg>`;
}

function applyCapyMedallion({ medalIds, moodIds, toplineId, glowId, mood, face, label, colorOverride }) {
  const palette = {
    calm:  { color: "#10B981", glow: "rgba(16,185,129,0.32)" },
    warn:  { color: "#F59E0B", glow: "rgba(245,158,11,0.32)" },
    start: { color: "#F59E0B", glow: "rgba(245,158,11,0.30)" },
    over:  { color: "#EF4444", glow: "rgba(239,68,68,0.34)" },
    win:   { color: "#3B82F6", glow: "rgba(59,130,246,0.35)" },
    use:   { color: "#10B981", glow: "rgba(16,185,129,0.34)" }
  };
  const cfg = palette[mood] || palette.calm;
  const accent = colorOverride || cfg.color;
  const svg = getCapyFaceSvg(face || (mood === "start" ? "calm" : (mood === "use" ? "win" : mood)));

  (medalIds || []).forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = svg;
    el.style.borderColor = accent;
    el.style.boxShadow = `0 0 12px ${cfg.glow}`;
  });
  (moodIds || []).forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = label || "";
    el.style.color = accent;
  });
  if (toplineId) {
    const tl = document.getElementById(toplineId);
    if (tl) tl.style.background = `linear-gradient(90deg, transparent 5%, ${accent}88 50%, transparent 95%)`;
  }
  if (glowId) {
    const gl = document.getElementById(glowId);
    if (gl) gl.style.setProperty("--capy-glow-color", accent);
  }
}

function renderResumen() {
  const voiceBtn = document.getElementById("quickVoiceBtn");
  if (voiceBtn) voiceBtn.title = tx("capture_voice_btn");
  const photoBtn = document.getElementById("quickPhotoBtn");
  if (photoBtn) photoBtn.title = tx("capture_photo_camera");
  const voiceStopBtn = document.getElementById("inlineVoiceStopBtn");
  if (voiceStopBtn) voiceStopBtn.textContent = tx("voice_stop_btn");
  renderBankPushInbox();

  const periodMovs = state.movements.filter(matchesCurrentPeriod);
  const monthMovs = state.movements.filter(matchesSelectedMonth);
  const cardDebtIds = getCardPurchaseDebtIdsSet();
  const income = periodMovs.filter(m => m.type === "income").reduce((s, m) => s + (Number(m.amount) || 0), 0);
  const expense = periodMovs.filter(m => m.type === "expense" && !isExcludedFromExpenses(m, cardDebtIds)).reduce((s, m) => s + (Number(m.amount) || 0), 0);
  const savedCycle = computeNetSavings(periodMovs);
  const savedMonth = computeNetSavings(monthMovs);

  const rollKey = getRolloverKey();
  const appliedRollover = state.rollovers[rollKey] || 0;
  const availableRollover = getPreviousRolloverAvailable();

  const rollBtn = document.getElementById("rolloverBtn");
  if (availableRollover > 0) { rollBtn.classList.remove("hidden"); rollBtn.textContent = `+ ${formatMoney(availableRollover)}`; }
  else rollBtn.classList.add("hidden");

  const opAccounts = getOperationalAccounts();
  const savAccounts = getSavingsAccounts();
  const totalAccountsBal = opAccounts.reduce((s, a) => s + (Number(a.balance) || 0), 0);
  const totalSavingsAccBal = savAccounts.reduce((s, a) => s + (Number(a.balance) || 0), 0);
  const heroAvailable = state.accounts.length > 0 ? totalAccountsBal : Math.max(0, income + appliedRollover - expense - savedCycle);

  document.getElementById("heroBalance").textContent = formatMoney(heroAvailable);
  document.getElementById("heroIncome").textContent = (income + appliedRollover) > 0 ? `+${formatMoney(income + appliedRollover)}` : formatMoney(0);
  document.getElementById("heroExpense").textContent = expense > 0 ? `-${formatMoney(expense)}` : formatMoney(0);
  document.getElementById("heroSaved").textContent = formatMoney(savedMonth);
  renderSaldoLibreLine();

  // v3.7.0: Reactive Capibara Medallón vivo on Resumen hero card
  try {
    const slInfo = window.CompiInsightsV3 ? window.CompiInsightsV3.computeSaldoLibre(state, new Date()) : null;
    const totalInflow = income + appliedRollover;
    const savGoalTarget = Math.round(totalInflow * ((state.splitSavings || 20) / 100));
    const spendBudget = Math.max(0, totalInflow - savGoalTarget);
    const spendPct = spendBudget > 0 ? Math.round((expense / spendBudget) * 100) : 0;

    let resMood = "calm";
    let resLabel = tx("capy_res_calm");
    if (totalInflow === 0 && expense === 0 && savedCycle === 0) {
      resMood = "start";
      resLabel = (state.accounts.length > 0 && heroAvailable > 0)
        ? tx("capy_res_funded_empty")
        : tx("capy_res_empty");
    } else if ((slInfo && slInfo.saldoLibre < 0) || (spendBudget > 0 && expense > spendBudget)) {
      resMood = "over";
      resLabel = tx("capy_res_over");
    } else if (spendBudget > 0 && spendPct >= 80) {
      resMood = "warn";
      resLabel = tx("capy_res_warn").replace("{pct}", String(Math.min(99, spendPct)));
    } else if (savGoalTarget > 0 && savedCycle >= savGoalTarget) {
      resMood = "win";
      resLabel = tx("capy_res_win");
    }
    applyCapyMedallion({
      medalIds: ["capyMedalResumenAvail", "capyMedalResumenFree"],
      moodIds: ["capyMoodResumenAvail", "capyMoodResumenFree"],
      toplineId: "capyToplineResumen",
      glowId: "capyGlowResumen",
      mood: resMood,
      label: resLabel
    });
  } catch (_) {}
  syncNativeHomeWidget(heroAvailable);
  renderResumenAntExpenseAlert();
  renderUpcomingBillsCard();

  const xferBtn = document.getElementById("transferAccountsBtn");
  if (xferBtn) {
    xferBtn.textContent = `⇄ ${tx("xfer_btn_short")}`;
    xferBtn.classList.toggle("hidden", state.accounts.length < 2);
  }

  document.getElementById("accountsRow").innerHTML = state.accounts.map(a => `
    <div class="acc-pill ${state.selectedAccountFilter === a.id ? "selected" : ""}" onclick="toggleAccountFilter('${a.id}')" ondblclick="openAccountModal('${a.id}')">
      <div class="acc-pill-top"><span>${isSavingsAccount(a) ? "🐷 " : ""}${escapeHtml(a.name)}</span><span class="acc-tag">${escapeHtml(translateAccountTypeSafe(a.type))}</span></div>
      <div class="acc-bal">${formatMoney(a.balance)}</div>
    </div>
  `).join("") + `<button class="acc-add" onclick="openAccountModal()">+</button>`;

  const hintEl = document.getElementById("accountFilterHint");
  if (hintEl) {
    if (state.selectedAccountFilter) {
      hintEl.textContent = t("filter_active");
      hintEl.classList.remove("hidden");
    } else if (!state.accounts.length) {
      hintEl.textContent = t("filter_first");
      hintEl.classList.remove("hidden");
    } else {
      hintEl.textContent = "";
      hintEl.classList.add("hidden");
    }
  }

  const payrollAccBal = state.accounts.filter(a => a.type === "Nómina").reduce((s, a) => s + (Number(a.balance) || 0), 0);
  const basePool = (income + appliedRollover) > 0
    ? (income + appliedRollover)
    : (payrollAccBal > 0 ? payrollAccBal : totalAccountsBal);

  const buckets = [
    { key: "necesidades", label: t("needs"), pct: state.splitNeeds / 100 },
    { key: "deseos", label: t("wants"), pct: state.splitWants / 100 },
    { key: "ahorros", label: t("savings"), pct: state.splitSavings / 100 }
  ];

  const cycleLabel = state.periodFrequency === "monthly"
    ? t("months")[state.selectedMonth]
    : (state.period === "q1" ? t("payroll_1") : t("payroll_2"));
  const savTargetAmt = Math.round(basePool * (state.splitSavings / 100));
  const missingSavings = Math.max(0, savTargetAmt - savedCycle);
  const cycleMargin = (income + appliedRollover) - expense - savedCycle;

  const purposeEl = document.getElementById("payrollPurposeStrip");
  if (purposeEl) {
    const isCovered = missingSavings === 0 && savTargetAmt > 0;
    const actionBtnHtml = missingSavings > 0 && basePool > 0
      ? `<button type="button" class="purpose-action-pill" onclick="quickAllocatePayrollSavings(${missingSavings})">${t("purpose_save_btn")} (${formatMoney(missingSavings)})</button>`
      : (savTargetAmt > 0 ? `<span class="challenge-pill done">${t("purpose_covered")}</span>` : "");
    const marginCls = cycleMargin > 0 ? "pos" : (cycleMargin < 0 ? "neg" : "");

    if (isCovered && !window._purposeCardExpanded) {
      purposeEl.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; cursor:pointer;" onclick="togglePurposeCardExpand()">
          <span class="challenge-pill done">${t("purpose_covered")}</span>
          <span style="font-size:12px; color:var(--ink-faint); white-space:nowrap;">${escapeHtml(tx("purpose_view_detail"))} ▾</span>
        </div>
      `;
    } else {
      purposeEl.innerHTML = `
        <div class="insight-row" style="align-items:center; ${isCovered ? "cursor:pointer;" : ""}" ${isCovered ? 'onclick="togglePurposeCardExpand()"' : ""}>
          <div class="insight-ico">${UI_SVG.compass}</div>
          <div class="insight-body">
            <div class="insight-eyebrow">${t("purpose_title")}</div>
            <div class="purpose-margin-top">
              <span class="purpose-margin-title">${cycleLabel}</span>
              ${actionBtnHtml}
            </div>
          </div>
        </div>
        <div class="purpose-stats-grid">
          <div class="purpose-stat-pill">
            <span>${t("savings")} (${state.splitSavings || 0}%)</span>
            <strong>${formatMoney(savTargetAmt)}</strong>
          </div>
          <div class="purpose-stat-pill">
            <span>${t("saved_metric")}</span>
            <strong class="${savedCycle > 0 ? "pos" : ""}">${formatMoney(savedCycle)}</strong>
          </div>
          <div class="purpose-stat-pill">
            <span>${t("margin_lbl")}</span>
            <strong class="${marginCls}">${cycleMargin > 0 ? "+" : (cycleMargin < 0 ? "-" : "")}${formatMoney(Math.abs(cycleMargin))}</strong>
          </div>
        </div>
      `;
    }
  }

  const allActiveCatIds = new Set(state.categories.filter(isCategoryActiveInSelectedMonth).map(c => c.id));
  document.getElementById("bucketsGrid").innerHTML = buckets.map(b => {
    const cats = state.categories.filter(c => c.bucket === b.key && isCategoryActiveInSelectedMonth(c));
    const plannedCap = cats.reduce((s, c) => s + c.budget, 0);
    const allocatedTarget = Math.round(basePool * b.pct);
    const cap = allocatedTarget > 0 ? allocatedTarget : plannedCap;
    const catIds = new Set(cats.map(c => c.id));
    const spent = b.key === "ahorros"
      ? savedCycle
      : periodMovs
          .filter(m => {
            if (m.type !== "expense" || isExcludedFromExpenses(m, cardDebtIds)) return false;
            if (catIds.has(m.categoryId)) return true;
            const isUncat = !m.categoryId || !allActiveCatIds.has(m.categoryId);
            if (!isUncat) return false;
            const isDebtPay = Boolean(m.debtId);
            return (b.key === "necesidades" && isDebtPay) || (b.key === "deseos" && !isDebtPay);
          })
          .reduce((s, m) => s + (Number(m.amount) || 0), 0);
    const left = Math.max(0, cap - spent);
    const ratio = cap > 0 ? Math.min(100, Math.round((spent / cap) * 100)) : 0;
    const fillClass = b.key === "ahorros" ? "ok" : (ratio >= 100 ? "over" : (state.alert80 && ratio >= 80) ? "warn" : "");
    return `
      <div class="bucket-card" onclick="switchTab('presupuesto'); setBudgetBucket('${b.key}');">
        <div class="bucket-title">${b.label}</div>
        <div class="bucket-spent">${formatMoney(cap)}</div>
        <div class="bucket-left">${cap > 0 ? `${t("left")} ${formatMoney(left)}` : t("no_cap")}</div>
        <div class="bar-track"><div class="bar-fill ${fillClass}" style="width:${ratio}%"></div></div>
      </div>
    `;
  }).join("");

  renderStreakAndMonthlyChallenges(periodMovs);
  if (typeof renderUncategorizedReviewBanner === "function") renderUncategorizedReviewBanner();
  if (typeof renderDailyPenaltyBanner === "function") renderDailyPenaltyBanner();

  const strip = document.getElementById("debtSummaryStrip");
  const detailsEl = document.getElementById("debtStripDetails");
  const chevEl = document.getElementById("debtStripChev");
  const owedDebts = state.debts.filter(d => d.balance > 0 && d.debtType !== "lent");
  const lentDebts = state.debts.filter(d => d.balance > 0 && d.debtType === "lent");
  if (owedDebts.length > 0 || lentDebts.length > 0) {
    strip.classList.remove("hidden");
    const sortedDebts = [...owedDebts].sort((a, b) => (a.dueDay || 31) - (b.dueDay || 31));
    const monthlyQuota = sortedDebts.reduce((s, d) => s + (d.quota || d.balance || 0), 0);
    const lentTotal = lentDebts.reduce((s, d) => s + (Number(d.balance) || 0), 0);
    let stripTitle = "";
    if (sortedDebts.length > 0) {
      stripTitle = sortedDebts.length === 1
        ? tx("debt_strip_one").replace("{amt}", formatMoney(monthlyQuota))
        : tx("debt_strip_many").replace("{n}", String(sortedDebts.length)).replace("{amt}", formatMoney(monthlyQuota));
      if (lentDebts.length > 0) {
        stripTitle += tx("debt_strip_lent_suffix").replace("{amt}", formatMoney(lentTotal));
      }
    } else {
      stripTitle = tx("debt_strip_lent_only").replace("{amt}", formatMoney(lentTotal)).replace("{n}", String(lentDebts.length));
    }
    document.getElementById("debtStripText").textContent = stripTitle;
    if (detailsEl) {
      detailsEl.classList.toggle("hidden", !window._debtStripExpanded);
      const owedRows = sortedDebts.map(d => {
        const qAmt = Math.min(d.quota || d.balance, d.balance);
        const dueMeta = d.dueDay ? ` · ${t("pay_day_lbl")} ${d.dueDay}` : "";
        return `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:9px 14px; border-top:1px solid var(--line);">
            <div style="min-width:0; cursor:pointer;" onclick="switchTab('deudas')">
              <div style="font-size:13px; font-weight:700; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(d.name)}</div>
              <div class="row-sub">${formatMoney(qAmt)}${escapeHtml(dueMeta)}</div>
            </div>
            <button type="button" class="btn-outline" style="padding:4px 10px; font-size:11px; flex-shrink:0;" onclick="event.stopPropagation(); openPayDebtModal('${escapeHtml(d.id)}')">${escapeHtml(tx("debt_strip_pay_btn"))}</button>
          </div>
        `;
      }).join("");
      const lentRows = lentDebts.map(d => `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:9px 14px; border-top:1px solid var(--line);">
            <div style="min-width:0; cursor:pointer;" onclick="switchTab('deudas')">
              <div style="font-size:13px; font-weight:700; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">🤝 ${escapeHtml(d.name)}</div>
              <div class="row-sub" style="color:var(--green);">${formatMoney(d.balance)}</div>
            </div>
            <button type="button" class="btn-outline" style="padding:4px 10px; font-size:11px; flex-shrink:0; border-color:var(--green); color:var(--green);" onclick="event.stopPropagation(); openPayDebtModal('${escapeHtml(d.id)}')">${escapeHtml(tx("debt_strip_collect_btn"))}</button>
          </div>
        `).join("");
      detailsEl.innerHTML = owedRows + lentRows;
    }
    if (chevEl) chevEl.textContent = window._debtStripExpanded ? "▾" : "▸";
  } else {
    strip.classList.add("hidden");
    window._debtStripExpanded = false;
  }

  // Clean minimal Movements list with instant search, Calendar, Project Tags & Split Bill entry
  const splitBtnEl = document.getElementById("splitBillEntryBtn");
  if (splitBtnEl) splitBtnEl.textContent = `🧾 ${tx("split_btn_short")}`;
  const calBtnEl = document.getElementById("calendarEntryBtn");
  if (calBtnEl) {
    calBtnEl.title = tx("cal_btn_title");
    calBtnEl.setAttribute("aria-label", tx("cal_btn_title"));
  }
  const tagsBtnEl = document.getElementById("tagsEntryBtn");
  if (tagsBtnEl) {
    tagsBtnEl.title = tx("tags_btn_title");
    tagsBtnEl.setAttribute("aria-label", tx("tags_btn_title"));
    tagsBtnEl.classList.toggle("active", Boolean(activeTagFilter));
  }
  const searchInpEl = document.getElementById("movementsSearchInput");
  if (searchInpEl) searchInpEl.placeholder = tx("mov_search_ph");
  const searchClearBtn = document.getElementById("movSearchClearBtn");
  if (searchClearBtn) searchClearBtn.classList.toggle("hidden", !(movementsSearchQuery || "").trim());

  const tagBarEl = document.getElementById("activeTagFilterBar");
  if (tagBarEl) {
    if (activeTagFilter) {
      tagBarEl.classList.remove("hidden");
      tagBarEl.innerHTML = `
        <span>🏷️ <strong>${escapeHtml(tx("tags_filter_lbl").replace("{tag}", activeTagFilterLabel || activeTagFilter))}</strong></span>
        <button type="button" class="btn-outline" style="padding:3px 9px; font-size:11px;" onclick="clearTagFilter()">${escapeHtml(tx("tags_clear_btn"))}</button>
      `;
    } else {
      tagBarEl.classList.add("hidden");
      tagBarEl.innerHTML = "";
    }
  }

  const queryNorm = (movementsSearchQuery || "").trim().toLowerCase();
  const matchesAccount = (m) => !state.selectedAccountFilter || m.accountId === state.selectedAccountFilter || m.toAccountId === state.selectedAccountFilter;
  const tagKeyOf = (raw) => (window.CompiPlanningV31 && typeof window.CompiPlanningV31.normalizeTagKey === "function")
    ? window.CompiPlanningV31.normalizeTagKey(raw)
    : String(raw || "").trim().toLowerCase();

  let baseMovs = periodMovs.filter(matchesAccount);
  if (activeTagFilter) {
    baseMovs = state.movements.filter(m => matchesAccount(m) && m.tag && tagKeyOf(m.tag) === activeTagFilter);
  }
  if (queryNorm) {
    const cleanQ = queryNorm.replace(/^#/, "");
    const yearPool = activeTagFilter ? baseMovs : state.movements.filter(m => (Number(m.year) || state.year) === state.year && matchesAccount(m));
    baseMovs = yearPool.filter(m => {
      const acc = state.accounts.find(a => a.id === m.accountId);
      const accTo = state.accounts.find(a => a.id === m.toAccountId);
      const cat = state.categories.find(c => c.id === m.categoryId);
      const hay = `${m.title || ""} ${acc ? acc.name : ""} ${accTo ? accTo.name : ""} ${cat ? cat.name : ""} ${m.tag ? `#${m.tag} ${m.tag}` : ""}`.toLowerCase();
      return hay.includes(queryNorm) || (cleanQ && hay.includes(cleanQ));
    });
  }
  const visibleMovs = baseMovs;
  const searchSumEl = document.getElementById("movementsSearchSummary");
  if (searchSumEl) {
    if (queryNorm || activeTagFilter) {
      const matchInc = visibleMovs.filter(m => m.type === "income").reduce((s, m) => s + (Number(m.amount) || 0), 0);
      const matchOut = visibleMovs.filter(m => m.type === "expense" || m.type === "saving").reduce((s, m) => s + (Number(m.amount) || 0), 0);
      const netMatch = matchInc > 0 && matchOut > 0 ? (matchInc - matchOut) : (matchInc > 0 ? matchInc : matchOut);
      searchSumEl.textContent = tx("mov_search_summary")
        .replace("{n}", String(visibleMovs.length))
        .replace("{total}", formatMoney(netMatch));
      searchSumEl.classList.remove("hidden");
    } else {
      searchSumEl.classList.add("hidden");
    }
  }
  const recWord = visibleMovs.length === 1 ? tx("record_singular") : t("records");
  document.getElementById("movementsCount").textContent = `${visibleMovs.length} ${recWord}`;
  const movList = document.getElementById("movementsList");
  if (!visibleMovs.length) {
    if (queryNorm || activeTagFilter) {
      movList.innerHTML = `<div class="empty-state">${escapeHtml(tx("mov_search_empty"))}</div>`;
    } else if (state.accounts.length === 0 && state.movements.length === 0) {
      movList.innerHTML = `
        <div class="onboarding-empty-card">
          <div class="onboarding-empty-ico">${UI_SVG.wallet}</div>
          <div class="onboarding-empty-title">${escapeHtml(tx("empty_resumen_title"))}</div>
          <div class="onboarding-empty-sub">${escapeHtml(tx("empty_resumen_sub"))}</div>
          <div class="onboarding-empty-actions">
            <button type="button" class="btn-dark" style="flex:1; min-width:140px;" onclick="openAccountModal()">+ ${escapeHtml(tx("empty_add_account"))}</button>
            <button type="button" class="btn-outline" style="flex:1; min-width:140px;" onclick="openMovementModal('income')">${t("btn_add_income")}</button>
          </div>
        </div>`;
    } else if (state.accounts.length > 0 && state.movements.length === 0) {
      movList.innerHTML = `
        <div class="onboarding-empty-card">
          <div class="onboarding-empty-ico">${UI_SVG.list}</div>
          <div class="onboarding-empty-title">${escapeHtml(tx("empty_resumen_funded_title"))}</div>
          <div class="onboarding-empty-sub">${escapeHtml(tx("empty_resumen_funded_sub"))}</div>
          <div class="onboarding-empty-actions">
            <button type="button" class="btn-dark" style="flex:1; min-width:130px;" onclick="openMovementModal('expense')">${t("quick_expense")}</button>
            <button type="button" class="btn-outline" style="flex:1; min-width:130px;" onclick="openMovementModal('income')">${t("btn_add_income")}</button>
          </div>
        </div>`;
    } else {
      movList.innerHTML = `
        <div class="onboarding-empty-card">
          <div class="onboarding-empty-ico">${UI_SVG.list}</div>
          <div class="onboarding-empty-title">${state.periodFrequency === "monthly" ? t("no_movements_month") : t("no_movements")}</div>
          <div class="onboarding-empty-actions">
            <button type="button" class="btn-dark" onclick="openMovementModal('income')">${t("btn_add_income")}</button>
            <button type="button" class="btn-outline" onclick="openMovementModal('expense')">${t("quick_expense")}</button>
          </div>
        </div>`;
    }
  } else {
    const monthsArr = t("months");
    movList.innerHTML = visibleMovs.map(m => {
      const acc = state.accounts.find(a => a.id === m.accountId);
      const accTo = m.toAccountId ? state.accounts.find(a => a.id === m.toAccountId) : null;
      const mShort = (monthsArr[m.month] || monthsArr[state.selectedMonth] || "").slice(0, 3).toLowerCase();
      const dateShort = m.day ? `${m.day} ${mShort}` : mShort;
      let secondDetail = "";
      if (m.type === "transfer") {
        secondDetail = [acc ? acc.name : "", accTo ? accTo.name : ""].filter(Boolean).join(" → ");
      } else if (m.type === "saving") {
        secondDetail = m.duoGoalId ? t("duo_goal_meta") : t("savings");
      } else {
        secondDetail = acc ? acc.name : "";
      }
      const meta = [dateShort, secondDetail].filter(Boolean).join(" · ");
      const amtClass = m.type === "income" ? "pos" : (m.type === "saving" ? "sav" : (m.type === "transfer" ? "xfer" : ""));
      const prefix = m.type === "income" ? "+" : (m.type === "saving" ? "" : (m.type === "transfer" ? "⇄ " : "-"));
      const tagPillHtml = m.tag
        ? `<button type="button" class="mov-tag-pill" onclick="event.stopPropagation(); filterMovementsByTag('${escapeHtml(tagKeyOf(m.tag))}', '${escapeHtml(m.tag)}')">#${escapeHtml(m.tag)}</button>`
        : "";
      return `
        <div class="row-item" onclick="openMovementModal('${m.type}', '${m.id}')">
          <div class="row-main">
            <div class="row-title">${escapeHtml(m.title)}</div>
            <div class="row-sub">${escapeHtml(meta)}${tagPillHtml}</div>
          </div>
          <div class="row-right">
            <div class="row-amt ${amtClass}">${prefix}${formatMoney(m.amount)}</div>
          </div>
        </div>
      `;
    }).join("");
  }
}

function toggleDebtSummaryStrip() {
  window._debtStripExpanded = !window._debtStripExpanded;
  const detailsEl = document.getElementById("debtStripDetails");
  const chevEl = document.getElementById("debtStripChev");
  if (detailsEl) detailsEl.classList.toggle("hidden", !window._debtStripExpanded);
  if (chevEl) chevEl.textContent = window._debtStripExpanded ? "▾" : "▸";
}

function togglePurposeCardExpand() {
  window._purposeCardExpanded = !window._purposeCardExpanded;
  renderResumen();
}

function renderPresupuesto() {
  const periodMovs = state.movements.filter(matchesCurrentPeriod);
  const monthMovs = state.movements.filter(matchesSelectedMonth);
  const isSavingsBucket = state.budgetBucket === "ahorros";
  const cats = state.categories.filter(c => c.bucket === state.budgetBucket && isCategoryActiveInSelectedMonth(c));
  const income = (isSavingsBucket ? monthMovs : periodMovs).filter(m => m.type === "income").reduce((s, m) => s + m.amount, 0);
  const pctMap = { necesidades: state.splitNeeds / 100, deseos: state.splitWants / 100, ahorros: state.splitSavings / 100 };
  const catsSum = cats.reduce((s, c) => s + c.budget, 0);
  const autoBucketAmt = Math.round(income * (pctMap[state.budgetBucket] || 0));
  const totalAssigned = catsSum > 0 ? catsSum : autoBucketAmt;

  const totalSpent = isSavingsBucket
    ? computeNetSavings(monthMovs)
    : cats.reduce((s, c) => s + periodMovs.filter(m => m.type === "expense" && m.categoryId === c.id).reduce((sum, m) => sum + m.amount, 0), 0);

  document.getElementById("budgetHeroTotal").textContent = formatMoney(totalAssigned);
  const moLabel = (t("months")[state.selectedMonth] || "").toLowerCase();
  const accumPrefix = (isSavingsBucket && state.periodFrequency !== "monthly")
    ? `${tx("savings_month_accum").replace("{month}", moLabel)} · `
    : "";
  document.getElementById("budgetHeroSub").textContent = `${accumPrefix}${t("executed")}: ${formatMoney(totalSpent)} · ${t("left")}: ${formatMoney(Math.max(0, totalAssigned - totalSpent))}`;

  // v3.7.0: Reactive Capibara Medallón vivo on Presupuesto hero card
  try {
    const budPct = totalAssigned > 0 ? Math.round((totalSpent / totalAssigned) * 100) : 0;
    let budMood = "calm";
    let budLabel = tx("capy_bud_calm").replace("{pct}", String(Math.min(100, budPct)));
    if (totalAssigned <= 0 && totalSpent <= 0) {
      budMood = "start";
      budLabel = state.budgetBucket === "ahorros"
        ? tx("capy_bud_empty_savings")
        : (state.budgetBucket === "deseos" ? tx("capy_bud_empty_wants") : tx("capy_bud_empty_needs"));
    } else if (state.budgetBucket === "ahorros") {
      if (totalAssigned > 0 && totalSpent >= totalAssigned) {
        budMood = "win";
        budLabel = tx("capy_bud_sav_win");
      } else {
        budMood = "calm";
        budLabel = tx("capy_bud_sav_prog").replace("{pct}", String(Math.min(99, budPct)));
      }
    } else {
      if (totalAssigned > 0 && totalSpent > totalAssigned) {
        budMood = "over";
        budLabel = tx("capy_bud_over").replace("{extra}", formatMoney(totalSpent - totalAssigned));
      } else if (totalAssigned > 0 && budPct >= 80) {
        budMood = "warn";
        budLabel = tx("capy_bud_warn").replace("{pct}", String(Math.min(100, budPct)));
      }
    }
    applyCapyMedallion({
      medalIds: ["capyMedalBudget"],
      moodIds: ["capyMoodBudget"],
      toplineId: "capyToplineBudget",
      glowId: "capyGlowBudget",
      mood: budMood,
      label: budLabel
    });
  } catch (_) {}
  const bMicro = document.getElementById("budgetMicroPill");
  if (bMicro) {
    const bucketMap = {
      necesidades: { key: "budgetNeeds", off: 13, tone: "" },
      deseos: { key: "budgetWants", off: 17, tone: "insight-amber" },
      ahorros: { key: "budgetSavings", off: 19, tone: "insight-emerald" }
    };
    const cfg = bucketMap[state.budgetBucket] || bucketMap.necesidades;
    const msg = getDailyBankMessage(cfg.key, cfg.off, new Date());
    bMicro.className = `purpose-margin-card ${cfg.tone}`.trim();
    bMicro.innerHTML = `
      <div class="insight-row note-only">
        <div class="insight-ico emoji" aria-hidden="true">💡</div>
        <div class="insight-body">
          <div class="insight-text">${escapeHtml(msg)}</div>
        </div>
      </div>
    `;
  }

  const affordWrap = document.getElementById("wantsAffordabilityWrap");
  if (affordWrap) {
    if (state.budgetBucket === "deseos") {
      affordWrap.classList.remove("hidden");
      const wishes = Array.isArray(state.wishItems) ? state.wishItems : [];
      const wishListHtml = wishes.length
        ? `
          <div>
            <div class="sec-head">
              <span class="sec-title">${escapeHtml(tx("afford_wishlist_title"))}</span>
              <span class="sec-meta">${wishes.length}</span>
            </div>
            <div class="card-box">
              ${wishes.map((w) => {
                const ev = window.CompiAffordability
                  ? window.CompiAffordability.evaluatePurchase(state, w, new Date(), formatMoney)
                  : null;
                const badgeCls = ev ? ev.status : "green";
                const badgeLbl = ev ? ev.badgeLabel : "";
                const subText = w.payMode === "installments" && w.installments > 1
                  ? tx("afford_inst_short")
                      .replace("{n}", String(w.installments))
                      .replace("{quota}", formatMoney(Math.round((Number(w.price) || 0) / w.installments)))
                  : tx("afford_cash_tab");
                return `
                  <div class="wish-item-row" onclick="openAffordabilityModal('${escapeHtml(w.id)}')">
                    <div class="row-main">
                      <div class="row-title">${escapeHtml(w.title)}<span class="wish-badge ${badgeCls}">${escapeHtml(badgeLbl)}</span></div>
                      <div class="row-sub">${formatMoney(w.price)} · ${escapeHtml(subText)}</div>
                    </div>
                    <div class="wish-actions">
                      <button type="button" class="status-pill ${badgeCls === "green" ? "paid" : "pay"}" onclick="event.stopPropagation(); buyAffordabilityItem('${escapeHtml(w.id)}')">${escapeHtml(tx("afford_buy_chip"))}</button>
                      <button type="button" class="wish-del-btn" aria-label="${escapeHtml(tx("delete_aria"))}" onclick="deleteWishItem('${escapeHtml(w.id)}', event)">✕</button>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `
        : "";

      affordWrap.innerHTML = `
        <div class="afford-entry-card" onclick="openAffordabilityModal()">
          <div class="afford-entry-left">
            <div class="afford-entry-ico" aria-hidden="true">🧮</div>
            <div style="min-width:0;">
              <div class="afford-entry-title">${escapeHtml(tx("afford_title"))}</div>
              <div class="afford-entry-sub">${escapeHtml(tx("afford_sub"))}</div>
            </div>
          </div>
          <button type="button" class="afford-entry-cta" onclick="event.stopPropagation(); openAffordabilityModal()">${escapeHtml(tx("afford_cta"))}</button>
        </div>
        ${wishListHtml}
      `;
    } else {
      affordWrap.classList.add("hidden");
      affordWrap.innerHTML = "";
    }
  }

  renderSavingsPockets();

  const listEl = document.getElementById("budgetCategoriesList");
  if (!cats.length) {
    listEl.innerHTML = `
      <div class="onboarding-empty-card">
        <div class="onboarding-empty-ico">${UI_SVG.chart}</div>
        <div class="onboarding-empty-title">${escapeHtml(tx("empty_budget_title"))}</div>
        <div class="onboarding-empty-sub">${escapeHtml(tx("empty_budget_sub"))}</div>
        <button type="button" class="btn-dark" onclick="openCategoryModal()">${t("add_category")}</button>
      </div>`;
    return;
  }
  listEl.innerHTML = cats.map(c => {
    const spent = c.bucket === "ahorros"
      ? computeNetSavings(monthMovs, c.id)
      : periodMovs.filter(m => m.type === "expense" && m.categoryId === c.id).reduce((s, m) => s + m.amount, 0);
    const pct = c.budget > 0 ? Math.min(100, Math.round((spent / c.budget) * 100)) : 0;
    const isPaid = c.isFixed && c.paidMonths && c.paidMonths[getFixedPaidKey()];
    const barCls = (c.bucket === "ahorros" || (c.isFixed && isPaid)) ? "ok" : (pct >= 100 ? "over" : (state.alert80 && pct >= 80) ? "warn" : "");
    const isBiweekly = state.periodFrequency !== "monthly";
    const scopeChip = isBiweekly
      ? (c.payrollScope === "q1" ? t("payroll_1") : (c.payrollScope === "q2" ? t("payroll_2") : tx("cat_scope_both_short")))
      : "";
    const dueChip = c.dueDay ? `${t("pay_day_lbl")} ${c.dueDay}` : "";
    const fixedMeta = isBiweekly
      ? [tx("fixed_short_lbl"), scopeChip, dueChip].filter(Boolean).join(" · ")
      : [t("fixed_monthly_lbl"), dueChip].filter(Boolean).join(" · ");
    return `
      <div class="cat-item" onclick="openCategoryModal('${c.id}')">
        <div class="cat-top"><span class="cat-name">${escapeHtml(c.name)}</span><span class="cat-cap">${formatMoney(c.budget)}</span></div>
        <div class="bar-track"><div class="bar-fill ${barCls}" style="width:${pct}%"></div></div>
        <div class="cat-bottom">
          <span>${c.isFixed ? escapeHtml(fixedMeta) : `${formatMoney(spent)} · ${t("left")} ${formatMoney(Math.max(0, c.budget - spent))}`}</span>
          ${c.isFixed ? `<button class="status-pill ${isPaid ? "paid" : "pay"}" onclick="toggleFixedPaid('${c.id}', event)">${isPaid ? t("paid_badge") : t("pay_btn")}</button>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

let affordModalState = { wishId: "", payMode: "cash", installments: 3 };

function openAffordabilityModal(wishId = null) {
  if (!window.CompiAffordability) return;
  const existing = wishId && Array.isArray(state.wishItems)
    ? state.wishItems.find((w) => w.id === wishId)
    : null;

  affordModalState = {
    wishId: existing ? existing.id : "",
    payMode: existing && existing.payMode === "installments" ? "installments" : "cash",
    installments: existing && existing.installments > 1 ? existing.installments : 3
  };

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(tx("afford_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <input id="affordTitleInput" class="input" type="text" placeholder="${escapeHtml(tx("afford_item_ph"))}" value="${existing ? escapeHtml(existing.title) : ""}" />
      <input id="affordPriceInput" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("afford_price_ph"))}" value="${existing ? String(existing.price) : ""}" oninput="updateAffordabilityPreview()" />
      <div class="segmented cols-2">
        <button type="button" id="affordModeCashBtn" class="seg-btn ${affordModalState.payMode === "cash" ? "active" : ""}" onclick="setAffordPayMode('cash')">${escapeHtml(tx("afford_cash_tab"))}</button>
        <button type="button" id="affordModeInstBtn" class="seg-btn ${affordModalState.payMode === "installments" ? "active" : ""}" onclick="setAffordPayMode('installments')">${escapeHtml(tx("afford_inst_tab"))}</button>
      </div>
      <div id="affordInstWrap" class="${affordModalState.payMode === "installments" ? "" : "hidden"}" style="display:flex; flex-direction:column; gap:8px;">
        <div class="chips-wrap" style="margin-top:0;">
          <button type="button" class="chip" onclick="setAffordInstallments(3)">3x</button>
          <button type="button" class="chip" onclick="setAffordInstallments(6)">6x</button>
          <button type="button" class="chip" onclick="setAffordInstallments(12)">12x</button>
          <button type="button" class="chip" onclick="setAffordInstallments(24)">24x</button>
        </div>
        <input id="affordInstInput" class="input" type="number" min="2" max="60" placeholder="${escapeHtml(tx("afford_inst_lbl"))}" value="${affordModalState.installments}" oninput="updateAffordabilityPreview()" />
      </div>

      <div id="affordResultPanel"></div>

      <div class="field-group" style="gap:8px; margin-top:2px;">
        <button type="button" class="btn-dark" onclick="saveAffordabilityWish()">${escapeHtml(existing ? tx("afford_update_wish") : tx("afford_save_wish"))}</button>
        <button type="button" id="affordBuyNowBtn" class="btn-outline block" onclick="buyAffordabilityItem()">${escapeHtml(tx("afford_buy_now"))}</button>
      </div>
    </div>
  `);
  updateAffordabilityPreview();
}

function setAffordPayMode(mode) {
  affordModalState.payMode = mode === "installments" ? "installments" : "cash";
  const cashBtn = document.getElementById("affordModeCashBtn");
  const instBtn = document.getElementById("affordModeInstBtn");
  const instWrap = document.getElementById("affordInstWrap");
  if (cashBtn) cashBtn.classList.toggle("active", affordModalState.payMode === "cash");
  if (instBtn) instBtn.classList.toggle("active", affordModalState.payMode === "installments");
  if (instWrap) {
    instWrap.classList.toggle("hidden", affordModalState.payMode !== "installments");
    instWrap.style.display = affordModalState.payMode === "installments" ? "flex" : "none";
  }
  updateAffordabilityPreview();
}

function setAffordInstallments(n) {
  affordModalState.installments = Math.max(2, Math.min(60, Number(n) || 3));
  const inp = document.getElementById("affordInstInput");
  if (inp) inp.value = String(affordModalState.installments);
  updateAffordabilityPreview();
}

function updateAffordabilityPreview() {
  const panel = document.getElementById("affordResultPanel");
  if (!panel || !window.CompiAffordability) return;

  const price = parseRawNumberInput(document.getElementById("affordPriceInput")?.value || "");
  const instEl = document.getElementById("affordInstInput");
  if (instEl && affordModalState.payMode === "installments") {
    affordModalState.installments = Math.max(2, Math.min(60, Number(instEl.value) || 3));
  }
  const instWrap = document.getElementById("affordInstWrap");
  if (instWrap) {
    instWrap.style.display = affordModalState.payMode === "installments" ? "flex" : "none";
  }

  if (price <= 0) {
    panel.innerHTML = `<div class="afford-plan-box" style="color:var(--ink-soft);">${escapeHtml(tx("afford_prompt_price"))}</div>`;
    return;
  }

  const res = window.CompiAffordability.evaluatePurchase(
    state,
    {
      price,
      payMode: affordModalState.payMode,
      installments: affordModalState.installments
    },
    new Date(),
    formatMoney
  );

  const dailyStr = `${formatMoney(Math.max(0, res.dailyBudgetAfter))}${tx("afford_per_day")}`;
  const daysSub = tx("afford_days_to")
    .replace("{n}", String(res.daysUntilNextPay))
    .replace("{date}", res.nextPayDateLabel);
  const nextVal = res.payMode === "installments"
    ? tx("afford_debt_ratio").replace("{pct}", String(res.projectedDebtToIncomePct))
    : daysSub;

  panel.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:10px;">
      <div class="afford-verdict-box ${res.status}">
        <div class="afford-verdict-head">
          <span class="afford-verdict-dot"></span>
          <span>${escapeHtml(res.verdictLabel)}</span>
        </div>
        <div class="afford-verdict-reason">${escapeHtml(res.reason)}</div>
      </div>

      <div class="report-mini-kpis">
        <div class="report-mini-kpi">
          <span>${escapeHtml(tx("afford_metric_daily"))}</span>
          <strong style="color:${res.dailyBudgetAfter > 0 ? "var(--green)" : "var(--red)"};">${escapeHtml(dailyStr)}</strong>
        </div>
        <div class="report-mini-kpi">
          <span>${escapeHtml(tx("afford_metric_after"))}</span>
          <strong style="color:${res.remainingAfterPurchase >= 0 ? "var(--ink)" : "var(--red)"};">${escapeHtml(formatMoney(res.remainingAfterPurchase))}</strong>
        </div>
        <div class="report-mini-kpi">
          <span>${escapeHtml(tx("afford_metric_next"))}</span>
          <strong style="font-size:11.5px;">${escapeHtml(nextVal)}</strong>
        </div>
      </div>

      ${res.planTip ? `<div class="afford-plan-box">💡 ${escapeHtml(res.planTip)}</div>` : ""}
    </div>
  `;
}

function saveAffordabilityWish() {
  const title = (document.getElementById("affordTitleInput")?.value || "").trim() || t("wants");
  const price = parseRawNumberInput(document.getElementById("affordPriceInput")?.value || "");
  if (price <= 0) {
    const inp = document.getElementById("affordPriceInput");
    if (inp) inp.focus();
    return;
  }
  const inst = affordModalState.payMode === "installments"
    ? Math.max(2, Math.min(60, Number(document.getElementById("affordInstInput")?.value) || 3))
    : 1;

  if (!Array.isArray(state.wishItems)) state.wishItems = [];
  if (affordModalState.wishId) {
    const item = state.wishItems.find((w) => w.id === affordModalState.wishId);
    if (item) {
      Object.assign(item, { title, price, payMode: affordModalState.payMode, installments: inst });
    }
  } else {
    state.wishItems.unshift({
      id: uid("wish"),
      title,
      price,
      payMode: affordModalState.payMode,
      installments: inst,
      createdAt: Date.now()
    });
  }
  closeModal();
  saveState();
  showQuickToast(tx("afford_wish_saved"));
}

function deleteWishItem(wishId, e) {
  if (e) e.stopPropagation();
  if (!Array.isArray(state.wishItems)) return;
  state.wishItems = state.wishItems.filter((w) => w.id !== wishId);
  saveState();
}

function buyAffordabilityItem(directWishId = "") {
  let item = null;
  if (directWishId && Array.isArray(state.wishItems)) {
    item = state.wishItems.find((w) => w.id === directWishId) || null;
  }
  const title = item
    ? item.title
    : ((document.getElementById("affordTitleInput")?.value || "").trim() || t("wants"));
  const price = item
    ? Number(item.price) || 0
    : parseRawNumberInput(document.getElementById("affordPriceInput")?.value || "");
  const payMode = item ? item.payMode : affordModalState.payMode;
  const installments = item
    ? (Number(item.installments) || 1)
    : (payMode === "installments" ? Math.max(2, Math.min(60, Number(document.getElementById("affordInstInput")?.value) || 3)) : 1);

  if (price <= 0) {
    const inp = document.getElementById("affordPriceInput");
    if (inp) inp.focus();
    return;
  }

  const removeId = directWishId || affordModalState.wishId;
  if (removeId && Array.isArray(state.wishItems)) {
    state.wishItems = state.wishItems.filter((w) => w.id !== removeId);
  }

  const wantsCat = state.categories.find((c) => c.bucket === "deseos");
  const primaryAcc = state.accounts[0] ? state.accounts[0].id : "";

  if (payMode === "installments" && installments > 1) {
    const quota = Math.round(price / installments);
    state.debts.unshift({
      id: uid("debt"),
      debtType: "card",
      name: title,
      totalAmount: price,
      installments,
      alreadyPaid: 0,
      balance: price,
      quota,
      cutDay: 20,
      dueDay: 5,
      paidHistory: []
    });
  } else {
    state.movements.unshift({
      id: uid("mov"),
      type: "expense",
      title,
      amount: price,
      year: state.year,
      month: state.selectedMonth,
      period: state.period,
      day: new Date().getDate(),
      accountId: primaryAcc,
      categoryId: wantsCat ? wantsCat.id : ""
    });
    if (primaryAcc) applyAccountDelta(primaryAcc, -price);
  }

  closeModal();
  saveState();
  showQuickToast(tx("afford_wish_bought"));
}

function renderDeudas() {
  const dMicro = document.getElementById("debtCalmNote");
  if (dMicro) {
    const msg = getDailyBankMessage("debts", 23, new Date());
    dMicro.className = "purpose-margin-card insight-emerald";
    dMicro.innerHTML = `
      <div class="insight-row note-only">
        <div class="insight-ico emoji" aria-hidden="true">💡</div>
        <div class="insight-body">
          <div class="insight-text">${escapeHtml(msg)}</div>
        </div>
      </div>
    `;
  }
  const owedDebts = state.debts.filter(d => d.debtType !== "lent");
  const lentDebts = state.debts.filter(d => d.debtType === "lent");
  const totalOwedBal = owedDebts.reduce((s, d) => s + (Number(d.balance) || 0), 0);
  const totalQuota = owedDebts.filter(d => d.balance > 0).reduce((s, d) => s + (d.quota || 0), 0);
  const totalPaidMonth = owedDebts.reduce((s, d) => s + (d.paidHistory || []).filter(h => h.month === state.selectedMonth).reduce((a, b) => a + b.amount, 0), 0);
  document.getElementById("debtTotalBalance").textContent = formatMoney(totalOwedBal);
  document.getElementById("debtMonthlyQuota").textContent = formatMoney(totalQuota);
  document.getElementById("debtPaidMonth").textContent = formatMoney(totalPaidMonth);
  document.getElementById("debtToCollectTotal").textContent = formatMoney(lentDebts.reduce((s, d) => s + d.balance, 0));

  // v3.7.0: Reactive Capibara Medallón vivo on Deudas hero card
  try {
    const todayDay = new Date().getDate();
    const activeOwed = owedDebts.filter(d => (Number(d.balance) || 0) > 0);
    const hasOverdue = activeOwed.some((d) => {
      const due = Number(d.dueDay);
      if (!due || due < 1 || due > 31) return false;
      const paidThisMonth = (d.paidHistory || []).some(h => h.month === state.selectedMonth && (Number(h.amount) || 0) > 0);
      return !paidThisMonth && due < todayDay;
    });
    const hasPending = activeOwed.some((d) => {
      const paidThisMonth = (d.paidHistory || []).some(h => h.month === state.selectedMonth && (Number(h.amount) || 0) > 0);
      return !paidThisMonth && (Number(d.quota) || 0) > 0;
    });

    let debtMood = "calm";
    let debtLabel = tx("capy_debt_calm");
    if (totalOwedBal <= 0) {
      debtMood = "win";
      debtLabel = tx("capy_debt_free");
    } else if (hasOverdue) {
      debtMood = "over";
      debtLabel = tx("capy_debt_over");
    } else if (hasPending && totalPaidMonth < totalQuota) {
      debtMood = "warn";
      debtLabel = tx("capy_debt_warn");
    }
    applyCapyMedallion({
      medalIds: ["capyMedalDebt"],
      moodIds: ["capyMoodDebt"],
      toplineId: "capyToplineDebt",
      glowId: "capyGlowDebt",
      mood: debtMood,
      label: debtLabel
    });
  } catch (_) {}

  renderDebtStrategyCard();

  const debtAddBtn = document.getElementById("debtAddHeroBtn");
  if (debtAddBtn) {
    debtAddBtn.textContent = state.debtFilter === "peer" ? tx("new_loan_btn") : t("new_debt");
  }

  const peerSplitBar = document.getElementById("debtPeerSplitBar");
  if (peerSplitBar) {
    if (state.debtFilter === "peer") {
      peerSplitBar.classList.remove("hidden");
      peerSplitBar.innerHTML = `<button type="button" class="mov-split-cta" onclick="openSplitBillModal()">🧾 ${escapeHtml(tx("split_title"))}</button>`;
    } else {
      peerSplitBar.classList.add("hidden");
      peerSplitBar.innerHTML = "";
    }
  }

  const filtered = state.debts.filter(d => {
    const dtype = d.debtType || "loan";
    if (state.debtFilter === "card") return dtype === "card";
    if (state.debtFilter === "peer") return dtype === "lent" || dtype === "borrowed";
    return true;
  });

  const listEl = document.getElementById("debtsList");
  if (!filtered.length) {
    const extraHint = state.debtFilter !== "peer"
      ? `<div class="onboarding-empty-sub" style="margin-top:4px; opacity:0.85;">🧭 ${escapeHtml(tx("debt_plan_empty_hint"))}</div>`
      : "";
    listEl.innerHTML = `
      <div class="onboarding-empty-card">
        <div class="onboarding-empty-ico">${UI_SVG.checkCircle}</div>
        <div class="onboarding-empty-title">${t("no_debts")}</div>
        <div class="onboarding-empty-sub">${escapeHtml(tx("empty_debt_sub"))}</div>
        ${extraHint}
        <button type="button" class="btn-dark" onclick="openDebtModal()">+ ${escapeHtml(tx("empty_add_debt"))}</button>
      </div>`;
    return;
  }
  listEl.innerHTML = filtered.map(d => {
    const dtype = d.debtType || "loan";
    const badge = dtype === "card" ? `<span class="debt-badge card">${t("card_badge")}</span>`
      : dtype === "lent" ? `<span class="debt-badge lent">${t("owe_you_badge")}</span>`
      : dtype === "borrowed" ? `<span class="debt-badge borrowed">${t("you_owe_badge")}</span>` : "";
    const btn = d.balance > 0
      ? `<button class="status-pill ${dtype === "lent" ? "paid" : "pay"}" onclick="event.stopPropagation(); openPayDebtModal('${d.id}')">${dtype === "lent" ? t("collect_btn") : t("pay_btn")}</button>`
      : `<span class="status-pill paid">${t("settled")}</span>`;
    const totalAmt = Number(d.totalAmount !== undefined ? d.totalAmount : d.balance) || 0;
    const paidAmt = Number(d.alreadyPaid) || 0;
    const instCount = Number(d.installments) || 1;
    const paidQuotas = (instCount > 1 && totalAmt > 0) ? Math.min(instCount, Math.round((paidAmt / totalAmt) * instCount)) : 0;

    const subParts = [];
    if (instCount > 1 && state.debtAutoProjectInstallments !== false) subParts.push(`${paidQuotas}/${instCount} ${t("debt_installments_unit")}`);
    if (paidAmt > 0 && totalAmt > 0) subParts.push(`${t("debt_paid_progress_lbl")}: ${formatMoney(paidAmt)} / ${formatMoney(totalAmt)}`);
    if (dtype === "card") {
      subParts.push(`${t("cut_day_lbl")} ${d.cutDay || 20} · ${t("pay_day_lbl")} ${d.dueDay || 5}`);
    } else if (dtype === "loan") {
      subParts.push(`${t("pay_day_lbl")} ${d.dueDay || 5}`);
    } else if (subParts.length === 0) {
      subParts.push(dtype === "lent" ? t("owe_you_badge") : t("you_owe_badge"));
    }
    const dateInfo = subParts.join(" · ");
    let cutoffHtml = "";
    if (dtype === "card" && window.CompiInsightsV3) {
      const cutInfo = window.CompiInsightsV3.evaluateCardCutoff(d, new Date());
      if (cutInfo) {
        const cutTxt = cutInfo.status === "good"
          ? tx("card_cut_good")
          : (cutInfo.status === "wait"
            ? tx("card_cut_wait").replace("{n}", String(cutInfo.daysUntilCut))
            : tx("card_cut_ok").replace("{n}", String(cutInfo.daysUntilCut)));
        cutoffHtml = `<div class="debt-cutoff-pill ${cutInfo.status}">${escapeHtml(cutTxt)}</div>`;
      }
    }
    const cardBuyBtn = dtype === "card"
      ? `<button class="status-pill" style="background:var(--surface-muted); color:var(--ink); border:1px solid var(--line);" onclick="event.stopPropagation(); openCardPurchaseModal('${d.id}')">${t("card_buy_btn")}</button>`
      : "";
    return `
      <div class="row-item" onclick="openDebtModal('${d.id}')">
        <div class="row-main"><div class="row-title">${escapeHtml(d.name)}${badge}</div><div class="row-sub">${dateInfo}</div>${cutoffHtml}</div>
        <div class="row-right" style="display:flex; flex-direction:column; align-items:flex-end; gap:5px;">
          <div class="row-amt ${dtype === "lent" ? "pos" : ""}">${formatMoney(d.balance)}</div>
          <div class="debt-action-row">${cardBuyBtn}${btn}</div>
        </div>
      </div>
    `;
  }).join("");
}

function renderDuo() {
  const basics = t("basics");
  const authorLbl = (state.userName || "").trim() || tx("author_me");
  document.getElementById("quickMarketChips").innerHTML = basics.map(item => `<button class="chip" onclick="quickAddMarket('${item}')">+ ${item}</button>`).join("");
  document.getElementById("marketItemBy").innerHTML = `<option value="${escapeHtml(authorLbl)}">${escapeHtml(authorLbl)}</option>`;
  const doneCount = state.marketItems.filter(i => i.checked).length;
  document.getElementById("marketProgressMeta").textContent = `${doneCount} / ${state.marketItems.length} ${t("ready_of")}`;

  // v3.7.0: Reactive Capibara Medallón vivo on Dúo Mercado card
  try {
    const totalItems = state.marketItems.length;
    const remainingItems = Math.max(0, totalItems - doneCount);
    let mktMood = "start";
    let mktLabel = tx("capy_mkt_start");
    if (totalItems > 0 && doneCount >= totalItems) {
      mktMood = "win";
      mktLabel = tx("capy_mkt_done");
    } else if (totalItems > 0 && doneCount > 0) {
      mktMood = "calm";
      mktLabel = tx("capy_mkt_prog").replace("{n}", String(remainingItems));
    }
    applyCapyMedallion({
      medalIds: ["capyMedalMarket"],
      moodIds: ["capyMoodMarket"],
      toplineId: "capyToplineMarket",
      glowId: "capyGlowMarket",
      mood: mktMood,
      label: mktLabel
    });
  } catch (_) {}

  const mList = document.getElementById("marketList");
  if (!state.marketItems.length) mList.innerHTML = `<div class="empty-state">${t("empty_market")}</div>`;
  else {
    mList.innerHTML = state.marketItems.map(item => `
      <div class="row-item" onclick="toggleMarketItem('${item.id}')">
        <div style="display:flex; align-items:center; gap:10px; flex:1; min-width:0;">
          <span class="checkbox-box ${item.checked ? "checked" : ""}">${item.checked ? "✓" : ""}</span>
          <div class="row-main"><div class="row-title ${item.checked ? "strike" : ""}">${escapeHtml(item.name)}</div><div class="row-sub">${item.qty}</div></div>
        </div>
        <button class="btn-outline" onclick="deleteMarketItem('${item.id}', event)">✕</button>
      </div>
    `).join("");
  }

  const duoNoteEl = document.getElementById("duoGoalsDailyNote");
  if (duoNoteEl) {
    const msg = getDailyBankMessage("duoGoals", 29, new Date());
    duoNoteEl.className = "purpose-margin-card insight-amber";
    duoNoteEl.innerHTML = `
      <div class="insight-row note-only">
        <div class="insight-ico emoji" aria-hidden="true">💡</div>
        <div class="insight-body">
          <div class="insight-text">${escapeHtml(msg)}</div>
        </div>
      </div>
    `;
  }

  const activeDuoGoals = state.duoGoals.filter(g => !g.completed);
  const targetPool = activeDuoGoals.length ? activeDuoGoals : state.duoGoals;
  const totalTarget = targetPool.reduce((s, g) => s + (Number(g.target) || 0), 0);
  const totalSaved = Math.max(0, state.duoGoals.reduce((s, g) => s + computeDuoGoalEffectiveBalance(g), 0));
  const globalPct = totalTarget > 0 ? Math.min(100, Math.round((totalSaved / totalTarget) * 100)) : 0;
  document.getElementById("duoSavedTotal").textContent = formatMoney(totalSaved);
  document.getElementById("duoGoalGlobalSub").textContent = `${t("global_goal")}: ${formatMoney(totalTarget)} · ${globalPct}% ${t("completed")}`;

  // v3.7.0: Reactive Capibara Medallón vivo on Dúo Metas juntos hero card
  try {
    const hasInUse = state.duoGoals.some(g => g.usageMode === "in_use" && !g.completed);
    let duoMood = "start";
    let duoLabel = state.duoGoals.length === 0 ? tx("capy_duo_empty") : tx("capy_duo_start");
    if (hasInUse) {
      duoMood = "use";
      duoLabel = tx("capy_duo_use");
    } else if (totalTarget > 0 && globalPct >= 100) {
      duoMood = "win";
      duoLabel = tx("capy_duo_win");
    } else if (totalTarget > 0 && globalPct >= 50) {
      duoMood = "calm";
      duoLabel = tx("capy_duo_prog").replace("{pct}", String(globalPct));
    }
    applyCapyMedallion({
      medalIds: ["capyMedalDuo"],
      moodIds: ["capyMoodDuo"],
      toplineId: "capyToplineDuo",
      glowId: "capyGlowDuo",
      mood: duoMood,
      label: duoLabel
    });
  } catch (_) {}

  const goalsBox = document.getElementById("duoGoalsContainer");
  if (!state.duoGoals.length) {
    goalsBox.innerHTML = `<div class="card-box empty-state">${t("create_goal")}</div>`;
  } else {
    const meKey = authorLbl.toLowerCase();
    goalsBox.innerHTML = state.duoGoals.map(g => {
      const contribs = state.duoContributions.filter(c => c.goalId === g.id);
      const saved = Math.max(0, contribs.reduce((s, c) => s + (Number(c.amount) || 0), 0));
      const target = Number(g.target) || 0;
      const remaining = Math.max(0, target - saved);
      const pct = target > 0 ? Math.min(100, Math.round((saved / target) * 100)) : 0;

      // v3.6.0: Active "En uso" card for completed/unlocked Duo goals
      if (g.usageMode === "in_use" && !g.completed) {
        const stats = getDuoGoalUsageStats(g);
        const remPct = stats.budgetTotal > 0 ? Math.min(100, Math.max(0, Math.round((stats.remaining / stats.budgetTotal) * 100))) : 0;
        const perDayHtml = Number(g.usageDays) > 0
          ? `<div style="flex:1; min-width:0; padding:7px 9px; border-radius:10px; background:var(--surface-2); border:1px solid var(--line);"><div style="font-size:11px; color:var(--ink-soft);">${escapeHtml(tx("duo_use_per_day_lbl").replace("{n}", String(g.usageDays)))}</div><div style="font-size:12.5px; font-weight:700; color:var(--ink);">${formatMoney(Math.round(stats.remaining / Math.max(1, Number(g.usageDays))))}</div></div>`
          : "";
        const whoPaidHtml = `<div style="flex:1; min-width:0; padding:7px 9px; border-radius:10px; background:var(--surface-2); border:1px solid var(--line);"><div style="font-size:11px; color:var(--ink-soft);">${escapeHtml(tx("duo_use_paid_by_lbl"))}</div><div style="font-size:12.5px; font-weight:700; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(stats.meName)} ${formatMoney(stats.myPaid)}${stats.partnerPaid > 0 ? ` · ${escapeHtml(stats.partnerName)} ${formatMoney(stats.partnerPaid)}` : ""}</div></div>`;
        const recentExpHtml = stats.expenses.length
          ? `<div style="display:flex; flex-direction:column; gap:4px; margin-top:2px;">${stats.expenses.slice(0, 3).map((ex) => `
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 0; border-top:1px solid var(--line); font-size:12.5px;">
                <div style="min-width:0; flex:1;">
                  <div style="font-weight:600; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(ex.title)}</div>
                  <div style="font-size:11px; color:var(--ink-soft);">${ex.rubroName ? `📋 ${escapeHtml(ex.rubroName)} · ` : ""}${escapeHtml(ex.payer)}${ex.accountName ? ` · ${escapeHtml(ex.accountName)}` : ""}${ex.dateLabel ? ` · ${escapeHtml(ex.dateLabel)}` : ""}</div>
                </div>
                <strong style="color:var(--ink); white-space:nowrap;">-${formatMoney(ex.amount)}</strong>
                <button type="button" class="wish-del-btn" aria-label="Eliminar" onclick="deleteDuoGoalExpense('${escapeHtml(g.id)}', '${escapeHtml(ex.id)}', event)">✕</button>
              </div>
            `).join("")}</div>`
          : "";

        return `
          <div class="duo-goal-card completed">
            <div class="duo-goal-top">
              <div class="duo-goal-id" onclick="openGoalModal('${escapeHtml(g.id)}')">
                <div class="duo-goal-ico" aria-hidden="true">${escapeHtml(g.icon || "🎯")}</div>
                <div style="min-width:0;">
                  <div class="pocket-name">${escapeHtml(g.title)}</div>
                  <div class="pocket-meta">${escapeHtml(tx("duo_use_spent_lbl"))}: <strong>${formatMoney(stats.spent)}</strong> / ${formatMoney(stats.budgetTotal)}</div>
                </div>
              </div>
              <span class="duo-milestone-pill" style="margin:0;">${escapeHtml(tx("duo_in_use_badge"))}</span>
            </div>
            <div style="display:flex; align-items:baseline; justify-content:space-between; margin:2px 0 4px;">
              <span style="font-size:12px; color:var(--ink-soft);">${escapeHtml(tx("duo_use_avail_lbl"))}</span>
              <strong style="font-size:17px; color:var(--green);">${formatMoney(stats.remaining)}</strong>
            </div>
            <div class="duo-split-track">
              <div class="duo-split-seg p1" style="width:${remPct}%"></div>
            </div>
            <div style="display:flex; gap:8px; margin-top:4px;">
              ${perDayHtml}
              ${whoPaidHtml}
            </div>
            ${renderSpendingPlanHtml("duo", g, stats)}
            ${recentExpHtml}
            <div class="duo-goal-actions">
              <button type="button" class="pocket-btn primary" style="white-space:nowrap; font-size:11.5px; padding:7px 6px;" onclick="event.stopPropagation(); openDuoGoalExpenseModal('${escapeHtml(g.id)}')">${escapeHtml(tx("duo_use_add_exp_btn"))}</button>
              <button type="button" class="pocket-btn" style="white-space:nowrap; font-size:11.5px; padding:7px 6px;${stats.remaining <= 0 ? " opacity:0.45; cursor:not-allowed;" : ""}" ${stats.remaining <= 0 ? "disabled" : ""} onclick="event.stopPropagation(); openDuoGoalToPersonalModal('${escapeHtml(g.id)}')">${escapeHtml(tx("duo_use_to_personal_btn"))}</button>
              <button type="button" class="pocket-btn" style="white-space:nowrap; font-size:11.5px; padding:7px 6px;" onclick="event.stopPropagation(); openDuoGoalCloseModal('${escapeHtml(g.id)}')">${escapeHtml(tx("duo_use_close_btn"))}</button>
            </div>
          </div>
        `;
      }

      // Split positive contributions between current user (p1) and partner(s) (p2)
      let myTotal = 0;
      let partnerTotal = 0;
      let partnerLabel = tx("duo_goal_partner_lbl");
      contribs.forEach((c) => {
        const amt = Number(c.amount) || 0;
        if (amt <= 0) return;
        const cAuthor = String(c.author || "").trim();
        if (!cAuthor || cAuthor.toLowerCase() === meKey || cAuthor.toLowerCase() === tx("author_me").toLowerCase()) {
          myTotal += amt;
        } else {
          partnerTotal += amt;
          partnerLabel = cAuthor;
        }
      });
      const positiveSum = myTotal + partnerTotal;
      const myBarPct = target > 0 && positiveSum > 0
        ? Math.min(pct, Math.round((myTotal / positiveSum) * pct))
        : pct;
      const partnerBarPct = Math.max(0, pct - myBarPct);
      const mySharePct = positiveSum > 0 ? Math.round((myTotal / positiveSum) * 100) : 0;
      const partnerSharePct = positiveSum > 0 ? Math.max(0, 100 - mySharePct) : 0;

      // Milestone badge
      let milestoneHtml = "";
      if (g.completed) {
        milestoneHtml = `<span class="duo-milestone-pill">${escapeHtml(tx("duo_goal_completed_badge"))}</span>`;
      } else if (pct >= 100 && target > 0) {
        milestoneHtml = `<span class="duo-milestone-pill">${escapeHtml(tx("duo_goal_ms_100"))}</span>`;
      } else if (pct >= 75) {
        milestoneHtml = `<span class="duo-milestone-pill">${escapeHtml(tx("duo_goal_ms_75"))}</span>`;
      } else if (pct >= 50) {
        milestoneHtml = `<span class="duo-milestone-pill mid">${escapeHtml(tx("duo_goal_ms_50"))}</span>`;
      } else if (pct >= 25) {
        milestoneHtml = `<span class="duo-milestone-pill mid">${escapeHtml(tx("duo_goal_ms_25"))}</span>`;
      }

      // Optional per-person pace plan based on targetDate and cycle mode (singular/plural aware)
      let paceHtml = "";
      if (g.targetDate && remaining > 0 && !g.completed) {
        const dueTs = Date.parse(`${g.targetDate}T12:00:00`);
        if (!Number.isNaN(dueTs)) {
          const daysLeft = Math.max(1, Math.ceil((dueTs - Date.now()) / 86400000));
          const perPersonRemaining = Math.ceil(remaining / 2);
          if (state.periodFrequency !== "monthly") {
            const cycles = Math.max(1, Math.ceil(daysLeft / 15));
            const perCycle = Math.ceil(perPersonRemaining / cycles);
            const cleanPace = cycles === 1
              ? tx("duo_goal_pace_biweekly_one").replace("{amt}", formatMoney(perCycle))
              : tx("duo_goal_pace_biweekly_many").replace("{amt}", formatMoney(perCycle)).replace("{n}", String(cycles));
            paceHtml = `<div class="duo-goal-rhythm-pill"><span>🤝 ${escapeHtml(cleanPace)}</span></div>`;
          } else {
            const monthsLeft = Math.max(1, Math.ceil(daysLeft / 30));
            const perMonth = Math.ceil(perPersonRemaining / monthsLeft);
            const cleanPace = monthsLeft === 1
              ? tx("duo_goal_pace_monthly_one").replace("{amt}", formatMoney(perMonth))
              : tx("duo_goal_pace_monthly_many").replace("{amt}", formatMoney(perMonth)).replace("{n}", String(monthsLeft));
            paceHtml = `<div class="duo-goal-rhythm-pill"><span>🤝 ${escapeHtml(cleanPace)}</span></div>`;
          }
        }
      }

      const legendHtml = positiveSum > 0
        ? `
          <div class="duo-split-legend">
            <span class="duo-legend-item"><span class="duo-legend-dot p1"></span>${escapeHtml(authorLbl)} ${mySharePct}% (${formatMoney(myTotal)})</span>
            ${partnerTotal > 0 ? `<span class="duo-legend-item"><span class="duo-legend-dot p2"></span>${escapeHtml(partnerLabel)} ${partnerSharePct}% (${formatMoney(partnerTotal)})</span>` : ""}
            ${remaining > 0 ? `<span>· ${escapeHtml(tx("duo_goal_remaining").replace("{amt}", formatMoney(remaining)))}</span>` : ""}
          </div>
        `
        : (remaining > 0 ? `<div class="duo-split-legend">${escapeHtml(tx("duo_goal_remaining").replace("{amt}", formatMoney(remaining)))}</div>` : "");

      const canUseGoal = saved > 0 && !g.completed;
      const reachedFull = pct >= 100 && target > 0;
      const quickAmt = Number(g.quickAmount) || 0;
      const quickBtnHtml = quickAmt > 0 && !g.completed && !reachedFull
        ? `<button type="button" class="pocket-btn primary" onclick="event.stopPropagation(); openContributeModal('${escapeHtml(g.id)}', ${quickAmt})">⚡ +${formatMoney(quickAmt)}</button>`
        : "";

      return `
        <div class="duo-goal-card ${g.completed || reachedFull ? "completed" : ""}">
          <div class="duo-goal-top">
            <div class="duo-goal-id" onclick="openGoalModal('${escapeHtml(g.id)}')">
              <div class="duo-goal-ico" aria-hidden="true">${escapeHtml(g.icon || "🎯")}</div>
              <div style="min-width:0;">
                <div class="pocket-name">${escapeHtml(g.title)}</div>
                <div class="pocket-meta"><strong>${formatMoney(saved)}</strong> / ${formatMoney(target)}</div>
              </div>
            </div>
            <span class="duo-goal-pct-pill">${pct}%</span>
          </div>
          ${milestoneHtml}
          <div class="duo-split-track">
            <div class="duo-split-seg p1" style="width:${myBarPct}%"></div>
            <div class="duo-split-seg p2" style="width:${partnerBarPct}%"></div>
          </div>
          ${legendHtml}
          ${paceHtml}
          <div class="duo-goal-actions">
            ${canUseGoal ? `<button type="button" class="pocket-btn ${reachedFull ? "primary" : ""}" onclick="event.stopPropagation(); openDuoStartUsageModal('${escapeHtml(g.id)}')">${escapeHtml(tx(reachedFull ? "duo_use_goal_btn" : "use_goal_early_btn"))}</button>` : ""}
            ${quickBtnHtml}
            ${!g.completed ? `<button type="button" class="pocket-btn ${quickBtnHtml || reachedFull ? "" : "primary"}" onclick="event.stopPropagation(); openContributeModal('${escapeHtml(g.id)}')">${escapeHtml(tx("duo_goal_contrib_btn"))}</button>` : ""}
            ${!g.completed ? `<button type="button" class="pocket-btn" ${saved <= 0 ? 'disabled style="opacity:0.45; cursor:not-allowed;"' : ""} onclick="event.stopPropagation(); openDuoWithdrawModal('${escapeHtml(g.id)}')">${escapeHtml(tx("duo_goal_withdraw_btn"))}</button>` : ""}
          </div>
        </div>
      `;
    }).join("");
  }

  const cList = document.getElementById("duoContributionsList");
  if (!state.duoContributions.length) {
    cList.innerHTML = `<div class="empty-state">${t("no_contributions")}</div>`;
  } else {
    const reactChoices = ["👏", "🔥", "❤️"];
    const monthsNames = t("months") || [];
    const groups = [];
    const groupMap = new Map();
    state.duoContributions.slice(0, 24).forEach((c) => {
      const mIdx = typeof c.month === "number" && c.month >= 0 && c.month <= 11 ? c.month : state.selectedMonth;
      const key = String(mIdx);
      if (!groupMap.has(key)) {
        const gObj = { monthIdx: mIdx, label: monthsNames[mIdx] || "", total: 0, items: [] };
        groupMap.set(key, gObj);
        groups.push(gObj);
      }
      const gObj = groupMap.get(key);
      gObj.items.push(c);
      gObj.total += Number(c.amount) || 0;
    });

    cList.innerHTML = groups.map((grp) => {
      const grpTotalSign = grp.total < 0 ? "-" : "+";
      const grpHeader = `
        <div style="display:flex; align-items:center; justify-content:space-between; padding:8px 2px 4px; margin-top:4px; border-bottom:1px solid var(--line); font-size:12px; font-weight:700; color:var(--ink-soft);">
          <span>${escapeHtml(grp.label)}</span>
          <span style="color:${grp.total < 0 ? "var(--red)" : "var(--green)"};">${grpTotalSign}${formatMoney(Math.abs(grp.total))}</span>
        </div>
      `;
      const itemsHtml = grp.items.map(c => {
        const amt = Number(c.amount) || 0;
        const isOut = amt < 0 || c.isWithdraw;
        const authorTag = c.author ? `${escapeHtml(c.author)} · ` : "";
        const reactions = Array.isArray(c.reactions) ? c.reactions : [];
        const reactHtml = `
          <div class="duo-react-bar">
            ${reactChoices.map((em) => `
              <button type="button" class="duo-react-chip ${reactions.includes(em) ? "active" : ""}" onclick="toggleDuoContributionReaction('${escapeHtml(c.id)}', '${em}', event)">${em}</button>
            `).join("")}
          </div>
        `;
        const milestoneKey = c.milestonePct === 100 ? "duo_milestone_100"
          : (c.milestonePct === 75 ? "duo_milestone_75"
            : (c.milestonePct === 50 ? "duo_milestone_50"
              : (c.milestonePct === 25 ? "duo_milestone_25" : "")));
        const milestoneHtml = milestoneKey
          ? `<div class="security-pill info" style="margin-bottom:6px; display:flex; align-items:center; justify-content:space-between; gap:8px;">
               <span>${escapeHtml(tx(milestoneKey))}</span>
               ${c.milestoneTarget > 0 ? `<strong>${formatMoney(c.milestoneTotal || 0)} / ${formatMoney(c.milestoneTarget)}</strong>` : ""}
             </div>`
          : "";
        const routeSub = c.routeLabel ? ` · ${escapeHtml(c.routeLabel)}` : "";
        return `
          ${milestoneHtml}
          <div class="row-item" style="align-items:flex-start;">
            <div class="row-main">
              <div class="row-title">${escapeHtml(c.goalTitle)}</div>
              <div class="row-sub">${authorTag}${escapeHtml(c.dateLabel || "")}${routeSub}</div>
              ${c.note ? `<div class="duo-contrib-note">“${escapeHtml(c.note)}”</div>` : ""}
              ${reactHtml}
            </div>
            <div class="row-right" style="display:flex; align-items:center; gap:8px;">
              <div class="row-amt ${isOut ? "neg" : "pos"}">${isOut ? "-" : "+"}${formatMoney(Math.abs(amt))}</div>
              <button class="btn-outline" onclick="deleteDuoContribution('${escapeHtml(c.id)}', event)">✕</button>
            </div>
          </div>
        `;
      }).join("");
      return `${grpHeader}${itemsHtml}`;
    }).join("");
  }
}

function showInAppBudgetFeedback(mov, undoFn = null) {
  if (!mov || !window.CompiBackground || typeof window.CompiBackground.evaluateMovementFeedback !== "function") return false;
  const periodMovs = (state.movements || []).filter(matchesCurrentPeriod);
  const info = window.CompiBackground.evaluateMovementFeedback(state, periodMovs, mov);
  if (!info) return false;
  showQuickToast(`${info.title} · ${info.body}`, undoFn, undoFn ? tx("undo_btn") : "");
  return true;
}

function getUncategorizedPeriodExpenses() {
  const periodMovs = (state.movements || []).filter(matchesCurrentPeriod);
  return periodMovs.filter(m => m && m.type === "expense" && !m.categoryId && !m.isCardPurchase && !m.isCardPayment && !m.isDebtPayment);
}

function renderUncategorizedReviewBanner() {
  let banner = document.getElementById("uncatReviewBanner");
  const uncat = getUncategorizedPeriodExpenses();
  if (!uncat.length) {
    if (banner) banner.classList.add("hidden");
    return;
  }
  if (!banner) {
    const anchor = document.getElementById("streakCard");
    if (!anchor || !anchor.parentNode) return;
    banner = document.createElement("div");
    banner.id = "uncatReviewBanner";
    banner.className = "security-pill info";
    banner.style.cssText = "display:flex; align-items:center; justify-content:space-between; gap:8px; cursor:pointer;";
    anchor.parentNode.insertBefore(banner, anchor);
  }
  banner.classList.remove("hidden");
  banner.onclick = openUncategorizedReviewModal;
  banner.innerHTML = `
    <span>${escapeHtml(tx("uncat_review_title").replace("{n}", String(uncat.length)))}</span>
    <button type="button" class="btn-outline" style="padding:3px 9px; font-size:11px; flex-shrink:0;" onclick="event.stopPropagation(); openUncategorizedReviewModal()">${escapeHtml(tx("uncat_review_cta"))}</button>
  `;
}

function openUncategorizedReviewModal() {
  const uncat = getUncategorizedPeriodExpenses();
  if (!uncat.length) {
    closeModal();
    return;
  }
  const activeExpenseCats = (state.categories || []).filter(c => isCategoryActiveInSelectedMonth(c) && c.bucket !== "ahorros");
  const rowsHtml = uncat.slice(0, 10).map(m => `
    <div style="padding:10px 0; border-bottom:1px solid var(--line); display:flex; flex-direction:column; gap:6px;">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <strong style="font-size:13px;">${escapeHtml(m.title || t("expenses"))}</strong>
        <span style="font-size:13px; font-weight:700;">${formatMoney(m.amount)}</span>
      </div>
      <div class="chips-wrap" style="margin-top:0;">
        ${activeExpenseCats.map(c => `<button type="button" class="chip" onclick="classifyUncategorizedMovement('${escapeHtml(m.id)}','${escapeHtml(c.id)}')">${escapeHtml(c.name)}</button>`).join("")}
      </div>
    </div>
  `).join("");
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(tx("uncat_review_cta"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">${rowsHtml}</div>
  `);
}

function classifyUncategorizedMovement(movId, catId) {
  const mov = (state.movements || []).find(m => m.id === movId);
  if (!mov || !catId) return;
  mov.categoryId = catId;
  if (mov.title && window.CompiSmartCapture && typeof window.CompiSmartCapture.learnMerchantCategory === "function") {
    state.merchantCategoryMap = window.CompiSmartCapture.learnMerchantCategory(state.merchantCategoryMap, mov.title, catId);
  }
  saveState();
  const remaining = getUncategorizedPeriodExpenses();
  if (remaining.length) openUncategorizedReviewModal();
  else closeModal();
}

function setAnnualTabMode(mode) { annualViewMode = mode; render(); }

function inspectMonthInCoach(monthIdx) {
  state.selectedMonth = Number(monthIdx);
  annualViewMode = "monthly";
  saveState();
}

function daysInMonth(yr, mo) {
  return new Date(yr, mo + 1, 0).getDate();
}

function clampDayToMonth(yr, mo, d) {
  const maxD = daysInMonth(yr, mo);
  return Math.min(maxD, Math.max(1, Number(d) || 1));
}

function formatShortMonthDay(yr, mo, d) {
  const dayNum = clampDayToMonth(yr, mo, d);
  const mIdx = ((mo % 12) + 12) % 12;
  if (state.language === "ja") {
    return `${mIdx + 1}月${dayNum}日`;
  }
  const rawShort = t("months")[mIdx].slice(0, 3);
  const mShort = state.language === "en" ? rawShort : rawShort.toLowerCase();
  return `${dayNum} ${mShort}`;
}

function findActualPayrollDayInWindow(baseDay, targetYear, targetMonth, periodKey) {
  const tol = Math.min(5, Math.max(0, Number(state.paydayWindowDays ?? 5) || 0));
  if (tol === 0) return null;
  const incMovs = state.movements.filter(m =>
    m.type === "income" &&
    !isBonusOrExtraIncomeTitle(m.title) &&
    (m.year || state.year) === targetYear &&
    m.month === targetMonth &&
    m.day
  );
  const periodMovs = incMovs.filter(m => m.period === periodKey);
  const pool = periodMovs.length ? periodMovs : incMovs;
  for (const m of pool) {
    const actualD = Number(m.day);
    if (Math.abs(actualD - baseDay) <= tol) {
      return actualD;
    }
  }
  return null;
}

/* Computes clean cycle range label (e.g., "12 – 26" within same month or "27 dic – 14 ene" across months/years)
   Anchored by actual payroll income within ±5 days when available, otherwise base paydays (default 15 & 30).
   When frequency is monthly, uses monthlyStartDay cleanly. */
function getActiveCycleRangeLabel(yr = state.year, mo = state.selectedMonth, periodKey = state.period) {
  const months = t("months");
  if (state.periodFrequency === "monthly") {
    const startD = clampDayToMonth(yr, mo, state.monthlyStartDay || 1);
    if (startD === 1) {
      return months[mo];
    }
    const nextPair = shiftYearMonth(yr, mo, 1);
    const endD = clampDayToMonth(nextPair.year, nextPair.month, startD - 1);
    return `${formatShortMonthDay(yr, mo, startD)} – ${formatShortMonthDay(nextPair.year, nextPair.month, endD)}`;
  }

  const p1Base = clampDayToMonth(yr, mo, state.payday1 ?? 15);
  const p2Base = clampDayToMonth(yr, mo, state.payday2 ?? 30);
  const p1Actual = findActualPayrollDayInWindow(p1Base, yr, mo, "q1");
  const p2Actual = findActualPayrollDayInWindow(p2Base, yr, mo, "q2");

  const p1Start = p1Actual !== null ? p1Actual : p1Base;
  const p2Start = p2Actual !== null ? p2Actual : p2Base;

  if (periodKey === "q1") {
    const endD = Math.max(1, p2Start - 1);
    const clampedEnd = clampDayToMonth(yr, mo, endD);
    return `${formatShortMonthDay(yr, mo, p1Start)} – ${formatShortMonthDay(yr, mo, clampedEnd)}`;
  } else {
    const nextPair = shiftYearMonth(yr, mo, 1);
    const nextP1Base = clampDayToMonth(nextPair.year, nextPair.month, state.payday1 ?? 15);
    const nextP1Actual = findActualPayrollDayInWindow(nextP1Base, nextPair.year, nextPair.month, "q1");
    const nextP1Start = nextP1Actual !== null ? nextP1Actual : nextP1Base;
    const endD = clampDayToMonth(nextPair.year, nextPair.month, Math.max(1, nextP1Start - 1));
    return `${formatShortMonthDay(yr, mo, p2Start)} – ${formatShortMonthDay(nextPair.year, nextPair.month, endD)}`;
  }
}

function getPayrollRangeLabels(monthMovs) {
  return {
    q1Range: getActiveCycleRangeLabel(state.year, state.selectedMonth, "q1"),
    q2Range: getActiveCycleRangeLabel(state.year, state.selectedMonth, "q2")
  };
}

function renderAnual() {
  const months = t("months");
  syncHeaderDateSelector();

  const isMonthly = annualViewMode === "monthly";
  document.getElementById("modeAnnualBtn").classList.toggle("active", !isMonthly);
  document.getElementById("modeMonthlyBtn").classList.toggle("active", isMonthly);
  document.getElementById("annualChartCard").classList.toggle("hidden", isMonthly);

  document.getElementById("annualHeroLabel").textContent = isMonthly
    ? `${t("incomes")} - ${t("expenses")} · ${months[state.selectedMonth]} ${state.year}`
    : `${t("annual_net_balance")} · ${state.year}`;
  const annualReportBtn = document.getElementById("annualExportReportBtn");
  if (annualReportBtn) {
    annualReportBtn.textContent = `📊 ${tx("reports_export_short")}`;
  }
  const annualWrappedBtn = document.getElementById("annualWrappedBtn");
  if (annualWrappedBtn) {
    annualWrappedBtn.textContent = `✨ ${tx("wrapped_btn")}`;
    annualWrappedBtn.classList.toggle("hidden", !isMonthly);
  }
  renderMonthComparisonStrip(isMonthly);
  document.getElementById("annualBucketsTitle").textContent = isMonthly
    ? `${t("budget_cut")} · ${months[state.selectedMonth]}`
    : t("annual_distribution");

  const yearMovs = state.movements.filter(m => (m.year || state.year) === state.year);
  const scopedMovs = isMonthly ? yearMovs.filter(m => m.month === state.selectedMonth) : yearMovs;

  const cardDebtIds = getCardPurchaseDebtIdsSet();
  const incTotal = scopedMovs.filter(m => m.type === "income").reduce((s, m) => s + m.amount, 0);
  const expTotal = scopedMovs.filter(m => m.type === "expense" && !isExcludedFromExpenses(m, cardDebtIds)).reduce((s, m) => s + m.amount, 0);
  const totalSavings = computeNetSavings(scopedMovs);
  const netVal = incTotal - expTotal;

  document.getElementById("annualNetBalance").textContent = netVal === 0
    ? formatMoney(0)
    : `${netVal > 0 ? "+" : "-"}${formatMoney(Math.abs(netVal))}`;
  document.getElementById("annualIncome").textContent = incTotal > 0 ? `+${formatMoney(incTotal)}` : formatMoney(0);
  document.getElementById("annualExpense").textContent = `${expTotal > 0 ? "-" : ""}${formatMoney(expTotal)}`;
  document.getElementById("annualSavings").textContent = formatMoney(totalSavings);

  // v3.7.0 / v3.8.0: Reactive Capibara Medallón vivo on Reportes (Anual / Mensual) hero card
  try {
    const expRatio = incTotal > 0 ? (expTotal / incTotal) : 0;
    const savRatio = incTotal > 0 ? (totalSavings / incTotal) : 0;
    let annMood = "calm";
    let annLabel = tx("capy_ann_calm");
    if (incTotal === 0 && expTotal === 0 && totalSavings === 0) {
      annMood = "start";
      annLabel = tx("capy_ann_empty").replace("{year}", String(state.year));
    } else if (netVal < 0) {
      annMood = "over";
      annLabel = tx("capy_ann_over");
    } else if (incTotal > 0 && expRatio >= 0.9) {
      annMood = "warn";
      annLabel = tx("capy_ann_warn");
    } else if (incTotal > 0 && savRatio >= 0.2) {
      annMood = "win";
      annLabel = tx("capy_ann_win");
    }
    applyCapyMedallion({
      medalIds: ["capyMedalAnnual"],
      moodIds: ["capyMoodAnnual"],
      toplineId: "capyToplineAnnual",
      glowId: "capyGlowAnnual",
      mood: annMood,
      label: annLabel
    });
  } catch (_) {}

  const monthlyData = months.map((m, idx) => {
    const inc = yearMovs.filter(x => x.month === idx && x.type === "income").reduce((s, x) => s + x.amount, 0);
    const exp = yearMovs.filter(x => x.month === idx && x.type === "expense" && !isExcludedFromExpenses(x, cardDebtIds)).reduce((s, x) => s + x.amount, 0);
    return { idx, label: m.slice(0, 3), full: m, inc, exp };
  });
  const maxVal = Math.max(1, ...monthlyData.map(d => Math.max(d.inc, d.exp)));

  document.getElementById("annualChart").innerHTML = monthlyData.map(d => {
    const hInc = Math.round((d.inc / maxVal) * 80);
    const hExp = Math.round((d.exp / maxVal) * 80);
    const isSel = isMonthly && d.idx === state.selectedMonth;
    return `
      <div class="month-col" onclick="inspectMonthInCoach(${d.idx})" title="${d.full}">
        <div class="bar-pair">
          <div class="b-inc" style="height:${Math.max(2, hInc)}px; ${isSel ? "outline:2px solid var(--ink);" : ""}"></div>
          <div class="b-exp" style="height:${Math.max(2, hExp)}px"></div>
        </div>
        <span class="m-lbl" style="${isSel ? "font-weight:700; color:var(--ink);" : ""}">${d.label}</span>
      </div>
    `;
  }).join("");

  const buckets = [
    { key: "necesidades", label: t("needs"), pct: state.splitNeeds / 100 },
    { key: "deseos", label: t("wants"), pct: state.splitWants / 100 },
    { key: "ahorros", label: t("savings"), pct: state.splitSavings / 100 }
  ];
  const allKnownCatIds = new Set(state.categories.map(c => c.id));
  document.getElementById("annualBucketsGrid").innerHTML = buckets.map(b => {
    const catIds = new Set(state.categories.filter(c => c.bucket === b.key).map(c => c.id));
    const actual = b.key === "ahorros"
      ? totalSavings
      : scopedMovs
          .filter(m => m.type === "expense" && !isExcludedFromExpenses(m, cardDebtIds) && (catIds.has(m.categoryId) || (b.key === "deseos" && (!m.categoryId || !allKnownCatIds.has(m.categoryId)))))
          .reduce((s, m) => s + m.amount, 0);
    const target = Math.round(incTotal * b.pct);
    const ratio = target > 0 ? Math.min(100, Math.round((actual / target) * 100)) : 0;
    return `
      <div class="bucket-card" onclick="switchTab('presupuesto'); setBudgetBucket('${b.key}');">
        <div class="bucket-title">${b.label}</div>
        <div class="bucket-spent">${formatMoney(target > 0 ? target : actual)}</div>
        <div class="bucket-left">${target > 0 ? `${t("executed")}: ${formatMoney(actual)}` : t("no_cap")}</div>
        <div class="bar-track"><div class="bar-fill ${b.key === "ahorros" ? "ok" : ""}" style="width:${ratio}%"></div></div>
      </div>
    `;
  }).join("");

  let periodsList = [];
  if (!isMonthly) {
    // Annual view: always show active months of the year so user sees coherent yearly breakdown
    const activeMonths = monthlyData.filter(d => d.inc > 0 || d.exp > 0 || d.idx === state.selectedMonth);
    periodsList = (activeMonths.length ? activeMonths : [monthlyData[state.selectedMonth]]).map(d => ({
      title: `${d.full} ${state.year}`,
      inc: d.inc,
      exp: d.exp,
      monthIdx: d.idx
    }));
  } else if (state.periodFrequency === "monthly") {
    const curMInc = scopedMovs.filter(m => m.type === "income").reduce((s, m) => s + m.amount, 0);
    const curMExp = scopedMovs.filter(m => m.type === "expense").reduce((s, m) => s + m.amount, 0);
    const prevIdx = state.selectedMonth - 1;
    periodsList.push({
      title: `${months[state.selectedMonth]} ${state.year}`,
      inc: curMInc,
      exp: curMExp,
      monthIdx: state.selectedMonth
    });
    if (prevIdx >= 0) {
      const prevMMovs = yearMovs.filter(m => m.month === prevIdx);
      periodsList.push({
        title: `${months[prevIdx]} ${state.year}`,
        inc: prevMMovs.filter(m => m.type === "income").reduce((s, m) => s + m.amount, 0),
        exp: prevMMovs.filter(m => m.type === "expense").reduce((s, m) => s + m.amount, 0),
        monthIdx: prevIdx
      });
    }
  } else {
    const ranges = getPayrollRangeLabels(scopedMovs);
    const q1Movs = scopedMovs.filter(m => m.period === "q1");
    const q2Movs = scopedMovs.filter(m => m.period === "q2");

    periodsList = [
      {
        title: ranges.q1Range,
        inc: q1Movs.filter(m => m.type === "income").reduce((s, m) => s + m.amount, 0),
        exp: q1Movs.filter(m => m.type === "expense").reduce((s, m) => s + m.amount, 0),
        monthIdx: null
      },
      {
        title: ranges.q2Range,
        inc: q2Movs.filter(m => m.type === "income").reduce((s, m) => s + m.amount, 0),
        exp: q2Movs.filter(m => m.type === "expense").reduce((s, m) => s + m.amount, 0),
        monthIdx: null
      }
    ];
  }

  document.getElementById("annualSemesters").innerHTML = periodsList.map(p => {
    const net = p.inc - p.exp;
    const cls = net > 0 ? "pos" : (net < 0 ? "neg" : "");
    const clickAttr = p.monthIdx !== null ? `style="cursor:pointer;" onclick="inspectMonthInCoach(${p.monthIdx})"` : "";
    return `
      <div class="period-clean-row" ${clickAttr}>
        <div class="row-main"><div class="row-title">${p.title}</div><div class="row-sub">${t("incomes")}: ${p.inc > 0 ? "+" : ""}${formatMoney(p.inc)} · ${t("expenses")}: ${p.exp > 0 ? "-" : ""}${formatMoney(p.exp)}</div></div>
        <div class="row-right"><div class="period-net-val ${cls}">${net > 0 ? "+" : (net < 0 ? "-" : "")}${formatMoney(Math.abs(net))}</div></div>
      </div>
    `;
  }).join("");

  renderAntExpensesCard();

  const expenseMovs = scopedMovs.filter(m => m.type === "expense");
  const byConcept = {};
  expenseMovs.forEach(m => {
    const catObj = state.categories.find(c => c.id === m.categoryId);
    const key = catObj ? catObj.name : m.title;
    byConcept[key] = (byConcept[key] || 0) + m.amount;
  });
  const rankedDrains = Object.entries(byConcept).sort((a, b) => b[1] - a[1]);
  const topDrain = rankedDrains[0];
  const savingsRate = incTotal > 0 ? Math.round((totalSavings / incTotal) * 100) : 0;
  const targetSavRate = state.splitSavings || 20;

  const emptyMsg = state.periodFrequency === "monthly" ? t("no_movements_month") : t("no_movements");
  const drainText = topDrain
    ? `${topDrain[0]}: ${formatMoney(topDrain[1])} (${expTotal > 0 ? Math.round((topDrain[1] / expTotal) * 100) : 0}%).`
    : emptyMsg;

  let savingsText = `${savingsRate}% / ${targetSavRate}%`;
  let savingsCls = savingsRate >= targetSavRate && incTotal > 0 ? "good" : (incTotal > 0 ? "alert" : "");

  const nextCutText = netVal < 0
    ? `-${formatMoney(Math.abs(netVal))}`
    : (topDrain ? `${topDrain[0]} (-10%: ${formatMoney(Math.round(topDrain[1] * 0.1))})` : `${targetSavRate}% ${t("savings")}`);

  const impulseCount = scopedMovs.filter(m => m.type === "expense" && m.desireMood === "impulse").length;
  const impulseNote = impulseCount > 0
    ? t("impulse_note_alert").replace("{n}", String(impulseCount))
    : t("impulse_note_calm");

  document.getElementById("financialCoachBox").innerHTML = `
    <div class="coach-item ${topDrain ? "alert" : ""}"><strong>${t("coach_top_leak")}</strong><span>${drainText}${impulseNote}</span></div>
    <div class="coach-item ${savingsCls}"><strong>${t("coach_savings_health")}</strong><span>${savingsText} · ${t("savings_health_tip")}</span></div>
    <div class="coach-item"><strong>${state.periodFrequency === "monthly" ? t("coach_next_month") : t("coach_next_cut")}</strong><span>${nextCutText}</span></div>
  `;

  renderMonthlyCalendar(yearMovs.filter(m => m.month === state.selectedMonth), isMonthly);
  renderAnnualDonuts(scopedMovs, expTotal, totalSavings);

  const totalDebtPaid = state.debts.filter(d => d.debtType !== "lent").reduce((s, d) => s + (d.paidHistory || []).reduce((a, b) => a + b.amount, 0), 0);
  document.getElementById("annualDebtsSub").textContent = formatMoney(totalDebtPaid);

  const duoSavingsAll = Math.max(0, state.duoGoals.reduce((s, g) => s + computeDuoGoalEffectiveBalance(g), 0));
  const completedGoals = state.duoGoals.filter(g => g.completed || (state.duoContributions.filter(c => c.goalId === g.id).reduce((s, c) => s + c.amount, 0) >= g.target && g.target > 0)).length;
  document.getElementById("annualDuoSub").textContent = `${formatMoney(duoSavingsAll)} · ${completedGoals} ${t("completed")}`;
}

function buildConicGradient(segments) {
  const total = segments.reduce((s, seg) => s + Math.max(0, seg.val), 0);
  if (total <= 0) return "conic-gradient(var(--surface-muted) 0deg 360deg)";
  let curDeg = 0;
  const parts = segments.map(seg => {
    const v = Math.max(0, seg.val);
    const span = (v / total) * 360;
    const start = curDeg.toFixed(1);
    curDeg += span;
    const end = curDeg.toFixed(1);
    return `${seg.color} ${start}deg ${end}deg`;
  });
  return `conic-gradient(${parts.join(", ")})`;
}

let selectedCalendarDay = new Date().getDate();

function selectInlineCalendarDay(dayNum) {
  selectedCalendarDay = Number(dayNum) || 1;
  renderMonthlyCalendar(null, annualViewMode === "monthly");
}

function openRealMovementOnDay(dayNum) {
  const d = Math.min(31, Math.max(1, Number(dayNum) || new Date().getDate()));
  openMovementModal("expense", null, { title: "", amount: "" });
  const dayInp = document.getElementById("movDay");
  if (dayInp) dayInp.value = String(d);
}

function buildUnifiedCalendarHtml(cal, selectedDay, selectFnName) {
  const now = new Date();
  const isCurrentMonth = now.getFullYear() === cal.year && now.getMonth() === cal.month;
  const todayNum = isCurrentMonth ? now.getDate() : 0;
  const safeDay = Math.min(cal.daysInMonth, Math.max(1, Number(selectedDay) || todayNum || 1));
  const monthName = (t("months") && t("months")[cal.month]) ? t("months")[cal.month] : "";
  const weekdays = (t("weekdays") && t("weekdays").length === 7) ? t("weekdays") : ["L", "M", "M", "J", "V", "S", "D"];

  let heavyHtml = "";
  if (cal.heavyCluster) {
    const hc = cal.heavyCluster;
    const msg = tx("cal_heavy_banner")
      .replace("{d1}", String(hc.startDay))
      .replace("{d2}", String(hc.endDay))
      .replace("{n}", String(hc.count))
      .replace("{total}", formatMoney(hc.total));
    const gapMsg = hc.exceedsBalance && hc.shortfall > 0
      ? `<div style="margin-top:4px; font-weight:700;">${escapeHtml(tx("cal_heavy_shortfall").replace("{gap}", formatMoney(hc.shortfall)))}</div>`
      : "";
    heavyHtml = `<div class="cal-heavy-alert ${hc.exceedsBalance ? "danger" : ""}">⚠️ ${escapeHtml(msg)}${gapMsg}</div>`;
  }

  const emptyPrefix = Array.from({ length: cal.firstWeekdayMon0 }, () => `<div class="cal-day-cell empty"></div>`).join("");
  const dayCells = cal.days.map((d) => {
    const isSel = d.day === safeDay;
    const isToday = d.day === todayNum;
    const dots = [];
    if (d.hasPayday) dots.push(`<span class="cal-dot pay"></span>`);
    if (d.hasBill) dots.push(`<span class="cal-dot bill"></span>`);
    if (d.hasDebt) dots.push(`<span class="cal-dot debt"></span>`);
    if (d.hasLogged) dots.push(`<span class="cal-dot mov"></span>`);
    return `
      <button type="button" class="cal-day-cell ${isSel ? "selected" : ""} ${isToday ? "today" : ""}" onclick="${selectFnName}(${d.day})">
        <span>${d.day}</span>
        <span class="cal-dots-row">${dots.join("")}</span>
      </button>
    `;
  }).join("");

  const selObj = cal.days[safeDay - 1];
  const dayEventsHtml = selObj && selObj.events.length
    ? selObj.events.map((ev) => {
      if (ev.kind === "payday") {
        return `<div class="row-sub" style="color:var(--green); font-weight:700;">💰 ${escapeHtml(tx(ev.titleKey))}</div>`;
      }
      if (ev.kind === "fixed") {
        const payAction = !ev.paid
          ? `<button type="button" class="bill-pay-btn" style="padding:3px 9px; font-size:10.5px;" onclick="openQuickPayBillModal({kind:'fixed', catId:'${escapeHtml(ev.catId)}', categoryId:'${escapeHtml(ev.catId)}', name:${escapeHtml(JSON.stringify(ev.title))}, amount:${ev.amount}, bucket:'necesidades'})">✓ ${escapeHtml(tx("bills_pay_btn"))}</button>`
          : `<span class="bill-due-badge soon">${escapeHtml(tx("cal_paid_badge"))}</span>`;
        return `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <span style="font-size:12.5px; color:var(--ink);">📌 ${escapeHtml(ev.title)} · <strong>${formatMoney(ev.amount)}</strong></span>
            ${payAction}
          </div>
        `;
      }
      if (ev.kind === "debt_due") {
        return `<div style="font-size:12.5px; color:#FB7185;">💳 ${escapeHtml(ev.title)} (${escapeHtml(tx("cal_debt_due"))}) · <strong>${formatMoney(ev.amount)}</strong></div>`;
      }
      if (ev.kind === "debt_cut") {
        return `<div style="font-size:12px; color:var(--amber);">✂️ ${escapeHtml(ev.title)} (${escapeHtml(tx("cal_debt_cut"))})</div>`;
      }
      const pfx = ev.movType === "income" ? "+" : (ev.movType === "transfer" ? "⇄ " : (ev.movType === "saving" ? "" : "-"));
      const amtCls = ev.movType === "income" ? "pos" : (ev.movType === "saving" ? "sav" : (ev.movType === "transfer" ? "xfer" : ""));
      const clickAttr = ev.movId ? `onclick="openMovementModal('${escapeHtml(ev.movType)}', '${escapeHtml(ev.movId)}')" style="cursor:pointer;"` : "";
      return `
        <div class="row-item" ${clickAttr} style="padding:6px 2px; border-bottom:1px solid var(--line-soft);">
          <div class="row-main"><div class="row-title" style="font-size:12.5px;">${escapeHtml(ev.title)}${ev.tag ? ` <span class="mov-tag-pill">#${escapeHtml(ev.tag)}</span>` : ""}</div></div>
          <div class="row-right"><div class="row-amt ${amtCls}" style="font-size:12.5px;">${pfx}${formatMoney(ev.amount)}</div></div>
        </div>
      `;
    }).join("")
    : `<div class="row-sub">${escapeHtml(tx("cal_day_empty"))}</div>`;

  return `
    ${heavyHtml}
    <div class="cal-weekdays-grid">
      ${weekdays.map((w) => `<div class="cal-weekday-lbl">${escapeHtml(w)}</div>`).join("")}
    </div>
    <div class="cal-days-grid">
      ${emptyPrefix}${dayCells}
    </div>
    <div class="cal-legend">
      <span><i class="cal-dot pay"></i>${escapeHtml(tx("cal_legend_pay"))}</span>
      <span><i class="cal-dot bill"></i>${escapeHtml(tx("cal_legend_bill"))}</span>
      <span><i class="cal-dot debt"></i>${escapeHtml(tx("cal_legend_debt"))}</span>
      <span><i class="cal-dot mov"></i>${escapeHtml(tx("cal_legend_mov"))}</span>
    </div>
    <div class="cal-day-detail">
      <div class="cal-day-detail-head">
        <span style="font-size:12.5px; font-weight:800; color:var(--ink);">${escapeHtml(tx("bills_day_n").replace("{n}", String(safeDay)))} · ${escapeHtml(monthName)}</span>
        <button type="button" class="btn-outline" style="padding:4px 10px; font-size:11px;" onclick="openRealMovementOnDay(${safeDay})">${t("cal_add_here")}</button>
      </div>
      ${dayEventsHtml}
    </div>
  `;
}

function renderMonthlyCalendar(_monthMovs, isMonthlyMode) {
  const card = document.getElementById("monthlyCalendarCard");
  if (!card) return;
  if (!isMonthlyMode || !window.CompiPlanningV31 || typeof window.CompiPlanningV31.buildFinancialCalendar !== "function") {
    card.classList.add("hidden");
    return;
  }
  card.classList.remove("hidden");

  const cal = window.CompiPlanningV31.buildFinancialCalendar(state, state.year, state.selectedMonth);
  const safeDay = Math.min(cal.daysInMonth, Math.max(1, Number(selectedCalendarDay) || new Date().getDate()));
  const monthName = (t("months") && t("months")[cal.month]) ? t("months")[cal.month] : "";

  card.innerHTML = `
    <div class="sec-head" style="margin-bottom:8px;">
      <span class="sec-title">📅 ${escapeHtml(tx("cal_title"))} · ${escapeHtml(monthName)}</span>
      <span class="sec-meta">${state.year}</span>
    </div>
    <div class="field-group" style="gap:10px;">
      ${buildUnifiedCalendarHtml(cal, safeDay, "selectInlineCalendarDay")}
    </div>
  `;
}

function renderAnnualDonuts(scopedMovs, expTotal, totalSavings) {
  const container = document.getElementById("annualDonutsSection");
  if (!container) return;

  const palette = ["#7C3AED", "#EC4899", "#F59E0B", "#10B981", "#3B82F6"];
  const expItems = scopedMovs.filter(m => m.type === "expense");
  const byGroup = {};
  expItems.forEach(m => {
    const cat = state.categories.find(c => c.id === m.categoryId);
    const key = cat ? cat.name : m.title;
    byGroup[key] = (byGroup[key] || 0) + m.amount;
  });
  const topSpend = Object.entries(byGroup).sort((a, b) => b[1] - a[1]).slice(0, 4);
  const spendSegments = topSpend.length
    ? topSpend.map(([label, val], idx) => ({ label, val, color: palette[idx % palette.length] }))
    : [{ label: "—", val: 1, color: "#64748B" }];

  const savItems = scopedMovs.filter(m => m.type === "saving");
  const duoSavAmt = savItems.filter(m => m.duoGoalId).reduce((s, m) => s + m.amount, 0);
  const personalSavAmt = Math.max(0, totalSavings - duoSavAmt);
  const savSegments = totalSavings > 0
    ? [
        { label: t("savings"), val: personalSavAmt, color: "#10B981" },
        { label: t("shared_goals"), val: duoSavAmt, color: "#7C3AED" }
      ].filter(s => s.val > 0)
    : [{ label: "—", val: 1, color: "#64748B" }];

  const renderLegend = (segs, totalRef) => segs.map(s => {
    const pct = totalRef > 0 ? Math.round((s.val / totalRef) * 100) : 0;
    return `
      <div class="donut-legend-row">
        <span style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;"><span class="donut-swatch" style="background:${s.color};"></span>${s.label}</span>
        <strong>${totalRef > 0 ? `${pct}%` : "0%"}</strong>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="donut-card">
      <div class="donut-title">${t("donut_spend")}</div>
      <div class="donut-ring" style="background:${buildConicGradient(spendSegments)};">
        <div class="donut-hole">
          <strong>${formatMoney(expTotal)}</strong>
          <span>${t("expenses")}</span>
        </div>
      </div>
      <div class="donut-legend">${renderLegend(spendSegments, expTotal)}</div>
    </div>

    <div class="donut-card">
      <div class="donut-title">${t("donut_savings")}</div>
      <div class="donut-ring" style="background:${buildConicGradient(savSegments)};">
        <div class="donut-hole">
          <strong>${formatMoney(totalSavings)}</strong>
          <span>${t("savings")}</span>
        </div>
      </div>
      <div class="donut-legend">${renderLegend(savSegments, totalSavings)}</div>
    </div>
  `;
}


/* First-Launch & On-Demand Welcome Tutorial Engine */
const WELCOME_SLIDES = {
  es: [
    {
      icon: "💰",
      title: "Bienvenido a Compi!",
      subtitle: "Lleva el control de tu dinero en segundos.",
      cards: [
        { ico: "⚡", text: "Anota gastos por texto, voz, foto o con las notificaciones de tus bancos" },
        { ico: "👁", text: "Oculta tus saldos con un toque cuando estés acompañado" },
        { ico: "🗓", text: "Organiza tu plata por quincena o por mes" }
      ]
    },
    {
      icon: "📈",
      title: "Presupuesto y ahorros claros",
      subtitle: "Dale un propósito a cada peso que entra.",
      cards: [
        { ico: "💵", text: "Revisa tu Saldo libre para saber cuánto puedes gastar hoy" },
        { ico: "🎯", text: "Separa tus ahorros aparte de tu dinero del día a día" },
        { ico: "🔄", text: "Marca tus pagos fijos como pagados en un toque" }
      ]
    },
    {
      icon: "🏆",
      title: "Hábitos que sí se mantienen",
      subtitle: "Avanza a tu ritmo y sin presión.",
      cards: [
        { ico: "🔥", text: "Mantén tu racha diaria con escudos de respaldo" },
        { ico: "☕", text: "Cumple retos para ahorrar y frenar gastos pequeños" },
        { ico: "📱", text: "Usa el widget en tu inicio para ver tu saldo y anotar al instante" }
      ]
    },
    {
      icon: "💳",
      title: "Tarjetas, préstamos y cuentas divididas",
      subtitle: "Nada de deudas olvidadas ni cuentas enredadas.",
      cards: [
        { ico: "📅", text: "Controla tus tarjetas con fecha de corte y pago" },
        { ico: "🤝", text: "Lleva claro lo que debes y lo que te deben" },
        { ico: "🧾", text: "Divide salidas con amigos sin descuadrar tu saldo" }
      ]
    },
    {
      icon: "💞",
      title: "Dúo: finanzas en pareja",
      subtitle: "Compartan sus planes manteniendo cada uno su espacio.",
      cards: [
        { ico: "🛒", text: "Lista de mercado compartida siempre al día" },
        { ico: "🌟", text: "Metas juntos que avanzan al instante con cada aporte" },
        { ico: "🔗", text: "Conéctense en segundos con un código único" }
      ]
    },
    {
      icon: "🛡️",
      title: "Tus datos son tuyos",
      subtitle: "Control total de tu cuenta donde vayas.",
      cards: [
        { ico: "👤", text: "Guarda tu copia en la nube con Google o correo" },
        { ico: "🔒", text: "Bloquea la app con huella o PIN" },
        { ico: "🌐", text: "Disponible en varios idiomas y monedas" }
      ]
    }
  ],
  en: [
    {
      icon: "💰",
      title: "Welcome to Compi!",
      subtitle: "Stay on top of your money in seconds.",
      cards: [
        { ico: "⚡", text: "Log expenses by text, voice, photo, or with your bank notifications" },
        { ico: "👁", text: "Hide your balances in one tap whenever someone is nearby" },
        { ico: "🗓", text: "Organize your money biweekly or monthly" }
      ]
    },
    {
      icon: "📈",
      title: "Clear budgets & savings",
      subtitle: "Give every incoming dollar a clear purpose.",
      cards: [
        { ico: "💵", text: "Check your Free Balance to know what you can spend today" },
        { ico: "🎯", text: "Keep your savings separate from your everyday spending money" },
        { ico: "🔄", text: "Mark fixed bills as paid in a single tap" }
      ]
    },
    {
      icon: "🏆",
      title: "Habits that actually stick",
      subtitle: "Move forward at your own pace, without pressure.",
      cards: [
        { ico: "🔥", text: "Keep your daily streak going with backup shields" },
        { ico: "☕", text: "Complete challenges to save more and curb small impulse buys" },
        { ico: "📱", text: "Use the home screen widget to check your balance and log instantly" }
      ]
    },
    {
      icon: "💳",
      title: "Cards, loans & split bills",
      subtitle: "No forgotten due dates or messy group tabs.",
      cards: [
        { ico: "📅", text: "Track your cards with cutoff and payment dates" },
        { ico: "🤝", text: "Keep track of what you owe and what friends owe you" },
        { ico: "🧾", text: "Split outings with friends without throwing off your balance" }
      ]
    },
    {
      icon: "💞",
      title: "Duo: shared finances",
      subtitle: "Plan together while each keeping your own space.",
      cards: [
        { ico: "🛒", text: "Shared grocery list always up to date" },
        { ico: "🌟", text: "Shared goals that update live with every contribution" },
        { ico: "🔗", text: "Connect in seconds with a single room code" }
      ]
    },
    {
      icon: "🛡️",
      title: "Your data belongs to you",
      subtitle: "Full control of your account wherever you go.",
      cards: [
        { ico: "👤", text: "Keep a cloud backup with Google or email" },
        { ico: "🔒", text: "Lock the app with fingerprint or PIN" },
        { ico: "🌐", text: "Available in multiple languages and currencies" }
      ]
    }
  ],
  pt: [
    {
      icon: "💰",
      title: "Bem-vindo ao Compi!",
      subtitle: "Controle seu dinheiro em segundos.",
      cards: [
        { ico: "⚡", text: "Anote gastos por texto, voz, foto ou com as notificações dos seus bancos" },
        { ico: "👁", text: "Oculte seus saldos com um toque quando estiver acompanhado" },
        { ico: "🗓", text: "Organize seu dinheiro por quinzena ou por mês" }
      ]
    },
    {
      icon: "📈",
      title: "Orçamento e poupança claros",
      subtitle: "Dê um propósito para cada real que entra.",
      cards: [
        { ico: "💵", text: "Veja seu Saldo livre para saber quanto pode gastar hoje" },
        { ico: "🎯", text: "Separe sua poupança do dinheiro do dia a dia" },
        { ico: "🔄", text: "Marque contas fixas como pagas com um toque" }
      ]
    },
    {
      icon: "🏆",
      title: "Hábitos que realmente ficam",
      subtitle: "Avance no seu ritmo e sem pressão.",
      cards: [
        { ico: "🔥", text: "Mantenha sua sequência diária com escudos de apoio" },
        { ico: "☕", text: "Cumpra desafios para poupar e frear pequenos gastos" },
        { ico: "📱", text: "Use o widget na tela inicial para ver seu saldo e anotar na hora" }
      ]
    },
    {
      icon: "💳",
      title: "Cartões, empréstimos e contas divididas",
      subtitle: "Nada de dívidas esquecidas nem contas emboladas.",
      cards: [
        { ico: "📅", text: "Controle seus cartões com data de fechamento e pagamento" },
        { ico: "🤝", text: "Saiba exatamente o que deve e o que te devem" },
        { ico: "🧾", text: "Divida saídas com amigos sem bagunçar seu saldo" }
      ]
    },
    {
      icon: "💞",
      title: "Duo: finanças a dois",
      subtitle: "Compartilhem planos mantendo cada um o seu espaço.",
      cards: [
        { ico: "🛒", text: "Lista de mercado compartilhada sempre em dia" },
        { ico: "🌟", text: "Metas juntos que avançam na hora a cada aporte" },
        { ico: "🔗", text: "Conectem-se em segundos com um código único" }
      ]
    },
    {
      icon: "🛡️",
      title: "Seus dados são seus",
      subtitle: "Controle total da sua conta onde estiver.",
      cards: [
        { ico: "👤", text: "Guarde sua cópia na nuvem com Google ou e-mail" },
        { ico: "🔒", text: "Bloqueie o app com digital ou PIN" },
        { ico: "🌐", text: "Disponível em vários idiomas e moedas" }
      ]
    }
  ],
  ja: [
    {
      icon: "💰",
      title: "Compi!へようこそ",
      subtitle: "数秒でお金の流れをすっきり管理。",
      cards: [
        { ico: "⚡", text: "テキスト・音声・写真や銀行の通知から支出をかんたん記録" },
        { ico: "👁", text: "人前でもワンタップで残高を隠せます" },
        { ico: "🗓", text: "隔週または月次のサイクルでお金を整理" }
      ]
    },
    {
      icon: "📈",
      title: "予算と貯蓄をクリアに",
      subtitle: "入るお金すべてに明確な目的を。",
      cards: [
        { ico: "💵", text: "今日使える余裕残高をひと目で確認" },
        { ico: "🎯", text: "貯蓄を普段使いのお金と分けて管理" },
        { ico: "🔄", text: "固定費をワンタップで支払済みにチェック" }
      ]
    },
    {
      icon: "🏆",
      title: "無理なく続くお金の習慣",
      subtitle: "自分のペースで着実にステップアップ。",
      cards: [
        { ico: "🔥", text: "シールド付きで毎日の連続記録をキープ" },
        { ico: "☕", text: "貯蓄や小さな無駄遣いを減らすチャレンジを達成" },
        { ico: "📱", text: "ホーム画面ウィジェットで残高確認と即記録" }
      ]
    },
    {
      icon: "💳",
      title: "カード・貸し借り・割り勘",
      subtitle: "支払日の忘れや割り勘のズレを防ぎます。",
      cards: [
        { ico: "📅", text: "カードの締め日と支払日をすっきり管理" },
        { ico: "🤝", text: "貸しているお金・借りているお金を明確に" },
        { ico: "🧾", text: "残高を崩さずに友達との会計を割り勘" }
      ]
    },
    {
      icon: "💞",
      title: "デュオ：パートナーと共有",
      subtitle: "お互いのプライバシーを保ちながら一緒に計画。",
      cards: [
        { ico: "🛒", text: "いつでも最新の共有買い物リスト" },
        { ico: "🌟", text: "積立のたびにリアルタイムで進む共有目標" },
        { ico: "🔗", text: "専用コードで数秒でかんたん接続" }
      ]
    },
    {
      icon: "🛡️",
      title: "あなたのデータはあなたのもの",
      subtitle: "どこにいても自分のアカウントを完全に管理。",
      cards: [
        { ico: "👤", text: "Googleやメールでクラウドに安全に保存" },
        { ico: "🔒", text: "指紋やPINでアプリをしっかりロック" },
        { ico: "🌐", text: "複数の言語と通貨に対応" }
      ]
    }
  ]
};

let currentTutorialSlide = 0;

function openWelcomeTutorial(slideIdx = 0) {
  const slides = WELCOME_SLIDES[state.language] || WELCOME_SLIDES.es;
  currentTutorialSlide = Math.max(0, Math.min(slides.length - 1, slideIdx));
  const s = slides[currentTutorialSlide];
  const isLast = currentTutorialSlide === slides.length - 1;
  const skipLbl = state.language === "en" ? "Skip" : (state.language === "pt" ? "Pular" : (state.language === "ja" ? "スキップ" : "Omitir"));
  const nextLbl = state.language === "en" ? "Next" : (state.language === "pt" ? "Seguinte" : (state.language === "ja" ? "次へ" : "Siguiente"));
  const startLbl = state.language === "en" ? "Get started" : (state.language === "pt" ? "Começar" : (state.language === "ja" ? "はじめる" : "Empezar"));
  const googleLbl = state.language === "en" ? "Continue with Google" : (state.language === "pt" ? "Continuar com o Google" : (state.language === "ja" ? "Googleで続ける" : "Continuar con Google"));
  const authLbl = t("email_create_btn");

  const dotsHtml = slides.map((_, idx) =>
    `<button type="button" class="wt-dot ${idx === currentTutorialSlide ? "active" : ""}" onclick="openWelcomeTutorial(${idx})"></button>`
  ).join("");

  const cardsHtml = s.cards.map(c => `
    <div class="wt-feature-card">
      <span class="wt-feature-ico">${c.ico}</span>
      <span class="wt-feature-text">${c.text}</span>
    </div>
  `).join("");

  const heroIcon = currentTutorialSlide === 0 ? "💰" : s.icon;
  const overlay = document.getElementById("welcomeTutorialOverlay");
  if (!overlay) return;
  overlay.innerHTML = `
    <div class="wt-top-bar">
      ${!isLast ? `<button type="button" class="wt-skip-btn" onclick="completeWelcomeTutorial(false, false, false)">${skipLbl}</button>` : ""}
    </div>
    <div class="wt-center">
      <div class="wt-hero-icon">${heroIcon}</div>
      <div class="wt-title">${s.title}</div>
      <div class="wt-subtitle">${s.subtitle}</div>
      <div class="wt-cards-list">${cardsHtml}</div>
    </div>
    <div class="wt-bottom">
      <div class="wt-dots">${dotsHtml}</div>
      ${isLast ? `
        <button type="button" class="wt-google-btn" onclick="startGoogleFromTutorial()">${UI_SVG.googleG}<span>${googleLbl}</span></button>
        <button type="button" class="wt-primary-btn" onclick="completeWelcomeTutorial(false, false, true)">${startLbl}</button>
        <button type="button" class="wt-secondary-btn" onclick="completeWelcomeTutorial(true, false, false)">${authLbl}</button>
      ` : `
        <button type="button" class="wt-primary-btn" onclick="openWelcomeTutorial(${currentTutorialSlide + 1})">→ ${nextLbl}</button>
      `}
    </div>
  `;
  overlay.classList.remove("hidden");
}

let pendingPostTutorialPermissions = false;
let pendingGoogleWelcomePopup = false;
let pendingBankNotifPromptAfterSystemPerm = false;

window.__compiOnPostNotifResult = function () {
  if (!pendingBankNotifPromptAfterSystemPerm) return;
  pendingBankNotifPromptAfterSystemPerm = false;
  maybePromptBankNotifPermissionAfterOnboarding();
};

function scheduleSequentialOnboardingPermissions() {
  const isNative = Boolean(window.CompiBackground && typeof window.CompiBackground.isNativeAndroid === "function" && window.CompiBackground.isNativeAndroid());
  const alreadyGranted = Boolean(window.CompiNative && typeof window.CompiNative.isNotificationListenerEnabled === "function" && window.CompiNative.isNotificationListenerEnabled());
  if (isNative && !alreadyGranted) {
    pendingBankNotifPromptAfterSystemPerm = true;
  }
  requestPostTutorialPermissions();
}

function openWelcomeNameModal() {
  const curName = (state.userName && state.userName !== "Compi") ? state.userName : "";
  showModalHtml(`
    <div style="text-align:center; padding:8px 4px 4px; animation: popInSmooth 0.28s cubic-bezier(0.16,1,0.3,1);">
      <div style="font-size:38px; line-height:1.1; margin-bottom:10px;">✨</div>
      <div style="font-size:17px; font-weight:800; color:var(--ink); margin-bottom:4px;">${escapeHtml(tx("welcome_health_msg"))}</div>
      <div class="row-sub" style="margin-bottom:14px;">${escapeHtml(tx("welcome_ask_name"))}</div>
      <input id="welcomeNameInput" class="input" type="text" style="text-align:center; margin-bottom:12px;" placeholder="${escapeHtml(tx("your_name_ph"))}" value="${escapeHtml(curName)}" onkeydown="if(event.key==='Enter') confirmWelcomeNameModal()" />
      <button type="button" class="btn-dark" style="width:100%;" onclick="confirmWelcomeNameModal()">${escapeHtml(tx("welcome_continue_btn"))} →</button>
    </div>
  `);
  setTimeout(() => {
    const inp = document.getElementById("welcomeNameInput");
    if (inp) inp.focus();
  }, 120);
}

function confirmWelcomeNameModal() {
  const inp = document.getElementById("welcomeNameInput");
  const val = inp ? inp.value.trim() : "";
  if (val) state.userName = val;
  closeModal();
  saveState();
  if (!state.initialSetupDone) {
    openInitialSetupModal();
  } else {
    scheduleSequentialOnboardingPermissions();
  }
}

let _setupFreqDraft = "biweekly";

function openInitialSetupModal() {
  _setupFreqDraft = state.periodFrequency === "monthly" ? "monthly" : "biweekly";
  const curCode = state.currency || "COP";
  const curOpts = Object.values(CURRENCIES).map((c) =>
    `<option value="${escapeHtml(c.code)}" ${c.code === curCode ? "selected" : ""}>${escapeHtml(c.label)}</option>`
  ).join("");
  const d1 = Number(state.payday1) || 15;
  const d2 = Number(state.payday2) || 30;
  const isBi = _setupFreqDraft === "biweekly";
  const spN = Number(state.splitNeeds) || 50;
  const spW = Number(state.splitWants) || 30;
  const spS = Number(state.splitSavings) || 20;

  showModalHtml(`
    <div style="display:flex; flex-direction:column; gap:12px; animation: popInSmooth 0.25s cubic-bezier(0.16,1,0.3,1);">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <div style="width:36px; height:36px; border-radius:999px; background:rgba(59,130,246,0.14); display:flex; align-items:center; justify-content:center; font-size:18px;">🧭</div>
          <div>
            <div style="font-size:11px; color:var(--ink-soft); font-weight:600;">${escapeHtml(tx("setup_step_tag"))}</div>
            <div style="font-size:16px; font-weight:800; color:var(--ink); line-height:1.2;">${escapeHtml(tx("setup_title"))}</div>
          </div>
        </div>
        <button type="button" class="btn-outline" style="padding:5px 10px; font-size:12px;" onclick="skipInitialSetupModal()">${escapeHtml(tx("setup_skip_btn"))}</button>
      </div>

      <div class="row-sub" style="font-size:12px; line-height:1.4;">${escapeHtml(tx("setup_desc"))}</div>

      <div style="display:flex; flex-direction:column; gap:6px;">
        <label class="row-sub" style="font-weight:700;">${escapeHtml(tx("setup_cur_lbl"))}</label>
        <select id="setupCurrencySelect" class="select">${curOpts}</select>
      </div>

      <div style="display:flex; flex-direction:column; gap:6px;">
        <label class="row-sub" style="font-weight:700;">${escapeHtml(tx("setup_freq_lbl"))}</label>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
          <button type="button" id="setupFreqBi" onclick="selectSetupFreq('biweekly')" style="text-align:left; padding:10px 12px; border-radius:14px; border:1.5px solid ${isBi ? "var(--accent)" : "var(--line)"}; background:${isBi ? "rgba(59,130,246,0.12)" : "var(--surface-2)"}; cursor:pointer;">
            <div style="font-size:13px; font-weight:800; color:${isBi ? "var(--accent)" : "var(--ink)"};">${escapeHtml(tx("setup_biweekly_title"))}</div>
            <div style="font-size:11px; color:var(--ink-soft); margin-top:2px;">${escapeHtml(tx("setup_biweekly_sub"))}</div>
          </button>
          <button type="button" id="setupFreqMo" onclick="selectSetupFreq('monthly')" style="text-align:left; padding:10px 12px; border-radius:14px; border:1.5px solid ${!isBi ? "var(--accent)" : "var(--line)"}; background:${!isBi ? "rgba(59,130,246,0.12)" : "var(--surface-2)"}; cursor:pointer;">
            <div style="font-size:13px; font-weight:800; color:${!isBi ? "var(--accent)" : "var(--ink)"};">${escapeHtml(tx("setup_monthly_title"))}</div>
            <div style="font-size:11px; color:var(--ink-soft); margin-top:2px;">${escapeHtml(tx("setup_monthly_sub"))}</div>
          </button>
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:6px;">
        <label class="row-sub" style="font-weight:700;">${escapeHtml(tx("setup_paydays_lbl"))}</label>
        <div id="setupBiDaysWrap" class="${isBi ? "" : "hidden"}" style="display:${isBi ? "flex" : "none"}; flex-direction:column; gap:8px;">
          <div class="chips-wrap" style="margin-top:0;">
            <button type="button" class="chip" onclick="setSetupBiDays(15,30)">15 y 30</button>
            <button type="button" class="chip" onclick="setSetupBiDays(1,15)">1 y 15</button>
            <button type="button" class="chip" onclick="setSetupBiDays(14,28)">14 y 28</button>
          </div>
          <div class="row-2">
            <div>
              <span class="sec-meta">${escapeHtml(tx("setup_payday1_lbl"))}</span>
              <input id="setupPayday1" class="input" type="number" min="1" max="31" value="${d1}" />
            </div>
            <div>
              <span class="sec-meta">${escapeHtml(tx("setup_payday2_lbl"))}</span>
              <input id="setupPayday2" class="input" type="number" min="1" max="31" value="${d2}" />
            </div>
          </div>
        </div>
        <div id="setupMoDayWrap" class="${!isBi ? "" : "hidden"}" style="display:${!isBi ? "flex" : "none"}; flex-direction:column; gap:8px;">
          <div class="chips-wrap" style="margin-top:0;">
            <button type="button" class="chip" onclick="setSetupMoDay(1)">1</button>
            <button type="button" class="chip" onclick="setSetupMoDay(15)">15</button>
            <button type="button" class="chip" onclick="setSetupMoDay(30)">30</button>
          </div>
          <div>
            <span class="sec-meta">${escapeHtml(tx("setup_monthly_day_lbl"))}</span>
            <input id="setupMonthlyDay" class="input" type="number" min="1" max="31" value="${d2}" />
          </div>
        </div>
      </div>

      <div style="border-top:1px solid var(--line); padding-top:8px;">
        <button type="button" onclick="toggleSetupSplitBox()" style="width:100%; display:flex; align-items:center; justify-content:space-between; background:none; border:none; padding:2px 0; cursor:pointer; color:var(--ink); font-size:12.5px; font-weight:700;">
          <span>⚖️ ${escapeHtml(tx("setup_split_lbl"))} <span id="setupSplitBadge" style="color:var(--accent);">${spN} / ${spW} / ${spS}</span></span>
          <span id="setupSplitToggleLbl" style="font-size:12px; color:var(--ink-soft); font-weight:500;">${escapeHtml(tx("setup_split_custom"))}</span>
        </button>
        <div id="setupSplitBox" class="hidden" style="display:none; grid-template-columns:1fr 1fr 1fr; gap:8px; margin-top:8px;">
          <div>
            <span class="sec-meta">${t("needs")}</span>
            <input id="setupSplitNeeds" class="input" type="number" min="0" max="100" value="${spN}" oninput="syncSetupSplitBadge()" />
          </div>
          <div>
            <span class="sec-meta">${t("wants")}</span>
            <input id="setupSplitWants" class="input" type="number" min="0" max="100" value="${spW}" oninput="syncSetupSplitBadge()" />
          </div>
          <div>
            <span class="sec-meta">${t("savings")}</span>
            <input id="setupSplitSav" class="input" type="number" min="0" max="100" value="${spS}" oninput="syncSetupSplitBadge()" />
          </div>
        </div>
      </div>

      <div style="border-top:1px solid var(--line); padding-top:8px; display:flex; flex-direction:column; gap:6px;">
        <label class="row-sub" style="font-weight:700;">${escapeHtml(tx("setup_acc_lbl"))}</label>
        <input id="setupAccName" class="input" type="text" maxlength="40" placeholder="${escapeHtml(tx("setup_acc_name_ph"))}" />
        <div class="row-2">
          <select id="setupAccType" class="select">
            <option value="Nómina">${escapeHtml(tx("setup_acc_type_payroll"))}</option>
            <option value="Débito">${escapeHtml(tx("setup_acc_type_debit"))}</option>
            <option value="Efectivo">${escapeHtml(tx("setup_acc_type_cash"))}</option>
          </select>
          <input id="setupAccBal" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("setup_acc_bal_ph"))}" />
        </div>
      </div>

      <button type="button" class="btn-dark" style="width:100%;" onclick="confirmInitialSetupModal()">${escapeHtml(tx("setup_save_btn"))}</button>
    </div>
  `);
}

function selectSetupFreq(freq) {
  _setupFreqDraft = freq === "monthly" ? "monthly" : "biweekly";
  const isBi = _setupFreqDraft === "biweekly";
  const bBtn = document.getElementById("setupFreqBi");
  const mBtn = document.getElementById("setupFreqMo");
  const bWrap = document.getElementById("setupBiDaysWrap");
  const mWrap = document.getElementById("setupMoDayWrap");
  if (bBtn) {
    bBtn.style.borderColor = isBi ? "var(--accent)" : "var(--line)";
    bBtn.style.background = isBi ? "rgba(59,130,246,0.12)" : "var(--surface-2)";
  }
  if (mBtn) {
    mBtn.style.borderColor = !isBi ? "var(--accent)" : "var(--line)";
    mBtn.style.background = !isBi ? "rgba(59,130,246,0.12)" : "var(--surface-2)";
  }
  if (bWrap) { bWrap.classList.toggle("hidden", !isBi); bWrap.style.display = isBi ? "flex" : "none"; }
  if (mWrap) { mWrap.classList.toggle("hidden", isBi); mWrap.style.display = !isBi ? "flex" : "none"; }
}

function setSetupBiDays(d1, d2) {
  const i1 = document.getElementById("setupPayday1");
  const i2 = document.getElementById("setupPayday2");
  if (i1) i1.value = String(d1);
  if (i2) i2.value = String(d2);
}

function setSetupMoDay(d) {
  const i = document.getElementById("setupMonthlyDay");
  if (i) i.value = String(d);
}

function toggleSetupSplitBox() {
  const box = document.getElementById("setupSplitBox");
  const lbl = document.getElementById("setupSplitToggleLbl");
  if (!box) return;
  const nowHidden = box.classList.toggle("hidden");
  box.style.display = nowHidden ? "none" : "grid";
  if (lbl) lbl.textContent = nowHidden ? tx("setup_split_custom") : tx("setup_split_hide");
}

function syncSetupSplitBadge() {
  const n = Number(document.getElementById("setupSplitNeeds")?.value) || 0;
  const w = Number(document.getElementById("setupSplitWants")?.value) || 0;
  const s = Number(document.getElementById("setupSplitSav")?.value) || 0;
  const b = document.getElementById("setupSplitBadge");
  if (b) b.textContent = `${n} / ${w} / ${s}`;
}

function skipInitialSetupModal() {
  state.initialSetupDone = true;
  closeModal();
  persistLocalStateEncrypted();
  scheduleSequentialOnboardingPermissions();
}

function confirmInitialSetupModal() {
  const curSel = document.getElementById("setupCurrencySelect");
  if (curSel && CURRENCIES[curSel.value]) {
    state.currency = curSel.value;
  }
  state.periodFrequency = _setupFreqDraft === "monthly" ? "monthly" : "biweekly";
  if (state.periodFrequency === "biweekly") {
    const p1 = Math.min(31, Math.max(1, parseInt(document.getElementById("setupPayday1")?.value, 10) || 15));
    const p2 = Math.min(31, Math.max(1, parseInt(document.getElementById("setupPayday2")?.value, 10) || 30));
    state.payday1 = p1;
    state.payday2 = p2;
  } else {
    const pm = Math.min(31, Math.max(1, parseInt(document.getElementById("setupMonthlyDay")?.value, 10) || 30));
    state.payday1 = pm;
    state.payday2 = pm;
    state.period = "q1";
  }

  const spN = Math.max(0, parseInt(document.getElementById("setupSplitNeeds")?.value, 10) || 0);
  const spW = Math.max(0, parseInt(document.getElementById("setupSplitWants")?.value, 10) || 0);
  const spS = Math.max(0, parseInt(document.getElementById("setupSplitSav")?.value, 10) || 0);
  if (spN + spW + spS === 100) {
    state.splitNeeds = spN;
    state.splitWants = spW;
    state.splitSavings = spS;
  }

  const accName = (document.getElementById("setupAccName")?.value || "").trim();
  const accType = document.getElementById("setupAccType")?.value || "Nómina";
  const accBal = parseRawNumberInput(document.getElementById("setupAccBal")?.value || "") || 0;
  if (accName) {
    if (!Array.isArray(state.accounts)) state.accounts = [];
    state.accounts.push({
      id: uid("acc"),
      name: accName,
      type: accType,
      balance: Math.max(0, accBal),
      isSavings: false
    });
  }

  state.initialSetupDone = true;
  closeModal();
  syncWithSystemClockIfEnabled();
  syncHeaderDateSelector();
  saveState();
  showQuickToast(tx("setup_saved_toast"));
  scheduleSequentialOnboardingPermissions();
}

function openGoogleWelcomePopup(displayName, restoredFromCloud = false, isEmailSignup = false) {
  const rawName = (displayName || state.userName || "").trim();
  const cleanName = rawName === "Compi" ? "" : rawName;
  const helloTitle = cleanName ? tx("welcome_hello_name").replace("{name}", cleanName) : tx("welcome_health_msg");
  const subText = isEmailSignup
    ? tx("welcome_email_ready")
    : (restoredFromCloud ? tx("welcome_google_restored") : tx("welcome_google_ready"));
  showModalHtml(`
    <div style="text-align:center; padding:8px 4px 4px; animation: popInSmooth 0.28s cubic-bezier(0.16,1,0.3,1);">
      <div style="font-size:38px; line-height:1.1; margin-bottom:10px;">💙</div>
      <div style="font-size:18px; font-weight:800; color:var(--ink); margin-bottom:4px;">${escapeHtml(helloTitle)}</div>
      ${cleanName ? `<div style="font-size:13.5px; font-weight:700; color:var(--accent); margin-bottom:6px;">${escapeHtml(tx("welcome_health_msg"))}</div>` : ""}
      <div class="row-sub" style="margin-bottom:16px;">${escapeHtml(subText)}</div>
      <button type="button" class="btn-dark" style="width:100%;" onclick="confirmGoogleWelcomePopup(${isEmailSignup ? "true" : "false"})">${escapeHtml(tx("welcome_continue_btn"))} →</button>
    </div>
  `);
}

function confirmGoogleWelcomePopup(skipOnboardingPerms = false) {
  closeModal();
  if (!skipOnboardingPerms) {
    scheduleSequentialOnboardingPermissions();
  }
}

function maybePromptBankNotifPermissionAfterOnboarding() {
  const isNative = Boolean(window.CompiBackground && typeof window.CompiBackground.isNativeAndroid === "function" && window.CompiBackground.isNativeAndroid());
  if (!isNative) return;
  const alreadyGranted = Boolean(window.CompiNative && typeof window.CompiNative.isNotificationListenerEnabled === "function" && window.CompiNative.isNotificationListenerEnabled());
  if (alreadyGranted) return;
  setTimeout(() => {
    showModalHtml(`
      <div style="text-align:center; padding:8px 4px 4px; animation: popInSmooth 0.28s cubic-bezier(0.16,1,0.3,1);">
        <div style="font-size:36px; line-height:1.1; margin-bottom:10px;">🏦</div>
        <div style="font-size:16px; font-weight:800; color:var(--ink); margin-bottom:6px;">${escapeHtml(tx("bank_prompt_title"))}</div>
        <div class="row-sub" style="margin-bottom:12px; line-height:1.45;">${escapeHtml(tx("bank_prompt_body"))}</div>
        <div style="font-size:12px; color:var(--ink-soft); background:var(--surface-2); border:1px solid var(--line); border-radius:12px; padding:10px 12px; margin-bottom:16px; text-align:left; line-height:1.45;">
          ${escapeHtml(tx("bank_prompt_privacy"))}
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn-outline" style="flex:1;" onclick="closeModal()">${escapeHtml(tx("bank_prompt_no"))}</button>
          <button type="button" class="btn-dark" style="flex:1;" onclick="acceptBankNotifFromOnboarding()">${escapeHtml(tx("bank_prompt_yes"))}</button>
        </div>
      </div>
    `);
  }, 300);
}

function acceptBankNotifFromOnboarding() {
  closeModal();
  state.bankPushEnabled = true;
  if (window.CompiNative && typeof window.CompiNative.setBankNotificationCaptureEnabled === "function") {
    try { window.CompiNative.setBankNotificationCaptureEnabled(true); } catch (_) {}
  }
  persistLocalStateEncrypted();
  window._awaitingBankNotifPerm = true;
  showQuickToast(tx("bank_perm_short_notice"));
  setTimeout(() => openAndroidBankNotifPermission(), 350);
}

function requestPostTutorialPermissions() {
  if (!window.CompiBackground) return;
  const invoke = () => {
    try {
      if (typeof window.CompiBackground.requestPermissions === "function") {
        window.CompiBackground.requestPermissions();
      }
      if (typeof window.CompiBackground.syncWithNativeBackground === "function") {
        window.CompiBackground.syncWithNativeBackground(state);
      }
    } catch (_) {}
  };
  if (typeof window.CompiBackground.isNativeAndroid === "function" && window.CompiBackground.isNativeAndroid()) {
    setTimeout(invoke, 220);
  } else {
    invoke();
  }
}

function completeWelcomeTutorial(openAuthSettings = false, deferPermissions = false, askNamePopup = false) {
  state.tutorialSeen = true;
  try {
    localStorage.setItem("compi_tutorial_seen", "1");
  } catch (e) {}
  persistLocalStateEncrypted();
  const overlay = document.getElementById("welcomeTutorialOverlay");
  if (overlay) overlay.classList.add("hidden");
  if (openAuthSettings) openSettingsModal();
  if (deferPermissions) {
    pendingPostTutorialPermissions = true;
    pendingGoogleWelcomePopup = true;
  } else if (askNamePopup) {
    pendingPostTutorialPermissions = false;
    openWelcomeNameModal();
  } else if (!openAuthSettings && !state.initialSetupDone && (!Array.isArray(state.accounts) || state.accounts.length === 0)) {
    pendingPostTutorialPermissions = false;
    openInitialSetupModal();
  } else {
    pendingPostTutorialPermissions = false;
    requestPostTutorialPermissions();
  }
}

function syncWithSystemClockIfEnabled() {
  const now = new Date();
  const curYr = now.getFullYear();
  const curMo = now.getMonth();
  const curDay = now.getDate();
  if (state.year !== curYr || state.selectedMonth !== curMo) {
    state.year = curYr;
    state.selectedMonth = curMo;
  }
  if (state.periodFrequency !== "monthly") {
    if (!hasSecondPayrollIncome(curYr, curMo)) {
      state.period = "q1";
    } else {
      const p2Base = clampDayToMonth(curYr, curMo, state.payday2 ?? 30);
      const tol = Math.min(5, Math.max(0, Number(state.paydayWindowDays ?? 5) || 0));
      state.period = (curDay >= Math.max(1, p2Base - tol)) ? "q2" : "q1";
    }
  }
}

function recordDailyStreakOnAppOpen(showToastOnNewDay = false) {
  if (!Array.isArray(state.streakDays)) state.streakDays = [];
  const now = new Date();
  const todayKey = getDateKey(now);
  if (state.streakDays.includes(todayKey)) return false;

  // Automatic 1-day Streak Shield rescue if yesterday was missed while day-before-yesterday was active
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const twoDaysAgo = new Date(now);
  twoDaysAgo.setDate(now.getDate() - 2);
  const yKey = getDateKey(yesterday);
  const t2Key = getDateKey(twoDaysAgo);
  let usedShield = false;
  if (!state.streakDays.includes(yKey) && state.streakDays.includes(t2Key) && (state.streakShields || 0) > 0) {
    state.streakDays.push(yKey);
    state.streakShields = Math.max(0, (state.streakShields || 0) - 1);
    usedShield = true;
  }

  state.streakDays.push(todayKey);
  state.vaultUpdatedAt = Date.now();
  persistLocalStateEncrypted();
  scheduleCloudVaultPush();
  scheduleNativeBackgroundSync();

  if (showToastOnNewDay) {
    const count = getStreakCount();
    const msg = usedShield
      ? tx("streak_shield_toast").replace("{n}", String(count))
      : (count === 1 ? tx("streak_updated_one") : tx("streak_updated_many").replace("{n}", String(count)));
    showQuickToast(msg);
  }
  return true;
}

async function syncCloudVaultOnResume() {
  if (!window.CompiCloud || !window.CompiCloud.getConfig().configured) return;
  if (!window.CompiCloud.getCurrentUser() || !window.CompiCloud.hasVaultPassphrase()) return;
  try {
    const remote = await window.CompiCloud.pullEncryptedVault();
    if (remote && !remote.empty && remote.state && shouldPreferRemoteVault(state, remote.state, remote.clientUpdatedAt, false)) {
      const curAuth = state.authUser;
      state = mergeWithDefaults(remote.state);
      if (curAuth) state.authUser = curAuth;
      recordDailyStreakOnAppOpen(false);
      persistLocalStateEncrypted();
      syncWithSystemClockIfEnabled();
      syncHeaderDateSelector();
      render();
    } else {
      await window.CompiCloud.flushPendingVaultUpload();
    }
  } catch (_) {}
}

/* ==================== SMART CAPTURE: VOICE, RECEIPT PHOTO OCR & BANK PUSH ==================== */
let activeWebSpeechRec = null;
let isInlineVoiceActive = false;

function setInlineVoiceUi(mode, liveText = "") {
  const bar = document.getElementById("inlineVoiceBar");
  const txt = document.getElementById("inlineVoiceLiveText");
  const btn = document.getElementById("quickVoiceBtn");
  const stopBtn = document.getElementById("inlineVoiceStopBtn");
  if (stopBtn) stopBtn.textContent = tx("voice_stop_btn");

  if (mode === "listening" || mode === "processing") {
    isInlineVoiceActive = true;
    if (btn) btn.classList.add("listening");
    if (bar) bar.classList.remove("hidden");
    if (txt) {
      txt.textContent = liveText
        ? `“${liveText}”`
        : (mode === "processing" ? tx("voice_processing") : tx("capture_voice_listening"));
    }
  } else {
    isInlineVoiceActive = false;
    if (btn) btn.classList.remove("listening");
    if (bar) bar.classList.add("hidden");
  }
}

function toggleInlineVoiceCapture() {
  if (isInlineVoiceActive) {
    stopInlineVoiceCapture();
  } else {
    startVoiceMovementCapture();
  }
}

function stopInlineVoiceCapture() {
  if (window.CompiNative && typeof window.CompiNative.stopVoiceCapture === "function") {
    try { window.CompiNative.stopVoiceCapture(); } catch (_) {}
  }
  if (activeWebSpeechRec) {
    try { activeWebSpeechRec.stop(); } catch (_) {}
    activeWebSpeechRec = null;
  }
  setInlineVoiceUi("idle");
}

function startVoiceMovementCapture() {
  if (window.CompiNative && typeof window.CompiNative.startVoiceCapture === "function") {
    setInlineVoiceUi("listening");
    window.CompiNative.startVoiceCapture(state.language || "es");
    return;
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    showQuickToast(tx("capture_voice_unavailable"));
    return;
  }

  try {
    if (activeWebSpeechRec) {
      try { activeWebSpeechRec.abort(); } catch (_) {}
      activeWebSpeechRec = null;
    }
    const rec = new SpeechRec();
    activeWebSpeechRec = rec;
    const langMap = { es: "es-CO", en: "en-US", pt: "pt-BR", ja: "ja-JP" };
    rec.lang = langMap[state.language] || "es-CO";
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    setInlineVoiceUi("listening");

    rec.onresult = (evt) => {
      let interim = "";
      let finalTxt = "";
      for (let i = evt.resultIndex; i < evt.results.length; i += 1) {
        const seg = evt.results[i][0] ? evt.results[i][0].transcript : "";
        if (evt.results[i].isFinal) finalTxt += seg;
        else interim += seg;
      }
      if (interim.trim()) setInlineVoiceUi("listening", interim.trim());
      if (finalTxt.trim()) {
        setInlineVoiceUi("idle");
        window.__compiOnVoiceResult(finalTxt.trim());
      }
    };
    rec.onerror = () => {
      setInlineVoiceUi("idle");
      window.__compiOnVoiceError("ERROR");
    };
    rec.onend = () => {
      setInlineVoiceUi("idle");
      activeWebSpeechRec = null;
    };
    rec.start();
  } catch (_) {
    setInlineVoiceUi("idle");
    showQuickToast(tx("capture_voice_unavailable"));
  }
}

window.__compiOnVoiceState = function (mode) {
  setInlineVoiceUi(mode);
};

window.__compiOnVoicePartial = function (partialText) {
  if (partialText) setInlineVoiceUi("listening", partialText);
};

window.__compiOnVoiceResult = function (transcript) {
  setInlineVoiceUi("idle");
  if (!window.CompiSmartCapture || !transcript) return;
  const parsed = window.CompiSmartCapture.parseVoiceTranscript(transcript, state);
  if (!parsed) {
    showQuickToast(tx("capture_voice_err"));
    return;
  }
  const banner = tx("capture_voice_parsed").replace("{txt}", String(transcript).slice(0, 70));
  openMovementModal(parsed.type || "expense", null, {
    title: parsed.title,
    amount: parsed.amount > 0 ? parsed.amount : "",
    categoryId: parsed.categoryId || "",
    captureBanner: banner
  });
};

window.__compiOnVoiceError = function (code) {
  setInlineVoiceUi("idle");
  if (code === "CANCELLED") return;
  showQuickToast(tx("capture_voice_err"));
};

function startDirectReceiptCapture(source) {
  const isNative = Boolean(window.CompiNative && typeof window.CompiNative.startReceiptCapture === "function");
  if (isNative) {
    showQuickToast(tx("capture_photo_scanning"));
    window.CompiNative.startReceiptCapture(source === "gallery" ? "gallery" : "camera");
    return;
  }
  openReceiptCaptureModal();
}

function openReceiptCaptureModal() {
  const isNative = Boolean(window.CompiNative && typeof window.CompiNative.startReceiptCapture === "function");
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(tx("capture_photo_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <p style="font-size:12.5px; color:var(--ink-soft); line-height:1.45;">
      ${escapeHtml(tx("capture_photo_sub"))}
    </p>
    ${isNative ? `
      <div class="field-group">
        <button type="button" class="btn-dark" onclick="triggerNativeReceiptScan('camera')">📷 ${escapeHtml(tx("capture_photo_camera"))}</button>
        <button type="button" class="btn-outline block" onclick="triggerNativeReceiptScan('gallery')">🖼️ ${escapeHtml(tx("capture_photo_gallery"))}</button>
      </div>
    ` : `
      <p style="font-size:12px; color:var(--ink-faint); line-height:1.4;">${escapeHtml(tx("capture_photo_web_note"))}</p>
      <div class="field-group">
        <textarea id="manualReceiptText" class="input" rows="4" placeholder="${escapeHtml(tx("capture_photo_paste_ph"))}"></textarea>
        <button type="button" class="btn-dark" onclick="parseManualReceiptInput()">${escapeHtml(tx("capture_photo_parse_btn"))}</button>
      </div>
    `}
  `);
}

function triggerNativeReceiptScan(source) {
  closeModal();
  showQuickToast(tx("capture_photo_scanning"));
  if (window.CompiNative && typeof window.CompiNative.startReceiptCapture === "function") {
    window.CompiNative.startReceiptCapture(source === "gallery" ? "gallery" : "camera");
  }
}

function parseManualReceiptInput() {
  const raw = (document.getElementById("manualReceiptText")?.value || "").trim();
  if (!raw) return;
  closeModal();
  window.__compiOnReceiptOcrResult(raw);
}

window.__compiOnReceiptOcrResult = function (rawText) {
  if (!window.CompiSmartCapture || !rawText) return;
  const parsed = window.CompiSmartCapture.parseReceiptText(rawText, state);
  if (!parsed) {
    showQuickToast(tx("capture_photo_no_text"));
    return;
  }
  openMovementModal("expense", null, {
    title: parsed.title,
    amount: parsed.amount > 0 ? parsed.amount : "",
    categoryId: parsed.categoryId || "",
    captureBanner: tx("capture_photo_parsed")
  });
};

window.__compiOnReceiptOcrError = function (code) {
  if (code === "CANCELLED") return;
  if (code === "NO_TEXT") {
    showQuickToast(tx("capture_photo_no_text"));
    return;
  }
  showQuickToast(tx("capture_photo_err"));
};

/* Bank Push Notification Controls & 1-Tap Expense Inbox */
function toggleBankPushCapture(enabled) {
  state.bankPushEnabled = Boolean(enabled);
  if (window.CompiNative && typeof window.CompiNative.setBankNotificationCaptureEnabled === "function") {
    try { window.CompiNative.setBankNotificationCaptureEnabled(state.bankPushEnabled); } catch (_) {}
  }
  persistLocalStateEncrypted();
  scheduleCloudVaultPush();
  if (state.bankPushEnabled && window.CompiNative && typeof window.CompiNative.isNotificationListenerEnabled === "function") {
    const alreadyGranted = Boolean(window.CompiNative.isNotificationListenerEnabled());
    if (!alreadyGranted) {
      window._awaitingBankNotifPerm = true;
      showQuickToast(tx("bank_perm_short_notice"));
      setTimeout(() => openAndroidBankNotifPermission(), 350);
    } else {
      showQuickToast(tx("bank_perm_enabled_toast"));
    }
  }
  openSettingsModal(false);
}

function checkBankNotifPermissionReturn() {
  if (!window._awaitingBankNotifPerm) return;
  if (window.CompiNative && typeof window.CompiNative.isNotificationListenerEnabled === "function" && window.CompiNative.isNotificationListenerEnabled()) {
    window._awaitingBankNotifPerm = false;
    state.bankPushEnabled = true;
    if (typeof window.CompiNative.setBankNotificationCaptureEnabled === "function") {
      try { window.CompiNative.setBankNotificationCaptureEnabled(true); } catch (_) {}
    }
    persistLocalStateEncrypted();
    showQuickToast(tx("bank_perm_enabled_toast"));
    const fsView = document.getElementById("settingsFullscreenView");
    if (fsView && !fsView.classList.contains("hidden")) openSettingsModal(false);
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") checkBankNotifPermissionReturn();
});
window.addEventListener("focus", checkBankNotifPermissionReturn);

function toggleBankPushAutoSave(enabled) {
  state.bankPushAutoSave = Boolean(enabled);
  persistLocalStateEncrypted();
  scheduleCloudVaultPush();
  openSettingsModal(false);
}

function openAndroidBankNotifPermission() {
  if (window.CompiNative && typeof window.CompiNative.openNotificationListenerSettings === "function") {
    window.CompiNative.openNotificationListenerSettings();
  }
}

function commitBankExpenseItem(item, silent = false) {
  const accId = item.accountId || (state.accounts[0] ? state.accounts[0].id : "");
  const dObj = new Date(Number(item.timestamp) || Date.now());
  const title = item.title || item.bankName || "Gasto bancario";
  const categoryId = item.categoryId || "";
  if (categoryId && window.CompiSmartCapture && typeof window.CompiSmartCapture.learnMerchantCategory === "function") {
    state.merchantCategoryMap = window.CompiSmartCapture.learnMerchantCategory(state.merchantCategoryMap, title, categoryId);
  }
  state.movements.unshift({
    id: uid("mov"),
    type: "expense",
    title,
    amount: Number(item.amount) || 0,
    year: dObj.getFullYear(),
    month: dObj.getMonth(),
    period: state.periodFrequency === "monthly" ? "q1" : (dObj.getDate() <= (state.payday1 || 15) ? "q1" : "q2"),
    day: dObj.getDate(),
    accountId: accId,
    categoryId,
    bankFingerprint: item.fingerprint || "",
    bankTimestamp: Number(item.timestamp) || Date.now()
  });
  if (accId) applyAccountDelta(accId, -(Number(item.amount) || 0));
  if (!silent) {
    showQuickToast(tx("bank_inbox_confirmed_toast"));
  }
}

function ingestNativeBankPushNotifications() {
  if (!state.bankPushEnabled) return 0;
  if (!window.CompiSmartCapture || !window.CompiNative || typeof window.CompiNative.consumePendingBankNotifications !== "function") {
    return 0;
  }
  let rawJson = "[]";
  try {
    rawJson = window.CompiNative.consumePendingBankNotifications() || "[]";
  } catch (_) {
    return 0;
  }

  let items = [];
  try {
    items = JSON.parse(rawJson);
  } catch (_) {
    return 0;
  }
  if (!Array.isArray(items) || !items.length) return 0;

  if (!Array.isArray(state.pendingBankExpenses)) state.pendingBankExpenses = [];
  const batch = window.CompiSmartCapture.processBankPushBatch(items, state, state.pendingBankExpenses);
  state.pendingBankExpenses = batch.updatedExistingPending;

  let added = batch.reconciledExisting || 0;
  let autoSaved = 0;

  for (const exp of batch.acceptedItems) {
    // Never auto-save self-transfers or possible POS double-charges: keep them in the quick inbox for 1-tap review!
    const safeToAutoSave = state.bankPushAutoSave && exp.kind !== "self_transfer" && !exp.possibleDoubleCharge;
    if (safeToAutoSave) {
      commitBankExpenseItem(exp, true);
      autoSaved++;
    } else {
      state.pendingBankExpenses.unshift(exp);
      added++;
      if (exp.kind === "self_transfer") {
        const route = exp.title || `${exp.bankName || "Banco"} → ${exp.toBankName || "Cuenta"}`;
        const nTitle = tx("bank_xfer_notif_title").replace("{amt}", formatMoney(exp.amount));
        const nBody = tx("bank_xfer_notif_body").replace("{route}", route);
        if (window.CompiBackground && typeof window.CompiBackground.showNotification === "function" && (document.hidden || (typeof window.CompiBackground.isNativeAndroid === "function" && window.CompiBackground.isNativeAndroid()))) {
          try {
            window.CompiBackground.showNotification(7200 + (Date.now() % 2000), "compi_alerts", nTitle, nBody);
          } catch (_) {}
        }
      }
    }
  }

  if (state.pendingBankExpenses.length > 30) {
    state.pendingBankExpenses = state.pendingBankExpenses.slice(0, 30);
  }

  if (added > 0 || autoSaved > 0) {
    saveState();
    if (autoSaved > 0) {
      showQuickToast(tx("bank_inbox_autosaved_toast"));
    }
  }
  return added + autoSaved;
}

window.__compiOnBankPushQueue = function () {
  ingestNativeBankPushNotifications();
};

function renderBankPushInbox() {
  const box = document.getElementById("bankPushInboxCard");
  if (!box) return;
  const list = Array.isArray(state.pendingBankExpenses) ? state.pendingBankExpenses : [];
  if (!list.length) {
    box.classList.add("hidden");
    box.innerHTML = "";
    return;
  }
  box.classList.remove("hidden");
  const catById = new Map((state.categories || []).map((c) => [c.id, c.name]));

  box.innerHTML = `
    <div class="bank-inbox-head">
      <div class="bank-inbox-title">
        <span>🔔</span>
        <span>${escapeHtml(tx("bank_inbox_title"))}</span>
      </div>
      <span class="bank-inbox-count">${list.length}</span>
    </div>
    <div>
      ${list.slice(0, 6).map((item) => {
        const isSelfTransfer = item.kind === "self_transfer";
        if (isSelfTransfer) {
          return `
            <div class="bank-inbox-item" style="flex-direction:column; align-items:stretch; gap:8px;">
              <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:8px;">
                <div style="min-width:0; flex:1;" onclick="openBankTransferEditModal('${escapeHtml(item.id)}')">
                  <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:2px;">
                    <span class="bank-transfer-pill">🔔 ${escapeHtml(tx("bank_xfer_detected_title"))}</span>
                    ${item.isAtmWithdrawal ? `<span class="bank-chip">${escapeHtml(tx("xfer_atm_badge"))}</span>` : ""}
                    ${item.isBreB ? `<span class="bank-chip">Bre-B</span>` : ""}
                  </div>
                  <div style="font-size:13.5px; font-weight:700; color:var(--ink);">${escapeHtml(item.title)}</div>
                  <div class="bank-inbox-meta">
                    <strong style="font-size:12.5px; color:var(--accent);">⇄ ${escapeHtml(formatMoney(item.amount))}</strong>
                    <span style="font-size:11.5px; color:var(--ink-soft);">${escapeHtml(tx("bank_xfer_detected_ask"))}</span>
                  </div>
                </div>
                <button type="button" class="wish-del-btn" aria-label="Descartar" onclick="dismissPendingBankExpense('${escapeHtml(item.id)}')">✕</button>
              </div>
              <div style="display:flex; gap:8px;">
                <button type="button" class="bank-confirm-btn" style="flex:1; justify-content:center; padding:8px 10px;" onclick="confirmBankSelfTransfer('${escapeHtml(item.id)}', 'saving')">${escapeHtml(tx("bank_xfer_as_saving_btn"))}</button>
                <button type="button" class="bank-move-btn" style="flex:1; justify-content:center; padding:8px 10px;" onclick="confirmBankSelfTransfer('${escapeHtml(item.id)}', 'transfer')">${escapeHtml(tx("bank_xfer_as_transfer_btn"))}</button>
              </div>
            </div>
          `;
        }

        const catName = (item.categoryId && catById.get(item.categoryId)) || item.categoryName || "";
        const badges = [];
        badges.push(`<span class="bank-chip">${escapeHtml(item.bankName || "Banco")}</span>`);
        if (item.isBreB) {
          badges.push(`<span class="bank-chip">Bre-B</span>`);
        }
        if (catName) {
          badges.push(`<span class="bank-cat-pill">${escapeHtml(catName)}</span>`);
        }
        if (item.isRecurring) {
          badges.push(`<span class="bank-rec-pill">${escapeHtml(tx("bank_badge_recurring"))}</span>`);
        }
        if (item.priceIncreasePct > 0) {
          badges.push(`<span class="bank-warn-pill">${escapeHtml(tx("bank_badge_hike").replace("{pct}", String(item.priceIncreasePct)))}</span>`);
        }
        if (item.possibleDoubleCharge) {
          badges.push(`<span class="bank-warn-pill">${escapeHtml(tx("bank_badge_double"))}</span>`);
        }

        return `
          <div class="bank-inbox-item">
            <div style="min-width:0; flex:1;" onclick="editPendingBankExpense('${escapeHtml(item.id)}')">
              <div style="font-size:13.5px; font-weight:700; color:var(--ink);">${escapeHtml(item.title)}</div>
              <div class="bank-inbox-meta">
                <strong style="font-size:12.5px; color:var(--red);">-${escapeHtml(formatMoney(item.amount))}</strong>
                ${badges.join("")}
              </div>
            </div>
            <div class="wish-actions">
              <button type="button" class="bank-confirm-btn" onclick="confirmPendingBankExpense('${escapeHtml(item.id)}')">✓ ${escapeHtml(tx("bank_inbox_confirm"))}</button>
              <button type="button" class="wish-del-btn" aria-label="Descartar" onclick="dismissPendingBankExpense('${escapeHtml(item.id)}')">✕</button>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function confirmBankSelfTransfer(itemId, mode = "transfer") {
  if (!Array.isArray(state.pendingBankExpenses)) return;
  const item = state.pendingBankExpenses.find((x) => x.id === itemId);
  if (!item) return;
  const amt = Number(item.amount) || 0;
  const isSaving = mode === "saving";

  if (isSaving) {
    if (!item.accountId) {
      openBankTransferEditModal(itemId);
      return;
    }
  } else if (!item.accountId || !item.toAccountId || item.accountId === item.toAccountId) {
    openBankTransferEditModal(itemId);
    return;
  }

  state.pendingBankExpenses = state.pendingBankExpenses.filter((x) => x.id !== itemId);
  const accFrom = state.accounts.find((a) => a.id === item.accountId);
  const accTo = item.toAccountId ? state.accounts.find((a) => a.id === item.toAccountId) : null;
  const title = item.title || `${accFrom ? accFrom.name : item.bankName} → ${accTo ? accTo.name : (item.toBankName || "")}`;
  const d = item.timestamp ? new Date(Number(item.timestamp)) : new Date();
  let createdMov = null;

  if (amt > 0) {
    applyAccountDelta(item.accountId, -amt);
    if (item.toAccountId && item.toAccountId !== item.accountId) {
      applyAccountDelta(item.toAccountId, amt);
    }
    if (isSaving) {
      const savCat = (state.categories || []).find((c) => c.bucket === "ahorros" && isCategoryActiveInSelectedMonth(c))
        || (state.categories || []).find((c) => c.bucket === "ahorros");
      createdMov = {
        id: uid("mov"),
        type: "saving",
        title,
        amount: amt,
        actualDeducted: amt,
        year: state.year,
        month: state.selectedMonth,
        period: state.periodFrequency === "monthly" ? "q1" : state.period,
        day: d.getDate(),
        accountId: item.accountId,
        toAccountId: (item.toAccountId && item.toAccountId !== item.accountId) ? item.toAccountId : "",
        categoryId: savCat ? savCat.id : "",
        tag: ""
      };
      state.movements.unshift(createdMov);
      if (createdMov.toAccountId) {
        state.lastSavingDestAccountId = createdMov.toAccountId;
      }
    } else {
      state.movements.unshift({
        id: uid("mov"),
        type: "transfer",
        title,
        amount: amt,
        year: state.year,
        month: state.selectedMonth,
        period: state.periodFrequency === "monthly" ? "q1" : state.period,
        day: d.getDate(),
        accountId: item.accountId,
        toAccountId: item.toAccountId,
        categoryId: "",
        tag: ""
      });
    }
  }
  saveState();
  if (isSaving) {
    const shown = createdMov && typeof showInAppBudgetFeedback === "function" ? showInAppBudgetFeedback(createdMov) : false;
    if (!shown) showQuickToast(tx("bank_xfer_saved_as_saving_toast"));
  } else {
    showQuickToast(tx("bank_xfer_saved_as_transfer_toast"));
  }
}

function confirmPendingBankExpense(itemId) {
  if (!Array.isArray(state.pendingBankExpenses)) return;
  const item = state.pendingBankExpenses.find((x) => x.id === itemId);
  if (!item) return;
  state.pendingBankExpenses = state.pendingBankExpenses.filter((x) => x.id !== itemId);
  commitBankExpenseItem(item, false);
  saveState();
}

function editPendingBankExpense(itemId) {
  if (!Array.isArray(state.pendingBankExpenses)) return;
  const item = state.pendingBankExpenses.find((x) => x.id === itemId);
  if (!item) return;
  state.pendingBankExpenses = state.pendingBankExpenses.filter((x) => x.id !== itemId);
  persistLocalStateEncrypted();
  renderBankPushInbox();
  openMovementModal("expense", null, {
    title: item.title,
    amount: item.amount,
    categoryId: item.categoryId || "",
    accountId: item.accountId || "",
    fromBankPush: true,
    captureBanner: `🔔 ${item.bankName || "Banco"} · ${formatMoney(item.amount)}`
  });
}

function dismissPendingBankExpense(itemId) {
  if (!Array.isArray(state.pendingBankExpenses)) return;
  state.pendingBankExpenses = state.pendingBankExpenses.filter((x) => x.id !== itemId);
  saveState();
}

function ingestNativeWidgetExpenses() {
  if (!window.CompiNative || typeof window.CompiNative.consumePendingWidgetExpenses !== "function") return 0;
  try {
    const raw = window.CompiNative.consumePendingWidgetExpenses();
    if (!raw || raw === "[]") return 0;
    const list = JSON.parse(raw);
    if (!Array.isArray(list) || !list.length) return 0;

    let added = 0;
    let lastAddedMov = null;
    const activeExpenseCats = (state.categories || []).filter(c => isCategoryActiveInSelectedMonth(c) && c.bucket !== "ahorros");
    for (const item of list) {
      const amount = Number(item && item.amount) || 0;
      if (amount <= 0) continue;
      const title = String((item && item.title) || t("expenses")).trim() || t("expenses");
      let categoryId = "";
      if (window.CompiSmartCapture && typeof window.CompiSmartCapture.detectCategoryFromText === "function") {
        categoryId = window.CompiSmartCapture.detectCategoryFromText(title, activeExpenseCats, state.merchantCategoryMap || {}) || "";
      }
      if (!categoryId && window.CompiSmartCapture && typeof window.CompiSmartCapture.parseVoiceTranscript === "function") {
        const parsed = window.CompiSmartCapture.parseVoiceTranscript(`${title} ${amount}`, state);
        if (parsed && parsed.categoryId) categoryId = parsed.categoryId;
      }
      const d = item && item.timestamp ? new Date(Number(item.timestamp)) : new Date();
      if (!categoryId && typeof suggestCategoryByHistory === "function") {
        categoryId = suggestCategoryByHistory(amount, d.getDate()) || "";
      }
      const srcAcc = findPreferredPayrollSourceAccount(amount);
      const actualDeducted = srcAcc ? deductFromAccountSafe(srcAcc.id, amount).actualDeducted : amount;
      const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const mov = {
        id: uid("mov"),
        type: "expense",
        title,
        amount,
        actualDeducted,
        accountId: srcAcc ? srcAcc.id : "",
        categoryId,
        year: state.year,
        month: state.selectedMonth,
        period: state.periodFrequency === "monthly" ? "q1" : state.period,
        day: d.getDate(),
        date: dateStr
      };
      state.movements.unshift(mov);
      lastAddedMov = mov;
      added += 1;
    }
    if (added > 0) {
      saveState();
      if (added === 1 && lastAddedMov && typeof showInAppBudgetFeedback === "function") {
        const shown = showInAppBudgetFeedback(lastAddedMov);
        if (!shown) showQuickToast(tx("widget_synced_toast").replace("{n}", String(added)));
      } else {
        showQuickToast(tx("widget_synced_toast").replace("{n}", String(added)));
      }
    }
    return added;
  } catch (_) {
    return 0;
  }
}

window.__compiOnWidgetQueue = function () {
  ingestNativeWidgetExpenses();
};

let isAppBootstrapped = false;

function handleAppForegroundResume() {
  if (!isAppBootstrapped) return;
  if (window.CompiLock && typeof window.CompiLock.checkAutoLockOnResume === "function") {
    window.CompiLock.checkAutoLockOnResume();
  }
  if (state.startInDiscreetMode) {
    state.discreetMode = true;
  }
  ingestNativeBankPushNotifications();
  ingestNativeWidgetExpenses();
  recordDailyStreakOnAppOpen(true);
  syncWithSystemClockIfEnabled();
  render();
  const fsView = document.getElementById("settingsFullscreenView");
  if (fsView && !fsView.classList.contains("hidden")) {
    openSettingsModal(false);
  }
  syncCloudVaultOnResume();
  if (state.duoRoomCode) pullDuoFromCloud();
  scheduleNativeBackgroundSync();
  if (pendingPostTutorialPermissions) {
    pendingPostTutorialPermissions = false;
    if (pendingGoogleWelcomePopup) {
      pendingGoogleWelcomePopup = false;
      const checkGoogleResult = (attempt = 0) => {
        if (oauthCallbackInFlight && attempt < 8) {
          setTimeout(() => checkGoogleResult(attempt + 1), 300);
          return;
        }
        const gUser = (window.CompiCloud && typeof window.CompiCloud.getCurrentUser === "function") ? window.CompiCloud.getCurrentUser() : state.authUser;
        const isSignedIn = Boolean(gUser && (gUser.email || gUser.id));
        if (isSignedIn) {
          const gName = (gUser && gUser.name) ? gUser.name : state.userName;
          if (gUser && gUser.name && (!state.userName || state.userName === "Compi")) {
            state.userName = gUser.name;
            persistLocalStateEncrypted();
          }
          openGoogleWelcomePopup(gName, Boolean(state.movements && state.movements.length > 0));
        } else {
          // User cancelled Google sign-in: never claim Google is connected!
          scheduleSequentialOnboardingPermissions();
        }
      };
      setTimeout(() => checkGoogleResult(0), 400);
    } else {
      setTimeout(scheduleSequentialOnboardingPermissions, 450);
    }
  }
}

// Called by Android MainActivity.onResume()
window.__compiOnAppResume = handleAppForegroundResume;

// Called by Android MainActivity on hardware back button press
window.__compiHandleBackPress = function () {
  if (window.CompiLock && window.CompiLock.isLocked()) return true;
  const modal = document.getElementById("modalBackdrop");
  if (modal && !modal.classList.contains("hidden")) {
    closeModal();
    return true;
  }
  const fsView = document.getElementById("settingsFullscreenView");
  if (fsView && !fsView.classList.contains("hidden")) {
    closeSettingsFullscreen();
    return true;
  }
  if (state.activeTab && state.activeTab !== "resumen") {
    switchTab("resumen");
    return true;
  }
  return false;
};

// Called by Android MainActivity whenever system bar insets / navigation mode are measured
window.__compiOnSystemInsets = function (navMode, topDp, bottomDp) {
  const mode = navMode === "gestures" ? "gestures" : "buttons";
  if (document.body) {
    document.body.classList.toggle("nav-mode-gestures", mode === "gestures");
    document.body.classList.toggle("nav-mode-buttons", mode !== "gestures");
  }
  if (document.documentElement) {
    document.documentElement.style.setProperty("--native-safe-top", `${Math.max(0, Number(topDp) || 0)}px`);
    document.documentElement.style.setProperty("--native-safe-bottom", `${Math.max(0, Number(bottomDp) || 0)}px`);
  }
};

function initSystemNavigationAdaptation() {
  try {
    if (window.CompiNative && typeof window.CompiNative.getNavigationMode === "function") {
      const mode = window.CompiNative.getNavigationMode();
      if (mode) window.__compiOnSystemInsets(mode, 0, 0);
      return;
    }
  } catch (_) {}

  // Mobile web / iOS standalone heuristic: treat screens with home indicator safe-area as gesture nav
  if (typeof window !== "undefined" && typeof CSS !== "undefined" && CSS.supports && CSS.supports("padding-bottom: env(safe-area-inset-bottom)")) {
    const probe = document.createElement("div");
    probe.style.cssText = "position:fixed;bottom:0;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden;";
    document.body.appendChild(probe);
    const insetH = probe.getBoundingClientRect().height;
    probe.remove();
    if (insetH > 0) {
      window.__compiOnSystemInsets("gestures", 0, Math.round(insetH));
    }
  }
}

let swipeNavInitialized = false;
function initTouchTabSwipeNavigation() {
  if (swipeNavInitialized) return;
  const mainEl = document.querySelector("main");
  if (!mainEl) return;
  swipeNavInitialized = true;

  const EDGE_GUARD_PX = 28;
  const INTENT_LOCK_PX = 12;
  const SWIPE_DISTANCE_PX = 56;
  const FLICK_VELOCITY = 0.35;
  const FLICK_MIN_PX = 32;

  let tracking = false;
  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let lastDx = 0;
  let lockAxis = null; // null | "h" | "v"
  let activeEl = null;
  let springTimer = null;

  function isOverlayActive() {
    if (document.body.classList.contains("modal-open")) return true;
    const ids = [
      "modalBackdrop",
      "settingsFullscreenView",
      "welcomeTutorialOverlay",
      "appLockOverlay",
      "monthDropdownMenu"
    ];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && !el.classList.contains("hidden")) return true;
    }
    return false;
  }

  function isInsideHorizontalControl(target) {
    let cur = target;
    while (cur && cur !== mainEl && cur !== document.body) {
      const tag = cur.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "OPTION") {
        return true;
      }
      if (
        cur.classList &&
        (cur.classList.contains("accounts-row") ||
          cur.classList.contains("chips-wrap") ||
          cur.classList.contains("chart-bars"))
      ) {
        return true;
      }
      if (cur.hasAttribute && cur.hasAttribute("data-no-tab-swipe")) {
        return true;
      }
      if (cur.scrollWidth > cur.clientWidth + 4) {
        const overflowX = window.getComputedStyle(cur).overflowX;
        if (overflowX === "auto" || overflowX === "scroll") return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function clearActiveSwipeStyles(el) {
    if (!el) return;
    el.classList.remove("swiping");
    el.style.transform = "";
    el.style.transition = "";
  }

  mainEl.addEventListener("touchstart", (e) => {
    if (!e.touches || e.touches.length !== 1) {
      tracking = false;
      return;
    }
    if (isOverlayActive()) {
      tracking = false;
      return;
    }
    const touch = e.touches[0];
    const vw = window.innerWidth || document.documentElement.clientWidth || 390;
    // Leave left/right screen edges untouched so Android system gesture Back always wins
    if (touch.clientX < EDGE_GUARD_PX || touch.clientX > vw - EDGE_GUARD_PX) {
      tracking = false;
      return;
    }
    if (isInsideHorizontalControl(e.target)) {
      tracking = false;
      return;
    }
    if (springTimer) {
      clearTimeout(springTimer);
      springTimer = null;
    }
    tracking = true;
    startX = touch.clientX;
    startY = touch.clientY;
    startTime = Date.now();
    lastDx = 0;
    lockAxis = null;
    activeEl = document.getElementById("tab-" + state.activeTab);
  }, { passive: true });

  mainEl.addEventListener("touchmove", (e) => {
    if (!tracking || !e.touches || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;

    if (lockAxis === null) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < INTENT_LOCK_PX) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.45) {
        lockAxis = "h";
      } else {
        lockAxis = "v";
        tracking = false;
        return;
      }
    }

    if (lockAxis === "h" && activeEl) {
      lastDx = dx;
      const curIdx = TAB_ORDER.indexOf(state.activeTab);
      const atBoundary =
        (curIdx <= 0 && dx > 0) ||
        (curIdx >= TAB_ORDER.length - 1 && dx < 0);
      const damp = atBoundary ? 0.14 : 0.36;
      const visualDx = Math.max(-110, Math.min(110, dx * damp));
      activeEl.classList.add("swiping");
      activeEl.style.transition = "none";
      activeEl.style.transform = `translate3d(${visualDx.toFixed(1)}px, 0, 0)`;
    }
  }, { passive: true });

  function finishTouchSwipe(cancelled) {
    if (!tracking && lockAxis !== "h") return;
    const el = activeEl;
    const wasHorizontal = lockAxis === "h";
    const dx = lastDx;
    const dt = Math.max(1, Date.now() - startTime);

    tracking = false;
    lockAxis = null;
    lastDx = 0;
    activeEl = null;

    if (!wasHorizontal || !el) return;

    const curIdx = TAB_ORDER.indexOf(state.activeTab);
    const velocity = Math.abs(dx) / dt;
    const meetsThreshold =
      !cancelled &&
      (Math.abs(dx) >= SWIPE_DISTANCE_PX || (velocity > FLICK_VELOCITY && Math.abs(dx) >= FLICK_MIN_PX));

    let nextIdx = curIdx;
    let swipeDir = "";
    if (meetsThreshold && dx < 0 && curIdx < TAB_ORDER.length - 1) {
      nextIdx = curIdx + 1;
      swipeDir = "from-right";
    } else if (meetsThreshold && dx > 0 && curIdx > 0) {
      nextIdx = curIdx - 1;
      swipeDir = "from-left";
    }

    if (nextIdx !== curIdx) {
      clearActiveSwipeStyles(el);
      if (navigator.vibrate) {
        try { navigator.vibrate(8); } catch (_) {}
      }
      switchTab(TAB_ORDER[nextIdx], swipeDir);
    } else {
      el.style.transition = "transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)";
      el.style.transform = "translate3d(0, 0, 0)";
      springTimer = setTimeout(() => {
        clearActiveSwipeStyles(el);
        springTimer = null;
      }, 190);
    }
  }

  mainEl.addEventListener("touchend", () => finishTouchSwipe(false), { passive: true });
  mainEl.addEventListener("touchcancel", () => finishTouchSwipe(true), { passive: true });
}

/* =========================================================
   v2.9 Android Home Screen Widget Sync & Deep Actions
   ========================================================= */
function getLocalDayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getYesterdayDayKey(d = new Date()) {
  const prev = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
  return getLocalDayKey(prev);
}

function getPenaltyBMinFine(currency) {
  if (currency === "USD" || currency === "EUR") return 2;
  if (currency === "MXN") return 30;
  if (currency === "BRL") return 10;
  if (currency === "JPY") return 300;
  return 5000;
}

function evaluateDailyPenaltyState(now = new Date()) {
  const info = (window.CompiInsightsV3 && typeof window.CompiInsightsV3.computeSaldoLibre === "function")
    ? window.CompiInsightsV3.computeSaldoLibre(state, now)
    : { saldoLibre: 0, dailySafeBudget: 0, daysUntilNextPayday: 1 };
  const baseDailyCap = Math.max(0, Math.round(Number(info.dailySafeBudget) || 0));
  const todayKey = getLocalDayKey(now);
  const yesterdayKey = getYesterdayDayKey(now);
  const cardDebtIds = getCardPurchaseDebtIdsSet();

  const spentToday = (state.movements || [])
    .filter(m => {
      if (!m || m.type !== "expense" || isExcludedFromExpenses(m, cardDebtIds)) return false;
      const mYear = Number(m.year) || state.year;
      const mMonth = Number(m.month);
      const mDay = Number(m.day);
      return mYear === now.getFullYear() && mMonth === now.getMonth() && mDay === now.getDate();
    })
    .reduce((s, m) => s + (Number(m.amount) || 0), 0);

  if (!state.dailyPenalty || typeof state.dailyPenalty !== "object") {
    state.dailyPenalty = {
      rotationIndex: 0,
      lastOverDayKey: "",
      lastOverExcess: 0,
      pendingNextDayType: "",
      finePaidDayKey: ""
    };
  }
  const dp = state.dailyPenalty;
  const ROTATION = ["A", "B", "D"]; // Rotating penalties: A (deduct tomorrow), B (savings fine), D (recovery day). C (streak) excluded.

  const penaltiesEnabled = state.dailyPenaltyEnabled !== false;
  let effectiveDailyCap = baseDailyCap;
  let activePenaltyType = "";
  let activePenaltyText = "";
  let penaltyBFineAmt = 0;

  // Apply yesterday's triggered penalty today
  if (penaltiesEnabled && dp.lastOverDayKey === yesterdayKey && (Number(dp.lastOverExcess) || 0) > 0 && dp.pendingNextDayType) {
    const excess = Math.round(Number(dp.lastOverExcess) || 0);
    if (dp.pendingNextDayType === "A") {
      activePenaltyType = "A";
      effectiveDailyCap = Math.max(0, baseDailyCap - excess);
      activePenaltyText = tx("penalty_a_banner").replace("{amt}", formatMoney(excess));
    } else if (dp.pendingNextDayType === "B") {
      penaltyBFineAmt = Math.max(getPenaltyBMinFine(state.currency), Math.round(excess * 0.1));
      if (dp.finePaidDayKey !== todayKey) {
        activePenaltyType = "B";
        activePenaltyText = tx("penalty_b_banner").replace("{amt}", formatMoney(penaltyBFineAmt));
      }
    } else if (dp.pendingNextDayType === "D") {
      activePenaltyType = "D";
      effectiveDailyCap = Math.max(0, Math.round(baseDailyCap * 0.5));
      activePenaltyText = tx("penalty_d_banner");
    }
  }

  // Record today's excess if user goes over today's effective cap
  const overToday = effectiveDailyCap > 0 ? Math.max(0, spentToday - effectiveDailyCap) : 0;
  if (overToday > 0) {
    if (dp.lastOverDayKey !== todayKey) {
      const idx = Math.max(0, Number(dp.rotationIndex) || 0);
      dp.pendingNextDayType = ROTATION[idx % ROTATION.length];
      dp.rotationIndex = idx + 1;
      dp.lastOverDayKey = todayKey;
    }
    dp.lastOverExcess = Math.round(overToday);
    if (dp.pendingNextDayType === "B") {
      penaltyBFineAmt = Math.max(getPenaltyBMinFine(state.currency), Math.round(overToday * 0.1));
      if (dp.finePaidDayKey !== todayKey) {
        activePenaltyType = "B";
        activePenaltyText = tx("penalty_b_banner").replace("{amt}", formatMoney(penaltyBFineAmt));
      }
    }
  }

  const pct = effectiveDailyCap > 0 ? Math.min(100, Math.round((spentToday / effectiveDailyCap) * 100)) : 0;
  const level = overToday > 0 ? "red" : (pct >= 70 ? "amber" : "green");

  return {
    saldoLibre: Number(info.saldoLibre) || 0,
    baseDailyCap,
    effectiveDailyCap,
    spentToday,
    leftToday: Math.max(0, effectiveDailyCap - spentToday),
    overToday,
    pct,
    level,
    todayKey,
    activePenaltyType,
    activePenaltyText,
    penaltyBFineAmt,
    nextDayPenaltyType: overToday > 0 ? dp.pendingNextDayType : ""
  };
}

function applyPenaltyBSavingsFine(fineAmount) {
  const amt = Math.max(0, Math.round(Number(fineAmount) || 0));
  if (!amt) return;
  const srcAcc = findPreferredPayrollSourceAccount(amt);
  if (!srcAcc || (Number(srcAcc.balance) || 0) < amt) {
    showQuickToast(tx("no_funded_accounts_msg"));
    return;
  }
  const savAcc = (state.accounts || []).find(a => isSavingsAccount(a)) || null;
  const deducted = deductFromAccountSafe(srcAcc.id, amt).actualDeducted;
  if (savAcc) {
    applyAccountDelta(savAcc.id, deducted);
    state.lastSavingsDestAccountId = savAcc.id;
  }
  const savCat = state.categories.find(c => c.bucket === "ahorros");
  const now = new Date();
  state.movements.unshift({
    id: uid("mov"),
    type: "saving",
    title: tx("penalty_b_done").replace("{amt}", formatMoney(amt)),
    amount: amt,
    actualDeducted: deducted,
    year: state.year,
    month: state.selectedMonth,
    period: state.periodFrequency === "monthly" ? "q1" : state.period,
    day: now.getDate(),
    accountId: srcAcc.id,
    toAccountId: savAcc ? savAcc.id : "",
    categoryId: savCat ? savCat.id : ""
  });
  if (!state.dailyPenalty) state.dailyPenalty = {};
  state.dailyPenalty.finePaidDayKey = getLocalDayKey(now);
  saveState();
  showQuickToast(tx("penalty_b_done").replace("{amt}", formatMoney(amt)));
}

function renderDailyPenaltyBanner() {
  let banner = document.getElementById("dailyPenaltyBanner");
  const dpInfo = evaluateDailyPenaltyState(new Date());
  if (!dpInfo.activePenaltyType || !dpInfo.activePenaltyText) {
    if (banner) banner.classList.add("hidden");
    return;
  }
  if (!banner) {
    const anchor = document.getElementById("streakCard");
    if (!anchor || !anchor.parentNode) return;
    banner = document.createElement("div");
    banner.id = "dailyPenaltyBanner";
    banner.className = "security-pill warn";
    banner.style.cssText = "display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;";
    anchor.parentNode.insertBefore(banner, anchor);
  }
  banner.classList.remove("hidden");
  const ctaHtml = dpInfo.activePenaltyType === "B" && dpInfo.penaltyBFineAmt > 0
    ? `<button type="button" class="btn-outline" style="padding:3px 9px; font-size:11px; flex-shrink:0;" onclick="applyPenaltyBSavingsFine(${dpInfo.penaltyBFineAmt})">${escapeHtml(tx("penalty_b_btn").replace("{amt}", formatMoney(dpInfo.penaltyBFineAmt)))}</button>`
    : "";
  banner.innerHTML = `<span>${escapeHtml(dpInfo.activePenaltyText)}</span>${ctaHtml}`;
}

function syncNativeHomeWidget(availableAmount) {
  if (!window.CompiNative || typeof window.CompiNative.updateHomeWidget !== "function") return;
  try {
    const now = new Date();
    const streak = typeof getStreakCount === "function" ? getStreakCount() : 0;
    const cfg = CURRENCIES[state.currency] || CURRENCIES.COP;
    const dpInfo = evaluateDailyPenaltyState(now);
    const saldoLibre = dpInfo.saldoLibre;

    // Last expense/movement for 4x3 widget
    const lastMov = (state.movements || []).find(m => m && (m.type === "expense" || m.type === "income"));
    const lastMovTitle = lastMov ? String(lastMov.title || "").trim() : tx("widget_none_lbl");
    const lastMovAmt = lastMov
      ? `${lastMov.type === "income" ? "+" : "-"}${formatMoney(lastMov.amount)}`
      : "";

    // Next upcoming bill for 4x3 widget
    let nextBillTitle = tx("widget_none_lbl");
    let nextBillMeta = "";
    if (window.CompiPlanningV31 && typeof window.CompiPlanningV31.computeUpcomingBills === "function") {
      const bills = window.CompiPlanningV31.computeUpcomingBills(state, now);
      if (bills && bills.length > 0) {
        const b = bills[0];
        nextBillTitle = b.name;
        nextBillMeta = b.daysDelta <= 0 ? tx("bills_today") : `${b.daysDelta} d`;
      }
    }

    const payload = {
      lang: state.language || "es",
      theme: state.theme === "light" ? "light" : "dark",
      balanceLabel: tx("saldo_libre_lbl"),
      balanceText: state.discreetMode ? "••••••" : formatMoney(saldoLibre),
      balanceNumeric: Number(saldoLibre) || 0,
      dailyCapNumeric: dpInfo.effectiveDailyCap,
      spentTodayNumeric: dpInfo.spentToday,
      todayKey: dpInfo.todayKey,
      semaphoreLevel: dpInfo.level,
      penaltyType: dpInfo.activePenaltyType || dpInfo.nextDayPenaltyType || "",
      penaltyText: dpInfo.activePenaltyText || "",
      currencySymbol: cfg.symbol || "$",
      currencyDecimals: Number(cfg.decimals) || 0,
      currencyLocale: cfg.locale || "es-CO",
      discreet: Boolean(state.discreetMode),
      streakText: tx("widget_streak_short").replace("{n}", String(streak)),
      voiceLabel: tx("widget_voice_lbl"),
      photoLabel: tx("widget_photo_lbl"),
      expenseLabel: tx("widget_expense_lbl"),
      greenLabel: tx("widget_green_lbl"),
      amberLabel: tx("widget_amber_lbl"),
      redLabel: tx("widget_red_lbl"),
      todayLabel: tx("widget_today_lbl"),
      leftTodayTpl: tx("widget_left_today"),
      carefulTodayTpl: tx("widget_careful_today"),
      overTodayTpl: tx("widget_over_today"),
      lastLabel: tx("widget_last_lbl"),
      nextLabel: tx("widget_next_lbl"),
      lastMovTitle,
      lastMovAmt,
      nextBillTitle,
      nextBillMeta
    };
    window.CompiNative.updateHomeWidget(JSON.stringify(payload));
  } catch (_) {}
}

window.__compiOnWidgetAction = function (action) {
  const act = String(action || "").trim().toLowerCase();
  if (!act) return;
  // Delay slightly if app lock is currently covering the screen so user unlocks first
  const runAction = () => {
    const lockEl = document.getElementById("appLockOverlay");
    if (lockEl && !lockEl.classList.contains("hidden")) {
      setTimeout(runAction, 450);
      return;
    }
    switchTab("resumen");
    if (act === "voice") {
      if (typeof startVoiceMovementCapture === "function") startVoiceMovementCapture();
    } else if (act === "photo") {
      if (typeof openReceiptCaptureModal === "function") openReceiptCaptureModal();
    } else if (act === "expense") {
      if (typeof openMovementModal === "function") openMovementModal("expense");
    }
  };
  setTimeout(runAction, 120);
};

/* =========================================================
   v2.9 Gastos hormigas & Suscripciones (Resumen + Anual)
   ========================================================= */
function openAntExpensesFromSummary() {
  switchTab("anual");
  setTimeout(() => {
    const sec = document.getElementById("antExpensesSection");
    if (sec && typeof sec.scrollIntoView === "function") {
      sec.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, 160);
}

function renderResumenAntExpenseAlert() {
  const el = document.getElementById("antExpenseAlertStrip");
  if (!el || !window.CompiAntExpenses) return;
  const report = window.CompiAntExpenses.analyzeAll(state);
  const ant = report.ant;
  if (!ant.shouldShowSummaryAlert) {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }
  el.classList.remove("hidden");
  el.classList.toggle("warn", ant.alertLevel === "warn");
  const line = tx("ant_alert_line")
    .replace("{total}", formatMoney(ant.cycleTotal))
    .replace("{count}", String(ant.count))
    .replace("{annual}", formatMoney(ant.annualProjection));
  el.innerHTML = `
    <div class="ant-alert-left">
      <div class="ant-alert-ico" aria-hidden="true">🐜</div>
      <div style="min-width:0;">
        <div class="ant-alert-title">${escapeHtml(tx("ant_title"))} · ${escapeHtml(ant.isBiweekly ? tx("ant_sub_biweekly") : tx("ant_sub_monthly"))}</div>
        <div class="ant-alert-sub">${escapeHtml(line)}</div>
      </div>
    </div>
    <span class="ant-alert-cta">${escapeHtml(tx("ant_alert_cta"))} ›</span>
  `;
}

function renderAntExpensesCard() {
  const titleEl = document.getElementById("antExpensesSectionTitle");
  const metaEl = document.getElementById("antExpensesSectionMeta");
  const cardEl = document.getElementById("antExpensesCard");
  if (!cardEl || !window.CompiAntExpenses) return;

  const report = window.CompiAntExpenses.analyzeAll(state);
  const { ant, subscriptions, isBiweekly } = report;

  if (titleEl) titleEl.textContent = tx("ant_title");
  if (metaEl) metaEl.textContent = isBiweekly ? tx("ant_sub_biweekly") : tx("ant_sub_monthly");

  if (!report.hasAny) {
    cardEl.innerHTML = `<div class="row-sub" style="padding:6px 2px; line-height:1.45;">🐜 ${escapeHtml(tx("ant_empty_msg"))}</div>`;
    return;
  }

  let html = "";

  if (ant.count > 0) {
    const metricsHtml = isBiweekly
      ? `
        <div class="ant-metrics-grid">
          <div class="ant-metric-pill amber">
            <span>${escapeHtml(tx("ant_cycle_lbl"))}</span>
            <strong>${formatMoney(ant.cycleTotal)}</strong>
          </div>
          <div class="ant-metric-pill">
            <span>${escapeHtml(tx("ant_monthly_est_lbl"))}</span>
            <strong>${formatMoney(ant.monthlyProjection)}</strong>
          </div>
          <div class="ant-metric-pill">
            <span>${escapeHtml(tx("ant_annual_est_lbl"))}</span>
            <strong>${formatMoney(ant.annualProjection)}</strong>
          </div>
        </div>
      `
      : `
        <div class="ant-metrics-grid cols-2">
          <div class="ant-metric-pill amber">
            <span>${escapeHtml(tx("ant_cycle_lbl"))}</span>
            <strong>${formatMoney(ant.cycleTotal)}</strong>
          </div>
          <div class="ant-metric-pill">
            <span>${escapeHtml(tx("ant_annual_est_lbl"))}</span>
            <strong>${formatMoney(ant.annualProjection)}</strong>
          </div>
        </div>
      `;

    const topRowsHtml = ant.topItems.map((item) => `
      <div class="ant-list-row">
        <div class="row-main">
          <div class="row-title">${escapeHtml(item.label)}</div>
          <div class="row-sub">${escapeHtml(Number(item.count) === 1 ? tx("ant_times_one") : tx("ant_times_short").replace("{n}", String(item.count)))}</div>
        </div>
        <div class="row-right">
          <strong style="font-size:13.5px; color:var(--amber);">${formatMoney(item.total)}</strong>
        </div>
      </div>
    `).join("");

    html += `
      ${metricsHtml}
      <div class="ant-block-label">${escapeHtml(tx("ant_top_title"))}</div>
      <div>${topRowsHtml}</div>
    `;
  }

  if (subscriptions.count > 0) {
    if (ant.count > 0) {
      html += `<div class="ant-sub-divider"></div>`;
    }
    const summaryText = tx("ant_subs_summary")
      .replace("{monthly}", formatMoney(subscriptions.monthlyTotal))
      .replace("{annual}", formatMoney(subscriptions.annualTotal));

    const subRowsHtml = subscriptions.items.map((sub) => {
      const payrollLabel = isBiweekly && sub.lastPeriod
        ? (sub.lastPeriod === "q2" ? t("payroll_2") : t("payroll_1"))
        : "";
      const payrollTag = payrollLabel
        ? `<span class="ant-payroll-tag">${escapeHtml(tx("ant_subs_payroll_tag").replace("{payroll}", payrollLabel))}</span>`
        : "";
      const hikeBadge = sub.priceHikePct >= 3
        ? `<span class="bank-warn-pill" style="margin-left:6px;">${escapeHtml(tx("ant_subs_hike").replace("{pct}", String(sub.priceHikePct)))}</span>`
        : "";
      return `
        <div class="ant-list-row">
          <div class="row-main">
            <div class="row-title">${escapeHtml(sub.label)}${hikeBadge}</div>
            <div class="row-sub">${formatMoney(sub.amount * 12)}/${escapeHtml(t("mode_annual").toLowerCase())}${payrollTag}</div>
          </div>
          <div class="row-right">
            <strong style="font-size:13.5px;">${formatMoney(sub.amount)}</strong>
          </div>
        </div>
      `;
    }).join("");

    html += `
      <div class="ant-subs-head">
        <span class="ant-block-label" style="margin:0;">↻ ${escapeHtml(tx("ant_subs_title"))}</span>
        <span class="ant-subs-total">${escapeHtml(summaryText)}</span>
      </div>
      <div>${subRowsHtml}</div>
    `;
  }

  cardEl.innerHTML = html;
}

/* =========================================================
   v2.9 Bolsillos de ahorro (Presupuesto -> Ahorros)
   ========================================================= */
const POCKET_ICON_OPTIONS = ["🛡️", "🚗", "✈️", "🎓", "🏠", "💻", "🎁", "🩺", "📱", "💍", "🌴", "🏦"];
let activePocketModalIcon = "🛡️";

function computePocketPaceHint(pocket) {
  const target = Number(pocket.target) || 0;
  const saved = Number(pocket.saved) || 0;
  const remaining = Math.max(0, target - saved);
  if (remaining <= 0) {
    return target > 0 ? `🎉 ${tx("pockets_done_badge")}` : "";
  }
  if (!pocket.targetDate) return "";
  const dueTs = Date.parse(`${pocket.targetDate}T12:00:00`);
  if (Number.isNaN(dueTs)) return "";
  const daysLeft = Math.max(1, Math.ceil((dueTs - Date.now()) / 86400000));
  if (state.periodFrequency !== "monthly") {
    const cycles = Math.max(1, Math.ceil(daysLeft / 15));
    const perCycle = Math.ceil(remaining / cycles);
    return tx("pockets_plan_biweekly")
      .replace("{amt}", formatMoney(perCycle))
      .replace("{n}", String(cycles));
  }
  const months = Math.max(1, Math.ceil(daysLeft / 30));
  const perMonth = Math.ceil(remaining / months);
  return tx("pockets_plan_monthly")
    .replace("{amt}", formatMoney(perMonth))
    .replace("{n}", String(months));
}

function renderSavingsPockets() {
  const wrap = document.getElementById("savingsPocketsWrap");
  if (!wrap) return;
  if (state.budgetBucket !== "ahorros") {
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }
  wrap.classList.remove("hidden");
  const pockets = Array.isArray(state.savingsPockets) ? state.savingsPockets : [];
  const totalSaved = pockets.reduce((s, p) => s + (Number(p.saved) || 0), 0);

  const presetsHtml = pockets.length === 0
    ? `
      <div>
        <div class="sec-head" style="margin-bottom:4px;">
          <span class="sec-meta">${escapeHtml(tx("pockets_presets_lbl"))}</span>
        </div>
        <div class="pocket-presets-row">
          <button type="button" class="pocket-preset-chip" onclick="openPocketModal(null, '🛡️', tx('pockets_preset_emergency'))">🛡️ ${escapeHtml(tx("pockets_preset_emergency"))}</button>
          <button type="button" class="pocket-preset-chip" onclick="openPocketModal(null, '🚗', tx('pockets_preset_vehicle'))">🚗 ${escapeHtml(tx("pockets_preset_vehicle"))}</button>
          <button type="button" class="pocket-preset-chip" onclick="openPocketModal(null, '✈️', tx('pockets_preset_trip'))">✈️ ${escapeHtml(tx("pockets_preset_trip"))}</button>
          <button type="button" class="pocket-preset-chip" onclick="openPocketModal(null, '🎓', tx('pockets_preset_edu'))">🎓 ${escapeHtml(tx("pockets_preset_edu"))}</button>
        </div>
      </div>
    `
    : "";

  const listHtml = pockets.length
    ? `
      <div class="pockets-grid">
        ${pockets.map((p) => {
          if (p.usageMode === "in_use" && !p.completed) {
            const stats = getPocketUsageStats(p);
            const remPct = stats.budgetTotal > 0 ? Math.min(100, Math.max(0, Math.round((stats.remaining / stats.budgetTotal) * 100))) : 0;
            const perDayHtml = Number(p.usageDays) > 0
              ? `<div style="padding:7px 9px; border-radius:10px; background:var(--surface-muted); border:1px solid var(--line); font-size:12px; display:flex; justify-content:space-between;"><span>${escapeHtml(tx("duo_use_per_day_lbl").replace("{n}", String(p.usageDays)))}</span><strong>${formatMoney(Math.round(stats.remaining / Math.max(1, Number(p.usageDays))))}</strong></div>`
              : "";
            const recentExpHtml = stats.expenses.length
              ? `<div style="display:flex; flex-direction:column; gap:4px; margin-top:2px;">${stats.expenses.slice(0, 3).map((ex) => `
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:6px 0; border-top:1px solid var(--line); font-size:12.5px;">
                    <div style="min-width:0; flex:1;">
                      <div style="font-weight:600; color:var(--ink); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(ex.title)}</div>
                      <div style="font-size:11px; color:var(--ink-soft);">${ex.rubroName ? `📋 ${escapeHtml(ex.rubroName)} · ` : ""}${ex.accountName ? `${escapeHtml(ex.accountName)}` : ""}${ex.dateLabel ? `${ex.accountName ? " · " : ""}${escapeHtml(ex.dateLabel)}` : ""}</div>
                    </div>
                    <strong style="color:var(--ink); white-space:nowrap;">-${formatMoney(ex.amount)}</strong>
                    <button type="button" class="wish-del-btn" aria-label="Eliminar" onclick="deletePocketUsageExpense('${escapeHtml(p.id)}', '${escapeHtml(ex.id)}', event)">✕</button>
                  </div>
                `).join("")}</div>`
              : "";
            return `
              <div class="pocket-card" style="border-color:rgba(16,185,129,0.42);">
                <div class="pocket-top">
                  <div class="pocket-id" onclick="openPocketModal('${escapeHtml(p.id)}')">
                    <div class="pocket-ico" aria-hidden="true">${escapeHtml(p.icon || "🛡️")}</div>
                    <div style="min-width:0;">
                      <div class="pocket-name">${escapeHtml(p.name)}</div>
                      <div class="pocket-meta">${escapeHtml(tx("duo_use_spent_lbl"))}: <strong>${formatMoney(stats.spent)}</strong> / ${formatMoney(stats.budgetTotal)}</div>
                    </div>
                  </div>
                  <span class="duo-milestone-pill" style="margin:0;">${escapeHtml(tx("duo_in_use_badge"))}</span>
                </div>
                <div style="display:flex; align-items:baseline; justify-content:space-between; margin:2px 0;">
                  <span style="font-size:12px; color:var(--ink-soft);">${escapeHtml(tx("duo_use_avail_lbl"))}</span>
                  <strong style="font-size:16px; color:var(--green);">${formatMoney(stats.remaining)}</strong>
                </div>
                <div class="bar-track"><div class="bar-fill ok" style="width:${remPct}%"></div></div>
                ${perDayHtml}
                ${renderSpendingPlanHtml("pocket", p, stats)}
                ${recentExpHtml}
                <div class="pocket-actions">
                  <button type="button" class="pocket-btn primary" onclick="openPocketUsageExpenseModal('${escapeHtml(p.id)}')">${escapeHtml(tx("duo_use_add_exp_btn"))}</button>
                  ${stats.remaining > 0 ? `<button type="button" class="pocket-btn" onclick="openPocketToPersonalModal('${escapeHtml(p.id)}')">${escapeHtml(tx("duo_use_personal_btn"))}</button>` : ""}
                  <button type="button" class="pocket-btn" onclick="openPocketCloseModal('${escapeHtml(p.id)}')">${escapeHtml(tx("duo_use_close_btn"))}</button>
                </div>
              </div>
            `;
          }
          const plan = (window.CompiPlanningV31 && typeof window.CompiPlanningV31.computePocketPlan === "function")
            ? window.CompiPlanningV31.computePocketPlan(p, state.periodFrequency, new Date())
            : {
              saved: Number(p.saved) || 0,
              target: Number(p.target) || 0,
              pct: Number(p.target) > 0 ? Math.min(100, Math.round(((Number(p.saved) || 0) / Number(p.target)) * 100)) : ((Number(p.saved) || 0) > 0 ? 100 : 0),
              completed: Number(p.target) > 0 && (Number(p.saved) || 0) >= Number(p.target),
              milestones: [],
              daysLeft: 0,
              perCycle: 0
            };
          const metaLine = plan.target > 0
            ? `${formatMoney(plan.saved)} / ${formatMoney(plan.target)}`
            : formatMoney(plan.saved);
          const paceHint = computePocketPaceHint(p);
          const daysMeta = plan.daysLeft > 0
            ? ` · ${tx("pockets_days_left").replace("{n}", String(plan.daysLeft))}`
            : "";
          const milestonesHtml = plan.target > 0 && plan.milestones.length
            ? `<div class="pocket-milestones">${plan.milestones.map((ms) => `<span class="pocket-ms-pill ${ms.reached ? "reached" : ""}">${ms.pct}%</span>`).join("")}</div>`
            : "";
          const canUsePocket = plan.saved > 0 && !p.completed;
          const quickQuotaBtn = !plan.completed && !p.completed && plan.perCycle > 0
            ? `<button type="button" class="pocket-btn quota" onclick="quickDepositPocketQuota('${escapeHtml(p.id)}', ${plan.perCycle})">${escapeHtml(tx("pockets_quick_quota_btn").replace("{amt}", formatMoney(plan.perCycle)))}</button>`
            : "";
          return `
            <div class="pocket-card">
              <div class="pocket-top">
                <div class="pocket-id" onclick="openPocketModal('${escapeHtml(p.id)}')">
                  <div class="pocket-ico" aria-hidden="true">${escapeHtml(p.icon || "🛡️")}</div>
                  <div style="min-width:0;">
                    <div class="pocket-name">${escapeHtml(p.name)}</div>
                    <div class="pocket-meta">${metaLine}${escapeHtml(daysMeta)}</div>
                  </div>
                </div>
                ${plan.completed || p.completed
                  ? `<span class="pocket-done-badge">🏆 ${escapeHtml(tx("pockets_done_badge"))}</span>`
                  : `<span class="pocket-pct">${plan.target > 0 ? `${plan.pct}%` : ""}</span>`
                }
              </div>
              ${plan.target > 0 ? `<div class="bar-track"><div class="bar-fill ok" style="width:${plan.pct}%"></div></div>` : ""}
              ${milestonesHtml}
              ${paceHint && !plan.completed && !p.completed ? `<div class="pocket-plan-hint">${escapeHtml(paceHint)}</div>` : ""}
              <div class="pocket-actions">
                ${canUsePocket ? `<button type="button" class="pocket-btn ${plan.completed ? "primary" : ""}" onclick="openPocketStartUsageModal('${escapeHtml(p.id)}')">${escapeHtml(tx(plan.completed ? "duo_use_goal_btn" : "use_goal_early_btn"))}</button>` : ""}
                ${quickQuotaBtn}
                ${!p.completed ? `<button type="button" class="pocket-btn ${plan.completed ? "" : "primary"}" onclick="openPocketTransferModal('${escapeHtml(p.id)}', 'deposit')">${escapeHtml(tx("pockets_deposit_btn"))}</button>` : ""}
                ${!p.completed ? `<button type="button" class="pocket-btn" ${plan.saved <= 0 ? "disabled style=\"opacity:0.45; cursor:not-allowed;\"" : ""} onclick="openPocketTransferModal('${escapeHtml(p.id)}', 'withdraw')">${escapeHtml(tx("pockets_withdraw_btn"))}</button>` : ""}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `
    : "";

  wrap.innerHTML = `
    <div class="pockets-header-card">
      <div class="pockets-header-left">
        <div class="pockets-header-ico" aria-hidden="true">🏦</div>
        <div style="min-width:0;">
          <div class="pockets-header-title">${escapeHtml(tx("pockets_title"))}</div>
          <div class="pockets-header-sub">${pockets.length > 0 ? `${escapeHtml(tx("pockets_total_saved"))}: <strong>${formatMoney(totalSaved)}</strong>` : escapeHtml(tx("pockets_sub"))}</div>
        </div>
      </div>
      <button type="button" class="afford-entry-cta" onclick="openPocketModal()">${escapeHtml(tx("pockets_new_btn"))}</button>
    </div>
    ${presetsHtml}
    ${listHtml}
  `;
}

function selectPocketIcon(icon) {
  activePocketModalIcon = icon || "🛡️";
  document.querySelectorAll(".pocket-icon-opt").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-icon") === activePocketModalIcon);
  });
}

function openPocketModal(pocketId = null, presetIcon = "", presetName = "") {
  const pockets = Array.isArray(state.savingsPockets) ? state.savingsPockets : [];
  const p = pocketId ? pockets.find((x) => x.id === pocketId) : null;
  activePocketModalIcon = p ? (p.icon || "🛡️") : (presetIcon || "🛡️");
  const initialName = p ? p.name : (presetName || "");
  const initialTarget = p && p.target ? p.target : "";
  const initialDate = p && p.targetDate ? p.targetDate : "";

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(p ? tx("pockets_modal_edit") : tx("pockets_modal_new"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <label class="row-sub">${escapeHtml(tx("pockets_icon_lbl"))}</label>
      <div class="pocket-icon-grid">
        ${POCKET_ICON_OPTIONS.map((ico) => `
          <button type="button" class="pocket-icon-opt ${ico === activePocketModalIcon ? "active" : ""}" data-icon="${ico}" onclick="selectPocketIcon('${ico}')">${ico}</button>
        `).join("")}
      </div>
      <input id="pocketNameInput" class="input" type="text" placeholder="${escapeHtml(tx("pockets_name_ph"))}" value="${escapeHtml(initialName)}" />
      <input id="pocketTargetInput" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("pockets_target_lbl"))}" value="${initialTarget}" />
      <label class="row-sub">${escapeHtml(tx("pockets_date_lbl"))}</label>
      <input id="pocketDateInput" class="input" type="date" value="${escapeHtml(initialDate)}" />
      <button type="button" class="btn-dark" onclick="savePocket('${p ? escapeHtml(p.id) : ""}')">${t("save_btn")}</button>
      ${p ? `<button type="button" class="btn-danger" onclick="deletePocket('${escapeHtml(p.id)}')">${t("delete_btn")}</button>` : ""}
    </div>
  `);
}

function savePocket(pocketId) {
  const name = (document.getElementById("pocketNameInput")?.value || "").trim();
  const target = parseRawNumberInput(document.getElementById("pocketTargetInput")?.value || "");
  const targetDate = (document.getElementById("pocketDateInput")?.value || "").trim();
  if (!name) return;
  if (!Array.isArray(state.savingsPockets)) state.savingsPockets = [];
  if (pocketId) {
    const existing = state.savingsPockets.find((x) => x.id === pocketId);
    if (existing) {
      existing.name = name;
      existing.icon = activePocketModalIcon || "🛡️";
      existing.target = Math.max(0, Number(target) || 0);
      existing.targetDate = targetDate;
    }
  } else {
    state.savingsPockets.push({
      id: uid("pocket"),
      name,
      icon: activePocketModalIcon || "🛡️",
      target: Math.max(0, Number(target) || 0),
      saved: 0,
      targetDate,
      createdAt: Date.now()
    });
  }
  closeModal();
  saveState();
}

function deletePocket(pocketId) {
  if (!Array.isArray(state.savingsPockets)) return;
  const p = state.savingsPockets.find((x) => x.id === pocketId);
  if (!p) return;
  const savedAmt = Math.max(0, Number(p.saved) || 0);
  if (savedAmt > 0 && state.accounts.length > 0) {
    const accOpts = state.accounts.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`).join("");
    showModalHtml(`
      <div class="modal-head">
        <span class="modal-title">${escapeHtml(tx("return_balance_title"))}</span>
        <button class="icon-btn" onclick="closeModal()">✕</button>
      </div>
      <div class="field-group">
        <p class="row-sub">${escapeHtml(tx("return_balance_desc").replace("{name}", p.name).replace("{amt}", formatMoney(savedAmt)))}</p>
        <select id="returnPocketAcc" class="select">${accOpts}</select>
        <button type="button" class="btn-danger" onclick="confirmDeletePocketWithRefund('${escapeHtml(p.id)}')">${t("delete_btn")}</button>
      </div>
    `);
    return;
  }
  state.movements = (state.movements || []).filter(m => !(m && m.type === "saving" && m.pocketId === pocketId));
  state.savingsPockets = state.savingsPockets.filter((x) => x.id !== pocketId);
  if (computeNetSavings(state.movements.filter(matchesCurrentPeriod)) <= 0 && state.monthlyChallengeProgress) {
    state.monthlyChallengeProgress.payFirst = 0;
  }
  closeModal();
  saveState();
}

function confirmDeletePocketWithRefund(pocketId) {
  const p = (state.savingsPockets || []).find((x) => x.id === pocketId);
  if (!p) return;
  const savedAmt = Math.max(0, Number(p.saved) || 0);
  const accId = document.getElementById("returnPocketAcc")?.value || "";
  if (accId && savedAmt > 0) {
    applyAccountDelta(accId, savedAmt);
    const now = new Date();
    state.movements.unshift({
      id: uid("mov"),
      type: "transfer",
      title: `${tx("withdrawal_history_prefix")} · ${p.icon || "🛡️"} ${p.name}`,
      amount: savedAmt,
      actualDeducted: savedAmt,
      year: state.year,
      month: state.selectedMonth,
      period: state.periodFrequency === "monthly" ? "q1" : state.period,
      day: now.getDate(),
      accountId: "",
      toAccountId: accId,
      categoryId: "",
      pocketId: p.id,
      isNeutralWithdrawal: true
    });
  }
  state.movements = (state.movements || []).filter(m => !(m && m.type === "saving" && m.pocketId === pocketId));
  state.savingsPockets = state.savingsPockets.filter((x) => x.id !== pocketId);
  if (computeNetSavings(state.movements.filter(matchesCurrentPeriod)) <= 0 && state.monthlyChallengeProgress) {
    state.monthlyChallengeProgress.payFirst = 0;
  }
  closeModal();
  saveState();
}

function openPocketTransferModal(pocketId, mode) {
  const pockets = Array.isArray(state.savingsPockets) ? state.savingsPockets : [];
  const p = pockets.find((x) => x.id === pocketId);
  if (!p) return;
  const isWithdraw = mode === "withdraw";
  if (!isWithdraw && getFundedSourceAccounts(false).length === 0) {
    openFundingRequiredModal(`${p.icon || "🛡️"} ${p.name}`);
    return;
  }

  let accountsHtml = "";
  let disableSave = false;
  if (isWithdraw) {
    const fundedSavings = (state.accounts || []).filter(a => isSavingsAccount(a) && (Number(a.balance) || 0) > 0);
    const linkedMov = (state.movements || []).find(m => m && m.pocketId === p.id && m.toAccountId);
    const prefFromId = (linkedMov && fundedSavings.some(a => a.id === linkedMov.toAccountId))
      ? linkedMov.toAccountId
      : (fundedSavings[0]?.id || "");
    const opAccs = (state.accounts || []).filter(a => !isSavingsAccount(a));
    const destAccs = opAccs.length ? opAccs : (state.accounts || []);
    const fromSelect = fundedSavings.length
      ? `
        <label class="row-sub">${escapeHtml(tx("purpose_from_acc_lbl"))}</label>
        <select id="pocketWithdrawFromAcc" class="select">
          ${fundedSavings.map(a => `<option value="${escapeHtml(a.id)}" ${a.id === prefFromId ? "selected" : ""}>🐷 ${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`).join("")}
        </select>
      `
      : "";
    const toSelect = destAccs.length
      ? `
        <label class="row-sub">${escapeHtml(tx("purpose_to_acc_lbl"))}</label>
        <select id="pocketTransferAcc" class="select">
          ${destAccs.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`).join("")}
        </select>
      `
      : "";
    accountsHtml = `${fromSelect}${toSelect}`;
  } else {
    const selectableAccs = getFundedSourceAccounts(false);
    disableSave = state.accounts.length > 0 && selectableAccs.length === 0;
    const fromSelect = state.accounts.length
      ? (selectableAccs.length
        ? `
          <label class="row-sub">${escapeHtml(tx("purpose_from_acc_lbl"))}</label>
          <select id="pocketTransferAcc" class="select">
            ${selectableAccs.map(a => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>`).join("")}
          </select>
        `
        : `<div class="row-sub" style="color:var(--red);">${escapeHtml(tx("no_funded_accounts_msg"))}</div>`)
      : "";
    const firstFromId = selectableAccs[0] ? selectableAccs[0].id : "";
    const destSelect = state.accounts.length
      ? `
        <label class="row-sub">${escapeHtml(tx("purpose_to_acc_lbl"))}</label>
        ${renderSavingsDestPicker("pocketDepositToAcc", "pocketTransferAcc", false, firstFromId)}
      `
      : "";
    accountsHtml = `${fromSelect}${destSelect}`;
  }

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(p.icon || "🛡️")} ${escapeHtml(isWithdraw ? tx("pockets_withdraw_btn") : tx("pockets_deposit_btn"))} · ${escapeHtml(p.name)}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="row-sub">${escapeHtml(tx("pockets_total_saved"))}: <strong>${formatMoney(p.saved || 0)}</strong></div>
      <input id="pocketTransferAmount" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("pockets_amount_lbl"))}" />
      ${accountsHtml}
      <div id="pocketTransferError" class="row-sub hidden" style="color:var(--red);"></div>
      <button type="button" class="btn-dark" ${disableSave ? "disabled" : ""} onclick="confirmPocketTransfer('${escapeHtml(p.id)}', '${isWithdraw ? "withdraw" : "deposit"}')">${t("save_btn")}</button>
    </div>
  `);
}

function confirmPocketTransfer(pocketId, mode) {
  const pockets = Array.isArray(state.savingsPockets) ? state.savingsPockets : [];
  const p = pockets.find((x) => x.id === pocketId);
  if (!p) return;
  const amount = parseRawNumberInput(document.getElementById("pocketTransferAmount")?.value || "");
  if (!amount || amount <= 0) return;

  const accSelect = document.getElementById("pocketTransferAcc");
  const accId = accSelect ? accSelect.value : "";
  const acc = accId ? state.accounts.find((a) => a.id === accId) : null;
  const errEl = document.getElementById("pocketTransferError");
  const now = new Date();
  const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  if (mode === "withdraw") {
    if (amount > (Number(p.saved) || 0)) {
      if (errEl) {
        errEl.textContent = tx("pockets_insufficient");
        errEl.classList.remove("hidden");
      }
      return;
    }
    const fromSavingsId = document.getElementById("pocketWithdrawFromAcc")?.value || "";
    if (fromSavingsId && accId && fromSavingsId === accId) {
      if (errEl) {
        errEl.textContent = tx("same_account_err");
        errEl.classList.remove("hidden");
      }
      return;
    }
    p.saved = Math.max(0, (Number(p.saved) || 0) - amount);
    let actualMoved = amount;
    if (fromSavingsId) {
      actualMoved = deductFromAccountSafe(fromSavingsId, amount).actualDeducted;
    }
    if (acc) applyAccountDelta(acc.id, fromSavingsId ? actualMoved : amount);
    state.movements.unshift({
      id: uid("mov"),
      type: "transfer",
      title: `${tx("withdrawal_history_prefix")} · ${p.icon || "🛡️"} ${p.name}`,
      amount,
      actualDeducted: fromSavingsId ? actualMoved : amount,
      year: state.year,
      month: state.selectedMonth,
      period: state.periodFrequency === "monthly" ? "q1" : state.period,
      day: now.getDate(),
      accountId: fromSavingsId,
      toAccountId: acc ? acc.id : "",
      categoryId: "",
      pocketId: p.id,
      date: dateStr,
      isNeutralWithdrawal: true
    });
    if (computeNetSavings(state.movements.filter(matchesCurrentPeriod)) <= 0 && state.monthlyChallengeProgress) {
      state.monthlyChallengeProgress.payFirst = 0;
    }
    closeModal();
    saveState();
    showQuickToast(tx("pockets_withdraw_toast").replace("{name}", p.name));
    return;
  }

  if (acc && amount > (Number(acc.balance) || 0)) {
    if (errEl) {
      errEl.textContent = tx("insufficient_balance_err").replace("{acc}", acc.name).replace("{bal}", formatMoney(acc.balance));
      errEl.classList.remove("hidden");
    }
    return;
  }
  const rawDestId = document.getElementById("pocketDepositToAcc")?.value || "";
  const toAccountId = (rawDestId && rawDestId !== "__create_savings__" && rawDestId !== accId) ? rawDestId : "";
  const destAcc = toAccountId ? state.accounts.find((a) => a.id === toAccountId) : null;

  p.saved = (Number(p.saved) || 0) + amount;
  const actualDeducted = acc ? deductFromAccountSafe(acc.id, amount).actualDeducted : amount;
  if (destAcc) {
    applyAccountDelta(destAcc.id, actualDeducted);
    state.lastSavingsDestAccountId = destAcc.id;
  }

  const movId = uid("mov");
  state.movements.unshift({
    id: movId,
    type: "saving",
    title: `${p.icon || "🛡️"} ${p.name}`,
    amount,
    actualDeducted,
    accountId: acc ? acc.id : "",
    toAccountId: destAcc ? destAcc.id : "",
    categoryId: "",
    pocketId: p.id,
    year: state.year,
    month: state.selectedMonth,
    period: state.periodFrequency === "monthly" ? "q1" : state.period,
    day: now.getDate(),
    date: dateStr
  });
  closeModal();
  saveState();
  showQuickToast(tx("pockets_deposit_toast").replace("{name}", p.name), () => openMovementModal("saving", movId));
}

/* =========================================================
   v3.0 Boot Splash, Saldo Libre, Search, Split Bill,
   Month Comparison, Debt Payoff Planner & Monthly Wrapped
   ========================================================= */
let movimientosSearchPlaceholderGuard = null;
let resumenHeroFace = "available";
let movementsSearchQuery = "";
let debtPlanStrategy = "snowball";
let debtPlanExtraMonthly = 0;
let lastSplitWhatsAppMessage = "";
let wrappedHideAmounts = false;

const bootSplashStartedAt = Date.now();
let bootSplashDismissed = false;

function dismissBootSplash(immediate = false) {
  if (bootSplashDismissed) return;
  bootSplashDismissed = true;
  const splash = document.getElementById("appBootSplash");
  const taglineEl = document.getElementById("appBootTagline");
  if (taglineEl && typeof tx === "function") {
    taglineEl.textContent = tx("boot_tagline");
  }

  // On native Android, MainActivity runs the single 60fps Halo líquido splash from 0ms without double-layer flicker
  if (window.CompiNative && typeof window.CompiNative.onAppReady === "function") {
    if (splash) splash.style.display = "none";
    try { window.CompiNative.onAppReady(); } catch (_) {}
    return;
  }

  if (!splash) return;
  const elapsed = Date.now() - bootSplashStartedAt;
  const minHoldMs = immediate ? 0 : 1900;
  const waitMs = Math.max(0, minHoldMs - elapsed);
  setTimeout(() => {
    requestAnimationFrame(() => {
      splash.classList.add("fade-out");
      setTimeout(() => {
        if (splash && splash.parentNode) splash.style.display = "none";
      }, 520);
    });
  }, waitMs);
}
setTimeout(() => dismissBootSplash(false), 3200);

/* --- Point 1: Interactive 2-Face Hero Card (Disponible total <-> Saldo libre) --- */
function toggleResumenHeroFace() {
  resumenHeroFace = resumenHeroFace === "available" ? "saldo_libre" : "available";
  renderSaldoLibreLine();
}

function renderSaldoLibreLine() {
  if (!window.CompiInsightsV3) return;
  const info = window.CompiInsightsV3.computeSaldoLibre(state, new Date());
  const isAvail = resumenHeroFace === "available";
  const faceAvail = document.getElementById("heroFaceAvailable");
  const faceFree = document.getElementById("heroFaceSaldoLibre");
  if (faceAvail && faceFree) {
    faceAvail.classList.toggle("hidden", !isAvail);
    faceFree.classList.toggle("hidden", isAvail);
  }
  const dotAvail = document.getElementById("heroDotAvail");
  const dotFree = document.getElementById("heroDotFree");
  if (dotAvail) dotAvail.classList.toggle("active", isAvail);
  if (dotFree) dotFree.classList.toggle("active", !isAvail);

  const freeTitle = document.getElementById("heroSaldoLibreTitle");
  if (freeTitle) freeTitle.textContent = tx("saldo_libre_lbl");

  const valText = info.saldoLibre < 0
    ? `-${formatMoney(Math.abs(info.saldoLibre))}`
    : formatMoney(info.saldoLibre);

  // Populate Face 2 (Saldo libre) values & localized labels
  const freeValEl = document.getElementById("heroSaldoLibreVal");
  if (freeValEl) {
    freeValEl.textContent = valText;
    freeValEl.style.color = info.saldoLibre < 0 ? "#F87171" : (info.committedTotal > 0 && info.saldoLibre < info.availableTotal * 0.3 ? "#FBBF24" : "");
  }
  const freeCurrEl = document.getElementById("heroSaldoLibreCurrencyCode");
  if (freeCurrEl) freeCurrEl.textContent = state.currency || "COP";
  const commLbl = document.getElementById("heroCommittedLbl");
  if (commLbl) commLbl.textContent = tx("hero_committed_short");
  const commVal = document.getElementById("heroCommittedVal");
  if (commVal) {
    commVal.textContent = info.committedTotal > 0 ? `-${formatMoney(info.committedTotal)}` : formatMoney(0);
    commVal.style.color = info.committedTotal > 0 ? "#FBBF24" : "";
  }
  const dailyLbl = document.getElementById("heroDailySafeLbl");
  if (dailyLbl) dailyLbl.textContent = tx("hero_per_day_short");
  const dailyVal = document.getElementById("heroDailySafeVal");
  if (dailyVal) dailyVal.textContent = formatMoney(info.dailySafeBudget);
  const daysLbl = document.getElementById("heroDaysPaydayLbl");
  if (daysLbl) daysLbl.textContent = tx("hero_next_pay_short");
  const daysVal = document.getElementById("heroDaysPaydayVal");
  if (daysVal) {
    daysVal.textContent = `${info.daysUntilNextPayday} d`;
    daysVal.style.whiteSpace = "nowrap";
  }
}

function openSaldoLibreModal() {
  if (!window.CompiInsightsV3) return;
  const info = window.CompiInsightsV3.computeSaldoLibre(state, new Date());
  const kindLabel = (k) => {
    if (k === "fixed") return tx("saldo_libre_kind_fixed");
    if (k === "debt") return tx("saldo_libre_kind_debt");
    return tx("saldo_libre_kind_sub");
  };
  const itemsHtml = info.commitments.length
    ? info.commitments.map((c) => `
      <div class="ant-list-row">
        <div class="row-main">
          <div class="row-title">${escapeHtml(c.name)}</div>
          <div class="row-sub">${escapeHtml(kindLabel(c.kind))}${c.dueDay ? ` · ${t("pay_day_lbl")} ${c.dueDay}` : ""}</div>
        </div>
        <div class="row-right"><strong style="color:var(--amber);">-${formatMoney(c.amount)}</strong></div>
      </div>
    `).join("")
    : `<div class="row-sub" style="padding:6px 0;">${escapeHtml(tx("saldo_libre_none"))}</div>`;

  const freeText = info.saldoLibre < 0
    ? `-${formatMoney(Math.abs(info.saldoLibre))}`
    : formatMoney(info.saldoLibre);

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">💵 ${escapeHtml(tx("saldo_libre_modal_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="ant-metrics-grid cols-2">
        <div class="ant-metric-pill">
          <span>${escapeHtml(tx("saldo_libre_avail"))}</span>
          <strong>${formatMoney(info.availableTotal)}</strong>
        </div>
        <div class="ant-metric-pill ${info.committedTotal > 0 ? "amber" : ""}">
          <span>${escapeHtml(tx("saldo_libre_committed"))}</span>
          <strong>${info.committedTotal > 0 ? `-${formatMoney(info.committedTotal)}` : formatMoney(0)}</strong>
        </div>
      </div>
      <div class="ant-metrics-grid cols-2">
        <div class="ant-metric-pill">
          <span>${escapeHtml(tx("saldo_libre_lbl"))}</span>
          <strong style="color:${info.saldoLibre < 0 ? "var(--red)" : "var(--green)"};">${freeText}</strong>
        </div>
        <div class="ant-metric-pill">
          <span>${escapeHtml(tx("saldo_libre_daily_tip"))}</span>
          <strong>${formatMoney(info.dailySafeBudget)}</strong>
        </div>
      </div>
      <div class="row-sub">${escapeHtml(tx("saldo_libre_days"))}: <strong>${info.daysUntilNextPayday}</strong></div>
      <div class="ant-block-label">${escapeHtml(tx("saldo_libre_upcoming"))}</div>
      <div class="card-box" style="padding:8px 12px;">${itemsHtml}</div>
    </div>
  `);
}

/* --- Point 2: Movements Instant Search & Month-over-Month Comparison --- */
function onMovementsSearchInput(val) {
  movementsSearchQuery = String(val || "");
  renderResumen();
}

function clearMovementsSearch() {
  movementsSearchQuery = "";
  const inp = document.getElementById("movementsSearchInput");
  if (inp) inp.value = "";
  renderResumen();
}

function renderMonthComparisonStrip(isMonthly = true) {
  const el = document.getElementById("monthComparisonStrip");
  if (!el || !window.CompiInsightsV3) return;
  if (!isMonthly) {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }
  const comp = window.CompiInsightsV3.computeMonthComparison(state);
  if (!comp.hasPrev) {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }
  el.classList.remove("hidden", "good", "warn");
  const isDown = comp.totalDeltaPct <= 0;
  el.classList.add(isDown ? "good" : "warn");
  const diffAmt = Math.abs(comp.currentTotal - comp.prevTotal);
  const mainLine = (isDown ? tx("comp_down") : tx("comp_up"))
    .replace("{pct}", String(Math.abs(comp.totalDeltaPct)))
    .replace("{amt}", formatMoney(diffAmt));
  const extraCat = comp.bestSavingCategory
    ? ` ${tx("comp_best_cat").replace("{pct}", String(comp.bestSavingCategory.pct)).replace("{cat}", comp.bestSavingCategory.name)}`
    : "";
  el.innerHTML = `<span>${escapeHtml(mainLine + extraCat)}</span>`;
}

/* --- Point 3: Dividir cuenta con amigos (Split Bill -> Expense + Me deben + WhatsApp) --- */
function openSplitBillModal() {
  const fundedAccs = getFundedSourceAccounts(false);
  const selectable = fundedAccs.length ? fundedAccs : (state.accounts || []);
  const accOptions = selectable.map((a) => `
    <option value="${escapeHtml(a.id)}">${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>
  `).join("");
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">🧾 ${escapeHtml(tx("split_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <input id="splitConceptInput" class="input" type="text" placeholder="${escapeHtml(tx("split_concept_ph"))}" />
      <div class="row-2">
        <input id="splitTotalInput" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("split_total_ph"))}" oninput="updateSplitBillPreview()" />
        <select id="splitTipSelect" class="select" onchange="updateSplitBillPreview()">
          <option value="0">${escapeHtml(tx("split_tip_lbl"))}: 0%</option>
          <option value="10">${escapeHtml(tx("split_tip_lbl"))}: 10%</option>
          <option value="15">${escapeHtml(tx("split_tip_lbl"))}: 15%</option>
        </select>
      </div>
      <label class="row-sub">${escapeHtml(tx("split_people_lbl"))}</label>
      <input id="splitPeopleInput" class="input" type="number" min="2" max="20" value="2" oninput="updateSplitBillPreview()" />
      <input id="splitFriendsInput" class="input" type="text" placeholder="${escapeHtml(tx("split_friends_ph"))}" />
      ${state.accounts.length ? `
        <label class="row-sub">${escapeHtml(tx("purpose_from_acc_lbl"))}</label>
        <select id="splitAccSelect" class="select">${accOptions}</select>
      ` : ""}
      <div id="splitPreviewBox" class="ant-metrics-grid cols-2">
        <div class="ant-metric-pill">
          <span>${escapeHtml(tx("split_your_share"))}</span>
          <strong id="splitYourShareVal">${formatMoney(0)}</strong>
        </div>
        <div class="ant-metric-pill amber">
          <span>${escapeHtml(tx("split_each_friend"))}</span>
          <strong id="splitFriendShareVal">${formatMoney(0)}</strong>
        </div>
      </div>
      <button type="button" class="btn-dark" onclick="saveSplitBill()">${escapeHtml(tx("split_save_btn"))}</button>
    </div>
  `);
}

function roundForCurrency(val) {
  const cfg = CURRENCIES[state.currency] || CURRENCIES.COP;
  const factor = Math.pow(10, cfg.decimals || 0);
  return Math.round((Number(val) || 0) * factor) / factor;
}

function updateSplitBillPreview() {
  const baseTotal = parseRawNumberInput(document.getElementById("splitTotalInput")?.value || "") || 0;
  const tipPct = Number(document.getElementById("splitTipSelect")?.value) || 0;
  const people = Math.max(2, Math.min(20, Number(document.getElementById("splitPeopleInput")?.value) || 2));
  const grandTotal = roundForCurrency(baseTotal * (1 + tipPct / 100));
  const each = grandTotal > 0 ? roundForCurrency(grandTotal / people) : 0;
  const yEl = document.getElementById("splitYourShareVal");
  const fEl = document.getElementById("splitFriendShareVal");
  if (yEl) yEl.textContent = formatMoney(each);
  if (fEl) fEl.textContent = formatMoney(each);
}

function saveSplitBill() {
  const concept = (document.getElementById("splitConceptInput")?.value || "").trim() || tx("split_title");
  const baseTotal = parseRawNumberInput(document.getElementById("splitTotalInput")?.value || "") || 0;
  const tipPct = Number(document.getElementById("splitTipSelect")?.value) || 0;
  const people = Math.max(2, Math.min(20, Number(document.getElementById("splitPeopleInput")?.value) || 2));
  if (baseTotal <= 0) return;

  const grandTotal = roundForCurrency(baseTotal * (1 + tipPct / 100));
  const eachShare = roundForCurrency(grandTotal / people);
  const friendsCount = people - 1;
  const rawNames = (document.getElementById("splitFriendsInput")?.value || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const accSel = document.getElementById("splitAccSelect");
  const accId = accSel ? accSel.value : (state.accounts[0] ? state.accounts[0].id : "");
  const now = new Date();
  const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const actualDeducted = accId ? deductFromAccountSafe(accId, eachShare).actualDeducted : eachShare;
  state.movements.unshift({
    id: uid("mov"),
    type: "expense",
    title: `${concept} (1/${people})`,
    amount: eachShare,
    actualDeducted,
    year: state.year,
    month: state.selectedMonth,
    period: state.periodFrequency === "monthly" ? "q1" : state.period,
    day: now.getDate(),
    date: dateStr,
    accountId: accId,
    categoryId: ""
  });

  // v3.4.0: Deduct friends' share from paying account as neutral loan outflow (so collecting reimbursements restores exact balance)
  const lentTotal = roundForCurrency(Math.max(0, grandTotal - eachShare));
  if (lentTotal > 0 && accId) {
    const lentDeducted = deductFromAccountSafe(accId, lentTotal).actualDeducted;
    if (lentDeducted > 0) {
      state.movements.unshift({
        id: uid("mov"),
        type: "transfer",
        title: `${concept} · ${tx("split_loan_outflow_lbl")}`,
        amount: lentTotal,
        actualDeducted: lentDeducted,
        year: state.year,
        month: state.selectedMonth,
        period: state.periodFrequency === "monthly" ? "q1" : state.period,
        day: now.getDate(),
        date: dateStr,
        accountId: accId,
        toAccountId: "",
        categoryId: "",
        isLoanOutflow: true
      });
    }
  }

  // 2. Create "Me deben" (lent) entries for each friend automatically
  for (let i = 0; i < friendsCount; i += 1) {
    const friendName = rawNames[i] || `${tx("friend_prefix")} ${i + 1}`;
    state.debts.unshift({
      id: uid("debt"),
      debtType: "lent",
      name: `${friendName} · ${concept}`,
      totalAmount: eachShare,
      installments: 1,
      alreadyPaid: 0,
      balance: eachShare,
      quota: eachShare,
      cutDay: 20,
      dueDay: now.getDate(),
      paidHistory: []
    });
  }

  lastSplitWhatsAppMessage = tx("split_wa_msg")
    .replace("{title}", concept)
    .replace("{total}", formatMoneyRaw(grandTotal))
    .replace("{each}", formatMoneyRaw(eachShare));

  saveState();
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">${escapeHtml(tx("split_saved_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="card-box" style="font-size:12.5px; line-height:1.45; color:var(--ink-soft);">
        ${escapeHtml(lastSplitWhatsAppMessage)}
      </div>
      <button type="button" class="btn-dark" onclick="copySplitWhatsAppMessage()">📋 ${escapeHtml(tx("split_copy_wa"))}</button>
      <button type="button" class="btn-outline block" onclick="closeModal(); switchTab('deudas'); setDebtFilter('peer');">${escapeHtml(t("filter_peers"))}</button>
    </div>
  `);
}

function copySplitWhatsAppMessage() {
  if (!lastSplitWhatsAppMessage) return;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lastSplitWhatsAppMessage);
    }
  } catch (_) {}
  showQuickToast(tx("split_copied_toast"));
}

/* --- Point 5: Smart Debt Payoff Planner --- */
function setDebtPlanStrategy(strat) {
  debtPlanStrategy = strat === "avalanche" ? "avalanche" : "snowball";
  renderDebtStrategyCard();
}

function onDebtExtraInput(val) {
  debtPlanExtraMonthly = Math.max(0, parseRawNumberInput(val) || 0);
  renderDebtStrategyCard(true);
}

function renderDebtStrategyCard(skipInputValue = false) {
  const el = document.getElementById("debtStrategyCard");
  if (!el || !window.CompiInsightsV3) return;
  const plan = window.CompiInsightsV3.computeDebtPayoffPlan(state, debtPlanExtraMonthly, debtPlanStrategy);
  if (!plan.hasDebts) {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }
  el.classList.remove("hidden");
  const extraInputVal = debtPlanExtraMonthly > 0 ? debtPlanExtraMonthly : "";
  const savedBadge = plan.monthsSaved > 0
    ? `<span class="duo-milestone-pill">${escapeHtml(tx("debt_plan_saved_months").replace("{n}", String(plan.monthsSaved)))}</span>`
    : "";

  if (skipInputValue && el.querySelector("#debtPlanMetricsBox")) {
    const metricsBox = el.querySelector("#debtPlanMetricsBox");
    metricsBox.innerHTML = `
      <div class="ant-metric-pill">
        <span>${escapeHtml(tx("debt_plan_first"))}</span>
        <strong>${escapeHtml(plan.priorityDebt ? plan.priorityDebt.name : "—")}</strong>
      </div>
      <div class="ant-metric-pill">
        <span>${escapeHtml(tx("debt_plan_time"))}</span>
        <strong>${escapeHtml(Number(plan.newMonths) === 1 ? tx("debt_plan_month_one") : tx("debt_plan_months").replace("{n}", String(plan.newMonths)))}</strong>
      </div>
    `;
    const badgeSlot = el.querySelector("#debtPlanSavedSlot");
    if (badgeSlot) badgeSlot.innerHTML = savedBadge;
    return;
  }

  el.innerHTML = `
    <div class="debt-plan-card">
      <div class="debt-plan-head">
        <span class="debt-plan-title">🧭 ${escapeHtml(tx("debt_plan_title"))}</span>
        <div id="debtPlanSavedSlot">${savedBadge}</div>
      </div>
      <div class="segmented cols-2">
        <button type="button" class="seg-btn ${debtPlanStrategy === "snowball" ? "active" : ""}" onclick="setDebtPlanStrategy('snowball')">${escapeHtml(tx("debt_plan_snowball"))}</button>
        <button type="button" class="seg-btn ${debtPlanStrategy === "avalanche" ? "active" : ""}" onclick="setDebtPlanStrategy('avalanche')">${escapeHtml(tx("debt_plan_avalanche"))}</button>
      </div>
      <input id="debtExtraMonthlyInput" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("debt_plan_extra_ph"))}" value="${extraInputVal}" oninput="onDebtExtraInput(this.value)" />
      <div id="debtPlanMetricsBox" class="debt-plan-metrics">
        <div class="ant-metric-pill">
          <span>${escapeHtml(tx("debt_plan_first"))}</span>
          <strong>${escapeHtml(plan.priorityDebt ? plan.priorityDebt.name : "—")}</strong>
        </div>
        <div class="ant-metric-pill">
          <span>${escapeHtml(tx("debt_plan_time"))}</span>
          <strong>${escapeHtml(Number(plan.newMonths) === 1 ? tx("debt_plan_month_one") : tx("debt_plan_months").replace("{n}", String(plan.newMonths)))}</strong>
        </div>
      </div>
    </div>
  `;
}

/* --- Point 6: Monthly Wrapped ("Tu mes en 1 tarjeta") --- */
function openMonthlyWrappedModal(hideAmounts = wrappedHideAmounts) {
  if (!window.CompiInsightsV3) return;
  wrappedHideAmounts = Boolean(hideAmounts);
  const w = window.CompiInsightsV3.computeMonthlyWrapped(state);
  const monthName = t("months")[state.selectedMonth] || "";
  const maskVal = (val) => (wrappedHideAmounts || state.discreetMode) ? "••••" : formatMoney(val);

  const bestCatText = w.comparison && w.comparison.bestSavingCategory
    ? `🏆 ${tx("comp_best_cat").replace("{pct}", String(w.comparison.bestSavingCategory.pct)).replace("{cat}", w.comparison.bestSavingCategory.name)}`
    : `🔥 ${w.streakTotal} ${tx("wrapped_streak_lbl").toLowerCase()} · ${w.savingsRate}% ${tx("wrapped_rate_lbl").toLowerCase()}`;

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">✨ ${escapeHtml(tx("wrapped_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="wrapped-card" id="monthlyWrappedCardPreview">
        <div class="wrapped-top">
          <div>
            <div style="font-size:12px; color:#93C5FD; font-weight:800;">Compi!</div>
            <div style="font-size:16px; font-weight:800;">${escapeHtml(monthName)} ${state.year}</div>
          </div>
          <span class="wrapped-score">${escapeHtml(tx("wrapped_score").replace("{n}", String(w.score)))}</span>
        </div>
        <div class="wrapped-grid">
          <div class="wrapped-stat">
            <span>${escapeHtml(tx("wrapped_saved_lbl"))}</span>
            <strong style="color:#34D399;">${maskVal(w.saved)}</strong>
          </div>
          <div class="wrapped-stat">
            <span>${escapeHtml(tx("wrapped_rate_lbl"))}</span>
            <strong>${w.savingsRate}%</strong>
          </div>
          <div class="wrapped-stat">
            <span>${escapeHtml(tx("wrapped_streak_lbl"))}</span>
            <strong>🔥 ${w.streakTotal}</strong>
          </div>
          <div class="wrapped-stat">
            <span>${escapeHtml(tx("wrapped_moves_lbl"))}</span>
            <strong>${w.movementsCount}</strong>
          </div>
        </div>
        <div class="wrapped-badge-row">${escapeHtml(bestCatText)}</div>
      </div>
      <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; color:var(--ink-soft); cursor:pointer;">
        <input type="checkbox" ${wrappedHideAmounts ? "checked" : ""} onchange="openMonthlyWrappedModal(this.checked)" />
        ${escapeHtml(tx("wrapped_hide_amounts"))}
      </label>
      <button type="button" class="btn-dark" onclick="downloadMonthlyWrappedPng()">📸 ${escapeHtml(tx("wrapped_save_img"))}</button>
    </div>
  `);
}

function downloadMonthlyWrappedPng() {
  if (!window.CompiInsightsV3) return;
  try {
    const w = window.CompiInsightsV3.computeMonthlyWrapped(state);
    const monthName = t("months")[state.selectedMonth] || "";
    const maskVal = (val) => (wrappedHideAmounts || state.discreetMode) ? "••••" : formatMoney(val);

    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 1100;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 900, 1100);
    grad.addColorStop(0, "#121A36");
    grad.addColorStop(0.55, "#0B1020");
    grad.addColorStop(1, "#0B2228");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 1100);

    ctx.fillStyle = "#60A5FA";
    ctx.font = "bold 42px sans-serif";
    ctx.fillText("Compi!", 64, 108);

    ctx.fillStyle = "#F8FAFC";
    ctx.font = "bold 54px sans-serif";
    ctx.fillText(`${monthName} ${state.year}`, 64, 182);

    ctx.fillStyle = "#34D399";
    ctx.font = "bold 34px sans-serif";
    ctx.fillText(tx("wrapped_score").replace("{n}", String(w.score)), 64, 245);

    const drawBox = (x, y, label, val, valColor = "#F8FAFC") => {
      ctx.fillStyle = "rgba(255,255,255,0.07)";
      ctx.fillRect(x, y, 365, 190);
      ctx.fillStyle = "#94A3B8";
      ctx.font = "26px sans-serif";
      ctx.fillText(label, x + 28, y + 60);
      ctx.fillStyle = valColor;
      ctx.font = "bold 46px sans-serif";
      ctx.fillText(val, x + 28, y + 138);
    };

    drawBox(64, 320, tx("wrapped_saved_lbl"), maskVal(w.saved), "#34D399");
    drawBox(471, 320, tx("wrapped_rate_lbl"), `${w.savingsRate}%`);
    drawBox(64, 545, tx("wrapped_streak_lbl"), `🔥 ${w.streakTotal}`);
    drawBox(471, 545, tx("wrapped_moves_lbl"), String(w.movementsCount));

    ctx.fillStyle = "#94A3B8";
    ctx.font = "26px sans-serif";
    ctx.fillText("Compi! · 50/30/20", 64, 1015);

    const dataUrl = canvas.toDataURL("image/png");
    const base64 = dataUrl.split(",")[1] || "";
    const fileName = `Compi_${monthName}_${state.year}.png`;

    if (window.CompiNative && typeof window.CompiNative.saveBinaryFile === "function") {
      window.CompiNative.saveBinaryFile(fileName, base64, "image/png", tx("wrapped_title"));
    } else {
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = fileName;
      a.click();
    }
    showQuickToast(tx("wrapped_img_toast"));
  } catch (_) {}
}

/* =========================================================
   v3.1.0 Account Transfers, 1-Tap Bills, Financial Calendar,
   Upgraded Pocket Quota & Project/Trip Tags
   ========================================================= */
let activeTagFilter = "";
let activeTagFilterLabel = "";
let cachedUpcomingBills = [];
let activeCalendarSelectedDay = 0;

/* --- Feature 1: Account Transfers (Manual + Bank Push) --- */
function openTransferModal(movId = null, prefill = {}) {
  const mov = movId ? state.movements.find((m) => m.id === movId) : null;
  if (mov && (mov.isNeutralWithdrawal || !Array.isArray(state.accounts) || state.accounts.length < 2)) {
    const fromAcc = mov.accountId ? state.accounts.find((a) => a.id === mov.accountId) : null;
    const toAcc = mov.toAccountId ? state.accounts.find((a) => a.id === mov.toAccountId) : null;
    const accFlow = fromAcc && toAcc
      ? `${fromAcc.name} → ${toAcc.name}`
      : (toAcc ? toAcc.name : (fromAcc ? fromAcc.name : "—"));
    const moName = (t("months")[typeof mov.month === "number" ? mov.month : state.selectedMonth] || "").slice(0, 3).toLowerCase();
    const dateTxt = `${mov.day || 1} ${moName} ${mov.year || state.year}`;
    showModalHtml(`
      <div class="modal-head">
        <span class="modal-title">⇄ ${escapeHtml(mov.title || tx("xfer_modal_edit"))}</span>
        <button class="icon-btn" onclick="closeModal()">✕</button>
      </div>
      <div class="field-group">
        <div class="card-box" style="padding:12px 14px; display:flex; flex-direction:column; gap:6px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="row-sub">${escapeHtml(tx("pockets_amount_lbl"))}</span>
            <strong style="font-size:17px; color:var(--accent);">⇄ ${formatMoney(mov.amount || 0)}</strong>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="row-sub">${escapeHtml(state.language === "en" ? "Account" : (state.language === "pt" ? "Conta" : (state.language === "ja" ? "口座" : "Cuenta")))}</span>
            <span style="font-size:13px; font-weight:600;">${escapeHtml(accFlow)}</span>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="row-sub">${escapeHtml(t("day_prefix"))}</span>
            <span style="font-size:13px;">${escapeHtml(dateTxt)}</span>
          </div>
        </div>
        <button type="button" class="btn-danger" onclick="deleteMovement('${escapeHtml(mov.id)}')">${t("delete_btn")}</button>
      </div>
    `);
    return;
  }
  if (!Array.isArray(state.accounts) || state.accounts.length < 2) {
    showQuickToast(tx("xfer_need_two_err"));
    return;
  }
  const fundedFrom = mov ? state.accounts : getFundedSourceAccounts(false);
  const fromPool = fundedFrom.length ? fundedFrom : state.accounts;
  const fromId = (mov ? mov.accountId : prefill.accountId) || fromPool[0].id;
  let toId = (mov ? mov.toAccountId : prefill.toAccountId) || "";
  if (!toId || toId === fromId) {
    const other = state.accounts.find((a) => a.id !== fromId);
    toId = other ? other.id : state.accounts[1].id;
  }
  const initialAmt = mov ? mov.amount : (prefill.amount || "");
  const initialTitle = mov ? mov.title : (prefill.title || "");
  const initialDay = mov ? (mov.day || new Date().getDate()) : (prefill.day || new Date().getDate());
  const defaultPeriod = mov ? mov.period : state.period;
  const pendingBankId = prefill.pendingBankId || "";

  const buildOpts = (list, selectedId) => list.map((a) => `
    <option value="${escapeHtml(a.id)}" ${a.id === selectedId ? "selected" : ""}>${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>
  `).join("");

  const bannerHtml = prefill.captureBanner
    ? `<div class="security-pill info">${escapeHtml(prefill.captureBanner)}</div>`
    : "";

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">⇄ ${escapeHtml(mov ? tx("xfer_modal_edit") : (pendingBankId ? tx("xfer_bank_title") : tx("xfer_modal_title")))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    ${bannerHtml}
    <div class="field-group">
      <div>
        <span class="sec-meta">${escapeHtml(tx("xfer_from_lbl"))}</span>
        ${!mov && !fundedFrom.length
          ? `<div class="row-sub" style="color:var(--red);">${escapeHtml(tx("no_funded_accounts_msg"))}</div>`
          : `<select id="xferFromAcc" class="select">${buildOpts(fromPool, fromId)}</select>`}
      </div>
      <div class="transfer-swap-row">
        <button type="button" class="transfer-swap-btn" onclick="swapTransferAccounts()">⇅ ${escapeHtml(tx("xfer_swap_btn"))}</button>
      </div>
      <div>
        <span class="sec-meta">${escapeHtml(tx("xfer_to_lbl"))}</span>
        <select id="xferToAcc" class="select">${buildOpts(state.accounts, toId)}</select>
      </div>
      <div class="${state.periodFrequency === "monthly" ? "" : "row-2"}">
        <input id="xferAmount" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${t("mov_amount_ph")}" value="${initialAmt}" />
        <select id="xferPeriod" class="select ${state.periodFrequency === "monthly" ? "hidden" : ""}">
          <option value="q1" ${defaultPeriod === "q1" ? "selected" : ""}>${t("payroll_1")}</option>
          <option value="q2" ${defaultPeriod === "q2" ? "selected" : ""}>${t("payroll_2")}</option>
        </select>
      </div>
      <div class="row-2">
        <div>
          <span class="sec-meta">${t("day_prefix")} (1-31)</span>
          <input id="xferDay" class="input" type="number" min="1" max="31" value="${initialDay}" />
        </div>
        <div>
          <span class="sec-meta">${escapeHtml(tx("xfer_note_lbl"))}</span>
          <input id="xferNote" class="input" type="text" placeholder="${escapeHtml(tx("xfer_note_ph"))}" value="${escapeHtml(initialTitle)}" />
        </div>
      </div>
      <div id="xferError" class="row-sub hidden" style="color:var(--red);"></div>
      <button type="button" class="btn-dark" onclick="saveTransferMovement('${mov ? escapeHtml(mov.id) : ""}', '${escapeHtml(pendingBankId)}')">${t("save_btn")}</button>
      ${pendingBankId ? `<button type="button" class="btn-outline" onclick="convertPendingTransferToExpense('${escapeHtml(pendingBankId)}')">${escapeHtml(tx("xfer_mark_as_expense"))}</button>` : ""}
      ${mov ? `<button type="button" class="btn-danger" onclick="deleteMovement('${escapeHtml(mov.id)}')">${t("delete_btn")}</button>` : ""}
    </div>
  `);
}

function swapTransferAccounts() {
  const fromEl = document.getElementById("xferFromAcc");
  const toEl = document.getElementById("xferToAcc");
  if (!fromEl || !toEl) return;
  const tmp = fromEl.value;
  fromEl.value = toEl.value;
  toEl.value = tmp;
}

function saveTransferMovement(movId = "", pendingBankId = "") {
  const fromId = document.getElementById("xferFromAcc")?.value || "";
  const toId = document.getElementById("xferToAcc")?.value || "";
  const amount = parseRawNumberInput(document.getElementById("xferAmount")?.value || "");
  const day = Math.min(31, Math.max(1, Number(document.getElementById("xferDay")?.value) || new Date().getDate()));
  const period = state.periodFrequency === "monthly" ? "q1" : (document.getElementById("xferPeriod")?.value || state.period);
  const rawNote = (document.getElementById("xferNote")?.value || "").trim();
  const errEl = document.getElementById("xferError");

  if (!fromId || !toId || fromId === toId) {
    if (errEl) {
      errEl.textContent = tx("xfer_same_acc_err");
      errEl.classList.remove("hidden");
    }
    return;
  }
  if (!amount || amount <= 0) {
    if (errEl) {
      errEl.textContent = t("mov_amount_ph");
      errEl.classList.remove("hidden");
    }
    return;
  }

  const accFrom = state.accounts.find((a) => a.id === fromId);
  const accTo = state.accounts.find((a) => a.id === toId);
  const oldTransfer = movId ? state.movements.find((m) => m.id === movId && m.type === "transfer") : null;
  const effectiveAvailableFrom = accFrom
    ? (Number(accFrom.balance) || 0) + (oldTransfer && oldTransfer.accountId === fromId ? (Number(oldTransfer.actualDeducted ?? oldTransfer.amount) || 0) : 0)
    : 0;
  if (accFrom && amount > effectiveAvailableFrom) {
    if (errEl) {
      errEl.textContent = tx("insufficient_balance_err").replace("{acc}", accFrom.name).replace("{bal}", formatMoney(effectiveAvailableFrom));
      errEl.classList.remove("hidden");
    }
    return;
  }
  const title = rawNote || `${accFrom ? accFrom.name : ""} → ${accTo ? accTo.name : ""}`;

  if (movId) {
    const old = state.movements.find((m) => m.id === movId);
    if (old && old.type === "transfer") {
      if (old.accountId) applyAccountDelta(old.accountId, Number(old.amount) || 0);
      if (old.toAccountId) applyAccountDelta(old.toAccountId, -(Number(old.amount) || 0));
      Object.assign(old, { title, amount, period, day, accountId: fromId, toAccountId: toId });
    }
  } else {
    state.movements.unshift({
      id: uid("mov"),
      type: "transfer",
      title,
      amount,
      year: state.year,
      month: state.selectedMonth,
      period,
      day,
      accountId: fromId,
      toAccountId: toId,
      categoryId: "",
      tag: ""
    });
  }

  applyAccountDelta(fromId, -amount);
  applyAccountDelta(toId, amount);

  if (pendingBankId && Array.isArray(state.pendingBankExpenses)) {
    state.pendingBankExpenses = state.pendingBankExpenses.filter((x) => x.id !== pendingBankId);
  }

  closeModal();
  saveState();
  showQuickToast(tx("xfer_saved_toast"));
}

function openBankTransferEditModal(itemId) {
  if (!Array.isArray(state.pendingBankExpenses)) return;
  const item = state.pendingBankExpenses.find((x) => x.id === itemId);
  if (!item) return;
  const d = item.timestamp ? new Date(Number(item.timestamp)) : new Date();
  openTransferModal(null, {
    accountId: item.accountId || "",
    toAccountId: item.toAccountId || "",
    amount: item.amount,
    title: item.title || "",
    day: d.getDate(),
    pendingBankId: item.id,
    captureBanner: `🔔 ${item.bankName || "Banco"} · ${formatMoney(item.amount)}${item.isAtmWithdrawal ? ` · ${tx("xfer_atm_badge")}` : ""}`
  });
}

function convertPendingTransferToExpense(itemId) {
  if (!Array.isArray(state.pendingBankExpenses)) return;
  const item = state.pendingBankExpenses.find((x) => x.id === itemId);
  if (!item) return;
  state.pendingBankExpenses = state.pendingBankExpenses.filter((x) => x.id !== itemId);
  persistLocalStateEncrypted();
  renderBankPushInbox();
  openMovementModal("expense", null, {
    title: item.title,
    amount: item.amount,
    accountId: item.accountId || "",
    captureBanner: `🔔 ${item.bankName || "Banco"} · ${formatMoney(item.amount)}`
  });
}

function switchCurrentModalToTransfer() {
  const title = (document.getElementById("movTitle")?.value || "").trim();
  const amount = parseRawNumberInput(document.getElementById("movAmount")?.value || "");
  const accountId = document.getElementById("movAccount")?.value || "";
  const day = Number(document.getElementById("movDay")?.value) || new Date().getDate();
  openTransferModal(null, { title, amount, accountId, day });
}

/* --- Feature 2: 1-Tap Upcoming Fixed Bills & Subscriptions --- */
function renderUpcomingBillsCard() {
  const card = document.getElementById("upcomingBillsCard");
  if (!card) return;
  if (!window.CompiPlanningV31 || typeof window.CompiPlanningV31.computeUpcomingBills !== "function") {
    card.classList.add("hidden");
    return;
  }
  const allBills = window.CompiPlanningV31.computeUpcomingBills(state, new Date());
  // Show unpaid bills that are overdue, today, or due within 7 days (or up to 3 upcoming)
  const urgent = allBills.filter((b) => b.status === "overdue" || b.status === "today" || b.daysDelta <= 7);
  const visible = (urgent.length ? urgent : allBills).slice(0, 3);
  cachedUpcomingBills = visible;

  if (!visible.length) {
    card.classList.add("hidden");
    card.innerHTML = "";
    return;
  }

  const badgeText = (b) => {
    if (b.status === "overdue") return tx("bills_overdue");
    if (b.status === "today") return tx("bills_today");
    if (b.daysDelta > 0 && b.daysDelta <= 7) return tx("bills_in_days").replace("{n}", String(b.daysDelta));
    return tx("bills_day_n").replace("{n}", String(b.dueDay));
  };

  card.classList.remove("hidden");
  card.innerHTML = `
    <div class="upcoming-bills-head">
      <div class="upcoming-bills-title">
        <span>✅</span>
        <span>${escapeHtml(tx("bills_title"))}</span>
      </div>
      <button type="button" class="btn-outline" style="padding:3px 9px; font-size:11px;" onclick="openFinancialCalendarModal()">📅 ${escapeHtml(tx("cal_title"))}</button>
    </div>
    ${visible.map((b, idx) => `
      <div class="upcoming-bill-row">
        <div style="min-width:0; flex:1;">
          <div style="font-size:13px; font-weight:700; color:var(--ink);">
            ${escapeHtml(b.name)}
            <span class="bill-due-badge ${escapeHtml(b.status)}">${escapeHtml(badgeText(b))}</span>
          </div>
          <div class="row-sub">${formatMoney(b.amount)}${b.kind === "subscription" ? ` · ${escapeHtml(tx("bills_sub_tag"))}` : ""}</div>
        </div>
        <button type="button" class="bill-pay-btn" onclick="openQuickPayBillModal(${idx})">✓ ${escapeHtml(tx("bills_pay_btn"))}</button>
      </div>
    `).join("")}
  `;
}

let activeQuickPayBill = null;

function openQuickPayBillModal(idxOrObj) {
  const bill = typeof idxOrObj === "number" ? cachedUpcomingBills[idxOrObj] : idxOrObj;
  if (!bill) return;
  activeQuickPayBill = bill;
  const preferredAcc = findPreferredPayrollSourceAccount(bill.amount);
  const fundedOp = getFundedSourceAccounts(true);
  const fundedAny = getFundedSourceAccounts(false);
  const selectable = fundedOp.length ? fundedOp : fundedAny;
  const noFunded = state.accounts.length > 0 && selectable.length === 0;
  const accOptions = selectable.map((a) => `
    <option value="${escapeHtml(a.id)}" ${preferredAcc && preferredAcc.id === a.id ? "selected" : ""}>${escapeHtml(a.name)} (${formatMoney(a.balance)})</option>
  `).join("");

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">✅ ${escapeHtml(tx("bills_confirm_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <div class="row-title" style="font-size:15px;">${escapeHtml(bill.name)}</div>
      <input id="quickBillAmt" class="input" type="text" inputmode="text" data-money-input="1" value="${bill.amount}" />
      ${state.accounts.length ? (noFunded
        ? `<div class="row-sub" style="color:var(--red);">${escapeHtml(tx("no_funded_accounts_msg"))}</div>`
        : `
        <div>
          <span class="sec-meta">${t("account_label")}</span>
          <select id="quickBillAcc" class="select">${accOptions}</select>
        </div>
      `) : ""}
      <button type="button" class="btn-dark" ${noFunded ? "disabled" : ""} onclick="confirmQuickPayBill()">✓ ${escapeHtml(tx("bills_confirm_btn"))}</button>
    </div>
  `);
}

function confirmQuickPayBill() {
  const bill = activeQuickPayBill;
  if (!bill) return;
  const amount = parseRawNumberInput(document.getElementById("quickBillAmt")?.value || "") || bill.amount;
  if (!amount || amount <= 0) return;
  const accId = document.getElementById("quickBillAcc")?.value || (state.accounts[0] ? state.accounts[0].id : "");
  const movId = uid("mov");

  if (bill.kind === "fixed" && bill.catId) {
    const cat = state.categories.find((c) => c.id === bill.catId);
    if (cat) {
      if (!cat.paidMonths) cat.paidMonths = {};
      cat.paidMonths[getFixedPaidKey()] = movId;
    }
  }

  const actualDeducted = accId ? deductFromAccountSafe(accId, amount).actualDeducted : amount;
  const newBillMov = {
    id: movId,
    type: bill.bucket === "ahorros" ? "saving" : "expense",
    title: bill.name,
    amount,
    actualDeducted,
    year: state.year,
    month: state.selectedMonth,
    period: state.period,
    day: new Date().getDate(),
    accountId: accId,
    categoryId: bill.categoryId || "",
    tag: ""
  };
  state.movements.unshift(newBillMov);

  activeQuickPayBill = null;
  closeModal();
  saveState();
  const feedbackShown = typeof showInAppBudgetFeedback === "function" ? showInAppBudgetFeedback(newBillMov, () => deleteMovement(movId)) : false;
  if (!feedbackShown) {
    showQuickToast(
      tx("bills_paid_toast").replace("{name}", bill.name),
      () => deleteMovement(movId),
      tx("undo_btn")
    );
  }
}

/* --- Feature 3: Monthly Financial Calendar & "Heavy Days" --- */
function openFinancialCalendarModal(selectedDay = null) {
  if (!window.CompiPlanningV31 || typeof window.CompiPlanningV31.buildFinancialCalendar !== "function") return;
  const cal = window.CompiPlanningV31.buildFinancialCalendar(state, state.year, state.selectedMonth);
  const now = new Date();
  const isCurrentMonth = now.getFullYear() === cal.year && now.getMonth() === cal.month;
  const todayNum = isCurrentMonth ? now.getDate() : 0;

  if (selectedDay !== null) {
    activeCalendarSelectedDay = selectedDay;
  } else if (!activeCalendarSelectedDay || activeCalendarSelectedDay > cal.daysInMonth) {
    activeCalendarSelectedDay = todayNum || (cal.heavyCluster ? cal.heavyCluster.startDay : 1);
  }

  const monthName = (t("months") && t("months")[cal.month]) ? t("months")[cal.month] : "";

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">📅 ${escapeHtml(tx("cal_title"))} · ${escapeHtml(monthName)}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      ${buildUnifiedCalendarHtml(cal, activeCalendarSelectedDay, "selectModalCalendarDay")}
    </div>
  `);
}

function selectModalCalendarDay(dayNum) {
  openFinancialCalendarModal(dayNum);
}

/* --- Feature 4: Quick 1-Tap Pocket Quota Deposit --- */
function quickDepositPocketQuota(pocketId, quotaAmount) {
  const amt = Math.max(0, Math.round(Number(quotaAmount) || 0));
  if (!amt) return;
  openPocketTransferModal(pocketId, "deposit");
  const inp = document.getElementById("pocketTransferAmount");
  if (inp) inp.value = String(amt);
}

/* --- Feature 5: Project & Trip Hashtags (#Vacaciones, #Navidad, #Casa) --- */
function filterMovementsByTag(tagKey, tagLabel = "") {
  activeTagFilter = tagKey || "";
  activeTagFilterLabel = tagLabel || tagKey || "";
  closeModal();
  if (state.activeTab !== "resumen") switchTab("resumen");
  else renderResumen();
}

function clearTagFilter() {
  activeTagFilter = "";
  activeTagFilterLabel = "";
  renderResumen();
}

function openTagsSummaryModal() {
  if (!window.CompiPlanningV31 || typeof window.CompiPlanningV31.buildTagSummaries !== "function") return;
  const tags = window.CompiPlanningV31.buildTagSummaries(state);
  const bodyHtml = tags.length
    ? tags.map((tg) => `
      <div class="tag-summary-card">
        <div class="tag-summary-top">
          <div>
            <div style="font-size:14px; font-weight:800; color:var(--ink);">#${escapeHtml(tg.label)}</div>
            <div class="row-sub">${escapeHtml(tx("tags_count_lbl").replace("{n}", String(tg.count)))}${tg.budget > 0 ? ` · ${formatMoney(tg.total)} / ${formatMoney(tg.budget)}` : ""}</div>
          </div>
          <strong style="font-size:14px; color:${tg.overBudget ? "var(--red)" : "var(--ink)"};">${formatMoney(tg.total)}</strong>
        </div>
        ${tg.budget > 0 ? `<div class="bar-track"><div class="bar-fill ${tg.overBudget ? "over" : (tg.pct >= 80 ? "warn" : "ok")}" style="width:${tg.pct}%"></div></div>` : ""}
        <div class="tag-summary-actions">
          <button type="button" class="btn-outline" style="flex:1; padding:6px 10px; font-size:12px;" onclick="filterMovementsByTag('${escapeHtml(tg.key)}', '${escapeHtml(tg.label)}')">${escapeHtml(tx("tags_view_btn"))}</button>
          <button type="button" class="btn-outline" style="padding:6px 10px; font-size:12px;" onclick="openTagBudgetModal('${escapeHtml(tg.key)}', '${escapeHtml(tg.label)}', ${tg.budget})">${escapeHtml(tx("tags_cap_btn"))}</button>
        </div>
      </div>
    `).join("")
    : `<div class="empty-state">${escapeHtml(tx("tags_empty"))}</div>`;

  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">🏷️ ${escapeHtml(tx("tags_title"))}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      ${bodyHtml}
    </div>
  `);
}

function openTagBudgetModal(tagKey, tagLabel, currentCap = 0) {
  showModalHtml(`
    <div class="modal-head">
      <span class="modal-title">🏷️ #${escapeHtml(tagLabel)}</span>
      <button class="icon-btn" onclick="closeModal()">✕</button>
    </div>
    <div class="field-group">
      <input id="tagCapInput" class="input" type="text" inputmode="text" data-money-input="1" placeholder="${escapeHtml(tx("tags_cap_ph").replace("{tag}", tagLabel))}" value="${currentCap || ""}" />
      <button type="button" class="btn-dark" onclick="saveTagBudget('${escapeHtml(tagKey)}')">${t("save_btn")}</button>
    </div>
  `);
}

function saveTagBudget(tagKey) {
  if (!tagKey) return;
  const val = Math.max(0, parseRawNumberInput(document.getElementById("tagCapInput")?.value || ""));
  if (!state.tagBudgets || typeof state.tagBudgets !== "object") state.tagBudgets = {};
  if (val > 0) state.tagBudgets[tagKey] = val;
  else delete state.tagBudgets[tagKey];
  saveState();
  openTagsSummaryModal();
}

async function bootstrapCompiApp() {
  // 0. Adapt layout to device navigation system & enable tactile tab swipe
  initSystemNavigationAdaptation();
  initTouchTabSwipeNavigation();

  // 1. Enforce PIN / Biometric lock immediately if enabled
  if (window.CompiLock) {
    window.CompiLock.initLifecycleHooks();
  }

  // 2. Decrypt local AES-256-GCM vault (or migrate legacy plaintext once)
  await hydrateEncryptedLocalState();

  // 3. Apply saved privacy preferences (discreet on launch + Android FLAG_SECURE)
  if (state.startInDiscreetMode) {
    state.discreetMode = true;
  }
  if (window.CompiNative && typeof window.CompiNative.setPrivacyScreen === "function") {
    try { window.CompiNative.setPrivacyScreen(Boolean(state.privacyScreenEnabled)); } catch (_) {}
  }
  if (window.CompiNative && typeof window.CompiNative.setBankNotificationCaptureEnabled === "function") {
    try { window.CompiNative.setBankNotificationCaptureEnabled(Boolean(state.bankPushEnabled)); } catch (_) {}
  }
  ingestNativeBankPushNotifications();
  ingestNativeWidgetExpenses();

  // 4. Auto-complete today's streak & render
  const hadPriorDays = Array.isArray(state.streakDays) && state.streakDays.length > 0;
  recordDailyStreakOnAppOpen(hadPriorDays);
  syncWithSystemClockIfEnabled();
  syncHeaderDateSelector();
  if (purgeOrphanGoalSavings()) {
    try { persistLocalStateEncrypted(); } catch (_) {}
  }
  render();

  // 4b. Show welcome tutorial before revealing dashboard on very first run (zero dashboard flash)
  const tutorialFlagSeen = Boolean(state.tutorialSeen) || (() => {
    try { return localStorage.getItem("compi_tutorial_seen") === "1"; } catch (e) { return false; }
  })();
  if (!tutorialFlagSeen) {
    openWelcomeTutorial(0);
  }

  isAppBootstrapped = true;
  dismissBootSplash();
  startSyncLoop();

  // 5. Handle Google OAuth callback (Web redirect or cold-started Android deep link)
  try {
    const loc = window.location;
    const hasWebOAuthParams = Boolean(
      (loc && loc.search && /[?&](code|error)=/.test(loc.search)) ||
      (loc && loc.hash && /(access_token|error)=/.test(loc.hash))
    );
    if (hasWebOAuthParams && typeof window.__compiOnAuthCallback === "function") {
      const fullCallbackUrl = loc.href;
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", loc.pathname);
      }
      await window.__compiOnAuthCallback(fullCallbackUrl);
    } else if (window.__compiPendingAuthCallback && typeof window.__compiOnAuthCallback === "function") {
      const pendingUrl = window.__compiPendingAuthCallback;
      window.__compiPendingAuthCallback = "";
      await window.__compiOnAuthCallback(pendingUrl);
    }
  } catch (_) {}

  // 5b. Handle Android Home Screen Widget deep action if app was cold-launched from widget
  if (window.__compiPendingWidgetAction && typeof window.__compiOnWidgetAction === "function") {
    const pendingAct = window.__compiPendingWidgetAction;
    window.__compiPendingWidgetAction = "";
    window.__compiOnWidgetAction(pendingAct);
  }

  // 6. Sync with cloud & Android WorkManager background scheduler
  syncCloudVaultOnResume();
  scheduleNativeBackgroundSync();

  // 7. Register PWA Service Worker on Web (skip inside native Android APK WebView)
  const isNative = window.CompiBackground && window.CompiBackground.isNativeAndroid();
  if (!isNative && "serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // 8. Check for midnight rollover every 5 minutes if app stays open overnight
  setInterval(() => {
    if (!document.hidden && recordDailyStreakOnAppOpen(true)) {
      syncWithSystemClockIfEnabled();
      render();
    }
  }, 300000);
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    handleAppForegroundResume();
  }
});

window.addEventListener("focus", () => {
  if (!document.hidden) {
    if (recordDailyStreakOnAppOpen(true)) {
      render();
    }
  }
});

bootstrapCompiApp();

