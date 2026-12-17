package com.compi.app

import android.content.Context
import androidx.work.Constraints
import androidx.work.CoroutineWorker
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.NetworkType
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import org.json.JSONArray
import org.json.JSONObject
import java.io.OutputStreamWriter
import java.net.HttpURLConnection
import java.net.URL
import java.net.URLEncoder
import java.util.Calendar
import java.util.concurrent.TimeUnit

/**
 * Runs periodically in the Android background via WorkManager (survives app termination & device reboot):
 *  1) Payday reminders (quincena 1 & 2 / monthly start day)
 *  2) Debt closing day (cutDay) and due date reminders (2 days prior + due day)
 *  3) Daily streak & expense logging reminder (after configured HH:MM if today's streak not logged)
 *  4) Private Supabase cloud sync: flushes offline encrypted vault & notifies on partner Duo updates
 */
class CompiBackgroundWorker(
    appContext: Context,
    params: WorkerParameters
) : CoroutineWorker(appContext, params) {

    override suspend fun doWork(): Result {
        val raw = SecureStore.getString(applicationContext, BG_CONFIG_KEY)
        if (raw.isBlank()) return Result.success()

        val cfg = try {
            JSONObject(raw)
        } catch (_: Exception) {
            return Result.success()
        }

        val prefs = cfg.optJSONObject("prefs") ?: JSONObject()
        val strings = cfg.optJSONObject("strings") ?: JSONObject()

        checkScheduledReminders(cfg, prefs, strings)
        if (prefs.optBoolean("backgroundSyncEnabled", true)) {
            runCloudAndDuoSync(cfg, strings)
        }

        return Result.success()
    }

    private fun checkScheduledReminders(cfg: JSONObject, prefs: JSONObject, strings: JSONObject) {
        val cal = Calendar.getInstance()
        val year = cal.get(Calendar.YEAR)
        val month = cal.get(Calendar.MONTH)
        val day = cal.get(Calendar.DAY_OF_MONTH)
        val hour = cal.get(Calendar.HOUR_OF_DAY)
        val minute = cal.get(Calendar.MINUTE)
        val maxDayInMonth = cal.getActualMaximum(Calendar.DAY_OF_MONTH)
        val dateStamp = "$year-$month-$day"
        val dedup = SecureStore.getDedupPrefs(applicationContext)

        // 1. Payday reminders (morning 8:00+)
        if (prefs.optBoolean("paydayReminders", true) && hour >= 8) {
            val paydays = cfg.optJSONArray("paydays") ?: JSONArray()
            for (i in 0 until paydays.length()) {
                val pDay = paydays.optInt(i, 0).coerceIn(1, maxDayInMonth)
                if (day == pDay) {
                    val key = "payday:$dateStamp:$pDay"
                    if (!dedup.getBoolean(key, false)) {
                        dedup.edit().putBoolean(key, true).apply()
                        NotificationHelper.show(
                            applicationContext,
                            1100 + pDay,
                            NotificationHelper.CHANNEL_REMINDERS,
                            strings.optString("payday_title", "💰 Día de pago en Compi!"),
                            strings.optString("payday_body", "Registra tu ingreso y aparta tu ahorro 50/30/20.")
                        )
                    }
                }
            }
        }

        // 2. Debt closing day & due date reminders (morning 9:00+)
        if (prefs.optBoolean("debtReminders", true) && hour >= 9) {
            val debts = cfg.optJSONArray("debts") ?: JSONArray()
            for (i in 0 until debts.length()) {
                val d = debts.optJSONObject(i) ?: continue
                val debtId = d.optString("id", "d$i")
                val name = d.optString("name", "Deuda")
                val cutDay = d.optInt("cutDay", 0)
                val dueDay = d.optInt("dueDay", 0)

                if (cutDay in 1..31) {
                    val clampedCut = cutDay.coerceAtMost(maxDayInMonth)
                    if (day == clampedCut) {
                        val key = "debt_cut:$dateStamp:$debtId"
                        if (!dedup.getBoolean(key, false)) {
                            dedup.edit().putBoolean(key, true).apply()
                            NotificationHelper.show(
                                applicationContext,
                                2100 + i,
                                NotificationHelper.CHANNEL_REMINDERS,
                                strings.optString("debt_cut_title", "✂️ Fecha de corte: {name}").replace("{name}", name),
                                strings.optString("debt_cut_body", "Hoy es el día de corte de {name}.").replace("{name}", name)
                            )
                        }
                    }
                }

                if (dueDay in 1..31) {
                    val clampedDue = dueDay.coerceAtMost(maxDayInMonth)
                    val inTwoDaysCal = (cal.clone() as Calendar).apply { add(Calendar.DAY_OF_MONTH, 2) }
                    val inTwoDaysMax = inTwoDaysCal.getActualMaximum(Calendar.DAY_OF_MONTH)
                    val inTwoDaysDue = dueDay.coerceAtMost(inTwoDaysMax)
                    val isDueInTwoDays = inTwoDaysCal.get(Calendar.DAY_OF_MONTH) == inTwoDaysDue
                    if (day == clampedDue) {
                        val key = "debt_due:$dateStamp:$debtId"
                        if (!dedup.getBoolean(key, false)) {
                            dedup.edit().putBoolean(key, true).apply()
                            NotificationHelper.show(
                                applicationContext,
                                2200 + i,
                                NotificationHelper.CHANNEL_ALERTS,
                                strings.optString("debt_due_title", "💳 Hoy vence: {name}").replace("{name}", name),
                                strings.optString("debt_due_body", "Recuerda registrar el pago de {name}.").replace("{name}", name)
                            )
                        }
                    } else if (isDueInTwoDays) {
                        val key = "debt_soon:$dateStamp:$debtId"
                        if (!dedup.getBoolean(key, false)) {
                            dedup.edit().putBoolean(key, true).apply()
                            NotificationHelper.show(
                                applicationContext,
                                2300 + i,
                                NotificationHelper.CHANNEL_REMINDERS,
                                strings.optString("debt_soon_title", "📅 Vencimiento próximo: {name}").replace("{name}", name),
                                strings.optString("debt_soon_body", "Tu cuota de {name} vence en 2 días (día {day}).")
                                    .replace("{name}", name)
                                    .replace("{day}", inTwoDaysDue.toString())
                            )
                        }
                    }
                }
            }
        }

        // 3. Daily streak & expense reminder (fires after configured HH:MM if today's streak wasn't recorded)
        if (prefs.optBoolean("dailyStreakReminder", true)) {
            val targetH = prefs.optInt("streakReminderHour", 20)
            val targetM = prefs.optInt("streakReminderMinute", 0)
            val nowMinutes = hour * 60 + minute
            val targetMinutes = targetH * 60 + targetM
            val savedTodayKey = cfg.optString("todayKey", "")
            val recordedToday = cfg.optBoolean("streakRecordedToday", false) && savedTodayKey == dateStamp

            if (!recordedToday && nowMinutes >= targetMinutes) {
                val key = "streak:$dateStamp"
                if (!dedup.getBoolean(key, false)) {
                    dedup.edit().putBoolean(key, true).apply()
                    NotificationHelper.show(
                        applicationContext,
                        3100,
                        NotificationHelper.CHANNEL_REMINDERS,
                        strings.optString("streak_title", "🔥 ¡Protege tu racha en Compi!"),
                        strings.optString("streak_body", "Aún no registras actividad hoy. Toma 20 segundos y mantén tu constancia.")
                    )
                }
            }
        }
    }

    private fun runCloudAndDuoSync(cfg: JSONObject, strings: JSONObject) {
        val cloud = cfg.optJSONObject("cloud") ?: return
        if (!cloud.optBoolean("configured", false)) return
        val sbUrl = cloud.optString("supabaseUrl", "").trimEnd('/')
        val anonKey = cloud.optString("supabaseAnonKey", "")
        var accessToken = cloud.optString("accessToken", "")
        var refreshToken = cloud.optString("refreshToken", "")
        val userId = cloud.optString("userId", "")
        if (sbUrl.isBlank() || anonKey.isBlank() || accessToken.isBlank()) return

        // Try flushing pending offline encrypted vault upload and clear it once uploaded
        val pendingVault = cloud.optString("pendingVaultUpload", "")
        if (pendingVault.isNotBlank()) {
            var code = postJson(
                "$sbUrl/rest/v1/user_vaults?on_conflict=user_id",
                anonKey,
                accessToken,
                pendingVault,
                extraPrefer = "resolution=merge-duplicates,return=minimal"
            )
            if (code == 401 && refreshToken.isNotBlank()) {
                val refreshed = refreshAccessToken(sbUrl, anonKey, refreshToken, cfg)
                if (refreshed != null) {
                    accessToken = refreshed.first
                    refreshToken = refreshed.second
                    code = postJson(
                        "$sbUrl/rest/v1/user_vaults?on_conflict=user_id",
                        anonKey,
                        accessToken,
                        pendingVault,
                        extraPrefer = "resolution=merge-duplicates,return=minimal"
                    )
                }
            }
            if (code in 200..299) {
                try {
                    cloud.put("pendingVaultUpload", "")
                    SecureStore.putString(applicationContext, BG_CONFIG_KEY, cfg.toString())
                    SecureStore.remove(applicationContext, "compi_pending_vault_upload_v1")
                } catch (_: Exception) {}
            }
        }

        // Check encrypted Duo room for partner updates
        val duoHash = cloud.optString("duoRoomHash", "")
        if (duoHash.isNotBlank()) {
            val localDuoTs = cfg.optLong("duoLastUpdated", 0L)
            val encodedHash = URLEncoder.encode(duoHash, "UTF-8")
            var resp = getJson(
                "$sbUrl/rest/v1/duo_rooms?room_hash=eq.$encodedHash&select=client_updated_at,updated_by",
                anonKey,
                accessToken
            )
            if (resp.first == 401 && refreshToken.isNotBlank()) {
                val refreshed = refreshAccessToken(sbUrl, anonKey, refreshToken, cfg)
                if (refreshed != null) {
                    accessToken = refreshed.first
                    refreshToken = refreshed.second
                    resp = getJson(
                        "$sbUrl/rest/v1/duo_rooms?room_hash=eq.$encodedHash&select=client_updated_at,updated_by",
                        anonKey,
                        accessToken
                    )
                }
            }
            if (resp.first in 200..299 && resp.second.isNotBlank()) {
                try {
                    val arr = JSONArray(resp.second)
                    if (arr.length() > 0) {
                        val row = arr.getJSONObject(0)
                        val remoteTs = row.optLong("client_updated_at", 0L)
                        val updatedBy = row.optString("updated_by", "")
                        val dedup = SecureStore.getDedupPrefs(applicationContext)
                        val lastNotifiedTs = dedup.getLong("duo_notified_ts", 0L)
                        if (remoteTs > localDuoTs && remoteTs > lastNotifiedTs && updatedBy != userId) {
                            dedup.edit().putLong("duo_notified_ts", remoteTs).apply()
                            NotificationHelper.show(
                                applicationContext,
                                5100,
                                NotificationHelper.CHANNEL_DUO,
                                strings.optString("duo_title", "💑 Compi! Dúo actualizado"),
                                strings.optString("duo_body", "Tu pareja actualizó la lista de mercado o una meta compartida.")
                            )
                        }
                    }
                } catch (_: Exception) {}
            }
        }
    }

    private fun refreshAccessToken(sbUrl: String, anonKey: String, refreshToken: String, cfg: JSONObject): Pair<String, String>? {
        return try {
            val body = JSONObject().put("refresh_token", refreshToken).toString()
            val conn = (URL("$sbUrl/auth/v1/token?grant_type=refresh_token").openConnection() as HttpURLConnection).apply {
                requestMethod = "POST"
                connectTimeout = 10000
                readTimeout = 10000
                doOutput = true
                setRequestProperty("apikey", anonKey)
                setRequestProperty("Content-Type", "application/json")
            }
            OutputStreamWriter(conn.outputStream).use { it.write(body) }
            if (conn.responseCode in 200..299) {
                val text = conn.inputStream.bufferedReader().readText()
                val json = JSONObject(text)
                val newAccess = json.optString("access_token", "")
                val newRefresh = json.optString("refresh_token", refreshToken).ifBlank { refreshToken }
                if (newAccess.isNotBlank()) {
                    // Persist rotated tokens in both BG_CONFIG_KEY and compi_sb_session_v1 so the app session stays valid
                    try {
                        cfg.optJSONObject("cloud")?.apply {
                            put("accessToken", newAccess)
                            put("refreshToken", newRefresh)
                        }
                        SecureStore.putString(applicationContext, BG_CONFIG_KEY, cfg.toString())
                        val sessRaw = SecureStore.getString(applicationContext, "compi_sb_session_v1")
                        if (sessRaw.isNotBlank()) {
                            val sessObj = JSONObject(sessRaw)
                            sessObj.put("access_token", newAccess)
                            sessObj.put("refresh_token", newRefresh)
                            val expiresIn = json.optLong("expires_in", 3600L)
                            sessObj.put("expires_at", (System.currentTimeMillis() / 1000L) + expiresIn)
                            SecureStore.putString(applicationContext, "compi_sb_session_v1", sessObj.toString())
                        }
                    } catch (_: Exception) {}
                    Pair(newAccess, newRefresh)
                } else null
            } else null
        } catch (_: Exception) {
            null
        }
    }

    private fun postJson(
        urlStr: String,
        anonKey: String,
        accessToken: String,
        body: String,
        extraPrefer: String? = null
    ): Int {
        return try {
            val conn = (URL(urlStr).openConnection() as HttpURLConnection).apply {
                requestMethod = "POST"
                connectTimeout = 10000
                readTimeout = 10000
                doOutput = true
                setRequestProperty("apikey", anonKey)
                setRequestProperty("Authorization", "Bearer $accessToken")
                setRequestProperty("Content-Type", "application/json")
                if (!extraPrefer.isNullOrBlank()) setRequestProperty("Prefer", extraPrefer)
            }
            OutputStreamWriter(conn.outputStream).use { it.write(body) }
            conn.responseCode
        } catch (_: Exception) {
            -1
        }
    }

    private fun getJson(urlStr: String, anonKey: String, accessToken: String): Pair<Int, String> {
        return try {
            val conn = (URL(urlStr).openConnection() as HttpURLConnection).apply {
                requestMethod = "GET"
                connectTimeout = 10000
                readTimeout = 10000
                setRequestProperty("apikey", anonKey)
                setRequestProperty("Authorization", "Bearer $accessToken")
            }
            val code = conn.responseCode
            val text = if (code in 200..299) conn.inputStream.bufferedReader().readText() else ""
            Pair(code, text)
        } catch (_: Exception) {
            Pair(-1, "")
        }
    }

    companion object {
        const val BG_CONFIG_KEY = "compi_bg_sync_config_v1"
        private const val UNIQUE_WORK_NAME = "compi_periodic_bg_worker"

        fun schedulePeriodic(context: Context) {
            val constraints = Constraints.Builder()
                .setRequiredNetworkType(NetworkType.NOT_REQUIRED)
                .build()

            val request = PeriodicWorkRequestBuilder<CompiBackgroundWorker>(15, TimeUnit.MINUTES)
                .setConstraints(constraints)
                .build()

            WorkManager.getInstance(context.applicationContext).enqueueUniquePeriodicWork(
                UNIQUE_WORK_NAME,
                ExistingPeriodicWorkPolicy.UPDATE,
                request
            )
        }
    }
}
