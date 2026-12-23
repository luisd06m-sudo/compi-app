package com.compi.app

import android.Manifest
import android.annotation.SuppressLint
import android.app.Activity
import android.animation.Animator
import android.animation.AnimatorListenerAdapter
import android.animation.AnimatorSet
import android.animation.ObjectAnimator
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.res.Configuration
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.SystemClock
import android.view.animation.DecelerateInterpolator
import android.view.animation.PathInterpolator
import android.print.PrintAttributes
import android.print.PrintManager
import android.provider.Settings
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.util.TypedValue
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import androidx.core.content.pm.PackageInfoCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.webkit.WebViewAssetLoader
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import org.json.JSONObject
import java.io.File
import kotlin.math.roundToInt

class MainActivity : AppCompatActivity() {

    private lateinit var rootContainer: FrameLayout
    private lateinit var webContainer: FrameLayout
    private lateinit var webView: WebView
    private var nativeSplashView: View? = null
    private var nativeSplashContent: View? = null
    private var splashShownAtMs: Long = 0L
    private var nativeSplashDismissed: Boolean = false
    private var lastAppliedLightTheme: Boolean? = null
    private var activePrintWebView: WebView? = null
    private var filePathCallback: ValueCallback<Array<Uri>>? = null
    private var isWebPageReady: Boolean = false
    private var hasPausedOnce: Boolean = false
    private var pendingAuthCallbackUrl: String? = null
    private var pendingWidgetAction: String? = null
    private var detectedNavMode: String = "buttons"
    private var lastTopInsetDp: Int = 0
    private var lastBottomInsetDp: Int = 0
    private var pendingReceiptFile: File? = null
    private var pendingReceiptUri: Uri? = null
    private var inlineSpeechRecognizer: SpeechRecognizer? = null
    private var pendingVoiceLangTag: String = "es"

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
    ) { granted ->
        if (granted) NotificationHelper.ensureChannels(this)
        dispatchPostNotifResultToJs(granted)
    }

    private val audioPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        if (granted) {
            beginInlineSpeechRecognition(pendingVoiceLangTag)
        } else {
            dispatchVoiceStateToJs("idle")
            dispatchVoiceErrorToJs("MIC_DENIED")
        }
    }

    private val cameraPermissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        if (granted) {
            launchCameraReceiptIntent()
        } else {
            dispatchReceiptOcrErrorToJs("CAMERA_DENIED")
        }
    }

    private val takeReceiptPhotoLauncher = registerForActivityResult(
        ActivityResultContracts.TakePicture()
    ) { success ->
        val uri = pendingReceiptUri
        val file = pendingReceiptFile
        pendingReceiptUri = null
        pendingReceiptFile = null
        if (success && uri != null) {
            runReceiptOcrOnUri(uri, file)
        } else {
            try { file?.delete() } catch (_: Exception) {}
            dispatchReceiptOcrErrorToJs("CANCELLED")
        }
    }

    private val pickReceiptImageLauncher = registerForActivityResult(
        ActivityResultContracts.GetContent()
    ) { uri ->
        if (uri != null) {
            runReceiptOcrOnUri(uri, null)
        } else {
            dispatchReceiptOcrErrorToJs("CANCELLED")
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        CompiNotificationListener.onNewBankPushCaptured = {
            notifyBankPushQueueUpdated()
        }
        QuickCaptureActivity.onQuickExpenseSaved = {
            notifyWidgetQueueUpdated()
        }

        WindowCompat.setDecorFitsSystemWindows(window, false)
        CompiBackgroundWorker.schedulePeriodic(this)

        rootContainer = FrameLayout(this).apply {
            clipChildren = false
            clipToPadding = false
        }
        webContainer = FrameLayout(this)
        webView = WebView(this)
        webContainer.addView(
            webView,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        )
        rootContainer.addView(
            webContainer,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        )
        attachNativeSplashOverlay()
        setContentView(rootContainer)
        applySystemBarsTheme(isSavedLightTheme(), false)

        ViewCompat.setOnApplyWindowInsetsListener(rootContainer) { _, insets ->
            val sysBars = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout()
            )
            val tappable = insets.getInsets(WindowInsetsCompat.Type.tappableElement())
            val ime = insets.getInsets(WindowInsetsCompat.Type.ime())

            // Gesture navigation reports zero tappable bottom inset while still reserving a bottom system bar inset
            val isGestures = tappable.bottom == 0 && sysBars.bottom > 0
            detectedNavMode = if (isGestures) "gestures" else "buttons"

            val bottomPad = maxOf(sysBars.bottom, ime.bottom)
            webContainer.setPadding(sysBars.left, sysBars.top, sysBars.right, bottomPad)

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
            cacheMode = WebSettings.LOAD_NO_CACHE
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
                val widgetAction = pendingWidgetAction
                if (!widgetAction.isNullOrBlank()) {
                    pendingWidgetAction = null
                    dispatchWidgetActionToJs(widgetAction)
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
        captureWidgetAction(intent)

        val currentVersionCode = try {
            PackageInfoCompat.getLongVersionCode(packageManager.getPackageInfo(packageName, 0))
        } catch (_: Exception) {
            0L
        }
        val metaPrefs = getSharedPreferences("compi_runtime_meta", Context.MODE_PRIVATE)
        val lastVersionCode = metaPrefs.getLong("last_version_code", -1L)
        if (currentVersionCode > 0L && lastVersionCode != currentVersionCode) {
            try {
                webView.clearCache(true)
                webView.clearHistory()
            } catch (_: Exception) {}
            metaPrefs.edit().putLong("last_version_code", currentVersionCode).apply()
        }

        // Serve bundled web app over HTTPS Secure Context so Web Crypto AES-256-GCM works natively
        val cacheBust = if (currentVersionCode > 0L) "?v=$currentVersionCode" else ""
        rootContainer.postDelayed({
            if (!isFinishing && !isDestroyed) {
                webView.loadUrl("https://appassets.androidplatform.net/assets/www/index.html$cacheBust")
            }
        }, 320L)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        captureAuthDeepLink(intent)
        captureWidgetAction(intent)
    }

    private fun captureWidgetAction(intent: Intent?) {
        val action = intent?.getStringExtra(CompiWidgetProvider.EXTRA_WIDGET_ACTION)?.trim().orEmpty()
        if (action.isBlank() || action == CompiWidgetProvider.ACTION_OPEN) return
        intent?.removeExtra(CompiWidgetProvider.EXTRA_WIDGET_ACTION)
        if (isWebPageReady && ::webView.isInitialized) {
            dispatchWidgetActionToJs(action)
        } else {
            pendingWidgetAction = action
        }
    }

    private fun dispatchWidgetActionToJs(action: String) {
        val quoted = JSONObject.quote(action)
        runOnUiThread {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "if (window.__compiOnWidgetAction) { window.__compiOnWidgetAction($quoted); } else { window.__compiPendingWidgetAction = $quoted; }",
                    null
                )
            }
        }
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

    override fun onPause() {
        hasPausedOnce = true
        super.onPause()
    }

    override fun onResume() {
        super.onResume()
        if (hasPausedOnce && isWebPageReady && ::webView.isInitialized) {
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

    private fun isSavedLightTheme(): Boolean {
        return try {
            val prefs = getSharedPreferences("compi_prefs", Context.MODE_PRIVATE)
            if (prefs.contains("theme_is_light")) {
                prefs.getBoolean("theme_is_light", false)
            } else {
                false
            }
        } catch (_: Exception) {
            false
        }
    }

    private fun attachNativeSplashOverlay() {
        splashShownAtMs = SystemClock.elapsedRealtime()
        nativeSplashDismissed = false
        val density = resources.displayMetrics.density.coerceAtLeast(1f)
        fun dp(v: Int): Int = (v * density).roundToInt()

        val isDark = !isSavedLightTheme()
        val bgColor = if (isDark) Color.parseColor("#090A0F") else Color.parseColor("#F5F7FB")
        val titleColor = if (isDark) Color.parseColor("#F8FAFC") else Color.parseColor("#0F172A")
        val subColor = if (isDark) Color.parseColor("#94A3B8") else Color.parseColor("#64748B")
        val lang = resources.configuration.locales.get(0)?.language ?: "es"
        val taglineText = when (lang) {
            "en" -> "Your money at ease"
            "pt" -> "Seu dinheiro em paz"
            "ja" -> "お金を、おだやかに"
            else -> "Tu plata en calma"
        }

        val splash = FrameLayout(this).apply {
            setBackgroundColor(bgColor)
            clipChildren = false
            clipToPadding = false
            isClickable = true
            isFocusable = true
            setOnClickListener { dismissNativeSplash(true) }
        }

        val content = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            clipChildren = false
            clipToPadding = false
        }

        // Icon + 2 fluid ripple rings container (full 180dp square so 1.92x rings never clip)
        val iconFrame = FrameLayout(this).apply {
            clipChildren = false
            clipToPadding = false
        }

        fun makeRing(strokeColor: Int, strokeDp: Int): View {
            return View(this).apply {
                background = GradientDrawable().apply {
                    shape = GradientDrawable.OVAL
                    setColor(Color.TRANSPARENT)
                    setStroke(dp(strokeDp), strokeColor)
                }
                alpha = 0f
                scaleX = 0.90f
                scaleY = 0.90f
            }
        }

        val ring1 = makeRing(Color.parseColor("#733B82F6"), 2)
        val ring2 = makeRing(Color.parseColor("#6B10B981"), 2)
        val logoSize = dp(84)
        val frameSize = dp(180)

        // Start logo already visible (alpha=1) so there is NEVER a blank-screen flash
        val logoView = ImageView(this).apply {
            setImageResource(R.mipmap.ic_launcher_round)
            scaleType = ImageView.ScaleType.FIT_CENTER
            alpha = 1f
            scaleX = 0.94f
            scaleY = 0.94f
            translationY = 0f
        }

        iconFrame.addView(ring1, FrameLayout.LayoutParams(logoSize, logoSize, Gravity.CENTER))
        iconFrame.addView(ring2, FrameLayout.LayoutParams(logoSize, logoSize, Gravity.CENTER))
        iconFrame.addView(logoView, FrameLayout.LayoutParams(logoSize, logoSize, Gravity.CENTER))

        val wordCol = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            alpha = 0f
            translationY = dp(8).toFloat()
        }

        val brandView = TextView(this).apply {
            text = getString(R.string.app_name)
            setTextColor(titleColor)
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 26f)
            typeface = Typeface.create(Typeface.SERIF, Typeface.BOLD)
            gravity = Gravity.CENTER
        }
        val tagView = TextView(this).apply {
            text = taglineText
            setTextColor(subColor)
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 13.5f)
            typeface = Typeface.create("sans-serif", Typeface.NORMAL)
            gravity = Gravity.CENTER
        }

        wordCol.addView(brandView)
        wordCol.addView(
            tagView,
            LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
            ).apply { topMargin = dp(4) }
        )

        content.addView(iconFrame, LinearLayout.LayoutParams(frameSize, frameSize))
        content.addView(
            wordCol,
            LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT,
                ViewGroup.LayoutParams.WRAP_CONTENT
            ).apply { topMargin = dp(-24) }
        )

        splash.addView(
            content,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.WRAP_CONTENT,
                ViewGroup.LayoutParams.WRAP_CONTENT,
                Gravity.CENTER
            )
        )

        rootContainer.addView(
            splash,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        )
        nativeSplashView = splash
        nativeSplashContent = content

        // Start animations AFTER first layout pass so pivotX/pivotY are dead-center (width/2, height/2)
        splash.post {
            splashShownAtMs = SystemClock.elapsedRealtime()
            val smoothOut = PathInterpolator(0.22f, 1f, 0.36f, 1f)
            val rippleOut = PathInterpolator(0.16f, 1f, 0.30f, 1f)

            logoView.pivotX = logoView.width / 2f
            logoView.pivotY = logoView.height / 2f
            ring1.pivotX = ring1.width / 2f
            ring1.pivotY = ring1.height / 2f
            ring2.pivotX = ring2.width / 2f
            ring2.pivotY = ring2.height / 2f

            // 1. Gentle GPU-layered logo breathe-in (already visible from frame 0)
            logoView.animate()
                .withLayer()
                .scaleX(1f)
                .scaleY(1f)
                .setDuration(480L)
                .setInterpolator(smoothOut)
                .start()

            // 2. Two fluid centered GPU-layered halo ripples
            fun startRipple(v: View, delayMs: Long) {
                v.setLayerType(View.LAYER_TYPE_HARDWARE, null)
                val sx = ObjectAnimator.ofFloat(v, View.SCALE_X, 0.90f, 1.88f)
                val sy = ObjectAnimator.ofFloat(v, View.SCALE_Y, 0.90f, 1.88f)
                val al = ObjectAnimator.ofFloat(v, View.ALPHA, 0.56f, 0f)
                AnimatorSet().apply {
                    playTogether(sx, sy, al)
                    duration = 1400L
                    startDelay = delayMs
                    interpolator = rippleOut
                    addListener(object : AnimatorListenerAdapter() {
                        override fun onAnimationEnd(animation: Animator) {
                            v.setLayerType(View.LAYER_TYPE_NONE, null)
                        }
                    })
                    start()
                }
            }
            startRipple(ring1, 100L)
            startRipple(ring2, 380L)

            // 3. Brand + tagline soft GPU-layered rise
            wordCol.animate()
                .withLayer()
                .alpha(1f)
                .translationY(0f)
                .setStartDelay(180L)
                .setDuration(540L)
                .setInterpolator(smoothOut)
                .start()
        }

        // Safety fallback
        rootContainer.postDelayed({ dismissNativeSplash(false) }, 3400L)
    }

    fun dismissNativeSplash(immediate: Boolean = false) {
        if (nativeSplashDismissed) return
        val splash = nativeSplashView ?: return
        nativeSplashDismissed = true

        val elapsed = SystemClock.elapsedRealtime() - splashShownAtMs
        val minDisplayMs = if (immediate) 0L else 1750L
        val waitMs = (minDisplayMs - elapsed).coerceAtLeast(0L)

        splash.postDelayed({
            val exitCurve = PathInterpolator(0.22f, 1f, 0.36f, 1f)
            nativeSplashContent?.animate()
                ?.withLayer()
                ?.scaleX(1.04f)
                ?.scaleY(1.04f)
                ?.setDuration(420L)
                ?.setInterpolator(exitCurve)
                ?.start()
            splash.animate()
                .withLayer()
                .alpha(0f)
                .setDuration(420L)
                .setInterpolator(exitCurve)
                .withEndAction {
                    try {
                        rootContainer.removeView(splash)
                    } catch (_: Exception) {}
                    if (nativeSplashView === splash) {
                        nativeSplashView = null
                        nativeSplashContent = null
                    }
                }
                .start()
        }, waitMs)
    }

    fun requestPostNotificationsPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val granted = ContextCompat.checkSelfPermission(
                this,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (granted) {
                NotificationHelper.ensureChannels(this)
                dispatchPostNotifResultToJs(true)
            } else {
                notifPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
            }
        } else {
            NotificationHelper.ensureChannels(this)
            dispatchPostNotifResultToJs(true)
        }
    }

    private fun dispatchPostNotifResultToJs(granted: Boolean) {
        val flag = if (granted) "true" else "false"
        runOnUiThread {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "if (window.__compiOnPostNotifResult) { window.__compiOnPostNotifResult($flag); }",
                    null
                )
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
    fun applySystemBarsTheme(isLight: Boolean, persist: Boolean = false) {
        if (persist) {
            try {
                getSharedPreferences("compi_prefs", Context.MODE_PRIVATE)
                    .edit()
                    .putBoolean("theme_is_light", isLight)
                    .apply()
            } catch (_: Exception) {}
        }
        if (lastAppliedLightTheme == isLight) return
        lastAppliedLightTheme = isLight

        val bgColor = if (isLight) Color.parseColor("#F5F7FB") else Color.parseColor("#090A0F")
        if (::rootContainer.isInitialized) {
            rootContainer.setBackgroundColor(bgColor)
        }
        if (::webContainer.isInitialized) {
            webContainer.setBackgroundColor(bgColor)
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

    fun startVoiceCapture(langTag: String) {
        pendingVoiceLangTag = langTag.ifBlank { "es" }
        val granted = ContextCompat.checkSelfPermission(
            this,
            Manifest.permission.RECORD_AUDIO
        ) == PackageManager.PERMISSION_GRANTED
        if (granted) {
            beginInlineSpeechRecognition(pendingVoiceLangTag)
        } else {
            audioPermissionLauncher.launch(Manifest.permission.RECORD_AUDIO)
        }
    }

    private fun beginInlineSpeechRecognition(langTag: String) {
        try {
            if (!SpeechRecognizer.isRecognitionAvailable(this)) {
                dispatchVoiceStateToJs("idle")
                dispatchVoiceErrorToJs("UNAVAILABLE")
                return
            }
            stopVoiceCapture(silent = true)
            val localeTag = when (langTag.lowercase()) {
                "en" -> "en-US"
                "pt" -> "pt-BR"
                "ja" -> "ja-JP"
                else -> "es-CO"
            }
            val recognizer = SpeechRecognizer.createSpeechRecognizer(this)
            inlineSpeechRecognizer = recognizer
            recognizer.setRecognitionListener(object : RecognitionListener {
                override fun onReadyForSpeech(params: Bundle?) {
                    dispatchVoiceStateToJs("listening")
                }

                override fun onBeginningOfSpeech() {}
                override fun onRmsChanged(rmsdB: Float) {}
                override fun onBufferReceived(buffer: ByteArray?) {}
                override fun onEndOfSpeech() {
                    dispatchVoiceStateToJs("processing")
                }

                override fun onError(error: Int) {
                    dispatchVoiceStateToJs("idle")
                    if (error != SpeechRecognizer.ERROR_CLIENT) {
                        val code = if (error == SpeechRecognizer.ERROR_NO_MATCH || error == SpeechRecognizer.ERROR_SPEECH_TIMEOUT) {
                            "EMPTY"
                        } else {
                            "ERROR"
                        }
                        dispatchVoiceErrorToJs(code)
                    }
                    stopVoiceCapture(silent = true)
                }

                override fun onResults(results: Bundle?) {
                    dispatchVoiceStateToJs("idle")
                    val matches = results?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
                    val transcript = matches?.firstOrNull()?.trim().orEmpty()
                    stopVoiceCapture(silent = true)
                    if (transcript.isNotBlank()) {
                        dispatchVoiceResultToJs(transcript)
                    } else {
                        dispatchVoiceErrorToJs("EMPTY")
                    }
                }

                override fun onPartialResults(partialResults: Bundle?) {
                    val partial = partialResults
                        ?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
                        ?.firstOrNull()
                        ?.trim()
                        .orEmpty()
                    if (partial.isNotBlank()) {
                        dispatchVoicePartialToJs(partial)
                    }
                }

                override fun onEvent(eventType: Int, params: Bundle?) {}
            })

            val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
                putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                putExtra(RecognizerIntent.EXTRA_LANGUAGE, localeTag)
                putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
                putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1)
            }
            dispatchVoiceStateToJs("listening")
            recognizer.startListening(intent)
        } catch (_: Exception) {
            dispatchVoiceStateToJs("idle")
            dispatchVoiceErrorToJs("UNAVAILABLE")
        }
    }

    fun stopVoiceCapture(silent: Boolean = false) {
        try {
            inlineSpeechRecognizer?.stopListening()
            inlineSpeechRecognizer?.destroy()
        } catch (_: Exception) {}
        inlineSpeechRecognizer = null
        if (!silent) {
            dispatchVoiceStateToJs("idle")
        }
    }

    fun startReceiptCapture(source: String) {
        if (source == "gallery") {
            try {
                pickReceiptImageLauncher.launch("image/*")
            } catch (_: Exception) {
                dispatchReceiptOcrErrorToJs("UNAVAILABLE")
            }
            return
        }
        val granted = ContextCompat.checkSelfPermission(
            this,
            Manifest.permission.CAMERA
        ) == PackageManager.PERMISSION_GRANTED
        if (granted) {
            launchCameraReceiptIntent()
        } else {
            cameraPermissionLauncher.launch(Manifest.permission.CAMERA)
        }
    }

    private fun launchCameraReceiptIntent() {
        try {
            val dir = File(cacheDir, "receipts").apply { mkdirs() }
            val tempFile = File(dir, "receipt_${System.currentTimeMillis()}.jpg")
            val uri = FileProvider.getUriForFile(this, "${packageName}.fileprovider", tempFile)
            pendingReceiptFile = tempFile
            pendingReceiptUri = uri
            takeReceiptPhotoLauncher.launch(uri)
        } catch (_: Exception) {
            pendingReceiptFile = null
            pendingReceiptUri = null
            dispatchReceiptOcrErrorToJs("CAMERA_ERROR")
        }
    }

    private fun runReceiptOcrOnUri(uri: Uri, tempFileToDelete: File?) {
        try {
            val image = InputImage.fromFilePath(this, uri)
            val recognizer = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS)
            recognizer.process(image)
                .addOnSuccessListener { visionText ->
                    val raw = visionText.text?.trim().orEmpty()
                    try { tempFileToDelete?.delete() } catch (_: Exception) {}
                    try { recognizer.close() } catch (_: Exception) {}
                    if (raw.isNotBlank()) {
                        dispatchReceiptOcrResultToJs(raw)
                    } else {
                        dispatchReceiptOcrErrorToJs("NO_TEXT")
                    }
                }
                .addOnFailureListener {
                    try { tempFileToDelete?.delete() } catch (_: Exception) {}
                    try { recognizer.close() } catch (_: Exception) {}
                    dispatchReceiptOcrErrorToJs("OCR_FAILED")
                }
        } catch (_: Exception) {
            try { tempFileToDelete?.delete() } catch (_: Exception) {}
            dispatchReceiptOcrErrorToJs("OCR_FAILED")
        }
    }

    private fun dispatchVoiceStateToJs(stateStr: String) {
        val quoted = JSONObject.quote(stateStr)
        runOnUiThread {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "window.__compiOnVoiceState && window.__compiOnVoiceState($quoted);",
                    null
                )
            }
        }
    }

    private fun dispatchVoicePartialToJs(partial: String) {
        val quoted = JSONObject.quote(partial)
        runOnUiThread {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "window.__compiOnVoicePartial && window.__compiOnVoicePartial($quoted);",
                    null
                )
            }
        }
    }

    private fun dispatchVoiceResultToJs(transcript: String) {
        val quoted = JSONObject.quote(transcript)
        runOnUiThread {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "window.__compiOnVoiceResult && window.__compiOnVoiceResult($quoted);",
                    null
                )
            }
        }
    }

    private fun dispatchVoiceErrorToJs(code: String) {
        val quoted = JSONObject.quote(code)
        runOnUiThread {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "window.__compiOnVoiceError && window.__compiOnVoiceError($quoted);",
                    null
                )
            }
        }
    }

    private fun dispatchReceiptOcrResultToJs(rawText: String) {
        val quoted = JSONObject.quote(rawText)
        runOnUiThread {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "window.__compiOnReceiptOcrResult && window.__compiOnReceiptOcrResult($quoted);",
                    null
                )
            }
        }
    }

    private fun dispatchReceiptOcrErrorToJs(code: String) {
        val quoted = JSONObject.quote(code)
        runOnUiThread {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "window.__compiOnReceiptOcrError && window.__compiOnReceiptOcrError($quoted);",
                    null
                )
            }
        }
    }

    fun isNotificationListenerEnabled(): Boolean {
        return try {
            val enabled = Settings.Secure.getString(contentResolver, "enabled_notification_listeners") ?: ""
            enabled.contains(packageName)
        } catch (_: Exception) {
            false
        }
    }

    fun openNotificationListenerSettings() {
        try {
            val intent = Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS).apply {
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            startActivity(intent)
        } catch (_: Exception) {}
    }

    private fun notifyBankPushQueueUpdated() {
        runOnUiThread {
            if (isWebPageReady && ::webView.isInitialized) {
                webView.evaluateJavascript(
                    "window.__compiOnBankPushQueue && window.__compiOnBankPushQueue();",
                    null
                )
            }
        }
    }

    private fun notifyWidgetQueueUpdated() {
        runOnUiThread {
            if (isWebPageReady && ::webView.isInitialized) {
                webView.evaluateJavascript(
                    "window.__compiOnWidgetQueue && window.__compiOnWidgetQueue();",
                    null
                )
            }
        }
    }

    override fun onDestroy() {
        stopVoiceCapture(silent = true)
        CompiNotificationListener.onNewBankPushCaptured = null
        QuickCaptureActivity.onQuickExpenseSaved = null
        activePrintWebView?.destroy()
        activePrintWebView = null
        webView.destroy()
        super.onDestroy()
    }
}
