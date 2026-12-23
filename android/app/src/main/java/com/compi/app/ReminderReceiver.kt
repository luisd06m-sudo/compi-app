package com.compi.app

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.WorkManager

class ReminderReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent?) {
        val appCtx = context.applicationContext
        val work = OneTimeWorkRequestBuilder<CompiBackgroundWorker>().build()
        WorkManager.getInstance(appCtx).enqueue(work)
        // Re-arm tomorrow's Morning & Night alarms reliably (even on Xiaomi/Android 12+)
        CompiBackgroundWorker.scheduleDailyAlarms(appCtx)
    }
}

class BootReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent?) {
        val action = intent?.action ?: return
        if (action == Intent.ACTION_BOOT_COMPLETED || action == Intent.ACTION_MY_PACKAGE_REPLACED) {
            CompiBackgroundWorker.schedulePeriodic(context)
            CompiBackgroundWorker.scheduleDailyAlarms(context)
        }
    }
}
