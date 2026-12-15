package com.compi.app

import android.Manifest
import android.annotation.SuppressLint
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private var filePathCallback: ValueCallback<Array<Uri>>? = null
    private var isWebPageReady: Boolean = false
    private var pendingAuthCallbackUrl: String? = null

    private val fileChooserLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        val callback = filePathCallback
        filePathCallback = null
        if (callback == null) return@registerForActivityResult
        val uris = WebChromeClient.FileChooserParams.parseResult(result.resultCode, result.data)
        callback.onReceiveValue(uris)
    }

    private val notifPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { _ -> }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        NotificationHelper.ensureChannels(this)
        CompiBackgroundWorker.schedulePeriodic(this)

        webView = WebView(this)
        setContentView(webView)
        applySystemBarsTheme(false)

        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            allowFileAccess = false
            allowContentAccess = true
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            mediaPlaybackRequiresUserGesture = false
            cacheMode = WebSettings.LOAD_DEFAULT
            textZoom = 100
        }

        webView.addJavascriptInterface(CompiBridge(this), "CompiNative")

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest
            ): Boolean {
                val host = request.url.host ?: return false
                // Keep app assets inside WebView; open external links in browser
                if (host == "appassets.androidplatform.net") return false
                try {
                    startActivity(Intent(Intent.ACTION_VIEW, request.url))
                } catch (_: Exception) {}
                return true
            }

            override fun onPageFinished(view: WebView, url: String?) {
                super.onPageFinished(view, url)
                isWebPageReady = true
                val pending = pendingAuthCallbackUrl
                if (!pending.isNullOrBlank()) {
                    pendingAuthCallbackUrl = null
                    dispatchAuthCallbackToJs(pending)
                }
            }
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
                webView: WebView?,
                filePathCallback: ValueCallback<Array<Uri>>?,
                fileChooserParams: FileChooserParams?
            ): Boolean {
                this@MainActivity.filePathCallback?.onReceiveValue(null)
                this@MainActivity.filePathCallback = filePathCallback
                return try {
                    val intent = fileChooserParams?.createIntent()
                        ?: Intent(Intent.ACTION_GET_CONTENT).apply {
                            addCategory(Intent.CATEGORY_OPENABLE)
                            type = "*/*"
                        }
                    fileChooserLauncher.launch(intent)
                    true
                } catch (_: Exception) {
                    this@MainActivity.filePathCallback = null
                    false
                }
            }
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                webView.evaluateJavascript(
                    "(function(){ return window.__compiHandleBackPress ? !!window.__compiHandleBackPress() : false; })()"
                ) { handled ->
                    if (handled != "true") {
                        isEnabled = false
                        onBackPressedDispatcher.onBackPressed()
                        isEnabled = true
                    }
                }
            }
        })

        // Apply saved privacy screen protection (FLAG_SECURE) before rendering balances
        if (SecureStore.getString(this, "compi_privacy_screen_v1") == "1") {
            applyPrivacyScreen(true)
        }

        captureAuthDeepLink(intent)

        // Serve bundled web app over HTTPS Secure Context so Web Crypto AES-256-GCM works natively
        webView.loadUrl("https://appassets.androidplatform.net/assets/www/index.html")
        requestPostNotificationsPermission()
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        captureAuthDeepLink(intent)
    }

    private fun captureAuthDeepLink(intent: Intent?) {
        val data = intent?.data ?: return
        if (data.scheme == "com.compi.app" && data.host == "auth-callback") {
            val callbackUrl = data.toString()
            intent.data = null
            if (isWebPageReady && ::webView.isInitialized) {
                dispatchAuthCallbackToJs(callbackUrl)
            } else {
                pendingAuthCallbackUrl = callbackUrl
            }
        }
    }

    private fun dispatchAuthCallbackToJs(callbackUrl: String) {
        val quoted = JSONObject.quote(callbackUrl)
        runOnUiThread {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "if (window.__compiOnAuthCallback) { window.__compiOnAuthCallback($quoted); } else { window.__compiPendingAuthCallback = $quoted; }",
                    null
                )
            }
        }
    }

    override fun onResume() {
        super.onResume()
        if (::webView.isInitialized) {
            webView.evaluateJavascript(
                "window.__compiOnAppResume && window.__compiOnAppResume();",
                null
            )
        }
    }

    fun applyPrivacyScreen(enabled: Boolean) {
        SecureStore.putString(this, "compi_privacy_screen_v1", if (enabled) "1" else "0")
        if (enabled) {
            window.addFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE)
        } else {
            window.clearFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE)
        }
    }

    fun notifyBiometricResult(success: Boolean) {
        runOnUiThread {
            webView.evaluateJavascript(
                "window.__compiOnBiometricResult && window.__compiOnBiometricResult($success);",
                null
            )
        }
    }

    fun requestPostNotificationsPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val granted = ContextCompat.checkSelfPermission(
                this,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (!granted) {
                notifPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
            }
        }
    }

    fun applySystemBarsTheme(isLight: Boolean) {
        val bgColor = if (isLight) Color.parseColor("#F5F6FA") else Color.parseColor("#090A0F")
        window.statusBarColor = bgColor
        window.navigationBarColor = bgColor
        val controller = WindowInsetsControllerCompat(window, window.decorView)
        controller.isAppearanceLightStatusBars = isLight
        controller.isAppearanceLightNavigationBars = isLight
    }

    override fun onDestroy() {
        webView.destroy()
        super.onDestroy()
    }
}
