package com.compi.app

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.widget.RemoteViews
import org.json.JSONObject

/**
 * Native Android home screen widget for Compi!
 * Displays live available balance (respecting discreet mode), daily streak badge,
 * and 1-tap quick actions (Voice, Photo, + Expense).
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

        fun saveSnapshotAndRefresh(context: Context, jsonPayload: String) {
            if (jsonPayload.isBlank()) return
            SecureStore.putString(context.applicationContext, SNAPSHOT_KEY, jsonPayload)
            updateAllWidgets(context.applicationContext)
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

            val openIntent = buildActionPendingIntent(context, ACTION_OPEN, 201)
            views.setOnClickPendingIntent(R.id.widget_header_tap, openIntent)
            views.setOnClickPendingIntent(R.id.widget_balance_tap, openIntent)
            views.setOnClickPendingIntent(
                R.id.widget_btn_voice,
                buildActionPendingIntent(context, ACTION_VOICE, 202)
            )
            views.setOnClickPendingIntent(
                R.id.widget_btn_photo,
                buildActionPendingIntent(context, ACTION_PHOTO, 203)
            )
            views.setOnClickPendingIntent(
                R.id.widget_btn_expense,
                buildActionPendingIntent(context, ACTION_EXPENSE, 204)
            )

            appWidgetManager.updateAppWidget(appWidgetId, views)
        }

        private fun buildActionPendingIntent(
            context: Context,
            action: String,
            requestCode: Int
        ): PendingIntent {
            val intent = Intent(context, MainActivity::class.java).apply {
                this.action = "com.compi.app.WIDGET_ACTION_$action"
                putExtra(EXTRA_WIDGET_ACTION, action)
                flags = Intent.FLAG_ACTIVITY_NEW_TASK or
                    Intent.FLAG_ACTIVITY_SINGLE_TOP or
                    Intent.FLAG_ACTIVITY_CLEAR_TOP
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
