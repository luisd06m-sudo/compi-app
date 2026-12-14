package com.compi.app

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat

object NotificationHelper {
    const val CHANNEL_REMINDERS = "compi_reminders"
    const val CHANNEL_ALERTS = "compi_alerts"
    const val CHANNEL_DUO = "compi_duo"
    const val CHANNEL_SYNC = "compi_sync"

    fun ensureChannels(context: Context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
        val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager

        val channels = listOf(
            NotificationChannel(
                CHANNEL_REMINDERS,
                "Recordatorios de Compi!",
                NotificationManager.IMPORTANCE_DEFAULT
            ).apply {
                description = "Recordatorios de quincena, fechas de deudas y racha diaria"
            },
            NotificationChannel(
                CHANNEL_ALERTS,
                "Alertas de presupuesto (80% / 100%)",
                NotificationManager.IMPORTANCE_HIGH
            ).apply {
                description = "Avisos cuando una categoría alcanza el 80% o 100% del presupuesto"
            },
            NotificationChannel(
                CHANNEL_DUO,
                "Compi! Dúo",
                NotificationManager.IMPORTANCE_DEFAULT
            ).apply {
                description = "Actualizaciones privadas cifradas de mercado y metas en Dúo"
            },
            NotificationChannel(
                CHANNEL_SYNC,
                "Sincronización privada",
                NotificationManager.IMPORTANCE_LOW
            ).apply {
                description = "Estado de respaldo cifrado en segundo plano"
            }
        )

        channels.forEach { nm.createNotificationChannel(it) }
    }

    fun show(context: Context, id: Int, channelId: String, title: String, body: String) {
        ensureChannels(context)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val granted = ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (!granted) return
        }

        val launchIntent = Intent(context, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }
        val pendingIntent = PendingIntent.getActivity(
            context,
            id,
            launchIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )

        val validChannel = when (channelId) {
            CHANNEL_ALERTS, CHANNEL_DUO, CHANNEL_SYNC -> channelId
            else -> CHANNEL_REMINDERS
        }

        val notification = NotificationCompat.Builder(context, validChannel)
            .setSmallIcon(R.mipmap.ic_launcher)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(NotificationCompat.BigTextStyle().bigText(body))
            .setPriority(
                if (validChannel == CHANNEL_ALERTS) NotificationCompat.PRIORITY_HIGH
                else NotificationCompat.PRIORITY_DEFAULT
            )
            .setAutoCancel(true)
            .setContentIntent(pendingIntent)
            .build()

        try {
            NotificationManagerCompat.from(context).notify(id, notification)
        } catch (_: SecurityException) {
            // Permission revoked by user
        }
    }
}
