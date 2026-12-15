/**
 * Compi! Smart Capture Engine (Zero-Dependency, 100% On-Device)
 * - Voice transcript parser (es / en / pt / ja, spoken numbers, mil/millones/k)
 * - Receipt / invoice OCR text parser (extracts Total & Merchant cleanly)
 * - Bank Push Notification parser (EXPENSES ONLY, Colombia + Global banks,
 *   automatic category matching, rejection of declines/errors/OTPs/incomes,
 *   and 2-layer duplicate suppression).
 */
(function (global) {
  "use strict";

  function norm(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function titleCase(str) {
    const clean = String(str || "").replace(/\s+/g, " ").trim();
    if (!clean) return "";
    const isAllCaps = clean === clean.toUpperCase() && /[A-ZÁÉÍÓÚÑ]/.test(clean);
    const words = (isAllCaps ? clean.toLowerCase() : clean).split(" ");
    return words
      .map((w) => {
        if (!w) return "";
        if (/^[a-z]\d+$/i.test(w)) return w.toUpperCase(); // e.g. D1 -> D1
        return w.charAt(0).toUpperCase() + w.slice(1);
      })
      .join(" ");
  }

  /* ==================== SPOKEN & FORMATTED MONEY PARSER ==================== */
  const ES_UNITS = {
    cero: 0, un: 1, uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5,
    seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12,
    trece: 13, catorce: 14, quince: 15, dieciseis: 16, diecisiete: 17,
    dieciocho: 18, diecinueve: 19, veinte: 20, veintiuno: 21, veintiun: 21,
    veintidos: 22, veintitres: 23, veinticuatro: 24, veinticinco: 25,
    veintiseis: 26, veintisiete: 27, veintiocho: 28, veintinueve: 29,
    treinta: 30, cuarenta: 40, cincuenta: 50, sesenta: 60, setenta: 70,
    ochenta: 80, noventa: 90, cien: 100, ciento: 100, doscientos: 200,
    trescientos: 300, cuatrocientos: 400, quinientos: 500, seiscientos: 600,
    setecientos: 700, ochocientos: 800, novecientos: 900,
    // English
    one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
    ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
    twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
    hundred: 100,
    // Portuguese
    um: 1, uma: 1, dois: 2, duas: 2, quatro: 4, sete: 7, oito: 8, nove: 9,
    dez: 10, vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60,
    setenta: 70, oitenta: 80, noventa: 90, cem: 100, duzentos: 200, trezentos: 300, quinhentos: 500
  };

  function replaceSpokenNumberWords(text) {
    let s = norm(text);
    // "medio millon" -> 500000
    s = s.replace(/\bmedio\s+millon\b/g, "500000");
    // Convert sequences like "treinta y cinco mil", "dos millones", "cien mil"
    const tokens = s.split(" ");
    const out = [];
    let i = 0;
    while (i < tokens.length) {
      let acc = 0;
      let current = 0;
      let consumed = 0;
      let j = i;
      while (j < tokens.length) {
        const tok = tokens[j].replace(/[.,;:!?]/g, "");
        if (tok === "y" || tok === "e" || tok === "and") {
          if (consumed > 0 && j + 1 < tokens.length && ES_UNITS[tokens[j + 1].replace(/[.,;:!?]/g, "")] !== undefined) {
            j++;
            continue;
          }
          break;
        }
        if (/^\d+(?:[.,]\d+)?$/.test(tok)) {
          current += Number(tok.replace(",", "."));
          consumed++;
          j++;
          continue;
        }
        if (ES_UNITS[tok] !== undefined) {
          const val = ES_UNITS[tok];
          if (val === 100 && current > 0 && current < 10) current *= 100;
          else current += val;
          consumed++;
          j++;
          continue;
        }
        if (tok === "mil" || tok === "thousand") {
          acc += (current > 0 ? current : 1) * 1000;
          current = 0;
          consumed++;
          j++;
          continue;
        }
        if (tok === "millon" || tok === "millones" || tok === "million" || tok === "milhao" || tok === "milhoes") {
          acc += (current > 0 ? current : 1) * 1000000;
          current = 0;
          consumed++;
          j++;
          continue;
        }
        break;
      }
      if (consumed > 0 && (acc + current) > 0) {
        out.push(String(Math.round(acc + current)));
        i = j;
      } else {
        out.push(tokens[i]);
        i++;
      }
    }
    return out.join(" ");
  }

  function parseMoneyString(raw, currency = "COP") {
    if (typeof raw === "number" && Number.isFinite(raw)) return Math.abs(raw);
    const s = norm(raw);
    if (!s) return 0;

    // Match number + optional scale suffix (k, mil, millon/millones)
    const m = s.match(/(\d{1,3}(?:[.,]\d{3})+|\d+(?:[.,]\d{1,2})?)\s*(k|mil|millones|millon|million|milhoes|milhao)?\b/i);
    if (!m) return 0;

    let numStr = m[1];
    const suffix = (m[2] || "").toLowerCase();

    const dotCount = (numStr.match(/\./g) || []).length;
    const commaCount = (numStr.match(/,/g) || []).length;

    if (dotCount > 0 && commaCount > 0) {
      // Both separators present: whichever appears last is decimal
      if (numStr.lastIndexOf(",") > numStr.lastIndexOf(".")) {
        numStr = numStr.replace(/\./g, "").replace(",", ".");
      } else {
        numStr = numStr.replace(/,/g, "");
      }
    } else if (dotCount > 1) {
      numStr = numStr.replace(/\./g, "");
    } else if (commaCount > 1) {
      numStr = numStr.replace(/,/g, "");
    } else if (dotCount === 1) {
      const parts = numStr.split(".");
      // In COP/CLP/ARS/PYG or when 3 digits follow dot (e.g. 45.000), treat as thousands separator
      if (parts[1].length === 3 && !suffix) {
        numStr = parts.join("");
      }
    } else if (commaCount === 1) {
      const parts = numStr.split(",");
      if (parts[1].length === 3 && !suffix) {
        numStr = parts.join("");
      } else {
        numStr = parts.join(".");
      }
    }

    let val = Number(numStr);
    if (!Number.isFinite(val) || val <= 0) return 0;

    if (suffix === "k" || suffix === "mil") val *= 1000;
    else if (suffix.startsWith("mill") || suffix.startsWith("milh")) val *= 1000000;

    const zeroDecimalCurrencies = new Set(["COP", "JPY", "CLP", "ARS"]);
    if (zeroDecimalCurrencies.has(String(currency || "COP").toUpperCase())) {
      return Math.round(val);
    }
    return Math.round(val * 100) / 100;
  }

  /* ==================== COLOMBIA + GLOBAL CATEGORY MATCHER ==================== */
  const TOPIC_KEYWORDS = {
    mercado: [
      "d1", "tiendas d1", "ara", "jeromino", "isimo", "exito", "carulla", "jumbo",
      "metro", "olimpica", "makro", "pricesmart", "surtifruver", "supermercado",
      "mercado", "abarrotes", "fruver", "carniceria", "tienda", "rappi turbo",
      "walmart", "costco", "carrefour", "oxxo", "groceries", "grocery", "supermarket",
      "スーパー", "食料品"
    ],
    comida: [
      "rappi", "didi food", "uber eats", "ifood", "juan valdez", "tostao", "oma",
      "starbucks", "crepes", "waffles", "frisby", "el corral", "mcdonald", "kfc",
      "burger king", "subway", "domino", "pizza", "qbano", "kokoriko", "archies",
      "restaurante", "almuerzo", "desayuno", "cena", "cafe", "cafeteria", "panaderia",
      "hamburguesa", "comida", "empanada", "corrientazo", "helado", "postre",
      "restaurant", "lunch", "dinner", "breakfast", "coffee", "food", "dining",
      "lanche", "almoco", "padaria", "ランチ", "カフェ", "外食"
    ],
    transporte: [
      "uber", "didi", "indrive", "cabify", "beat", "transmilenio", "tullave", "sitp",
      "civica", "terpel", "primax", "biomax", "texaco", "esso", "petrobras", "peaje",
      "flypass", "gopass", "parqueadero", "parking", "gasolina", "combustible", "taxi",
      "bus", "pasaje", "transporte", "vuelo", "avianca", "latam", "wingo", "jetsmart",
      "transport", "fuel", "gas station", "subway", "train", "combustivel", "交通", "電車"
    ],
    servicios: [
      "claro", "movistar", "tigo", "wom", "etb", "epm", "enel", "codensa", "vanti",
      "acueducto", "eaab", "aire", "afinia", "energia", "luz", "agua", "gas natural",
      "internet", "celular", "telefonia", "arriendo", "alquiler", "administracion",
      "netflix", "spotify", "disney", "prime video", "amazon prime", "youtube", "hbo",
      "max", "icloud", "google one", "chatgpt", "openai", "servicios", "recibo",
      "utilities", "bills", "rent", "subscription", "agua", "aluguel", "光熱費", "通信"
    ],
    salud: [
      "cruz verde", "farmatodo", "la rebaja", "cafam", "colsubsidio", "locatel",
      "pasteur", "eps", "sura", "sanitas", "compensar", "salud total", "famisanar",
      "farmacia", "drogueria", "medicina", "medicamentos", "clinica", "hospital",
      "medico", "doctor", "odontologia", "laboratorio", "salud", "pharmacy", "health",
      "saude", "薬局", "病院"
    ],
    compras: [
      "mercado libre", "mercadopago", "amazon", "falabella", "homecenter", "sodimac",
      "alkosto", "ktronix", "panamericana", "temu", "shein", "zara", "hm", "bershka",
      "pull and bear", "arturo calle", "koaj", "totto", "adidas", "nike", "decathlon",
      "miniso", "dollarcity", "ropa", "zapatos", "tenis", "tecnologia", "compras",
      "shopping", "clothes", "store", "mall", "ショッピング", "買い物"
    ],
    entretenimiento: [
      "cine colombia", "cinemark", "procinal", "royal films", "smart fit", "bodytech",
      "gimnasio", "gym", "cine", "concierto", "tuboleta", "eticket", "bar", "discoteca",
      "salidas", "entretenimiento", "ocio", "juegos", "steam", "playstation", "xbox",
      "nintendo", "hotel", "airbnb", "booking", "viaje", "entertainment", "movies",
      "lazer", "娯楽", "映画"
    ]
  };

  const CATEGORY_TOPIC_ALIASES = {
    mercado: ["mercado", "supermercado", "alimentacion", "despensa", "viveres", "groceries", "grocery", "super", "food", "食費"],
    comida: ["comida", "restaurante", "restaurantes", "cafe", "salidas", "antojos", "domicilios", "alimentacion", "dining", "food", "eat", "外食"],
    transporte: ["transporte", "movilidad", "gasolina", "carro", "moto", "uber", "pasajes", "transport", "commute", "auto", "交通"],
    servicios: ["servicios", "hogar", "casa", "arriendo", "suscripciones", "internet", "celular", "facturas", "utilities", "bills", "rent", "home", "固定費", "光熱費"],
    salud: ["salud", "farmacia", "medico", "bienestar", "health", "medical", "saude", "医療"],
    compras: ["compras", "ropa", "personal", "tecnologia", "gustos", "deseos", "shopping", "wants", "personal", "買い物"],
    entretenimiento: ["entretenimiento", "ocio", "salidas", "diversion", "gimnasio", "deporte", "viajes", "gustos", "deseos", "fun", "entertainment", "lazer", "娯楽"]
  };

  function inferTopicFromText(text) {
    const n = norm(text);
    if (!n) return "";
    for (const [topic, kws] of Object.entries(TOPIC_KEYWORDS)) {
      for (const kw of kws) {
        const kwNorm = norm(kw);
        if (!kwNorm) continue;
        // Short keywords like "d1", "ara", "hm", "oma", "wom", "etb", "epm", "max", "bar" require word boundaries
        if (kwNorm.length <= 3) {
          const re = new RegExp(`(?:^|[^a-z0-9])${kwNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:$|[^a-z0-9])`, "i");
          if (re.test(n)) return topic;
        } else if (n.includes(kwNorm)) {
          return topic;
        }
      }
    }
    return "";
  }

  function matchBestCategory(title, categories, type = "expense") {
    const list = Array.isArray(categories) ? categories : [];
    const pool = list.filter((c) => (type === "saving" ? c.bucket === "ahorros" : c.bucket !== "ahorros"));
    const nTitle = norm(title);
    const topic = inferTopicFromText(title);

    if (!pool.length) return { categoryId: "", categoryName: "", topic };

    // 1. Direct match with user's own category name
    if (nTitle) {
      for (const c of pool) {
        const cNorm = norm(c.name);
        if (cNorm.length >= 3 && (nTitle.includes(cNorm) || cNorm.includes(nTitle))) {
          return { categoryId: c.id, categoryName: c.name, topic: topic || cNorm };
        }
      }
    }

    // 2. Match inferred Colombia/Global merchant topic against user's categories
    if (topic && CATEGORY_TOPIC_ALIASES[topic]) {
      const aliases = CATEGORY_TOPIC_ALIASES[topic];
      for (const alias of aliases) {
        for (const c of pool) {
          const cNorm = norm(c.name);
          if (cNorm.includes(alias) || alias.includes(cNorm)) {
            return { categoryId: c.id, categoryName: c.name, topic };
          }
        }
      }
    }

    return { categoryId: "", categoryName: "", topic };
  }

  function matchBestAccount(bankHint, accounts) {
    const list = Array.isArray(accounts) ? accounts : [];
    const nHint = norm(bankHint);
    if (!nHint || !list.length) return "";
    for (const a of list) {
      const aNorm = norm(a.name);
      if (aNorm.length >= 2 && (nHint.includes(aNorm) || aNorm.includes(nHint))) {
        return a.id;
      }
    }
    return "";
  }

  /* ==================== 1. VOICE TRANSCRIPT PARSER ==================== */
  function parseVoiceTranscript(transcript, stateObj = {}) {
    const raw = String(transcript || "").trim();
    if (!raw) return null;

    const currency = stateObj.currency || "COP";
    const expanded = replaceSpokenNumberWords(raw);
    const amount = parseMoneyString(expanded, currency);

    const n = norm(raw);
    let type = "expense";
    if (/\b(ahorre|ahorro|ahorrar|guarde|guardar|saved|saving|poupei|poupanca|貯金|貯蓄)\b/i.test(n)) {
      type = "saving";
    } else if (/\b(ingrese|ingreso|recibi|me pagaron|pagaron|nomina|quincena|salario|sueldo|bono|prima|gane|cobre|income|earned|received|salary|payroll|recebi|salario|収入|給料)\b/i.test(n)) {
      type = "income";
    }

    // Remove spoken trigger verbs, currency words, and numbers to obtain a clean title
    let cleanTitle = replaceSpokenNumberWords(raw)
      .replace(/\b\d+(?:[.,]\d+)?\s*(?:k|mil|millon|millones|pesos|dolares|euros|reales|cop|usd|mxn|eur|brl)?\b/gi, " ")
      .replace(/[$€¥]/g, " ")
      .replace(/\b(gaste|gasto|pague|pago|compre|compra|ahorre|ahorro|guarde|recibi|ingreso|me pagaron|gane|spent|paid|bought|saved|received|earned|gastei|paguei|comprei|poupei|recebi)\b/gi, " ")
      .replace(/\b(en el|en la|en los|en las|de la|del|por el|por la|para el|para la|en|de|por|para|con|un|una|el|la|on|for|at|in|from|the|a|an|no|na|em)\b/gi, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!cleanTitle) {
      cleanTitle = type === "income" ? "Ingreso" : (type === "saving" ? "Ahorro" : "Gasto");
    } else {
      cleanTitle = titleCase(cleanTitle);
    }

    const catMatch = matchBestCategory(cleanTitle, stateObj.categories || [], type);
    return {
      raw,
      type,
      amount,
      title: cleanTitle,
      categoryId: catMatch.categoryId,
      categoryName: catMatch.categoryName,
      topic: catMatch.topic
    };
  }

  /* ==================== 2. RECEIPT / INVOICE OCR PARSER ==================== */
  const RECEIPT_NOISE_LINE = /\b(nit|rut|tel|cel|telefono|factura|pos|resolucion|dian|fecha|hora|caja|cajero|regimen|autorizacion|cambio|vueltas|vuelto|efectivo recibido|recibido|iva\s*\d|base\s*iva|propina\s*sugerida|www\.|http|gracias|clientes|conserve|ticket|cupon|codigo)\b/i;
  const RECEIPT_TOTAL_LINE = /\b(total\s*a\s*pagar|valor\s*total|total\s*pagado|total\s*compra|total\s*neto|total\s*factura|neto\s*a\s*pagar|gran\s*total|grand\s*total|amount\s*due|total\s*general|total\s*venta|valor\s*a\s*pagar|total|合計|お買上げ計)\b/i;
  const RECEIPT_SUBTOTAL_LINE = /\b(subtotal|sub\s*total|sub-total)\b/i;

  function extractLineAmounts(line, currency) {
    const matches = String(line || "").match(/(?:[$€¥]|cop|usd|mxn|eur|brl|s\/)?\s*\d{1,3}(?:[.,]\d{3})+(?:[.,]\d{1,2})?|(?:[$€¥]|cop|usd|mxn|eur|brl|s\/)\s*\d+(?:[.,]\d{1,2})?|\b\d{3,9}(?:[.,]\d{1,2})?\b/gi) || [];
    const vals = [];
    for (const m of matches) {
      // Skip years (2020-2035) or long invoice/NIT numbers (> 9 digits)
      const digitsOnly = m.replace(/\D/g, "");
      if (digitsOnly.length > 9) continue;
      if (/^(19|20)\d{2}$/.test(digitsOnly) && !/[$€¥]/.test(m)) continue;
      const v = parseMoneyString(m, currency);
      if (v > 0) vals.push(v);
    }
    return vals;
  }

  function parseReceiptText(rawText, stateObj = {}) {
    const currency = stateObj.currency || "COP";
    const lines = String(rawText || "")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (!lines.length) return null;

    let bestTotal = 0;
    let totalScore = -1;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const nLine = norm(line);
      if (/\b(cambio|vueltas|vuelto|ahorro|descuento|iva\b|impuesto|nit|rut|tel|factura\s*n|resolucion|clave|aprobacion)\b/i.test(nLine)) {
        continue;
      }

      let amts = extractLineAmounts(line, currency);
      // Handle receipts where "TOTAL" is on line i and the amount is on line i+1
      if (!amts.length && RECEIPT_TOTAL_LINE.test(nLine) && i + 1 < lines.length) {
        amts = extractLineAmounts(lines[i + 1], currency);
      }
      if (!amts.length) continue;

      const lineMax = Math.max(...amts);
      let score = 1;
      if (RECEIPT_TOTAL_LINE.test(nLine) && !RECEIPT_SUBTOTAL_LINE.test(nLine)) {
        score = 100;
        if (/\b(total\s*a\s*pagar|valor\s*total|total\s*pagado|grand\s*total|neto\s*a\s*pagar)\b/i.test(nLine)) {
          score = 120;
        }
      } else if (RECEIPT_SUBTOTAL_LINE.test(nLine)) {
        score = 50;
      }

      if (score > totalScore || (score === totalScore && lineMax > bestTotal)) {
        totalScore = score;
        bestTotal = lineMax;
      }
    }

    // Extract merchant name from top lines
    let merchant = "";
    for (const line of lines.slice(0, 8)) {
      const nLine = norm(line);
      if (line.length < 3 || line.length > 48) continue;
      if (RECEIPT_NOISE_LINE.test(nLine)) continue;
      if (/^[\d\s\-/.:#*]+$/.test(line)) continue;
      if (/\b(colombia|bogota|medellin|cali|barranquilla|carrera|calle|avenida|cra\.|cll\.|dir\.|direccion)\b/i.test(nLine)) continue;
      merchant = titleCase(line.replace(/\b(s\.a\.s\.?|s\.a\.?|ltda\.?|inc\.?)\b/gi, "").replace(/[^a-zA-Z0-9áéíóúñÁÉÍÓÚÑ&\s'-]/g, " ").trim());
      if (merchant.length >= 3) break;
    }

    const title = merchant || "Compra recibo";
    const catMatch = matchBestCategory(`${title} ${rawText.slice(0, 200)}`, stateObj.categories || [], "expense");

    return {
      type: "expense",
      title,
      amount: bestTotal,
      categoryId: catMatch.categoryId,
      categoryName: catMatch.categoryName,
      topic: catMatch.topic,
      rawText
    };
  }

  /* ==================== 3. BANK PUSH NOTIFICATION PARSER (EXPENSES ONLY) ==================== */
  const KNOWN_BANK_APPS = {
    "com.nequi.MobileApp": "Nequi",
    "com.davivienda.daviplataapp": "Daviplata",
    "com.davivienda.daviviendaapp": "Davivienda",
    "co.com.bancolombia.personas.superapp": "Bancolombia",
    "com.bancolombia.personas": "Bancolombia",
    "com.todo1.mobile": "Bancolombia",
    "com.nu.production": "Nu",
    "com.nu.mexico": "Nu",
    "com.nu.colombia": "Nu",
    "com.bancodebogota.bancamovil": "Banco de Bogotá",
    "com.bbva.bbvacolombia": "BBVA",
    "com.bbva.bbvacontigo": "BBVA",
    "com.lulobank.app": "Lulo Bank",
    "com.rappipay.app": "RappiPay",
    "com.grability.rappi": "RappiPay",
    "co.com.scotiabankcolpatria.app": "Scotiabank Colpatria",
    "com.colpatria.app": "Scotiabank Colpatria",
    "com.bancodeoccidente.app": "Banco de Occidente",
    "com.avvillas.app": "AV Villas",
    "com.bancopopular.app": "Banco Popular",
    "com.bancocajasocial.app": "Banco Caja Social",
    "com.itau.colombia": "Itaú",
    "com.falabella.banco": "Banco Falabella",
    "co.com.dale.app": "Dale!",
    "com.movii.app": "Movii",
    "ar.com.bancar.uala": "Ualá",
    "com.google.android.apps.walletnfcrel": "Google Wallet",
    "com.mercadopago.wallet": "Mercado Pago",
    "com.paypal.android.p2pmobile": "PayPal",
    "com.revolut.revolut": "Revolut",
    "com.transferwise.android": "Wise"
  };

  const BANK_ERROR_OR_IGNORE_RE = /\b(rechazad[oa]?|declinad[oa]?|fallid[oa]?|fallo|error|no\s+aprobad[oa]?|no\s+se\s+pudo|sin\s+fondos|saldo\s+insuficiente|fondos\s+insuficientes|cancelad[oa]?|reversad[oa]?|reverso|devolucion|anulada|anulado|intento\s+de|bloquead[oa]?|clave\s+dinamica|codigo\s+de\s+(seguridad|verificacion|acceso)|codigo\s+otp|\botp\b|token|verifica\s+tu|promocion|descuento|cashback|gana\s+hasta|cupon|invita\s+y\s+gana|recordatorio|vence\s+pronto|tu\s+extracto|declined|rejected|failed|insufficient|canceled|cancelled|refund|reversed|verification\s+code|security\s+code|recusad[oa]?|estorn[oa]|falhou|失敗|拒否|キャンセル|認証コード)\b/i;

  const BANK_INCOME_RE = /\b(recibiste|te\s+enviaron|te\s+envio|te\s+transfirieron|te\s+consignaron|te\s+pagaron|consignacion\s+recibida|abono\s+a\s+tu|abono\s+de|deposito\s+recibido|ingreso\s+a\s+tu|has\s+recibido|recibio|received|deposited|sent\s+you|paid\s+you|direct\s+deposit|incoming\s+transfer|recebeu|deposito\s+recebido|pix\s+recebido|入金|受取|振り込まれ)\b/i;

  const BANK_EXPENSE_ACTION_RE = /\b(compraste|compra\s+aprobada|compra\s+por|compra\s+en|compra\s+con|compra\s+exitosa|pagaste|pago\s+aprobado|pago\s+realizado|pago\s+exitoso|pago\s+por|pago\s+en|pago\s+pse|pago\s+qr|pago\s+con\s+tarjeta|retiraste|retiro\s+por|retiro\s+en|enviaste|transferiste|transferencia\s+exitosa|transferencia\s+realizada|debito\s+por|cargo\s+por|consumo\s+en|transaccion\s+aprobada|gastaste|purchase|purchased|spent|paid|charged|payment\s+of|payment\s+to|withdrawal|debited|sent\s+\$|comprou|pagou|compra\s+aprovada|pix\s+enviado|debito\s+de|決済|ご利用|お支払い|引き落とし)\b/i;

  function detectBankLabel(pkg, appName, title, text) {
    if (pkg && KNOWN_BANK_APPS[pkg]) return KNOWN_BANK_APPS[pkg];
    const combined = norm(`${pkg || ""} ${appName || ""} ${title || ""} ${text || ""}`);
    const knownNames = [
      ["bancolombia", "Bancolombia"],
      ["nequi", "Nequi"],
      ["daviplata", "Daviplata"],
      ["davivienda", "Davivienda"],
      ["nubank", "Nu"],
      ["nu colombia", "Nu"],
      ["banco de bogota", "Banco de Bogotá"],
      ["bbva", "BBVA"],
      ["lulo", "Lulo Bank"],
      ["rappipay", "RappiPay"],
      ["colpatria", "Scotiabank Colpatria"],
      ["banco de occidente", "Banco de Occidente"],
      ["av villas", "AV Villas"],
      ["banco popular", "Banco Popular"],
      ["caja social", "Banco Caja Social"],
      ["falabella", "Banco Falabella"],
      ["itau", "Itaú"],
      ["dale", "Dale!"],
      ["movii", "Movii"],
      ["uala", "Ualá"],
      ["mercado pago", "Mercado Pago"],
      ["google wallet", "Google Wallet"],
      ["paypal", "PayPal"],
      ["santander", "Santander"],
      ["revolut", "Revolut"],
      ["wise", "Wise"]
    ];
    for (const [needle, label] of knownNames) {
      if (combined.includes(needle)) return label;
    }
    return appName || "Banco";
  }

  function extractBankAmount(text, currency = "COP") {
    const s = String(text || "");
    // Prefer explicit currency-prefixed amounts ($, COP, USD, EUR, R$, S/, MXN, CLP, ARS, ¥)
    const explicit = s.match(/(?:cop|usd|mxn|eur|brl|clp|ars|pen|r\$|s\/|us\$|[$€¥])\s*\d{1,3}(?:[.,]\d{3})+(?:[.,]\d{1,2})?|(?:cop|usd|mxn|eur|brl|clp|ars|pen|r\$|s\/|us\$|[$€¥])\s*\d+(?:[.,]\d{1,2})?/i);
    if (explicit) {
      const v = parseMoneyString(explicit[0], currency);
      if (v > 0) return v;
    }
    // Fallback: amount after "por", "de", "of", "for"
    const afterPrep = s.match(/\b(?:por|de|of|for)\s+(\d{1,3}(?:[.,]\d{3})+(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?)\b/i);
    if (afterPrep) {
      const v = parseMoneyString(afterPrep[1], currency);
      if (v > 0) return v;
    }
    return 0;
  }

  function extractMerchantFromPush(title, text, bankLabel) {
    const full = `${title || ""} ${text || ""}`.replace(/\s+/g, " ").trim();
    // Look for "en <MERCHANT>" / "at <MERCHANT>" / "a <MERCHANT>" / "to <MERCHANT>"
    const patterns = [
      /\b(?:en|at|no|na)\s+([A-Za-z0-9áéíóúñÁÉÍÓÚÑ&.*'/\- ]{2,42}?)(?:\s+(?:con|el|por|desde|usando|aprobada|aprobado|exitosa|exitoso|el\s+dia|tarjeta|t\.|cta|cuenta|with|using|on|via)\b|[.,;!?]|$)/i,
      /\b(?:a|to|para)\s+([A-Za-z0-9áéíóúñÁÉÍÓÚÑ&.*'/\- ]{2,36}?)(?:\s+(?:con|por|desde|exitosa|aprobada|with|on)\b|[.,;!?]|$)/i
    ];
    for (const re of patterns) {
      const m = full.match(re);
      if (m && m[1]) {
        const cleaned = m[1].replace(/\*+\d+/g, "").replace(/\s+/g, " ").trim();
        if (cleaned.length >= 2 && !/^(tu|su|la|el|cuenta|tarjeta|cajero)$/i.test(cleaned)) {
          return titleCase(cleaned.toLowerCase());
        }
      }
    }
    // Fallback: use bankLabel + short action
    return bankLabel ? `Gasto ${bankLabel}` : "Gasto bancario";
  }

  function buildExpenseFingerprint(amount, merchant) {
    const amtKey = Math.round(Number(amount) || 0);
    const merchKey = norm(merchant).replace(/[^a-z0-9]/g, "").slice(0, 20);
    return `${amtKey}|${merchKey}`;
  }

  function isDuplicateBankExpense(candidate, existingPending = [], recentMovements = [], windowMs = 120000) {
    const ts = Number(candidate.timestamp) || Date.now();
    const amt = Math.round(Number(candidate.amount) || 0);
    const fp = candidate.fingerprint || buildExpenseFingerprint(amt, candidate.title);

    for (const p of (existingPending || [])) {
      const pAmt = Math.round(Number(p.amount) || 0);
      const pTs = Number(p.timestamp) || 0;
      const pFp = p.fingerprint || buildExpenseFingerprint(pAmt, p.title);
      const diff = Math.abs(ts - pTs);
      // Exact fingerprint within 15 minutes OR exact same amount within 2 minutes (e.g. Google Wallet + Bancolombia)
      if (pFp === fp && diff <= 15 * 60 * 1000) return true;
      if (pAmt === amt && diff <= windowMs) return true;
    }

    // Also check already-saved movements from today with matching bank fingerprint or same amount within 2 minutes
    const candDate = new Date(ts);
    for (const m of (recentMovements || [])) {
      if (m.type !== "expense") continue;
      const mAmt = Math.round(Number(m.amount) || 0);
      if (mAmt !== amt) continue;
      if (m.bankFingerprint && m.bankFingerprint === fp && m.bankTimestamp && Math.abs(ts - m.bankTimestamp) <= 15 * 60 * 1000) {
        return true;
      }
      if (m.bankTimestamp && Math.abs(ts - m.bankTimestamp) <= windowMs) {
        return true;
      }
      if (
        m.year === candDate.getFullYear() &&
        m.month === candDate.getMonth() &&
        m.day === candDate.getDate() &&
        norm(m.title) === norm(candidate.title)
      ) {
        return true;
      }
    }
    return false;
  }

  function parseBankPushNotification(notif, stateObj = {}, existingPending = []) {
    if (!notif || typeof notif !== "object") return { accepted: false, reason: "INVALID" };

    const pkg = String(notif.pkg || "").trim();
    const appName = String(notif.appName || "").trim();
    const title = String(notif.title || "").trim();
    const text = String(notif.text || "").trim();
    const timestamp = Number(notif.timestamp) || Date.now();
    const combinedRaw = `${title} ${text}`.trim();
    const combinedNorm = norm(combinedRaw);

    if (!combinedNorm) return { accepted: false, reason: "EMPTY" };

    // 1. Reject declined / failed / error / OTP / promo notifications
    if (BANK_ERROR_OR_IGNORE_RE.test(combinedNorm)) {
      return { accepted: false, reason: "ERROR_OR_IGNORED" };
    }

    // 2. Expenses ONLY — reject incoming transfers / deposits / salaries
    if (BANK_INCOME_RE.test(combinedNorm)) {
      return { accepted: false, reason: "INCOME_IGNORED" };
    }

    // 3. Require explicit expense/payment verb (prevents random balance/info alerts)
    if (!BANK_EXPENSE_ACTION_RE.test(combinedNorm)) {
      return { accepted: false, reason: "NOT_EXPENSE_ACTION" };
    }

    const currency = stateObj.currency || "COP";
    const amount = extractBankAmount(combinedRaw, currency);
    if (!amount || amount <= 0) {
      return { accepted: false, reason: "NO_AMOUNT" };
    }

    const bankLabel = detectBankLabel(pkg, appName, title, text);
    const merchant = extractMerchantFromPush(title, text, bankLabel);
    const fingerprint = buildExpenseFingerprint(amount, merchant);

    const catMatch = matchBestCategory(`${merchant} ${combinedRaw}`, stateObj.categories || [], "expense");
    const accountId = matchBestAccount(bankLabel, stateObj.accounts || []);

    const expense = {
      id: notif.id || `bnk_${timestamp}_${Math.random().toString(36).slice(2, 6)}`,
      type: "expense",
      title: merchant,
      amount,
      bankName: bankLabel,
      pkg,
      categoryId: catMatch.categoryId,
      categoryName: catMatch.categoryName,
      topic: catMatch.topic,
      accountId,
      fingerprint,
      timestamp,
      rawSummary: combinedRaw.slice(0, 140)
    };

    if (isDuplicateBankExpense(expense, existingPending, stateObj.movements || [])) {
      return { accepted: false, reason: "DUPLICATE", duplicate: true, expense };
    }

    return { accepted: true, reason: "OK", expense };
  }

  const CompiSmartCapture = {
    parseMoneyString,
    inferTopicFromText,
    matchBestCategory,
    matchBestAccount,
    parseVoiceTranscript,
    parseReceiptText,
    parseBankPushNotification,
    buildExpenseFingerprint,
    isDuplicateBankExpense,
    KNOWN_BANK_APPS
  };

  global.CompiSmartCapture = CompiSmartCapture;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiSmartCapture;
  }
})(typeof window !== "undefined" ? window : globalThis);
