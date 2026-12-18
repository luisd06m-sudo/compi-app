package com.compi.app

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.os.Bundle
import android.widget.RemoteViews
import org.json.JSONArray
import org.json.JSONObject
import java.text.NumberFormat
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.roundToInt
import kotlin.math.roundToLong

/**
 * Native Android home screen widget for Compi! v3.4.0
 * - Resizable across 5 adaptive layouts: 2x1, 4x1, 2x2, 4x2 (flagship), and 4x3.
 * - Always displays Saldo libre with live traffic light (green/amber/red), automatic light/dark theme,
 *   rotating daily penalty awareness, and instant 👁 discreet mode toggle.
 * - Tapping Voice, Photo, or + Expense opens QuickCaptureActivity over the home screen and immediately
 *   updates Saldo libre, Today's spend, traffic light, and last entry.
 */
class CompiWidgetProvider : AppWidgetProvider() {

    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == ACTION_TOGGLE_DISCREET) {
            toggleDiscreetSnapshot(context.applicationContext)
            return
        }
        super.onReceive(context, intent)
    }

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        for (appWidgetId in appWidgetIds) {
            updateSingleWidget(context, appWidgetManager, appWidgetId)
        }
    }

    override fun onAppWidgetOptionsChanged(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetId: Int,
        newOptions: Bundle
    ) {
        super.onAppWidgetOptionsChanged(context, appWidgetManager, appWidgetId, newOptions)
        updateSingleWidget(context, appWidgetManager, appWidgetId, newOptions)
    }

    companion object {
        const val EXTRA_WIDGET_ACTION = "com.compi.app.EXTRA_WIDGET_ACTION"
        const val ACTION_OPEN = "open"
        const val ACTION_VOICE = "voice"
        const val ACTION_PHOTO = "photo"
        const val ACTION_EXPENSE = "expense"
        const val ACTION_TOGGLE_DISCREET = "com.compi.app.WIDGET_TOGGLE_DISCREET"
        private const val SNAPSHOT_KEY = "compi_home_widget_snapshot_v1"
        private const val QUEUE_KEY = "compi_widget_quick_queue_v1"

        private val QUEUE_LOCK = Any()

        fun saveSnapshotAndRefresh(context: Context, jsonPayload: String) {
            if (jsonPayload.isBlank()) return
            SecureStore.putString(context.applicationContext, SNAPSHOT_KEY, jsonPayload)
            updateAllWidgets(context.applicationContext)
        }

        fun getSavedLanguage(context: Context): String {
            return try {
                val raw = SecureStore.getString(context.applicationContext, SNAPSHOT_KEY)
                if (raw.isNotBlank()) JSONObject(raw).optString("lang", "es").ifBlank { "es" } else "es"
            } catch (_: Exception) {
                "es"
            }
        }

        private fun toggleDiscreetSnapshot(context: Context) {
            synchronized(QUEUE_LOCK) {
                try {
                    val raw = SecureStore.getString(context, SNAPSHOT_KEY)
                    val snap = if (raw.isNotBlank()) JSONObject(raw) else JSONObject()
                    val nextDiscreet = !snap.optBoolean("discreet", false)
                    snap.put("discreet", nextDiscreet)
                    if (!nextDiscreet && snap.has("balanceNumeric")) {
                        val sym = snap.optString("currencySymbol", "$").ifBlank { "$" }
                        val decimals = snap.optInt("currencyDecimals", 0)
                        val localeTag = snap.optString("currencyLocale", "es-CO").ifBlank { "es-CO" }
                        snap.put(
                            "balanceText",
                            formatBalanceQuick(snap.optDouble("balanceNumeric", 0.0), sym, decimals, localeTag)
                        )
                    }
                    SecureStore.putString(context, SNAPSHOT_KEY, snap.toString())
                    updateAllWidgets(context)
                } catch (_: Exception) {}
            }
        }

        fun enqueueQuickExpense(
            context: Context,
            title: String,
            amount: Double,
            rawText: String = "",
            source: String = "widget"
        ) {
            val appCtx = context.applicationContext
            synchronized(QUEUE_LOCK) {
                try {
                    val existingRaw = SecureStore.getString(appCtx, QUEUE_KEY)
                    val queue = try {
                        if (existingRaw.isNotBlank()) JSONArray(existingRaw) else JSONArray()
                    } catch (_: Exception) {
                        JSONArray()
                    }
                    val entry = JSONObject().apply {
                        put("id", "wq_${System.currentTimeMillis()}_${(100..999).random()}")
                        put("title", title.trim())
                        put("amount", amount)
                        put("rawText", rawText.trim())
                        put("source", source)
                        put("timestamp", System.currentTimeMillis())
                    }
                    queue.put(entry)
                    SecureStore.putString(appCtx, QUEUE_KEY, queue.toString())

                    // Immediately update cached widget Saldo libre, Today's spend, semaphore, and last entry
                    val snapRaw = SecureStore.getString(appCtx, SNAPSHOT_KEY)
                    if (snapRaw.isNotBlank() && amount > 0) {
                        val snap = JSONObject(snapRaw)
                        val sym = snap.optString("currencySymbol", "$").ifBlank { "$" }
                        val decimals = snap.optInt("currencyDecimals", 0)
                        val localeTag = snap.optString("currencyLocale", "es-CO").ifBlank { "es-CO" }
                        val todayKeyNow = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())

                        if (snap.has("balanceNumeric")) {
                            val updatedBal = snap.optDouble("balanceNumeric", 0.0) - amount
                            snap.put("balanceNumeric", updatedBal)
                            if (!snap.optBoolean("discreet", false)) {
                                snap.put("balanceText", formatBalanceQuick(updatedBal, sym, decimals, localeTag))
                            }
                        }

                        val prevDayKey = snap.optString("todayKey", todayKeyNow)
                        val prevSpent = if (prevDayKey == todayKeyNow) snap.optDouble("spentTodayNumeric", 0.0) else 0.0
                        val newSpent = prevSpent + amount
                        snap.put("todayKey", todayKeyNow)
                        snap.put("spentTodayNumeric", newSpent)

                        val cap = snap.optDouble("dailyCapNumeric", 0.0)
                        val newLevel = when {
                            cap > 0 && newSpent > cap -> "red"
                            cap > 0 && (newSpent / cap) >= 0.70 -> "amber"
                            else -> "green"
                        }
                        snap.put("semaphoreLevel", newLevel)

                        val cleanTitle = title.trim().ifBlank { snap.optString("expenseLabel", "+ Gasto") }
                        snap.put("lastMovTitle", cleanTitle)
                        snap.put("lastMovAmt", "-${formatBalanceQuick(amount, sym, decimals, localeTag)}")

                        SecureStore.putString(appCtx, SNAPSHOT_KEY, snap.toString())
                    }
                    updateAllWidgets(appCtx)
                } catch (_: Exception) {}
            }
        }

        fun consumeQueueJson(context: Context): String {
            val appCtx = context.applicationContext
            synchronized(QUEUE_LOCK) {
                val raw = SecureStore.getString(appCtx, QUEUE_KEY)
                if (raw.isBlank()) return "[]"
                SecureStore.putString(appCtx, QUEUE_KEY, "")
                return raw
            }
        }

        private fun formatBalanceQuick(value: Double, symbol: String, decimals: Int, localeTag: String = "es-CO"): String {
            val sign = if (value < 0) "-" else ""
            val absVal = abs(value)
            val loc = try { Locale.forLanguageTag(localeTag) } catch (_: Exception) { Locale("es", "CO") }
            val nf = NumberFormat.getNumberInstance(loc).apply {
                minimumFractionDigits = decimals.coerceIn(0, 2)
                maximumFractionDigits = decimals.coerceIn(0, 2)
            }
            val formatted = if (decimals == 0) nf.format(absVal.roundToLong()) else nf.format(absVal)
            return "$sign$symbol$formatted"
        }

        fun updateAllWidgets(context: Context) {
            try {
                val manager = AppWidgetManager.getInstance(context)
                val component = ComponentName(context, CompiWidgetProvider::class.java)
                val ids = manager.getAppWidgetIds(component)
                if (ids.isEmpty()) return
                for (id in ids) {
                    updateSingleWidget(context, manager, id)
                }
            } catch (_: Exception) {}
        }

        private fun pickLayoutRes(options: Bundle?): Int {
            val minW = options?.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 250) ?: 250
            val minH = options?.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 110) ?: 110
            return when {
                minH < 90 && minW < 200 -> R.layout.widget_compi_2x1
                minH < 90 -> R.layout.widget_compi_4x1
                minW < 200 -> R.layout.widget_compi_2x2
                minH >= 185 -> R.layout.widget_compi_4x3
                else -> R.layout.widget_compi
            }
        }

        private fun updateSingleWidget(
            context: Context,
            appWidgetManager: AppWidgetManager,
            appWidgetId: Int,
            explicitOptions: Bundle? = null
        ) {
            val options = explicitOptions ?: appWidgetManager.getAppWidgetOptions(appWidgetId)
            val layoutRes = pickLayoutRes(options)

            val raw = SecureStore.getString(context, SNAPSHOT_KEY)
            val data = try {
                if (raw.isNotBlank()) JSONObject(raw) else JSONObject()
            } catch (_: Exception) {
                JSONObject()
            }

            val isLight = data.optString("theme", "dark").equals("light", ignoreCase = true)
            val discreet = data.optBoolean("discreet", false)
            val sym = data.optString("currencySymbol", "$").ifBlank { "$" }
            val decimals = data.optInt("currencyDecimals", 0)
            val localeTag = data.optString("currencyLocale", "es-CO").ifBlank { "es-CO" }

            val balanceLabel = data.optString("balanceLabel", "Saldo libre").ifBlank { "Saldo libre" }
            val balanceText = if (discreet) {
                "••••••"
            } else {
                data.optString("balanceText", "$0").ifBlank { "$0" }
            }
            val streakText = data.optString("streakText", "🔥 0 d").ifBlank { "🔥 0 d" }
            val voiceLabel = data.optString("voiceLabel", "🎙 Voz").ifBlank { "🎙 Voz" }
            val photoLabel = data.optString("photoLabel", "📷 Foto").ifBlank { "📷 Foto" }
            val expenseLabel = data.optString("expenseLabel", "+ Gasto").ifBlank { "+ Gasto" }

            // Compute live daily traffic light (reset spentToday if day rolled over)
            val todayKeyNow = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())
            val snapDayKey = data.optString("todayKey", todayKeyNow)
            val spentToday = if (snapDayKey == todayKeyNow) max(0.0, data.optDouble("spentTodayNumeric", 0.0)) else 0.0
            val dailyCap = max(0.0, data.optDouble("dailyCapNumeric", 0.0))
            val leftToday = max(0.0, dailyCap - spentToday)
            val overToday = if (dailyCap > 0) max(0.0, spentToday - dailyCap) else 0.0

            val level = when {
                overToday > 0 -> "red"
                dailyCap > 0 && (spentToday / dailyCap) >= 0.70 -> "amber"
                else -> data.optString("semaphoreLevel", "green").ifBlank { "green" }
            }

            val dot = when (level) {
                "red" -> "🔴"
                "amber" -> "🟡"
                else -> "🟢"
            }

            val greenLabel = data.optString("greenLabel", "Vas bien hoy").ifBlank { "Vas bien hoy" }
            val amberLabel = data.optString("amberLabel", "Cuidado hoy").ifBlank { "Cuidado hoy" }
            val redLabel = data.optString("redLabel", "Te pasaste hoy").ifBlank { "Te pasaste hoy" }
            val semPillText = when (level) {
                "red" -> "$dot $redLabel"
                "amber" -> "$dot $amberLabel"
                else -> "$dot $greenLabel"
            }

            val penaltyText = data.optString("penaltyText", "").trim()
            val fmtAmt: (Double) -> String = { v ->
                if (discreet) "••••" else formatBalanceQuick(v, sym, decimals, localeTag)
            }

            val bannerText = when {
                overToday > 0 && penaltyText.isNotBlank() -> "$dot $penaltyText"
                overToday > 0 -> "$dot " + data.optString("overTodayTpl", "Te pasaste {amt}")
                    .replace("{amt}", fmtAmt(overToday))
                level == "amber" -> "$dot " + data.optString("carefulTodayTpl", "Solo te quedan {amt} hoy")
                    .replace("{amt}", fmtAmt(leftToday))
                penaltyText.isNotBlank() -> penaltyText
                dailyCap > 0 -> "$dot " + data.optString("leftTodayTpl", "Te quedan {amt} de {cap}")
                    .replace("{amt}", fmtAmt(leftToday))
                    .replace("{cap}", fmtAmt(dailyCap))
                else -> semPillText
            }

            val todayLabel = data.optString("todayLabel", "Hoy").ifBlank { "Hoy" }
            val todayValText = if (discreet) {
                "••••"
            } else if (spentToday > 0) {
                "-${formatBalanceQuick(spentToday, sym, decimals, localeTag)}"
            } else {
                formatBalanceQuick(0.0, sym, decimals, localeTag)
            }

            val views = RemoteViews(context.packageName, layoutRes)

            // Apply automatic dark/light theme + glowing traffic-light border
            val rootBgRes = when {
                isLight && level == "red" -> R.drawable.widget_bg_light_red
                isLight && level == "amber" -> R.drawable.widget_bg_light_amber
                isLight -> R.drawable.widget_bg_light_green
                level == "red" -> R.drawable.widget_bg_dark_red
                level == "amber" -> R.drawable.widget_bg_dark_amber
                else -> R.drawable.widget_bg_dark_green
            }
            views.setInt(R.id.widget_root, "setBackgroundResource", rootBgRes)

            val inkColor = Color.parseColor(if (isLight) "#0F172A" else "#F8FAFC")
            val mutedColor = Color.parseColor(if (isLight) "#64748B" else "#94A3B8")
            val brandColor = Color.parseColor(if (isLight) "#2563EB" else "#60A5FA")
            val btnTextColor = Color.parseColor(if (isLight) "#1E293B" else "#E2E8F0")
            val pillBgRes = if (isLight) R.drawable.widget_pill_light_bg else R.drawable.widget_pill_bg
            val btnBgRes = if (isLight) R.drawable.widget_btn_light_bg else R.drawable.widget_btn_bg
            val bannerBgRes = when (level) {
                "red" -> R.drawable.widget_banner_red
                "amber" -> R.drawable.widget_banner_amber
                else -> R.drawable.widget_banner_green
            }
            val semAccentColor = Color.parseColor(
                when {
                    level == "red" && isLight -> "#E11D48"
                    level == "red" -> "#FB7185"
                    level == "amber" && isLight -> "#B45309"
                    level == "amber" -> "#FBBF24"
                    isLight -> "#047857"
                    else -> "#34D399"
                }
            )

            // Populate common views safely per layout
            views.setTextViewText(R.id.widget_balance_value, balanceText)
            views.setTextColor(R.id.widget_balance_value, inkColor)

            if (layoutRes == R.layout.widget_compi_2x1) {
                views.setTextViewText(R.id.widget_balance_label, "$dot $balanceLabel")
                views.setTextColor(R.id.widget_balance_label, mutedColor)
            } else {
                views.setTextColor(R.id.widget_brand, brandColor)
                views.setTextViewText(R.id.widget_sem_banner, bannerText)
                views.setTextColor(R.id.widget_sem_banner, semAccentColor)
                views.setInt(R.id.widget_sem_banner, "setBackgroundResource", bannerBgRes)

                views.setTextColor(R.id.widget_btn_eye, inkColor)
                views.setInt(R.id.widget_btn_eye, "setBackgroundResource", if (layoutRes == R.layout.widget_compi_4x1) btnBgRes else pillBgRes)
                views.setOnClickPendingIntent(R.id.widget_btn_eye, buildToggleDiscreetPendingIntent(context))

                views.setTextColor(R.id.widget_btn_voice, btnTextColor)
                views.setInt(R.id.widget_btn_voice, "setBackgroundResource", btnBgRes)
                views.setOnClickPendingIntent(R.id.widget_btn_voice, buildQuickCapturePendingIntent(context, ACTION_VOICE, 202))
                if (layoutRes != R.layout.widget_compi_4x1) {
                    views.setTextViewText(R.id.widget_btn_voice, voiceLabel)
                    views.setTextViewText(R.id.widget_balance_label, balanceLabel)
                    views.setTextColor(R.id.widget_balance_label, mutedColor)
                    views.setTextViewText(R.id.widget_streak, streakText)
                    views.setTextColor(R.id.widget_streak, inkColor)
                    views.setInt(R.id.widget_streak, "setBackgroundResource", pillBgRes)
                    views.setOnClickPendingIntent(R.id.widget_header_tap, buildOpenAppPendingIntent(context))
                }
                views.setTextViewText(R.id.widget_btn_expense, expenseLabel)
            }

            if (layoutRes == R.layout.widget_compi || layoutRes == R.layout.widget_compi_4x3) {
                views.setTextViewText(R.id.widget_sem_pill, semPillText)
                views.setTextColor(R.id.widget_sem_pill, semAccentColor)
                views.setInt(R.id.widget_sem_pill, "setBackgroundResource", bannerBgRes)
                views.setTextViewText(R.id.widget_today_label, todayLabel)
                views.setTextColor(R.id.widget_today_label, mutedColor)
                views.setTextViewText(R.id.widget_today_value, todayValText)
                views.setTextColor(R.id.widget_today_value, semAccentColor)

                views.setTextViewText(R.id.widget_btn_photo, photoLabel)
                views.setTextColor(R.id.widget_btn_photo, btnTextColor)
                views.setInt(R.id.widget_btn_photo, "setBackgroundResource", btnBgRes)
                views.setOnClickPendingIntent(R.id.widget_btn_photo, buildQuickCapturePendingIntent(context, ACTION_PHOTO, 203))
            }

            if (layoutRes == R.layout.widget_compi_4x3) {
                val lastLbl = data.optString("lastLabel", "Último registro").ifBlank { "Último registro" }
                val nextLbl = data.optString("nextLabel", "Próximo pago").ifBlank { "Próximo pago" }
                val lastTitle = data.optString("lastMovTitle", "Ninguno").ifBlank { "Ninguno" }
                val lastAmt = if (discreet) "••••" else data.optString("lastMovAmt", "")
                val lastVal = if (lastAmt.isNotBlank()) "$lastTitle $lastAmt" else lastTitle
                val nextTitle = data.optString("nextBillTitle", "Ninguno").ifBlank { "Ninguno" }
                val nextMeta = data.optString("nextBillMeta", "")
                val nextVal = if (nextMeta.isNotBlank()) "$nextTitle · $nextMeta" else nextTitle

                views.setInt(R.id.widget_card_last, "setBackgroundResource", btnBgRes)
                views.setInt(R.id.widget_card_next, "setBackgroundResource", btnBgRes)
                views.setTextViewText(R.id.widget_last_label, lastLbl)
                views.setTextColor(R.id.widget_last_label, mutedColor)
                views.setTextViewText(R.id.widget_last_value, lastVal)
                views.setTextColor(R.id.widget_last_value, inkColor)

                views.setTextViewText(R.id.widget_next_label, nextLbl)
                views.setTextColor(R.id.widget_next_label, mutedColor)
                views.setTextViewText(R.id.widget_next_value, nextVal)
                views.setTextColor(R.id.widget_next_value, Color.parseColor(if (isLight) "#B45309" else "#FBBF24"))
            }

            val openIntent = buildOpenAppPendingIntent(context)
            views.setOnClickPendingIntent(R.id.widget_balance_tap, openIntent)
            views.setOnClickPendingIntent(
                R.id.widget_btn_expense,
                buildQuickCapturePendingIntent(context, ACTION_EXPENSE, 204)
            )

            appWidgetManager.updateAppWidget(appWidgetId, views)
        }

        private fun buildToggleDiscreetPendingIntent(context: Context): PendingIntent {
            val intent = Intent(context, CompiWidgetProvider::class.java).apply {
                action = ACTION_TOGGLE_DISCREET
            }
            return PendingIntent.getBroadcast(
                context,
                205,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
        }

        private fun buildOpenAppPendingIntent(context: Context): PendingIntent {
            val intent = Intent(context, MainActivity::class.java).apply {
                action = Intent.ACTION_MAIN
                addCategory(Intent.CATEGORY_LAUNCHER)
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED
            }
            return PendingIntent.getActivity(
                context,
                201,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
        }

        private fun buildQuickCapturePendingIntent(
            context: Context,
            action: String,
            requestCode: Int
        ): PendingIntent {
            val intent = Intent(context, QuickCaptureActivity::class.java).apply {
                this.action = "com.compi.app.WIDGET_QUICK_$action"
                putExtra(EXTRA_WIDGET_ACTION, action)
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
            }
            return PendingIntent.getActivity(
                context,
                requestCode,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
        }
    }
}
