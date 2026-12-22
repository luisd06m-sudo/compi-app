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
    const moneyEngine = global.CompiMoneyParser || (typeof require === "function" ? (() => { try { return require("./moneyParser.js"); } catch (_) { return null; } })() : null);
    if (moneyEngine && typeof moneyEngine.parseAmount === "function") {
      const parsed = moneyEngine.parseAmount(raw, currency);
      if (parsed > 0) return parsed;
    }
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
      "mercado", "abarrotes", "fruver", "carniceria", "verduleria", "tienda", "rappi turbo",
      "walmart", "costco", "carrefour", "oxxo", "soriana", "chedraui", "bodega aurrera",
      "aurrera", "heb", "la comer", "city market", "sams club", "7 eleven", "seven eleven",
      "groceries", "grocery", "supermarket", "supermercado", "feira", "acougue", "スーパー", "食料品"
    ],
    comida: [
      "rappi", "didi food", "uber eats", "ifood", "juan valdez", "tostao", "oma",
      "starbucks", "crepes", "waffles", "frisby", "el corral", "mcdonald", "kfc",
      "burger king", "subway", "domino", "pizza", "qbano", "kokoriko", "archies",
      "vips", "sanborns", "toks", "el globo", "cielito querido", "taqueria", "tacos", "tortas",
      "restaurante", "almuerzo", "desayuno", "cena", "cafe", "tinto", "cafeteria", "panaderia",
      "hamburguesa", "comida", "empanada", "arepa", "corrientazo", "domicilio", "helado", "postre",
      "restaurant", "lunch", "dinner", "breakfast", "coffee", "food", "dining", "delivery", "snack",
      "lanche", "almoco", "jantar", "padaria", "cafezinho", "ランチ", "カフェ", "外食", "弁当", "デリバリー"
    ],
    transporte: [
      "uber", "didi", "indrive", "cabify", "beat", "transmilenio", "tullave", "sitp", "mio",
      "civica", "terpel", "primax", "biomax", "texaco", "esso", "petrobras", "peaje",
      "pemex", "g500", "mobil", "capufe", "tag pase", "televia", "metrobus", "ecobici", "caseta", "casetas",
      "aeromexico", "volaris", "vivaaerobus", "ado", "etn",
      "flypass", "gopass", "parqueadero", "parking", "gasolina", "combustible", "taxi",
      "bus", "buseta", "pasaje", "pasajes", "transporte", "vuelo", "avianca", "latam", "wingo", "jetsmart",
      "mecanico", "taller", "lavadero", "soat", "tecnomecanica",
      "transport", "fuel", "gas station", "subway", "train", "commute", "combustivel", "passagem", "交通", "電車", "タクシー"
    ],
    servicios: [
      "claro", "movistar", "tigo", "wom", "etb", "epm", "enel", "codensa", "vanti",
      "telcel", "telmex", "izzi", "totalplay", "megacable", "att", "at&t", "cfe", "sacmex", "naturgy",
      "acueducto", "eaab", "aire", "afinia", "energia", "luz", "agua", "gas natural",
      "internet", "celular", "telefonia", "recarga", "plan datos", "arriendo", "alquiler", "renta", "administracion", "cuota",
      "netflix", "spotify", "disney", "prime video", "amazon prime", "youtube", "hbo",
      "max", "icloud", "google one", "chatgpt", "openai", "servicios", "recibo",
      "utilities", "bills", "rent", "subscription", "top up", "phone bill", "aluguel", "recarga", "光熱費", "通信", "家賃"
    ],
    salud: [
      "cruz verde", "farmatodo", "la rebaja", "cafam", "colsubsidio", "locatel",
      "farmacias del ahorro", "farmacias guadalajara", "farmacias similares", "benavides", "san pablo", "salud digna", "chopo",
      "pasteur", "eps", "sura", "sanitas", "compensar", "salud total", "famisanar",
      "farmacia", "drogueria", "medicina", "medicamentos", "clinica", "hospital",
      "medico", "doctor", "odontologia", "dentista", "optica", "laboratorio", "salud",
      "veterinaria", "veterinario", "mascota", "perro", "gato", "concentrado",
      "pharmacy", "health", "vet", "pet", "saude", "farmacia", "薬局", "病院", "ペット"
    ],
    educacion: [
      "colegio", "escuela", "universidad", "matricula", "colegiatura", "pension", "curso", "clases",
      "diplomado", "icfes", "libros", "papeleria", "utiles", "tuition", "school",
      "college", "course", "books", "escola", "faculdade", "mensalidade", "学費", "書籍"
    ],
    compras: [
      "mercado libre", "mercadopago", "amazon", "falabella", "homecenter", "sodimac",
      "liverpool", "palacio de hierro", "coppel", "elektra", "sears", "suburbia",
      "alkosto", "ktronix", "panamericana", "temu", "shein", "zara", "hm", "bershka",
      "pull and bear", "arturo calle", "koaj", "totto", "adidas", "nike", "decathlon",
      "miniso", "dollarcity", "ropa", "zapatos", "tenis", "tecnologia", "compras", "regalo", "flores",
      "peluqueria", "barberia", "salon", "unas", "belleza", "cosmeticos",
      "shopping", "clothes", "store", "mall", "haircut", "barber", "gift", "presente", "cabeleireiro", "ショッピング", "買い物", "美容院"
    ],
    entretenimiento: [
      "cine colombia", "cinemark", "procinal", "royal films", "cinepolis", "cinemex", "ticketmaster", "boletia",
      "smart fit", "bodytech", "gimnasio", "gym", "cine", "concierto", "tuboleta", "eticket", "bar", "discoteca",
      "salidas", "entretenimiento", "ocio", "juegos", "steam", "playstation", "xbox",
      "nintendo", "hotel", "airbnb", "booking", "viaje", "entertainment", "movies",
      "lazer", "academia", "娯楽", "映画", "ジム"
    ]
  };

  const CATEGORY_TOPIC_ALIASES = {
    mercado: ["mercado", "supermercado", "alimentacion", "despensa", "viveres", "groceries", "grocery", "super", "food", "食費"],
    comida: ["comida", "restaurante", "restaurantes", "cafe", "salidas", "antojos", "domicilios", "alimentacion", "dining", "food", "eat", "外食"],
    transporte: ["transporte", "movilidad", "gasolina", "carro", "moto", "uber", "pasajes", "transport", "commute", "auto", "交通"],
    servicios: ["servicios", "hogar", "casa", "arriendo", "suscripciones", "internet", "celular", "facturas", "utilities", "bills", "rent", "home", "固定費", "光熱費"],
    salud: ["salud", "farmacia", "medico", "bienestar", "mascotas", "health", "medical", "saude", "医療"],
    educacion: ["educacion", "colegio", "universidad", "estudio", "cursos", "education", "study", "educacao", "教育"],
    compras: ["compras", "ropa", "personal", "cuidado personal", "belleza", "tecnologia", "gustos", "deseos", "shopping", "wants", "personal", "買い物"],
    entretenimiento: ["entretenimiento", "ocio", "salidas", "diversion", "gimnasio", "deporte", "viajes", "gustos", "deseos", "fun", "entertainment", "lazer", "娯楽"]
  };

  function inferTopicFromText(text) {
    const n = norm(text);
    if (!n) return "";
    for (const [topic, kws] of Object.entries(TOPIC_KEYWORDS)) {
      for (const kw of kws) {
        const kwNorm = norm(kw);
        if (!kwNorm) continue;
        // Use word boundaries for Latin keywords so "exitoso" never matches supermarket "exito"
        if (/^[a-z0-9\s]+$/.test(kwNorm)) {
          const escaped = kwNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          const re = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i");
          if (re.test(n)) return topic;
        } else if (n.includes(kwNorm)) {
          return topic;
        }
      }
    }
    return "";
  }

  function normalizeMerchantKey(title) {
    return norm(title)
      .replace(/\*+\d+/g, " ")
      .replace(/\b(bogota|medellin|cali|barranquilla|cartagena|bucaramanga|colombia|col|sas|ltda|sa)\b/g, " ")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 36);
  }

  function learnMerchantCategory(merchantMap, title, categoryId) {
    const map = (merchantMap && typeof merchantMap === "object") ? { ...merchantMap } : {};
    const key = normalizeMerchantKey(title);
    if (!key || key.length < 3 || !categoryId) return map;
    map[key] = categoryId;
    // Cap memory at 150 most recent learned merchants
    const keys = Object.keys(map);
    if (keys.length > 150) {
      delete map[keys[0]];
    }
    return map;
  }

  function matchBestCategory(title, categories, type = "expense", merchantMap = null) {
    const list = Array.isArray(categories) ? categories : [];
    const pool = list.filter((c) => (type === "saving" ? c.bucket === "ahorros" : c.bucket !== "ahorros"));
    const nTitle = norm(title);
    const topic = inferTopicFromText(title);

    if (!pool.length) return { categoryId: "", categoryName: "", topic, learned: false };

    // 0. Learned user preference memory (highest priority)
    if (merchantMap && typeof merchantMap === "object") {
      const mKey = normalizeMerchantKey(title);
      if (mKey) {
        const directLearnedId = merchantMap[mKey];
        if (directLearnedId) {
          const found = pool.find((c) => c.id === directLearnedId);
          if (found) return { categoryId: found.id, categoryName: found.name, topic: topic || norm(found.name), learned: true };
        }
        // Prefix / substring match against learned merchant keys (e.g. "tienda don pedro" matches "tienda don pedro norte")
        for (const [k, cid] of Object.entries(merchantMap)) {
          if (k.length >= 4 && (mKey.includes(k) || k.includes(mKey))) {
            const found = pool.find((c) => c.id === cid);
            if (found) return { categoryId: found.id, categoryName: found.name, topic: topic || norm(found.name), learned: true };
          }
        }
      }
    }

    // 1. Direct match with user's own category name
    if (nTitle) {
      for (const c of pool) {
        const cNorm = norm(c.name);
        if (cNorm.length >= 3 && (nTitle.includes(cNorm) || cNorm.includes(nTitle))) {
          return { categoryId: c.id, categoryName: c.name, topic: topic || cNorm, learned: false };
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
            return { categoryId: c.id, categoryName: c.name, topic, learned: false };
          }
        }
      }
    }

    return { categoryId: "", categoryName: "", topic, learned: false };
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

    const catMatch = matchBestCategory(cleanTitle, stateObj.categories || [], type, stateObj.merchantCategoryMap);
    return {
      raw,
      type,
      amount,
      title: cleanTitle,
      categoryId: catMatch.categoryId,
      categoryName: catMatch.categoryName,
      topic: catMatch.topic,
      learned: catMatch.learned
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
    const catMatch = matchBestCategory(
      `${title} ${rawText.slice(0, 200)}`,
      stateObj.categories || [],
      "expense",
      stateObj.merchantCategoryMap
    );

    return {
      type: "expense",
      title,
      amount: bestTotal,
      categoryId: catMatch.categoryId,
      categoryName: catMatch.categoryName,
      topic: catMatch.topic,
      learned: catMatch.learned,
      rawText
    };
  }

  /* ==================== 3. BANK PUSH NOTIFICATION PARSER (COLOMBIA + MEXICO + GLOBAL) ==================== */
  const KNOWN_BANK_APPS = {
    // Colombia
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
    // México
    "com.bancomer.mbanking": "BBVA",
    "com.citibanamex.banamexmobile": "Banamex",
    "com.citi.citimobile": "Banamex",
    "com.banorte.movil": "Banorte",
    "mx.bancosantander.supermovil": "Santander",
    "mx.com.santander.superwallet": "Santander",
    "mx.hsbc.hsbcmexico": "HSBC",
    "mx.com.scotiabank.blpm.android.client": "Scotiabank",
    "mx.com.bancoazteca.bazdigitalmovil": "Banco Azteca",
    "com.bancoppel.bancoppelmovil": "BanCoppel",
    "com.inbursa.client": "Inbursa",
    "com.heybanco.app": "Hey Banco",
    "mx.banregio.heybanco": "Hey Banco",
    "mx.banregio.banregio": "Banregio",
    "com.femsa.spinbyoxxo": "Spin by OXXO",
    "mx.klar.app": "Klar",
    "com.klar.app": "Klar",
    "com.storicard.app": "Stori",
    "com.rappicard.mexico": "RappiCard",
    "mx.platacard.app": "Plata Card",
    "com.fondeadora.app": "Fondeadora",
    // Regional & Global
    "ar.com.bancar.uala": "Ualá",
    "com.google.android.apps.walletnfcrel": "Google Wallet",
    "com.mercadopago.wallet": "Mercado Pago",
    "com.paypal.android.p2pmobile": "PayPal",
    "com.revolut.revolut": "Revolut",
    "com.transferwise.android": "Wise"
  };

  const BANK_ERROR_OR_IGNORE_RE = /\b(rechazad[oa]?|declinad[oa]?|fallid[oa]?|fallo|error|no\s+aprobad[oa]?|no\s+se\s+pudo|sin\s+fondos|saldo\s+insuficiente|fondos\s+insuficientes|cancelad[oa]?|reversad[oa]?|reverso|devolucion|anulada|anulado|intento\s+de|bloquead[oa]?|clave\s+dinamica|cvv\s+dinamico|codigo\s+de\s+(seguridad|verificacion|acceso)|codigo\s+otp|\botp\b|\bnip\b|clave\s+de\s+retiro|token|verifica\s+tu|promocion|descuento|cashback|gana\s+hasta|cupon|invita\s+y\s+gana|recordatorio|vence\s+pronto|tu\s+extracto|estado\s+de\s+cuenta|declined|rejected|failed|insufficient|canceled|cancelled|refund|reversed|verification\s+code|security\s+code|recusad[oa]?|estorn[oa]|falhou|失敗|拒否|キャンセル|認証コード)\b/i;

  const BANK_INCOME_RE = /\b(recibiste|te\s+enviaron|te\s+envio|te\s+transfirieron|te\s+consignaron|te\s+pagaron|consignacion\s+recibida|abono\s+a\s+tu|abono\s+de|abono\s+spei|spei\s+recibido|transferencia\s+spei\s+recibida|deposito\s+recibido|deposito\s+en\s+efectivo|pago\s+recibido|ingreso\s+a\s+tu|ingreso\s+bre-?b|has\s+recibido|recibio|received|deposited|sent\s+you|paid\s+you|direct\s+deposit|incoming\s+transfer|recebeu|deposito\s+recebido|pix\s+recebido|入金|受取|振り込まれ)\b/i;

  const BANK_EXPENSE_ACTION_RE = /\b(compraste|compra\s+aprobada|compra\s+por|compra\s+en|compra\s+con|compra\s+exitosa|compra\s+autorizada|pagaste|pago\s+aprobado|pago\s+realizado|pago\s+exitoso|pago\s+por|pago\s+en|pago\s+pse|pago\s+qr|pago\s+bre-?b|pago\s+codi|pago\s+con\s+codi|pago\s+dimo|pago\s+con\s+llave|pago\s+por\s+llave|pago\s+con\s+tarjeta|retiraste|retiro\s+por|retiro\s+en|retiro\s+sin\s+tarjeta|disposicion\s+de\s+efectivo|sacaste|enviaste|pasaste|envio\s+(?:exitoso|realizado|por|de|bre-?b|spei|con\s+llave|por\s+llave)|transferiste|transferencia\s+(?:exitosa|realizada|bre-?b|spei|por\s+llave|con\s+llave|inmediata|por)|traspaso|spei|codi|dimo|bre-?b|transfiya|debito\s+por|cargo\s+por|cargo\s+a\s+tu|cargo\s+realizado|cargo\s+aprobado|consumo\s+en|transaccion\s+aprobada|gastaste|purchase|purchased|spent|paid|charged|payment\s+of|payment\s+to|withdrawal|debited|sent\s+\$|comprou|pagou|compra\s+aprovada|pix\s+enviado|debito\s+de|決済|ご利用|お支払い|引き落とし)\b/i;

  const BANK_TRANSFER_RE = /\b(enviaste|pasaste|envio\s+(?:exitoso|realizado|por|de|bre-?b|spei|con\s+llave|por\s+llave)|transferiste|transferencia|traspaso|spei|codi|dimo|bre-?b|con\s+llave|por\s+llave|transfiya|pix\s+enviado)\b/i;

  function detectBankLabel(pkg, appName, title, text) {
    if (pkg && KNOWN_BANK_APPS[pkg]) return KNOWN_BANK_APPS[pkg];
    const combined = norm(`${pkg || ""} ${appName || ""} ${title || ""} ${text || ""}`);
    const knownNames = [
      ["bancolombia", "Bancolombia"],
      ["nequi", "Nequi"],
      ["daviplata", "Daviplata"],
      ["davivienda", "Davivienda"],
      ["nubank", "Nu"],
      ["nu mexico", "Nu"],
      ["nu colombia", "Nu"],
      ["banco de bogota", "Banco de Bogotá"],
      ["bbva", "BBVA"],
      ["bancomer", "BBVA"],
      ["citibanamex", "Banamex"],
      ["banamex", "Banamex"],
      ["banorte", "Banorte"],
      ["santander", "Santander"],
      ["hsbc", "HSBC"],
      ["banco azteca", "Banco Azteca"],
      ["bancoppel", "BanCoppel"],
      ["inbursa", "Inbursa"],
      ["hey banco", "Hey Banco"],
      ["banregio", "Banregio"],
      ["spin by oxxo", "Spin by OXXO"],
      ["klar", "Klar"],
      ["stori", "Stori"],
      ["rappicard", "RappiCard"],
      ["plata card", "Plata Card"],
      ["fondeadora", "Fondeadora"],
      ["lulo", "Lulo Bank"],
      ["rappipay", "RappiPay"],
      ["colpatria", "Scotiabank Colpatria"],
      ["scotiabank", "Scotiabank"],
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
    const explicit = s.match(/(?:cop|usd|mxn|mx\$|mn|eur|brl|clp|ars|pen|r\$|s\/|us\$|[$€¥])\s*\d{1,3}(?:[.,]\d{3})+(?:[.,]\d{1,2})?|(?:cop|usd|mxn|mx\$|mn|eur|brl|clp|ars|pen|r\$|s\/|us\$|[$€¥])\s*\d+(?:[.,]\d{1,2})?/i);
    if (explicit) {
      const v = parseMoneyString(explicit[0], currency);
      if (v > 0) return v;
    }
    const afterPrep = s.match(/\b(?:por|de|of|for)\s+(\d{1,3}(?:[.,]\d{3})+(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?)\b/i);
    if (afterPrep) {
      const v = parseMoneyString(afterPrep[1], currency);
      if (v > 0) return v;
    }
    return 0;
  }

  function extractMerchantFromPush(title, text, bankLabel) {
    const full = `${title || ""} ${text || ""}`.replace(/\s+/g, " ").trim();
    const patterns = [
      /\b(?:en|at|no|na)\s+([A-Za-z0-9áéíóúñÁÉÍÓÚÑ&.*'/\- ]{2,42}?)(?:\s+(?:con|el|por|desde|usando|aprobada|aprobado|exitosa|exitoso|el\s+dia|tarjeta|t\.|cta|cuenta|llave|bre-?b|with|using|on|via)\b|[.,;!?]|$)/i,
      /\b(?:a\s+la\s+llave|a\s+llave|a|to|para)\s+([@A-Za-z0-9áéíóúñÁÉÍÓÚÑ&.*'/\- ]{2,38}?)(?:\s+(?:con|por|desde|exitosa|aprobada|bre-?b|en\s+bre-?b|with|on)\b|[.,;!?]|$)/i
    ];
    for (const re of patterns) {
      const m = full.match(re);
      if (m && m[1]) {
        const cleaned = m[1].replace(/\*+\d+/g, "").replace(/\s+/g, " ").trim();
        if (cleaned.length >= 2 && !/^(tu|su|la|el|cuenta|tarjeta|cajero|bre-?b|llave)$/i.test(cleaned)) {
          return titleCase(cleaned);
        }
      }
    }
    return bankLabel ? `Gasto ${bankLabel}` : "Gasto bancario";
  }

  function buildExpenseFingerprint(amount, merchant) {
    const amtKey = Math.round(Number(amount) || 0);
    const merchKey = norm(merchant).replace(/[^a-z0-9]/g, "").slice(0, 20);
    return `${amtKey}|${merchKey}`;
  }

  function detectRecurringMatch(merchant, amount, movements = [], nowTs = Date.now()) {
    const mKey = normalizeMerchantKey(merchant);
    if (!mKey || mKey.length < 3 || !Array.isArray(movements)) {
      return { isRecurring: false, previousAmount: 0, priceIncreasePct: 0 };
    }
    const nowDate = new Date(nowTs);
    const curYearMonth = nowDate.getFullYear() * 12 + nowDate.getMonth();
    const amt = Number(amount) || 0;

    for (const mov of movements) {
      if (mov.type !== "expense") continue;
      const movYM = (Number(mov.year) || nowDate.getFullYear()) * 12 + (typeof mov.month === "number" ? mov.month : nowDate.getMonth());
      // Must be from a prior month (not the same day/month)
      if (movYM >= curYearMonth) continue;
      const prevKey = normalizeMerchantKey(mov.title);
      if (!prevKey) continue;
      if (prevKey === mKey || (prevKey.length >= 5 && (mKey.includes(prevKey) || prevKey.includes(mKey)))) {
        const prevAmt = Number(mov.amount) || 0;
        const pctDiff = prevAmt > 0 ? Math.round(((amt - prevAmt) / prevAmt) * 100) : 0;
        // Same amount or up to +35% subscription hike
        if (prevAmt > 0 && Math.abs(pctDiff) <= 35) {
          return {
            isRecurring: true,
            previousAmount: prevAmt,
            priceIncreasePct: pctDiff > 2 ? pctDiff : 0
          };
        }
      }
    }
    return { isRecurring: false, previousAmount: 0, priceIncreasePct: 0 };
  }

  function classifyDuplicateStatus(candidate, existingPending = [], recentMovements = [], silentWindowMs = 120000, doubleChargeWindowMs = 720000) {
    const ts = Number(candidate.timestamp) || Date.now();
    const amt = Math.round(Number(candidate.amount) || 0);
    const fp = candidate.fingerprint || buildExpenseFingerprint(amt, candidate.title);

    for (const p of (existingPending || [])) {
      const pAmt = Math.round(Number(p.amount) || 0);
      const pTs = Number(p.timestamp) || 0;
      const pFp = p.fingerprint || buildExpenseFingerprint(pAmt, p.title);
      const diff = Math.abs(ts - pTs);
      // Silent duplicate: same amount within 2 min (Google Wallet + Bancolombia) OR identical alert text
      if (pAmt === amt && diff <= silentWindowMs) return "SILENT_DUPLICATE";
      // Possible real POS double charge: same bank & merchant & exact amount 2–12 minutes later
      if (pFp === fp && diff > silentWindowMs && diff <= doubleChargeWindowMs && p.bankName === candidate.bankName) {
        return "POSSIBLE_DOUBLE_CHARGE";
      }
      if (pFp === fp && diff <= silentWindowMs) return "SILENT_DUPLICATE";
    }

    const candDate = new Date(ts);
    for (const m of (recentMovements || [])) {
      if (m.type !== "expense") continue;
      const mAmt = Math.round(Number(m.amount) || 0);
      if (mAmt !== amt) continue;
      if (m.bankTimestamp) {
        const diff = Math.abs(ts - m.bankTimestamp);
        if (diff <= silentWindowMs) return "SILENT_DUPLICATE";
        if (m.bankFingerprint === fp && diff > silentWindowMs && diff <= doubleChargeWindowMs) {
          return "POSSIBLE_DOUBLE_CHARGE";
        }
      }
      if (
        m.year === candDate.getFullYear() &&
        m.month === candDate.getMonth() &&
        m.day === candDate.getDate() &&
        norm(m.title) === norm(candidate.title)
      ) {
        return "SILENT_DUPLICATE";
      }
    }
    return "UNIQUE";
  }

  function isDuplicateBankExpense(candidate, existingPending = [], recentMovements = [], windowMs = 120000) {
    return classifyDuplicateStatus(candidate, existingPending, recentMovements, windowMs) === "SILENT_DUPLICATE";
  }

  function detectSelfTransferByRecipient(merchant, rawCombined, sourceBank, stateObj = {}) {
    const accounts = Array.isArray(stateObj.accounts) ? stateObj.accounts : [];
    const nMerch = norm(merchant);
    const nCombined = norm(rawCombined);
    const nSource = norm(sourceBank);

    // Check if recipient matches another bank/account owned by the user (e.g. Bancolombia -> Nequi)
    for (const acc of accounts) {
      const aNorm = norm(acc.name);
      if (aNorm.length < 3 || aNorm === nSource) continue;
      if (nMerch.includes(aNorm) || new RegExp(`\\b(a|hacia|para)\\s+(mi\\s+)?${aNorm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(nCombined)) {
        return { isSelf: true, toBank: acc.name, toAccountId: acc.id };
      }
    }

    // Check if transfer recipient matches the user's own name (e.g. "Enviaste $200.000 a Luis" when userName is "Luis")
    const userName = norm(stateObj.userName || "");
    if (userName.length >= 4) {
      const firstWord = userName.split(" ")[0];
      if (
        (nMerch === userName || (firstWord.length >= 4 && new RegExp(`\\b${firstWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(nMerch))) &&
        /\b(enviaste|pasaste|transferiste|transferencia|bre-?b|llave)\b/i.test(nCombined)
      ) {
        const otherAcc = accounts.find((a) => norm(a.name) !== nSource);
        return { isSelf: true, toBank: otherAcc ? otherAcc.name : "", toAccountId: otherAcc ? otherAcc.id : "" };
      }
    }

    return { isSelf: false, toBank: "", toAccountId: "" };
  }

  function parseBankPushNotification(notif, stateObj = {}, existingPending = [], recentIncomes = []) {
    if (!notif || typeof notif !== "object") return { accepted: false, reason: "INVALID" };

    const pkg = String(notif.pkg || "").trim();
    const appName = String(notif.appName || "").trim();
    const title = String(notif.title || "").trim();
    const text = String(notif.text || "").trim();
    const timestamp = Number(notif.timestamp) || Date.now();
    const combinedRaw = `${title} ${text}`.trim();
    const combinedNorm = norm(combinedRaw);
    const currency = stateObj.currency || "COP";

    if (!combinedNorm) return { accepted: false, reason: "EMPTY" };

    // 1. Reject declined / failed / error / OTP / promo notifications
    if (BANK_ERROR_OR_IGNORE_RE.test(combinedNorm)) {
      return { accepted: false, reason: "ERROR_OR_IGNORED" };
    }

    const bankLabel = detectBankLabel(pkg, appName, title, text);

    // 2. Incoming transfer/deposit -> NEVER register as expense, but expose incomeHint so we can detect self-transfers!
    if (notif.kind === "income_hint" || BANK_INCOME_RE.test(combinedNorm)) {
      const incAmt = extractBankAmount(combinedRaw, currency);
      return {
        accepted: false,
        reason: "INCOME_IGNORED",
        incomeHint: incAmt > 0
          ? { amount: incAmt, bankName: bankLabel, pkg, accountId: matchBestAccount(bankLabel, stateObj.accounts || []), timestamp }
          : null
      };
    }

    // 3. Require explicit expense / payment / Bre-B transfer verb
    if (!BANK_EXPENSE_ACTION_RE.test(combinedNorm)) {
      return { accepted: false, reason: "NOT_EXPENSE_ACTION" };
    }

    const amount = extractBankAmount(combinedRaw, currency);
    if (!amount || amount <= 0) {
      return { accepted: false, reason: "NO_AMOUNT" };
    }

    const merchant = extractMerchantFromPush(title, text, bankLabel);
    const fingerprint = buildExpenseFingerprint(amount, merchant);
    const isBreB = /\b(bre-?b|con\s+llave|por\s+llave|transfiya)\b/i.test(combinedNorm);
    const isTransferLike = BANK_TRANSFER_RE.test(combinedNorm);

    const accountId = matchBestAccount(bankLabel, stateObj.accounts || []);

    // 4. Detect self-transfer (Own Account A -> Own Account B, including ATM -> Cash/Efectivo)
    const isAtmWithdrawal = /\b(retiraste|retiro\s+en\s+cajero|retiro\s+sin\s+tarjeta|disposicion\s+de\s+efectivo|retiro\s+por|retiro\s+de|sacaste|cajero\s+automatico|\batm\b|withdrawal)\b/i.test(combinedNorm);
    let selfTransfer = { isSelf: false, toBank: "", toAccountId: "", isAtm: false };
    if (isTransferLike) {
      // Rule A: matching incoming receipt at another bank within 10 minutes (covers Bre-B, Transfiya & PSE delays)
      const matchedInc = (recentIncomes || []).find((inc) =>
        Math.round(Number(inc.amount) || 0) === Math.round(amount) &&
        norm(inc.bankName) !== norm(bankLabel) &&
        Math.abs(timestamp - (Number(inc.timestamp) || 0)) <= 600000
      );
      if (matchedInc) {
        selfTransfer = {
          isSelf: true,
          toBank: matchedInc.bankName,
          toAccountId: matchedInc.accountId || matchBestAccount(matchedInc.bankName, stateObj.accounts || []),
          isAtm: false
        };
      } else {
        // Rule B: recipient name matches user's own name or another owned account name
        const byRecipient = detectSelfTransferByRecipient(merchant, combinedRaw, bankLabel, stateObj);
        selfTransfer = { ...byRecipient, isAtm: false };
      }
    }
    if (!selfTransfer.isSelf && isAtmWithdrawal) {
      // Rule C: ATM withdrawal -> suggest transfer to user's Cash / Efectivo account
      const cashAcc = (stateObj.accounts || []).find((a) =>
        a && a.id !== accountId && /\b(efectivo|cash|dinheiro|現金|contado)\b/i.test(norm(`${a.name || ""} ${a.type || ""}`))
      );
      if (cashAcc) {
        selfTransfer = {
          isSelf: true,
          toBank: cashAcc.name,
          toAccountId: cashAcc.id,
          isAtm: true
        };
      }
    }

    const catMatch = selfTransfer.isSelf
      ? { categoryId: "", categoryName: "", topic: "", learned: false }
      : matchBestCategory(`${merchant} ${combinedRaw}`, stateObj.categories || [], "expense", stateObj.merchantCategoryMap);

    const recurring = selfTransfer.isSelf
      ? { isRecurring: false, previousAmount: 0, priceIncreasePct: 0 }
      : detectRecurringMatch(merchant, amount, stateObj.movements || [], timestamp);

    const expense = {
      id: notif.id || `bnk_${timestamp}_${Math.random().toString(36).slice(2, 6)}`,
      kind: selfTransfer.isSelf ? "self_transfer" : "expense",
      type: selfTransfer.isSelf ? "transfer" : "expense",
      title: selfTransfer.isSelf
        ? `${bankLabel} → ${selfTransfer.toBank || merchant}`
        : merchant,
      amount,
      bankName: bankLabel,
      toBankName: selfTransfer.toBank || "",
      isAtmWithdrawal: Boolean(selfTransfer.isAtm),
      pkg,
      isBreB,
      categoryId: catMatch.categoryId,
      categoryName: catMatch.categoryName,
      topic: catMatch.topic,
      learnedCategory: Boolean(catMatch.learned),
      accountId,
      toAccountId: selfTransfer.toAccountId || "",
      isRecurring: recurring.isRecurring,
      priceIncreasePct: recurring.priceIncreasePct,
      possibleDoubleCharge: false,
      fingerprint,
      timestamp,
      rawSummary: combinedRaw.slice(0, 140)
    };

    const dupStatus = classifyDuplicateStatus(expense, existingPending, stateObj.movements || []);
    if (dupStatus === "SILENT_DUPLICATE") {
      return { accepted: false, reason: "DUPLICATE", duplicate: true, expense };
    }
    if (dupStatus === "POSSIBLE_DOUBLE_CHARGE") {
      expense.possibleDoubleCharge = true;
    }

    return { accepted: true, reason: selfTransfer.isSelf ? "SELF_TRANSFER" : "OK", expense };
  }

  /**
   * Processes a batch of queued bank push notifications together so cross-bank
   * outgoing + incoming pairs (e.g. Bancolombia -> Nequi via Bre-B within 10 min)
   * are automatically reconciled as self-transfers instead of expenses.
   */
  function processBankPushBatch(notifications, stateObj = {}, existingPending = []) {
    const rawList = Array.isArray(notifications) ? notifications : [];
    const pendingCopy = Array.isArray(existingPending) ? existingPending.map((x) => ({ ...x })) : [];
    const incomeHints = [];
    const outgoingNotifs = [];

    // First pass: collect incoming receipts (used only for cross-bank self-transfer pairing)
    for (const notif of rawList) {
      const probe = parseBankPushNotification(notif, stateObj, [], []);
      if (probe.incomeHint) {
        incomeHints.push(probe.incomeHint);
      } else {
        outgoingNotifs.push(notif);
      }
    }

    // Reconcile any already-pending outgoing transfer in the inbox against newly arrived income hints
    let reconciledExisting = 0;
    for (const inc of incomeHints) {
      for (const p of pendingCopy) {
        if (p.kind === "self_transfer") continue;
        if (
          Math.round(Number(p.amount) || 0) === Math.round(inc.amount) &&
          norm(p.bankName) !== norm(inc.bankName) &&
          Math.abs((Number(p.timestamp) || 0) - (Number(inc.timestamp) || 0)) <= 600000
        ) {
          p.kind = "self_transfer";
          p.type = "transfer";
          p.toBankName = inc.bankName;
          p.toAccountId = inc.accountId || matchBestAccount(inc.bankName, stateObj.accounts || []);
          p.title = `${p.bankName} → ${inc.bankName}`;
          p.categoryId = "";
          p.categoryName = "";
          reconciledExisting++;
        }
      }
    }

    const acceptedItems = [];
    for (const notif of outgoingNotifs) {
      const res = parseBankPushNotification(notif, stateObj, [...pendingCopy, ...acceptedItems], incomeHints);
      if (res.accepted && res.expense) {
        acceptedItems.push(res.expense);
      }
    }

    return {
      acceptedItems,
      updatedExistingPending: pendingCopy,
      reconciledExisting,
      incomeHintsCount: incomeHints.length
    };
  }

  function detectCategoryFromText(text, categories, merchantMap = null) {
    const res = matchBestCategory(text, categories, "expense", merchantMap);
    return res && res.categoryId ? res.categoryId : "";
  }

  // Idea 4: Suggest category based on amount & day-of-month habit from past categorized expenses
  function suggestCategoryByHistory(amount, day, movements, categories) {
    const amt = Number(amount) || 0;
    if (amt <= 0 || !Array.isArray(movements) || !Array.isArray(categories)) return "";
    const activeIds = new Set(categories.filter((c) => c && c.bucket !== "ahorros").map((c) => c.id));
    if (!activeIds.size) return "";
    const targetDay = Math.min(31, Math.max(1, Number(day) || 15));
    const scores = new Map();

    for (const m of movements) {
      if (!m || m.type !== "expense" || !m.categoryId || !activeIds.has(m.categoryId)) continue;
      const mAmt = Number(m.amount) || 0;
      if (mAmt <= 0) continue;
      const amtDiffRatio = Math.abs(mAmt - amt) / Math.max(amt, mAmt);
      if (amtDiffRatio > 0.18) continue;
      const mDay = Number(m.day) || 15;
      const dayDist = Math.min(Math.abs(mDay - targetDay), 31 - Math.abs(mDay - targetDay));
      let pts = amtDiffRatio <= 0.05 ? 2 : 1;
      if (dayDist <= 4) pts += 1.5;
      else if (dayDist <= 7) pts += 0.5;
      scores.set(m.categoryId, (scores.get(m.categoryId) || 0) + pts);
    }

    let bestId = "";
    let bestScore = 0;
    for (const [cid, sc] of scores.entries()) {
      if (sc > bestScore) {
        bestScore = sc;
        bestId = cid;
      }
    }
    return bestScore >= 2.5 ? bestId : "";
  }

  const CompiSmartCapture = {
    parseMoneyString,
    normalizeMerchantKey,
    learnMerchantCategory,
    inferTopicFromText,
    matchBestCategory,
    detectCategoryFromText,
    suggestCategoryByHistory,
    matchBestAccount,
    parseVoiceTranscript,
    parseReceiptText,
    parseBankPushNotification,
    processBankPushBatch,
    detectRecurringMatch,
    buildExpenseFingerprint,
    isDuplicateBankExpense,
    classifyDuplicateStatus,
    KNOWN_BANK_APPS
  };

  global.CompiSmartCapture = CompiSmartCapture;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiSmartCapture;
  }
})(typeof window !== "undefined" ? window : globalThis);
