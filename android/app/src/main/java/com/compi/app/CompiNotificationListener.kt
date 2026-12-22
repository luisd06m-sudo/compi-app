package com.compi.app

import android.app.Notification
import android.content.Context
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import org.json.JSONArray
import org.json.JSONObject
import java.text.Normalizer
import java.util.Locale

/**
 * Privacy-first on-device bank push listener (EXPENSES ONLY).
 * - Disabled by default until explicitly enabled by the user in Settings AND granted Android Notification Access.
 * - Filters out errors/declines/OTPs/incomes/non-financial apps locally on-device.
 * - Deduplicates rapid double notifications (e.g., Google Wallet + Bank app within 120s).
 * - Never sends raw notifications to any external server.
 */
class CompiNotificationListener : NotificationListenerService() {

    companion object {
        const val KEY_ENABLED = "compi_bank_push_enabled_v1"
        const val KEY_QUEUE = "compi_bank_push_queue_v1"
        private const val KEY_RECENT_FPS = "compi_bank_push_recent_fps_v1"
        private const val MAX_QUEUE_SIZE = 40
        private const val DEDUPE_WINDOW_MS = 120_000L

        @Volatile
        var onNewBankPushCaptured: (() -> Unit)? = null

        private val EXCLUDED_PACKAGES = setOf(
            "com.compi.app",
            "android",
            "com.android.systemui",
            "com.whatsapp",
            "com.whatsapp.w4b",
            "com.instagram.android",
            "com.facebook.katana",
            "com.facebook.orca",
            "com.zhiliaoapp.musically",
            "com.ss.android.ugc.trill",
            "org.telegram.messenger",
            "com.snapchat.android",
            "com.discord",
            "com.twitter.android",
            "com.google.android.youtube",
            "com.spotify.music"
        )

        private val ERROR_OR_IGNORE_RE = Regex(
            """\b(rechazad\w*|declinad\w*|fallid\w*|fallo|error|no\s+aprobad\w*|no\s+se\s+pudo|sin\s+fondos|saldo\s+insuficiente|fondos\s+insuficientes|cancelad\w*|reversad\w*|reverso|devolucion|anulada|anulado|intento\s+de|bloquead\w*|clave\s+dinamica|cvv\s+dinamico|codigo\s+de\s+(seguridad|verificacion|acceso)|codigo\s+otp|\botp\b|\bnip\b|clave\s+de\s+retiro|token|promocion|cashback|invita\s+y\s+gana|tu\s+extracto|estado\s+de\s+cuenta|declined|rejected|failed|insufficient|canceled|cancelled|refund|reversed|verification\s+code|security\s+code|recusad\w*|estorn\w*|falhou)\b""",
            RegexOption.IGNORE_CASE
        )

        private val INCOME_RE = Regex(
            """\b(recibiste|te\s+enviaron|te\s+envio|te\s+transfirieron|te\s+consignaron|te\s+pagaron|consignacion\s+recibida|abono\s+a\s+tu|abono\s+de|abono\s+spei|spei\s+recibido|transferencia\s+spei\s+recibida|deposito\s+recibido|deposito\s+en\s+efectivo|pago\s+recibido|ingreso\s+a\s+tu|ingreso\s+bre-?b|has\s+recibido|received|deposited|sent\s+you|paid\s+you|direct\s+deposit|recebeu|pix\s+recebido)\b""",
            RegexOption.IGNORE_CASE
        )

        private val EXPENSE_ACTION_RE = Regex(
            """\b(compraste|compra\s+aprobada|compra\s+por|compra\s+en|compra\s+con|compra\s+exitosa|compra\s+autorizada|pagaste|pago\s+aprobado|pago\s+realizado|pago\s+exitoso|pago\s+por|pago\s+en|pago\s+pse|pago\s+qr|pago\s+bre-?b|pago\s+codi|pago\s+con\s+codi|pago\s+dimo|pago\s+con\s+llave|pago\s+por\s+llave|pago\s+con\s+tarjeta|retiraste|retiro\s+por|retiro\s+en|retiro\s+sin\s+tarjeta|disposicion\s+de\s+efectivo|sacaste|enviaste|pasaste|envio\s+(?:exitoso|realizado|por|de|bre-?b|spei|con\s+llave|por\s+llave)|transferiste|transferencia\s+(?:exitosa|realizada|bre-?b|spei|por\s+llave|con\s+llave|inmediata|por)|traspaso|spei|codi|dimo|bre-?b|transfiya|debito\s+por|cargo\s+por|cargo\s+a\s+tu|cargo\s+realizado|cargo\s+aprobado|consumo\s+en|transaccion\s+aprobada|gastaste|purchase|purchased|spent|paid|charged|payment\s+of|payment\s+to|withdrawal|debited|comprou|pagou|compra\s+aprovada|pix\s+enviado)\b""",
            RegexOption.IGNORE_CASE
        )

        private val MONEY_RE = Regex(
            """(?:cop|usd|mxn|mx\$|mn|eur|brl|clp|ars|pen|r\$|s/|us\$|[$€¥])\s*\d{1,3}(?:[.,]\d{3})+(?:[.,]\d{1,2})?|(?:cop|usd|mxn|mx\$|mn|eur|brl|clp|ars|pen|r\$|s/|us\$|[$€¥])\s*\d+(?:[.,]\d{1,2})?|\b(?:por|de|of|for)\s+\d{1,3}(?:[.,]\d{3})+(?:[.,]\d{1,2})?""",
            RegexOption.IGNORE_CASE
        )

        fun consumeQueueJson(context: Context): String {
            synchronized(this) {
                val raw = SecureStore.getString(context, KEY_QUEUE)
                if (raw.isBlank()) return "[]"
                SecureStore.remove(context, KEY_QUEUE)
                return raw
            }
        }

        private fun normalize(input: String): String {
            val nfd = Normalizer.normalize(input, Normalizer.Form.NFD)
            return nfd.replace(Regex("\\p{InCombiningDiacriticalMarks}+"), "")
                .lowercase(Locale.ROOT)
                .replace(Regex("\\s+"), " ")
                .trim()
        }
    }

