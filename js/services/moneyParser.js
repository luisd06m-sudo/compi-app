/* Compi! Universal Smart Money Parser (v3.2.0)
 * Understands real-world human monetary inputs across Colombia, LATAM, US, EU & global formats:
 *  - Plain & separated numbers: 50000, 50.000, 50,000, 50 000, $1.250.000,50, $1,250,000.50
 *  - Colombian apostrophe millions: 1'200.000, 2'500.000, 1’500.000
 *  - Attached/spaced suffixes: 50k, 50K, 50mil, 50 mil, 1.5m, 1,5M, 200 lucas, 2 palos
 *  - Compound & spoken amounts: "1 millón 200", "millón y medio", "medio millón",
 *    "15 mil 500", "dos palos y medio", "cincuenta mil", "doscientos cincuenta mil"
 *  - Safe inline math expressions: "15000 + 8500", "30k + 15k", "80.000 / 2", "12k * 3"
 */
(function (global) {
  "use strict";

  function norm(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’‘`´]/g, "'")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function roundByCurrency(val, currency = "COP") {
    const n = Math.abs(Number(val) || 0);
    if (!Number.isFinite(n) || n <= 0) return 0;
    const cur = String(currency || "COP").toUpperCase();
    if (cur === "COP" || cur === "JPY" || cur === "CLP" || cur === "PYG") {
      return Math.round(n);
    }
    return Number(n.toFixed(2));
  }

  /* Spoken number word maps (ES / EN / PT) */
  const WORD_UNITS = {
    cero: 0, zero: 0,
    un: 1, uno: 1, una: 1, um: 1, uma: 1, one: 1,
    dos: 2, dois: 2, duas: 2, two: 2,
    tres: 3, three: 3,
    cuatro: 4, quatro: 4, four: 4,
    cinco: 5, five: 5,
    seis: 6, six: 6,
    siete: 7, sete: 7, seven: 7,
    ocho: 8, oito: 8, eight: 8,
    nueve: 9, nove: 9, nine: 9,
    diez: 10, dez: 10, ten: 10,
    once: 11, onze: 11, eleven: 11,
    doce: 12, doze: 12, twelve: 12,
    trece: 13, treze: 13, thirteen: 13,
    catorce: 14, quatorze: 14, fourteen: 14,
    quince: 15, quinze: 15, fifteen: 15,
    dieciseis: 16, sixteen: 16,
    diecisiete: 17, seventeen: 17,
    dieciocho: 18, eighteen: 18,
    diecinueve: 19, nineteen: 19,
    veinte: 20, vinte: 20, twenty: 20,
    veintiuno: 21, veintiun: 21, veintidos: 22, veintitres: 23, veinticuatro: 24,
    veinticinco: 25, veintiseis: 26, veintisiete: 27, veintiocho: 28, veintinueve: 29,
    treinta: 30, trinta: 30, thirty: 30,
    cuarenta: 40, quarenta: 40, forty: 40,
    cincuenta: 50, cinquenta: 50, fifty: 50,
    sesenta: 60, sessenta: 60, sixty: 60,
    setenta: 70, seventy: 70,
    ochenta: 80, oitenta: 80, eighty: 80,
    noventa: 90, ninety: 90,
    cien: 100, ciento: 100, cem: 100, cento: 100, hundred: 100,
    doscientos: 200, doscientas: 200, duzentos: 200,
    trescientos: 300, trescientas: 300, trezentos: 300,
    cuatrocientos: 400, cuatrocientas: 400, quatrocentos: 400,
    quinientos: 500, quinientas: 500, quinhentos: 500,
    seiscientos: 600, seiscientas: 600, seiscentos: 600,
    setecientos: 700, setecientas: 700, setecentos: 700,
    ochocientos: 800, ochocientas: 800, oitocentos: 800,
    novecientos: 900, novecientas: 900, novecentos: 900
  };

  /**
   * Parses a single numeric token like "1'250.000,50", "1,250,000.50", "50.000", "12,50", "1.5"
   * into a raw JS Number (before applying k / mil / millon scale).
   */
  function parseCoreNumberToken(token, hasScaleSuffix = false) {
    let str = String(token || "").trim();
    if (!str) return NaN;
    // Strip currency symbols and trailing punctuation like "50.000.-"
    str = str.replace(/^(?:cop|usd|eur|brl|mxn|clp|ars|pen|us\$|mx\$|r\$|s\/|[$€¥])+\s*/i, "");
    str = str.replace(/[.,-]*(?:cop|usd|eur|brl|mxn|m\.?n\.?|pesos?|dolares?|dollars?|reais?|reales?|euros?|[$€¥])+$/i, "");
    str = str.replace(/\.-$/, "").trim();
    if (!str || !/\d/.test(str)) return NaN;

    // Colombian apostrophe thousands separator (e.g. 1'200.000, 1'500,000, or 2'500)
    const hadApostrophe = /['’‘ʼ]/.test(str);
    if (hadApostrophe) {
      str = str.replace(/['’‘ʼ]/g, ".");
    }
    // Spaces as thousands separators (e.g. "50 000" or "1 200 000")
    if (/^\d{1,3}(?:\s\d{3})+(?:[.,]\d{1,2})?$/.test(str)) {
      str = str.replace(/\s+/g, "");
    }

    const dotCount = (str.match(/\./g) || []).length;
    const commaCount = (str.match(/,/g) || []).length;

    if (dotCount > 0 && commaCount > 0) {
      const lastComma = str.lastIndexOf(",");
      const lastDot = str.lastIndexOf(".");
      if (lastComma > lastDot) {
        const tailLen = str.length - lastComma - 1;
        if (hadApostrophe && tailLen === 3 && !hasScaleSuffix) {
          // e.g. "1'500,000" -> both separators are thousands separators
          str = str.replace(/[.,]/g, "");
        } else {
          str = str.replace(/\./g, "").replace(",", ".");
        }
      } else {
        const tailLen = str.length - lastDot - 1;
        if (hadApostrophe && tailLen === 3 && !hasScaleSuffix) {
          str = str.replace(/[.,]/g, "");
        } else {
          str = str.replace(/,/g, "");
        }
      }
    } else if (dotCount > 1) {
      str = str.replace(/\./g, "");
    } else if (commaCount > 1) {
      str = str.replace(/,/g, "");
    } else if (dotCount === 1) {
      const [left, right] = str.split(".");
      if (right.length === 3 && !hasScaleSuffix && /^\d{1,3}$/.test(left)) {
        str = left + right;
      }
    } else if (commaCount === 1) {
      const [left, right] = str.split(",");
      if (right.length === 3 && !hasScaleSuffix && /^\d{1,3}$/.test(left)) {
        str = left + right;
      } else {
        str = `${left}.${right}`;
      }
    }

    const num = Number(str);
    return Number.isFinite(num) ? num : NaN;
  }

  function scaleMultiplier(unit) {
    const u = norm(unit);
    if (!u) return 1;
    if (u === "k" || u === "mil" || u === "lucas" || u === "luca" || u === "thousand") return 1000;
    if (u === "m" || u === "mm" || u === "millon" || u === "millones" || u === "million" || u === "millions" || u === "milhao" || u === "milhoes" || u === "palo" || u === "palos") return 1000000;
    return 1;
  }

  /**
   * Parses compound & spoken Spanish/English/Portuguese expressions:
   *  - "medio millon" -> 500000
   *  - "millon y medio" / "un millon y medio" -> 1500000
   *  - "2 millones y medio" / "dos palos y medio" -> 2500000
   *  - "1 millon 200" / "1 millon 200 mil" -> 1200000
   *  - "15 mil 500" / "15k 500" -> 15500
   *  - "cincuenta mil" / "doscientos cincuenta mil" -> 50000 / 250000
   */
  function parseSpokenOrCompoundAtom(rawStr) {
    const s = norm(rawStr)
      .replace(/^(?:cop|usd|eur|brl|mxn|us\$|mx\$|r\$|[$€¥])+\s*/i, "")
      .replace(/\s*(?:cop|usd|eur|brl|mxn|m\.?n\.?|pesos?|dolares?|dollars?|reais?|euros?|[$€¥])+$/i, "")
      .trim();
    if (!s) return NaN;

    // 1. "medio millon" / "medio palo"
    if (/^(?:medio|meio|half)\s+(?:millon|millones|palo|palos|milhao|million)$/.test(s)) {
      return 500000;
    }

    // 2. "[X] millon(es)/palo(s) y medio" or "[X] y medio millones"
    const halfMillMatch = s.match(/^(?:(\d+(?:[.,]\d+)?|[a-z]+)\s+)?(?:millon|millones|palo|palos|milhao|milhoes|million)\s+(?:y|e|and)\s+(?:medio|media|meio|half)$/);
    if (halfMillMatch) {
      const leadRaw = halfMillMatch[1];
      let base = 1;
      if (leadRaw) {
        if (/^\d/.test(leadRaw)) base = parseCoreNumberToken(leadRaw, true);
        else if (WORD_UNITS[leadRaw] !== undefined) base = WORD_UNITS[leadRaw];
        else return NaN;
      }
      return (base + 0.5) * 1000000;
    }
    const xAndHalfMill = s.match(/^(\d+|[a-z]+)\s+(?:y|e|and)\s+(?:medio|media|meio|half)\s+(?:millon|millones|palo|palos|milhao|milhoes|million)$/);
    if (xAndHalfMill) {
      const leadRaw = xAndHalfMill[1];
      let base = NaN;
      if (/^\d/.test(leadRaw)) base = parseCoreNumberToken(leadRaw, true);
      else if (WORD_UNITS[leadRaw] !== undefined) base = WORD_UNITS[leadRaw];
      if (Number.isFinite(base)) return (base + 0.5) * 1000000;
    }

    // 3. Compound "1 millon 200 [mil]" or "2 palos 300"
    const compMill = s.match(/^(?:(\d+(?:[.,]\d+)?|[a-z]+)\s+)?(?:millon|millones|palo|palos|milhao|milhoes|million)\s+(\d{1,3}(?:[.,]\d{3})*|\d+)(?:\s*(k|mil|lucas))?$/);
    if (compMill) {
      const leadRaw = compMill[1];
      let mBase = 1;
      if (leadRaw) {
        if (/^\d/.test(leadRaw)) mBase = parseCoreNumberToken(leadRaw, true);
        else if (WORD_UNITS[leadRaw] !== undefined) mBase = WORD_UNITS[leadRaw];
        else return NaN;
      }
      const tail = parseCoreNumberToken(compMill[2], Boolean(compMill[3]));
      if (Number.isFinite(mBase) && Number.isFinite(tail)) {
        // "1 millon 200" means 1,200,000; "1 millon 50" means 1,050,000; "1 millon 200000" means 1,200,000
        const tailVal = compMill[3] ? tail * 1000 : (tail < 1000 ? tail * 1000 : tail);
        return mBase * 1000000 + tailVal;
      }
    }

    // 4. Compound "15 mil 500" or "20k 500"
    const compMil = s.match(/^(\d+(?:[.,]\d+)?)\s*(k|mil|lucas)\s+(\d{1,3})$/);
    if (compMil) {
      const lead = parseCoreNumberToken(compMil[1], true);
      const tail = Number(compMil[3]);
      if (Number.isFinite(lead) && Number.isFinite(tail)) {
        return lead * 1000 + tail;
      }
    }

    // 5. Simple number + attached or spaced suffix (e.g. "50k", "20mil", "1.5m", "1'200.000", "$45.000,50")
    const numSuff = s.match(/^(\d{1,3}(?:['.,\s]\d{3})+(?:[.,]\d{1,2})?|\d+(?:[.,]\d+)?)\s*(k|mil|lucas?|thousand|mm|m|millon(?:es)?|millions?|milh(?:ao|oes)|palos?)?$/);
    if (numSuff) {
      const hasSuffix = Boolean(numSuff[2]);
      const base = parseCoreNumberToken(numSuff[1], hasSuffix);
      if (Number.isFinite(base)) {
        return base * scaleMultiplier(numSuff[2]);
      }
    }

    // 6. Pure spoken words (e.g. "cincuenta mil", "doscientos cincuenta mil", "un millon doscientos mil", "mil quinientos")
    const words = s.split(/\s+/).filter((w) => w && w !== "y" && w !== "e" && w !== "and" && w !== "de");
    if (!words.length) return NaN;
    let total = 0;
    let current = 0;
    let matchedAny = false;
    for (const w of words) {
      if (w === "millon" || w === "millones" || w === "palo" || w === "palos" || w === "milhao" || w === "milhoes" || w === "million" || w === "millions") {
        total += (current || 1) * 1000000;
        current = 0;
        matchedAny = true;
      } else if (w === "mil" || w === "lucas" || w === "luca" || w === "thousand") {
        total += (current || 1) * 1000;
        current = 0;
        matchedAny = true;
      } else if (w === "medio" || w === "media" || w === "meio") {
        if (total >= 1000000 && current === 0) {
          total += 500000;
          matchedAny = true;
        } else {
          return NaN;
        }
      } else if (WORD_UNITS[w] !== undefined) {
        const val = WORD_UNITS[w];
        if (val === 100 && current > 0 && current < 10) {
          current *= 100;
        } else {
          current += val;
        }
        matchedAny = true;
      } else if (/^\d+$/.test(w)) {
        const n = Number(w);
        if (total >= 1000000 && current === 0 && n < 1000) {
          total += n * 1000;
        } else {
          current += n;
        }
        matchedAny = true;
      } else {
        return NaN;
      }
    }
    if (!matchedAny) return NaN;
    const finalVal = total + current;
    return finalVal > 0 ? finalVal : NaN;
  }

  /**
   * Safe mini-calculator evaluator (supports +, -, *, x, ×, /, ÷ with proper operator precedence).
   * Zero eval() — parses each operand with parseSpokenOrCompoundAtom.
   */
  function evaluateMathAmount(rawStr) {
    const cleaned = norm(rawStr)
      .replace(/[×]/g, "*")
      .replace(/[÷]/g, "/")
      // Treat standalone " x " between digits/units as multiplication (e.g., "12k x 3")
      .replace(/(\d(?:k|mil|m)?)\s+x\s+(\d)/gi, "$1 * $2");

    // Must contain at least one binary arithmetic operator
    if (!/[+\-*/]/.test(cleaned)) return NaN;
    // Ignore trailing dashes like "50.000.-"
    if (/\.-$/.test(cleaned)) return NaN;

    const tokens = [];
    let buf = "";
    for (let i = 0; i < cleaned.length; i++) {
      const ch = cleaned[i];
      if ((ch === "+" || ch === "-" || ch === "*" || ch === "/") && buf.trim().length > 0) {
        tokens.push(buf.trim());
        tokens.push(ch);
        buf = "";
      } else {
        buf += ch;
      }
    }
    if (buf.trim()) tokens.push(buf.trim());
    if (tokens.length < 3 || tokens.length % 2 === 0) return NaN;

    // Parse operands
    const nums = [];
    const ops = [];
    for (let i = 0; i < tokens.length; i++) {
      if (i % 2 === 0) {
        const v = parseSpokenOrCompoundAtom(tokens[i]);
        if (!Number.isFinite(v)) return NaN;
        nums.push(v);
      } else {
        ops.push(tokens[i]);
      }
    }

    // Pass 1: * and /
    const pNums = [nums[0]];
    const pOps = [];
    for (let i = 0; i < ops.length; i++) {
      const op = ops[i];
      const next = nums[i + 1];
      if (op === "*") {
        pNums[pNums.length - 1] *= next;
      } else if (op === "/") {
        if (next === 0) return NaN;
        pNums[pNums.length - 1] /= next;
      } else {
        pOps.push(op);
        pNums.push(next);
      }
    }

    // Pass 2: + and -
    let acc = pNums[0];
    for (let i = 0; i < pOps.length; i++) {
      if (pOps[i] === "+") acc += pNums[i + 1];
      else if (pOps[i] === "-") acc -= pNums[i + 1];
    }

    return Number.isFinite(acc) && acc > 0 ? acc : NaN;
  }

  /**
   * Main universal amount parser for standalone fields (modals, calculators, OCR lines, etc.).
   */
  function parseAmount(raw, currency = "COP") {
    if (typeof raw === "number") return roundByCurrency(raw, currency);
    const s = String(raw || "").trim();
    if (!s) return 0;

    // Try safe arithmetic expression first (e.g. "15000 + 8500", "30k * 2", "80.000 / 2")
    const mathVal = evaluateMathAmount(s);
    if (Number.isFinite(mathVal) && mathVal > 0) {
      return roundByCurrency(mathVal, currency);
    }

    // Try direct spoken / compound / formatted atom
    const atomVal = parseSpokenOrCompoundAtom(s);
    if (Number.isFinite(atomVal) && atomVal > 0) {
      return roundByCurrency(atomVal, currency);
    }

    // Fallback: extract embedded monetary expression inside a short phrase
    const extracted = extractAmountFromPhrase(s, currency);
    return extracted.amount || 0;
  }

  /**
   * Extracts an amount and remaining clean title from a free-form phrase
   * (e.g. "Arriendo 1'200.000", "Mercado 30k + 15k", "Ahorro millón y medio", "Café 8.500").
   */
  function extractAmountFromPhrase(raw, currency = "COP") {
    const original = String(raw || "").trim();
    if (!original) return { amount: 0, cleanedTitle: "", matchedText: "" };

    // 1. Check inline math expression inside phrase (e.g. "Mercado 30k + 15k" or "Cena 80000 / 2")
    const mathRegex = /(?:^|\s)((?:\$?\s*\d{1,3}(?:['’.,]\d{3})*(?:[.,]\d{1,2})?\s*(?:k|mil|lucas?|m|millon(?:es)?|palos?)?)(?:\s*[+\-*/×÷]\s*(?:\$?\s*\d{1,3}(?:['’.,]\d{3})*(?:[.,]\d{1,2})?\s*(?:k|mil|lucas?|m|millon(?:es)?|palos?)?))+)(?=\s|$)/i;
    const mathMatch = original.match(mathRegex);
    if (mathMatch) {
      const mVal = evaluateMathAmount(mathMatch[1]);
      if (Number.isFinite(mVal) && mVal > 0) {
        const cleanedTitle = original.replace(mathMatch[0], " ").replace(/\s+/g, " ").trim();
        return { amount: roundByCurrency(mVal, currency), cleanedTitle, matchedText: mathMatch[1].trim() };
      }
    }

    // 2. Check compound spoken/hybrid phrases (e.g. "millón y medio", "medio millón", "1 millón 200", "2 palos y medio", "15 mil 500")
    const normOrig = norm(original);
    const compoundPatterns = [
      /(?:^|\s)((?:medio|meio|half)\s+(?:millon|millones|palo|palos|milhao|million))(?=\s|$)/i,
      /(?:^|\s)((?:(?:\d+(?:[.,]\d+)?|un|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)\s+)?(?:millon|millones|palo|palos|milhao|milhoes|million)\s+(?:y|e|and)\s+(?:medio|media|meio|half))(?=\s|$)/i,
      /(?:^|\s)((?:\d+|un|uno|dos|tres|cuatro|cinco)\s+(?:y|e|and)\s+(?:medio|media|meio|half)\s+(?:millon|millones|palo|palos|milhao|milhoes|million))(?=\s|$)/i,
      /(?:^|\s)((?:(?:\d+(?:[.,]\d+)?|un|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)\s+)?(?:millon|millones|palo|palos|milhao|milhoes|million)\s+\d{1,3}(?:[.,]\d{3})*(?:\s*(?:k|mil|lucas))?)(?=\s|$)/i,
      /(?:^|\s)(\d+(?:[.,]\d+)?\s*(?:k|mil|lucas)\s+\d{1,3})(?=\s|$)/i
    ];
    for (const pat of compoundPatterns) {
      const cm = normOrig.match(pat);
      if (cm) {
        const val = parseSpokenOrCompoundAtom(cm[1]);
        if (Number.isFinite(val) && val > 0) {
          // Remove approximate slice from original while preserving capitalization
          const idx = normOrig.indexOf(cm[1]);
          const cleanedTitle = idx >= 0
            ? (original.slice(0, idx) + " " + original.slice(idx + cm[1].length)).replace(/\s+/g, " ").trim()
            : original;
          return { amount: roundByCurrency(val, currency), cleanedTitle, matchedText: cm[1].trim() };
        }
      }
    }

    // 3. Standard & apostrophe numeric tokens with optional currency symbol & attached/spaced scale suffix
    const tokenRegex = /(?:^|\s)(?:(?:cop|usd|brl|eur|mxn|us\$|r\$|s\/|[$€¥])\s*)?(\d{1,3}(?:['’.,\s]\d{3})+(?:[.,]\d{1,2})?|\d+(?:[.,]\d+)?)\s*(k|mil|lucas?|thousand|mm|m|millon(?:es)?|millions?|milh(?:ao|oes)|palos?)?(?:\s*(?:cop|usd|eur|brl|pesos?|dolares?|dollars?|[$€¥]))?(?=\s|$)/gi;
    const matches = [...original.matchAll(tokenRegex)];
    if (matches.length > 0) {
      const chosen = matches.slice().reverse().find((m) =>
        m[2] || /['’.,\s]\d{3}/.test(m[1]) || /[$€¥]|cop|usd|pesos?|dolar/i.test(m[0])
      ) || matches[matches.length - 1];
      const base = parseCoreNumberToken(chosen[1], Boolean(chosen[2]));
      if (Number.isFinite(base) && base > 0) {
        const val = base * scaleMultiplier(chosen[2]);
        const idx = original.lastIndexOf(chosen[0]);
        const cleanedTitle = idx >= 0
          ? (original.slice(0, idx) + " " + original.slice(idx + chosen[0].length)).replace(/\s+/g, " ").trim()
          : original;
        return { amount: roundByCurrency(val, currency), cleanedTitle, matchedText: chosen[0].trim() };
      }
    }

    // 4. Pure spoken number phrase inside sentence (e.g. "Almuerzo cincuenta mil" or "Ahorro doscientos mil")
    const spokenPat = /(?:^|\s)((?:(?:un|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|veinte|veinticinco|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien|ciento|doscientos|trescientos|cuatrocientos|quinientos|seiscientos|setecientos|ochocientos|novecientos|mil|millon|millones|palo|palos|lucas|y|e)\s*){1,6}(?:mil|millon|millones|palo|palos|lucas))(?=\s|$)/i;
    const sm = normOrig.match(spokenPat);
    if (sm) {
      const val = parseSpokenOrCompoundAtom(sm[1]);
      if (Number.isFinite(val) && val > 0) {
        const idx = normOrig.indexOf(sm[1]);
        const cleanedTitle = idx >= 0
          ? (original.slice(0, idx) + " " + original.slice(idx + sm[1].length)).replace(/\s+/g, " ").trim()
          : original;
        return { amount: roundByCurrency(val, currency), cleanedTitle, matchedText: sm[1].trim() };
      }
    }

    return { amount: 0, cleanedTitle: original, matchedText: "" };
  }

  const CompiMoneyParser = {
    parseAmount,
    extractAmountFromPhrase,
    parseCoreNumberToken,
    evaluateMathAmount
  };

  global.CompiMoneyParser = CompiMoneyParser;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = CompiMoneyParser;
  }
})(typeof window !== "undefined" ? window : globalThis);
