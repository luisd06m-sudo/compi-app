package com.compi.app

import android.content.Intent
import android.net.Uri
import android.util.Base64
import android.webkit.JavascriptInterface
import androidx.biometric.BiometricManager
import androidx.biometric.BiometricPrompt
import androidx.browser.customtabs.CustomTabsIntent
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import java.io.File
import java.util.Locale

/**
 * Native JavaScript bridge exposed to the WebView as `window.CompiNative`.
 */
class CompiBridge(private val activity: MainActivity) {

    @JavascriptInterface
    fun isNative(): Boolean = true

    @JavascriptInterface
    fun getPlatformInfo(): String = "android-native-3.13.0"

    @JavascriptInterface
    fun updateHomeWidget(jsonPayload: String) {
        CompiWidgetProvider.saveSnapshotAndRefresh(activity, jsonPayload)
    }

    @JavascriptInterface
    fun consumePendingWidgetExpenses(): String {
        return CompiWidgetProvider.consumeQueueJson(activity)
    }

    @JavascriptInterface
    fun getNavigationMode(): String = activity.getNavigationMode()

    @JavascriptInterface
    fun startVoiceCapture(langTag: String) {
        activity.runOnUiThread {
            activity.startVoiceCapture(langTag)
        }
    }

    @JavascriptInterface
    fun stopVoiceCapture() {
        activity.runOnUiThread {
            activity.stopVoiceCapture()
        }
    }

    @JavascriptInterface
    fun startReceiptCapture(source: String) {
        activity.runOnUiThread {
            activity.startReceiptCapture(source)
        }
    }

    @JavascriptInterface
    fun isNotificationListenerEnabled(): Boolean {
        return activity.isNotificationListenerEnabled()
    }

    @JavascriptInterface
    fun openNotificationListenerSettings() {
        activity.runOnUiThread {
            activity.openNotificationListenerSettings()
        }
    }

    @JavascriptInterface
    fun setBankNotificationCaptureEnabled(enabled: Boolean) {
        SecureStore.putString(
            activity,
            CompiNotificationListener.KEY_ENABLED,
            if (enabled) "1" else "0"
        )
    }

    @JavascriptInterface
    fun isBankNotificationCaptureEnabled(): Boolean {
        return SecureStore.getString(activity, CompiNotificationListener.KEY_ENABLED) == "1"
    }

    @JavascriptInterface
    fun consumePendingBankNotifications(): String {
        return CompiNotificationListener.consumeQueueJson(activity)
    }

    @JavascriptInterface
    fun getDeviceLanguage(): String {
        return try {
            Locale.getDefault().language ?: "es"
        } catch (_: Exception) {
            "es"
        }
    }

    @JavascriptInterface
    fun secureSet(key: String, value: String) {
        SecureStore.putString(activity, key, value)
    }

    @JavascriptInterface
    fun secureGet(key: String): String {
        return SecureStore.getString(activity, key)
    }

    @JavascriptInterface
    fun secureDelete(key: String) {
        SecureStore.remove(activity, key)
    }

    @JavascriptInterface
    fun openAuthTab(url: String) {
        if (!url.startsWith("https://")) return
        activity.runOnUiThread {
            val uri = Uri.parse(url)
            try {
                val customTabs = CustomTabsIntent.Builder()
                    .setShowTitle(true)
                    .build()
                customTabs.launchUrl(activity, uri)
            } catch (_: Exception) {
                try {
                    activity.startActivity(Intent(Intent.ACTION_VIEW, uri))
                } catch (_: Exception) {}
            }
        }
    }

    @JavascriptInterface
    fun isBiometricAvailable(): Boolean {
        val bm = BiometricManager.from(activity)
        val res = bm.canAuthenticate(
            BiometricManager.Authenticators.BIOMETRIC_STRONG or
                BiometricManager.Authenticators.BIOMETRIC_WEAK
        )
        return res == BiometricManager.BIOMETRIC_SUCCESS
    }