    override fun onNotificationPosted(sbn: StatusBarNotification?) {
        if (sbn == null) return
        if (SecureStore.getString(this, KEY_ENABLED) != "1") return

        val pkg = sbn.packageName ?: return
        if (pkg in EXCLUDED_PACKAGES) return

        val notif = sbn.notification ?: return
        if ((notif.flags and Notification.FLAG_ONGOING_EVENT) != 0) return
        if ((notif.flags and Notification.FLAG_GROUP_SUMMARY) != 0) return

        val extras = notif.extras ?: return
        val title = extras.getCharSequence(Notification.EXTRA_TITLE)?.toString()?.trim().orEmpty()
        val bigText = extras.getCharSequence(Notification.EXTRA_BIG_TEXT)?.toString()?.trim().orEmpty()
        val shortText = extras.getCharSequence(Notification.EXTRA_TEXT)?.toString()?.trim().orEmpty()
        val text = if (bigText.length >= shortText.length) bigText else shortText
        if (title.isBlank() && text.isBlank()) return

        val combinedRaw = "$title $text".trim()
        val combinedNorm = normalize(combinedRaw)

        // Strict native filter: reject declines/errors/OTPs
        if (ERROR_OR_IGNORE_RE.containsMatchIn(combinedNorm)) return

        val isIncomeHint = INCOME_RE.containsMatchIn(combinedNorm)
        val isExpenseAction = !isIncomeHint && EXPENSE_ACTION_RE.containsMatchIn(combinedNorm)
        if (!isIncomeHint && !isExpenseAction) return

        val moneyMatch = MONEY_RE.find(combinedRaw) ?: return
        val amountKey = moneyMatch.value
            .replace(Regex("[.,]00$"), "")
            .replace(Regex("[^0-9]"), "")
        if (amountKey.isBlank()) return

        val nowMs = System.currentTimeMillis()
        val appName = resolveAppLabel(pkg)

        synchronized(Companion) {
            // Only dedupe outgoing expenses; incoming hints must pass through so they can pair with outgoing transfers!
            if (isExpenseAction && isDuplicateRecently(amountKey, combinedNorm, pkg, nowMs)) return

            val arr = try {
                val existing = SecureStore.getString(this, KEY_QUEUE)
                if (existing.isBlank()) JSONArray() else JSONArray(existing)
            } catch (_: Exception) {
                JSONArray()
            }

            val obj = JSONObject().apply {
                put("id", "bnk_${nowMs}_${pkg.hashCode().and(0xffff)}")
                put("kind", if (isIncomeHint) "income_hint" else "expense")
                put("pkg", pkg)
                put("appName", appName)
                put("title", title.take(120))
                put("text", text.take(260))
                put("timestamp", nowMs)
            }
            arr.put(obj)

            val trimmed = JSONArray()
            val start = maxOf(0, arr.length() - MAX_QUEUE_SIZE)
            for (i in start until arr.length()) {
                trimmed.put(arr.get(i))
            }
            SecureStore.putString(this, KEY_QUEUE, trimmed.toString())
        }

        try {
            onNewBankPushCaptured?.invoke()
        } catch (_: Exception) {}
    }

    private fun isDuplicateRecently(amountKey: String, combinedNorm: String, pkg: String, nowMs: Long): Boolean {
        val raw = SecureStore.getString(this, KEY_RECENT_FPS)
        val arr = try {
            if (raw.isBlank()) JSONArray() else JSONArray(raw)
        } catch (_: Exception) {
            JSONArray()
        }

        val fresh = JSONArray()
        var foundDup = false
        for (i in 0 until arr.length()) {
            val item = arr.optJSONObject(i) ?: continue
            val ts = item.optLong("ts", 0L)
            if (nowMs - ts > DEDUPE_WINDOW_MS) continue
            fresh.put(item)
            val prevAmt = item.optString("amt", "")
            val prevTxt = item.optString("txt", "")
            val prevPkg = item.optString("pkg", "")
            // Dedupe cross-app duplicates (e.g. Google Wallet + Bancolombia) with same amount, OR identical alert text
            if (prevTxt == combinedNorm.take(90) || (prevAmt == amountKey && prevPkg.isNotBlank() && prevPkg != pkg)) {
                foundDup = true
            }
        }

        if (!foundDup) {
            fresh.put(JSONObject().apply {
                put("amt", amountKey)
                put("txt", combinedNorm.take(90))
                put("pkg", pkg)
                put("ts", nowMs)
            })
        }
        SecureStore.putString(this, KEY_RECENT_FPS, fresh.toString())
        return foundDup
    }

    private fun resolveAppLabel(pkg: String): String {
        return try {
            val info = packageManager.getApplicationInfo(pkg, 0)
            packageManager.getApplicationLabel(info)?.toString()?.trim().orEmpty().ifBlank { pkg }
        } catch (_: Exception) {
            pkg
        }
    }
}
