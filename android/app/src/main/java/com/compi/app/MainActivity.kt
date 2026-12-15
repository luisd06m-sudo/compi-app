package com.compi.app

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.print.PrintAttributes
import android.print.PrintManager
import android.view.ViewGroup
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject
import kotlin.math.roundToInt

class MainActivity : AppCompatActivity() {

    private lateinit var rootContainer: FrameLayout
    private lateinit var webView: WebView
    private var activePrintWebView: WebView? = null
    private var filePathCallback: ValueCallback<Array<Uri>>? = null
    private var isWebPageReady: Boolean = false
    private var pendingAuthCallbackUrl: String? = null
    private var detectedNavMode: String = "buttons"
    private var lastTopInsetDp: Int = 0
    private var lastBottomInsetDp: Int = 0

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

        WindowCompat.setDecorFitsSystemWindows(window, false)
        NotificationHelper.ensureChannels(this)
        CompiBackgroundWorker.schedulePeriodic(this)

        rootContainer = FrameLayout(this)
        webView = WebView(this)
        rootContainer.addView(
            webView,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        )
        setContentView(rootContainer)
        applySystemBarsTheme(false)

        ViewCompat.setOnApplyWindowInsetsListener(rootContainer) { view, insets ->
            val sysBars = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout()
            )
            val tappable = insets.getInsets(WindowInsetsCompat.Type.tappableElement())
            val ime = insets.getInsets(WindowInsetsCompat.Type.ime())

            // Gesture navigation reports zero tappable bottom inset while still reserving a bottom system bar inset
            val isGestures = tappable.bottom == 0 && sysBars.bottom > 0
            detectedNavMode = if (isGestures) "gestures" else "buttons"

            val bottomPad = maxOf(sysBars.bottom, ime.bottom)
            view.setPadding(sysBars.left, sysBars.top, sysBars.right, bottomPad)

            val density = resources.displayMetrics.density.coerceAtLeast(1f)
            lastTopInsetDp = (sysBars.top / density).roundToInt()
            lastBottomInsetDp = (sysBars.bottom / density).roundToInt()
            if (isWebPageReady) {
                dispatchSystemInsetsToJs()
            }
            WindowInsetsCompat.CONSUMED
        }
        ViewCompat.requestApplyInsets(rootContainer)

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
                dispatchSystemInsetsToJs()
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

    fun getNavigationMode(): String = detectedNavMode

    private fun dispatchSystemInsetsToJs() {
        val modeQuoted = JSONObject.quote(detectedNavMode)
        val topDp = lastTopInsetDp
        val bottomDp = lastBottomInsetDp
        runOnUiThread {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "if (window.__compiOnSystemInsets) { window.__compiOnSystemInsets($modeQuoted, $topDp, $bottomDp); }",
                    null
                )
            }
        }
    }

    @Suppress("DEPRECATION")
    fun applySystemBarsTheme(isLight: Boolean) {
        val bgColor = if (isLight) Color.parseColor("#F5F6FA") else Color.parseColor("#090A0F")
        if (::rootContainer.isInitialized) {
            rootContainer.setBackgroundColor(bgColor)
        }
        if (::webView.isInitialized) {
            webView.setBackgroundColor(bgColor)
        }
        window.statusBarColor = Color.TRANSPARENT
        window.navigationBarColor = Color.TRANSPARENT
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            window.isNavigationBarContrastEnforced = false
        }
        val controller = WindowInsetsControllerCompat(window, window.decorView)
        controller.isAppearanceLightStatusBars = isLight
        controller.isAppearanceLightNavigationBars = isLight
    }

    fun printHtmlReportAsPdf(jobTitle: String, htmlContent: String) {
        try {
            activePrintWebView?.destroy()
            val printView = WebView(this)
            activePrintWebView = printView
            printView.settings.apply {
                javaScriptEnabled = false
                allowFileAccess = false
                allowContentAccess = false
            }
            printView.webViewClient = object : WebViewClient() {
                override fun onPageFinished(view: WebView, url: String?) {
                    val printManager = getSystemService(Context.PRINT_SERVICE) as? PrintManager ?: return
                    val safeTitle = jobTitle.ifBlank { "Compi_Reporte_Financiero" }
                    val adapter = view.createPrintDocumentAdapter(safeTitle)
                    val attrs = PrintAttributes.Builder()
                        .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                        .setColorMode(PrintAttributes.COLOR_MODE_COLOR)
                        .setMinMargins(PrintAttributes.Margins.NO_MARGINS)
                        .build()
                    printManager.print(safeTitle, adapter, attrs)
                }
            }
            printView.loadDataWithBaseURL(
                "https://appassets.androidplatform.net/",
                htmlContent,
                "text/html",
                "UTF-8",
                null
            )
        } catch (_: Exception) {}
    }

    override fun onDestroy() {
        activePrintWebView?.destroy()
        activePrintWebView = null
        webView.destroy()
        super.onDestroy()
    }
}
