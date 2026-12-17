package com.compi.app

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews
import org.json.JSONArray
import org.json.JSONObject
import java.text.NumberFormat
import java.util.Locale
import kotlin.math.abs
import kotlin.math.roundToLong

/**
 * Native Android home screen widget for Compi!
 * - Tapping header/balance opens Compi! cleanly via launcher intent (no duplicate tasks or jumps).
 * - Tapping Voice, Photo, or + Expense opens the lightweight floating QuickCaptureActivity
 *   directly over the home screen without launching the full app.
 */
class CompiWidgetProvider : AppWidgetProvider() {

    override fun onUpdate(
        context: Context,
        appWidgetManager: AppWidgetManager,
        appWidgetIds: IntArray
    ) {
        for (appWidgetId in appWidgetIds) {
            updateSingleWidget(context, appWidgetManager, appWidgetId)
        }
    }

    companion object {
        const val EXTRA_WIDGET_ACTION = "com.compi.app.EXTRA_WIDGET_ACTION"
        const val ACTION_OPEN = "open"
        const val ACTION_VOICE = "voice"
        const val ACTION_PHOTO = "photo"
        const val ACTION_EXPENSE = "expense"
        private const val SNAPSHOT_KEY = "compi_home_widget_snapshot_v1"
        private const val QUEUE_KEY = "compi_widget_quick_queue_v1"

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

        private val QUEUE_LOCK = Any()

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

                    // Immediately update cached widget balance so user sees feedback without opening app
                    val snapRaw = SecureStore.getString(appCtx, SNAPSHOT_KEY)
                    if (snapRaw.isNotBlank()) {
                        val snap = JSONObject(snapRaw)
                        if (snap.has("balanceNumeric") && amount > 0) {
                            val updatedBal = snap.optDouble("balanceNumeric", 0.0) - amount
                            snap.put("balanceNumeric", updatedBal)
                            if (!snap.optBoolean("discreet", false)) {
                                val sym = snap.optString("currencySymbol", "$").ifBlank { "$" }
                                val decimals = snap.optInt("currencyDecimals", 0)
                                val localeTag = snap.optString("currencyLocale", "es-CO").ifBlank { "es-CO" }
                                snap.put("balanceText", formatBalanceQuick(updatedBal, sym, decimals, localeTag))
                            }
                            SecureStore.putString(appCtx, SNAPSHOT_KEY, snap.toString())
                        }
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

        private fun updateSingleWidget(
            context: Context,
            appWidgetManager: AppWidgetManager,
            appWidgetId: Int
        ) {
            val raw = SecureStore.getString(context, SNAPSHOT_KEY)
            val data = try {
                if (raw.isNotBlank()) JSONObject(raw) else JSONObject()
            } catch (_: Exception) {
                JSONObject()
            }

            val discreet = data.optBoolean("discreet", false)
            val balanceLabel = data.optString("balanceLabel", "Disponible").ifBlank { "Disponible" }
            val balanceText = if (discreet) {
                "••••••"
            } else {
                data.optString("balanceText", "$0").ifBlank { "$0" }
            }
            val streakText = data.optString("streakText", "🔥 0 d").ifBlank { "🔥 0 d" }
            val voiceLabel = data.optString("voiceLabel", "🎙 Voz").ifBlank { "🎙 Voz" }
            val photoLabel = data.optString("photoLabel", "📷 Foto").ifBlank { "📷 Foto" }
            val expenseLabel = data.optString("expenseLabel", "+ Gasto").ifBlank { "+ Gasto" }

            val views = RemoteViews(context.packageName, R.layout.widget_compi)
            views.setTextViewText(R.id.widget_balance_label, balanceLabel)
            views.setTextViewText(R.id.widget_balance_value, balanceText)
            views.setTextViewText(R.id.widget_streak, streakText)
            views.setTextViewText(R.id.widget_btn_voice, voiceLabel)
            views.setTextViewText(R.id.widget_btn_photo, photoLabel)
            views.setTextViewText(R.id.widget_btn_expense, expenseLabel)

            val openIntent = buildOpenAppPendingIntent(context)
            views.setOnClickPendingIntent(R.id.widget_header_tap, openIntent)
            views.setOnClickPendingIntent(R.id.widget_balance_tap, openIntent)
            views.setOnClickPendingIntent(
                R.id.widget_btn_voice,
                buildQuickCapturePendingIntent(context, ACTION_VOICE, 202)
            )
            views.setOnClickPendingIntent(
                R.id.widget_btn_photo,
                buildQuickCapturePendingIntent(context, ACTION_PHOTO, 203)
            )
            views.setOnClickPendingIntent(
                R.id.widget_btn_expense,
                buildQuickCapturePendingIntent(context, ACTION_EXPENSE, 204)
            )

            appWidgetManager.updateAppWidget(appWidgetId, views)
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