    @JavascriptInterface
    fun authenticateBiometric(title: String, subtitle: String) {
        activity.runOnUiThread {
            val executor = ContextCompat.getMainExecutor(activity)
            val callback = object : BiometricPrompt.AuthenticationCallback() {
                override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) {
                    activity.notifyBiometricResult(true)
                }

                override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
                    activity.notifyBiometricResult(false)
                }

                override fun onAuthenticationFailed() {
                    // User can retry within system dialog
                }
            }
            val prompt = BiometricPrompt(activity, executor, callback)
            val info = BiometricPrompt.PromptInfo.Builder()
                .setTitle(title.ifBlank { "Desbloquear Compi!" })
                .setSubtitle(subtitle.ifBlank { "Confirma tu identidad" })
                .setNegativeButtonText("Usar PIN")
                .build()
            prompt.authenticate(info)
        }
    }

    @JavascriptInterface
    fun showNotification(id: Int, channelId: String, title: String, body: String) {
        NotificationHelper.show(activity, id, channelId, title, body)
    }

    @JavascriptInterface
    fun syncBackgroundConfig(jsonConfig: String) {
        SecureStore.putString(activity, CompiBackgroundWorker.BG_CONFIG_KEY, jsonConfig)
        CompiBackgroundWorker.schedulePeriodic(activity)
        CompiBackgroundWorker.scheduleDailyAlarms(activity)
    }

    @JavascriptInterface
    fun requestNotificationPermission() {
        activity.runOnUiThread {
            activity.requestPostNotificationsPermission()
        }
    }

    @JavascriptInterface
    fun onAppReady() {
        activity.runOnUiThread {
            activity.dismissNativeSplash()
        }
    }

    @JavascriptInterface
    fun setThemeBar(isLight: Boolean) {
        activity.runOnUiThread {
            activity.applySystemBarsTheme(isLight, true)
        }
    }

    @JavascriptInterface
    fun setPrivacyScreen(enabled: Boolean) {
        activity.runOnUiThread {
            activity.applyPrivacyScreen(enabled)
        }
    }

    @JavascriptInterface
    fun exportReportPdf(jobTitle: String, htmlContent: String) {
        activity.runOnUiThread {
            activity.printHtmlReportAsPdf(jobTitle, htmlContent)
        }
    }

    @JavascriptInterface
    fun saveBinaryFile(filename: String, base64Data: String, mimeType: String, chooserTitle: String) {
        activity.runOnUiThread {
            try {
                val safeName = filename.replace(Regex("[^a-zA-Z0-9._-]"), "_")
                val dir = File(activity.cacheDir, "reports").apply { mkdirs() }
                val outFile = File(dir, safeName)
                val bytes = Base64.decode(base64Data, Base64.DEFAULT)
                outFile.writeBytes(bytes)

                val uri = FileProvider.getUriForFile(
                    activity,
                    "${activity.packageName}.fileprovider",
                    outFile
                )
                val safeMime = mimeType.ifBlank {
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                }
                val shareIntent = Intent(Intent.ACTION_SEND).apply {
                    type = safeMime
                    putExtra(Intent.EXTRA_STREAM, uri)
                    putExtra(Intent.EXTRA_SUBJECT, safeName)
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                }
                activity.startActivity(
                    Intent.createChooser(shareIntent, chooserTitle.ifBlank { "Compartir reporte de Compi!" })
                )
            } catch (_: Exception) {}
        }
    }

    @JavascriptInterface
    fun openInSheetsOrExcel(filename: String, base64Data: String, mimeType: String) {
        activity.runOnUiThread {
            try {
                val safeName = filename.replace(Regex("[^a-zA-Z0-9._-]"), "_")
                val dir = File(activity.cacheDir, "reports").apply { mkdirs() }
                val outFile = File(dir, safeName)
                val bytes = Base64.decode(base64Data, Base64.DEFAULT)
                outFile.writeBytes(bytes)

                val uri = FileProvider.getUriForFile(
                    activity,
                    "${activity.packageName}.fileprovider",
                    outFile
                )
                val safeMime = mimeType.ifBlank {
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                }
                val viewIntent = Intent(Intent.ACTION_VIEW).apply {
                    setDataAndType(uri, safeMime)
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                }
                try {
                    activity.startActivity(Intent.createChooser(viewIntent, "Abrir reporte en Excel o Google Sheets"))
                } catch (_: Exception) {
                    val fallback = Intent(Intent.ACTION_SEND).apply {
                        type = safeMime
                        putExtra(Intent.EXTRA_STREAM, uri)
                        putExtra(Intent.EXTRA_SUBJECT, safeName)
                        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    }
                    activity.startActivity(Intent.createChooser(fallback, "Guardar o abrir reporte"))
                }
            } catch (_: Exception) {}
        }
    }

    @JavascriptInterface
    fun saveFile(filename: String, content: String) {
        activity.runOnUiThread {
            try {
                val safeName = filename.replace(Regex("[^a-zA-Z0-9._-]"), "_")
                val dir = File(activity.cacheDir, "backups").apply { mkdirs() }
                val outFile = File(dir, safeName)
                outFile.writeText(content, Charsets.UTF_8)

                val uri = FileProvider.getUriForFile(
                    activity,
                    "${activity.packageName}.fileprovider",
                    outFile
                )
                val shareIntent = Intent(Intent.ACTION_SEND).apply {
                    type = "application/json"
                    putExtra(Intent.EXTRA_STREAM, uri)
                    putExtra(Intent.EXTRA_SUBJECT, safeName)
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                }
                activity.startActivity(Intent.createChooser(shareIntent, "Guardar respaldo de Compi!"))
            } catch (_: Exception) {}
        }
    }
}
