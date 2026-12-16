package com.compi.app

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Bundle
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.view.View
import android.view.inputmethod.EditorInfo
import android.widget.EditText
import android.widget.TextView
import android.widget.Toast
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import java.io.File
import java.util.Locale
import kotlin.math.roundToLong

/**
 * Translucent floating quick-capture card triggered directly from the Home Screen Widget.
 * Lets the user log an expense by typing, live inline voice (no Google Voice popup),
 * direct camera photo, or direct gallery image without launching the main Compi! app.
 */
class QuickCaptureActivity : AppCompatActivity() {

    private lateinit var titleInput: EditText
    private lateinit var amountInput: EditText
    private lateinit var statusPill: TextView
    private lateinit var headerTitle: TextView
    private lateinit var saveBtn: TextView
    private lateinit var voiceBtn: TextView
    private lateinit var cameraBtn: TextView
    private lateinit var galleryBtn: TextView

    private var speechRecognizer: SpeechRecognizer? = null
    private var isListening: Boolean = false
    private var lastRawCapture: String = ""
    private var lastCaptureSource: String = "widget"
    private var pendingPhotoFile: File? = null
    private var pendingPhotoUri: Uri? = null
    private var langCode: String = "es"

    private val audioPermLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        if (granted) startInlineVoice() else showStatus(str("voice_denied"))
    }

    private val cameraPermLauncher = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        if (granted) launchDirectCamera() else showStatus(str("camera_denied"))
    }

    private val takePhotoLauncher = registerForActivityResult(
        ActivityResultContracts.TakePicture()
    ) { success ->
        val uri = pendingPhotoUri
        val file = pendingPhotoFile
        pendingPhotoUri = null
        pendingPhotoFile = null
        if (success && uri != null) {
            runReceiptOcr(uri, file)
        } else {
            try { file?.delete() } catch (_: Exception) {}
            hideStatus()
        }
    }

    private val pickGalleryLauncher = registerForActivityResult(
        ActivityResultContracts.GetContent()
    ) { uri ->
        if (uri != null) {
            runReceiptOcr(uri, null)
        } else {
            hideStatus()
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_quick_capture)

        langCode = CompiWidgetProvider.getSavedLanguage(this)

        titleInput = findViewById(R.id.quick_title_input)
        amountInput = findViewById(R.id.quick_amount_input)
        statusPill = findViewById(R.id.quick_status_pill)
        headerTitle = findViewById(R.id.quick_header_title)
        saveBtn = findViewById(R.id.quick_save_btn)
        voiceBtn = findViewById(R.id.quick_mode_voice)
        cameraBtn = findViewById(R.id.quick_mode_camera)
        galleryBtn = findViewById(R.id.quick_mode_gallery)

        applyLocalizedLabels()

        findViewById<View>(R.id.quick_backdrop).setOnClickListener { finish() }
        findViewById<View>(R.id.quick_card).setOnClickListener { /* keep open */ }
        findViewById<View>(R.id.quick_close_btn).setOnClickListener { finish() }

        voiceBtn.setOnClickListener {
            if (isListening) stopInlineVoice() else requestAndStartVoice()
        }
        cameraBtn.setOnClickListener { requestAndLaunchCamera() }
        galleryBtn.setOnClickListener { launchDirectGallery() }
        saveBtn.setOnClickListener { handleSave() }

        amountInput.setOnEditorActionListener { _, actionId, _ ->
            if (actionId == EditorInfo.IME_ACTION_DONE) {
                handleSave()
                true
            } else {
                false
            }
        }

        handleIncomingAction(intent?.getStringExtra(CompiWidgetProvider.EXTRA_WIDGET_ACTION))
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleIncomingAction(intent.getStringExtra(CompiWidgetProvider.EXTRA_WIDGET_ACTION))
    }

    private fun handleIncomingAction(action: String?) {
        when (action) {
            CompiWidgetProvider.ACTION_VOICE -> requestAndStartVoice()
            CompiWidgetProvider.ACTION_PHOTO -> requestAndLaunchCamera()
            else -> {
                titleInput.requestFocus()
            }
        }
    }

    private fun applyLocalizedLabels() {
        headerTitle.text = str("header")
        titleInput.hint = str("title_hint")
        amountInput.hint = str("amount_hint")
        saveBtn.text = str("save_btn")
        voiceBtn.text = str("voice_btn")
        cameraBtn.text = str("camera_btn")
        galleryBtn.text = str("gallery_btn")
    }

    private fun str(key: String): String {
        return when (langCode) {
            "en" -> when (key) {
                "header" -> "Compi! · Quick expense"
                "title_hint" -> "Concept (e.g. Coffee, Lunch...)"
                "amount_hint" -> "Amount (e.g. 12000)"
                "save_btn" -> "Save expense"
                "voice_btn" -> "🎙 Voice"
                "camera_btn" -> "📷 Camera"
                "gallery_btn" -> "🖼 Gallery"
                "listening" -> "🎙 Listening… speak your expense"
                "scanning" -> "📷 Reading receipt…"
                "saved_toast" -> "✓ Saved to Compi!"
                "need_amount" -> "Enter an amount to save"
                "voice_denied" -> "Microphone permission needed"
                "camera_denied" -> "Camera permission needed"
                "no_text" -> "Could not read receipt text"
                else -> ""
            }
            "pt" -> when (key) {
                "header" -> "Compi! · Gasto rápido"
                "title_hint" -> "Descrição (ex. Café, Almoço...)"
                "amount_hint" -> "Valor (ex. 12000)"
                "save_btn" -> "Salvar gasto"
                "voice_btn" -> "🎙 Voz"
                "camera_btn" -> "📷 Câmera"
                "gallery_btn" -> "🖼 Galeria"
                "listening" -> "🎙 Ouvindo… diga seu gasto"
                "scanning" -> "📷 Lendo recibo…"
                "saved_toast" -> "✓ Salvo no Compi!"
                "need_amount" -> "Digite um valor para salvar"
                "voice_denied" -> "Permissão de microfone necessária"
                "camera_denied" -> "Permissão de câmera necessária"
                "no_text" -> "Não foi possível ler o recibo"
                else -> ""
            }
            "ja" -> when (key) {
                "header" -> "Compi! · クイック支出"
                "title_hint" -> "内容（例: コーヒー、ランチ…）"
                "amount_hint" -> "金額（例: 800）"
                "save_btn" -> "支出を保存"
                "voice_btn" -> "🎙 音声"
                "camera_btn" -> "📷 カメラ"
                "gallery_btn" -> "🖼 ギャラリー"
                "listening" -> "🎙 聞いています…"
                "scanning" -> "📷 レシートを読み取り中…"
                "saved_toast" -> "✓ Compi!に保存しました"
                "need_amount" -> "金額を入力してください"
                "voice_denied" -> "マイクの許可が必要です"
                "camera_denied" -> "カメラの許可が必要です"
                "no_text" -> "レシートを読み取れませんでした"
                else -> ""
            }
            else -> when (key) {
                "header" -> "Compi! · Gasto rápido"
                "title_hint" -> "Concepto (ej. Café, Almuerzo, D1...)"
                "amount_hint" -> "Monto (ej. 12000)"
                "save_btn" -> "Guardar gasto"
                "voice_btn" -> "🎙 Voz"
                "camera_btn" -> "📷 Cámara"
                "gallery_btn" -> "🖼 Galería"
                "listening" -> "🎙 Escuchando… di tu gasto"
                "scanning" -> "📷 Leyendo recibo…"
                "saved_toast" -> "✓ Guardado en Compi!"
                "need_amount" -> "Escribe un monto para guardar"
                "voice_denied" -> "Necesitamos permiso de micrófono"
                "camera_denied" -> "Necesitamos permiso de cámara"
                "no_text" -> "No pudimos leer texto en el recibo"
                else -> ""
            }
        }
    }

    private fun showStatus(msg: String) {
        statusPill.text = msg
        statusPill.visibility = View.VISIBLE
    }

    private fun hideStatus() {
        statusPill.visibility = View.GONE
    }

    private fun requestAndStartVoice() {
        val granted = ContextCompat.checkSelfPermission(
            this,
            Manifest.permission.RECORD_AUDIO
        ) == PackageManager.PERMISSION_GRANTED
        if (granted) startInlineVoice() else audioPermLauncher.launch(Manifest.permission.RECORD_AUDIO)
    }

    private fun startInlineVoice() {
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            showStatus(str("voice_denied"))
            return
        }
        stopInlineVoice()
        val recognizer = SpeechRecognizer.createSpeechRecognizer(this)
        speechRecognizer = recognizer
        val localeTag = when (langCode) {
            "en" -> "en-US"
            "pt" -> "pt-BR"
            "ja" -> "ja-JP"
            else -> "es-CO"
        }
        recognizer.setRecognitionListener(object : RecognitionListener {
            override fun onReadyForSpeech(params: Bundle?) {
                isListening = true
                showStatus(str("listening"))
            }

            override fun onBeginningOfSpeech() {}
            override fun onRmsChanged(rmsdB: Float) {}
            override fun onBufferReceived(buffer: ByteArray?) {}
            override fun onEndOfSpeech() {
                isListening = false
            }

            override fun onError(error: Int) {
                isListening = false
                hideStatus()
            }

            override fun onResults(results: Bundle?) {
                isListening = false
                val matches = results?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
                val transcript = matches?.firstOrNull()?.trim().orEmpty()
                if (transcript.isNotBlank()) {
                    lastRawCapture = transcript
                    lastCaptureSource = "widget_voice"
                    applyParsedText(transcript)
                    showStatus("🎙 \"$transcript\"")
                } else {
                    hideStatus()
                }
            }

            override fun onPartialResults(partialResults: Bundle?) {
                val partial = partialResults
                    ?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
                    ?.firstOrNull()
                    ?.trim()
                    .orEmpty()
                if (partial.isNotBlank()) {
                    showStatus("🎙 $partial…")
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
        isListening = true
        showStatus(str("listening"))
        recognizer.startListening(intent)
    }

    private fun stopInlineVoice() {
        isListening = false
        try {
            speechRecognizer?.stopListening()
            speechRecognizer?.destroy()
        } catch (_: Exception) {}
        speechRecognizer = null
    }

    private fun requestAndLaunchCamera() {
        stopInlineVoice()
        val granted = ContextCompat.checkSelfPermission(
            this,
            Manifest.permission.CAMERA
        ) == PackageManager.PERMISSION_GRANTED
        if (granted) launchDirectCamera() else cameraPermLauncher.launch(Manifest.permission.CAMERA)
    }

    private fun launchDirectCamera() {
        try {
            val dir = File(cacheDir, "receipts").apply { mkdirs() }
            val tempFile = File(dir, "wreceipt_${System.currentTimeMillis()}.jpg")
            val uri = FileProvider.getUriForFile(this, "${packageName}.fileprovider", tempFile)
            pendingPhotoFile = tempFile
            pendingPhotoUri = uri
            showStatus(str("scanning"))
            takePhotoLauncher.launch(uri)
        } catch (_: Exception) {
            pendingPhotoFile = null
            pendingPhotoUri = null
            hideStatus()
        }
    }

    private fun launchDirectGallery() {
        stopInlineVoice()
        try {
            showStatus(str("scanning"))
            pickGalleryLauncher.launch("image/*")
        } catch (_: Exception) {
            hideStatus()
        }
    }

    private fun runReceiptOcr(uri: Uri, tempFile: File?) {
        try {
            showStatus(str("scanning"))
            val image = InputImage.fromFilePath(this, uri)
            val recognizer = TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS)
            recognizer.process(image)
                .addOnSuccessListener { visionText ->
                    val raw = visionText.text?.trim().orEmpty()
                    try { tempFile?.delete() } catch (_: Exception) {}
                    try { recognizer.close() } catch (_: Exception) {}
                    if (raw.isNotBlank()) {
                        lastRawCapture = raw
                        lastCaptureSource = "widget_photo"
                        applyParsedReceipt(raw)
                        showStatus("✓ ${titleInput.text}")
                    } else {
                        showStatus(str("no_text"))
                    }
                }
                .addOnFailureListener {
                    try { tempFile?.delete() } catch (_: Exception) {}
                    try { recognizer.close() } catch (_: Exception) {}
                    showStatus(str("no_text"))
                }
        } catch (_: Exception) {
            try { tempFile?.delete() } catch (_: Exception) {}
            showStatus(str("no_text"))
        }
    }

    private fun applyParsedText(raw: String) {
        val parsed = extractTitleAndAmount(raw)
        if (parsed.first.isNotBlank()) titleInput.setText(parsed.first)
        if (parsed.second > 0) amountInput.setText(parsed.second.roundToLong().toString())
    }

    private fun applyParsedReceipt(raw: String) {
        val lines = raw.lines().map { it.trim() }.filter { it.length >= 2 }
        var merchant = ""
        for (line in lines.take(6)) {
            if (line.any { it.isLetter() } && !line.matches(Regex("^(NIT|RUT|FACTURA|RECIBO|FECHA|TEL|CAJA).*", RegexOption.IGNORE_CASE))) {
                merchant = line.take(32)
                break
            }
        }
        var total = 0.0
        val totalLineRegex = Regex("(TOTAL|VALOR A PAGAR|A PAGAR|NETO|VENTA)[^\\d]{0,18}([\\d.,]+)", RegexOption.IGNORE_CASE)
        val totalMatch = totalLineRegex.find(raw)
        if (totalMatch != null) {
            total = parseNumericToken(totalMatch.groupValues[2])
        }
        if (total <= 0.0) {
            val allNums = Regex("\\$?\\s*(\\d{1,3}(?:[.,]\\d{3})+|\\d{4,7})").findAll(raw)
                .map { parseNumericToken(it.groupValues[1]) }
                .filter { it in 500.0..50_000_000.0 }
                .toList()
            if (allNums.isNotEmpty()) total = allNums.max()
        }
        if (merchant.isNotBlank()) {
            val clean = if (merchant == merchant.uppercase(Locale.getDefault())) {
                merchant.lowercase(Locale.getDefault()).replaceFirstChar { it.titlecase(Locale.getDefault()) }
            } else merchant
            titleInput.setText(clean)
        }
        if (total > 0) {
            amountInput.setText(total.roundToLong().toString())
        }
    }

    private fun extractTitleAndAmount(text: String): Pair<String, Double> {
        var amount = 0.0
        var cleaned = text.trim()

        val kRegex = Regex("(\\d+(?:[.,]\\d+)?)\\s*(k|mil|lucas?|m|millon(?:es)?|palos?)\\b", RegexOption.IGNORE_CASE)
        val kMatch = kRegex.find(cleaned)
        if (kMatch != null) {
            val base = kMatch.groupValues[1].replace(",", ".").toDoubleOrNull() ?: 0.0
            val u = kMatch.groupValues[2].lowercase(Locale.ROOT)
            val mult = if (u.startsWith("m") && u != "mil" || u.startsWith("palo")) 1_000_000.0 else 1_000.0
            amount = base * mult
            cleaned = cleaned.removeRange(kMatch.range)
        } else {
            val numRegex = Regex("\\$?\\s*(\\d{1,3}(?:['’.,]\\d{3})+(?:[.,]\\d{1,2})?|\\d+(?:[.,]\\d{1,2})?)")
            val numMatch = numRegex.find(cleaned)
            if (numMatch != null) {
                amount = parseNumericToken(numMatch.groupValues[1])
                cleaned = cleaned.removeRange(numMatch.range)
            }
        }

        val concept = cleaned
            .replace(Regex("\\b(gaste|gasté|pague|pagué|compre|compré|en|de|por|pesos|cop|usd|un|una)\\b", RegexOption.IGNORE_CASE), " ")
            .replace(Regex("[^\\p{L}\\p{N}\\s]"), " ")
            .replace(Regex("\\s+"), " ")
            .trim()
            .replaceFirstChar { if (it.isLowerCase()) it.titlecase(Locale.getDefault()) else it.toString() }

        return Pair(concept.ifBlank { "Gasto" }, amount)
    }

    private fun parseNumericAtom(raw: String): Double {
        val normStr = raw.trim()
            .replace("’", "'")
            .replace("‘", "'")
            .lowercase(Locale.ROOT)
            .replace(Regex("^(\\$|cop|usd|eur|brl|r\\$)\\s*"), "")
            .replace(Regex("\\s*(pesos?|cop|usd|dolares?|\\$)$"), "")
            .trim()
        if (normStr.isBlank()) return 0.0
        if (Regex("^(medio|meio)\\s+(mill[oó]n|palo)$").matches(normStr)) return 500_000.0
        if (Regex("^(un\\s+)?mill[oó]n\\s+y\\s+medio$").matches(normStr)) return 1_500_000.0

        val suff = Regex("^(\\d{1,3}(?:['.,\\s]\\d{3})+(?:[.,]\\d{1,2})?|\\d+(?:[.,]\\d+)?)\\s*(k|mil|lucas?|m|mill[oó]n(?:es)?|palos?)?$").find(normStr)
        if (suff != null) {
            var numStr = suff.groupValues[1].replace("'", ".").replace(" ", "")
            val unit = suff.groupValues[2]
            val dots = numStr.count { it == '.' }
            val commas = numStr.count { it == ',' }
            numStr = when {
                dots > 0 && commas > 0 -> if (numStr.lastIndexOf(',') > numStr.lastIndexOf('.')) numStr.replace(".", "").replace(",", ".") else numStr.replace(",", "")
                dots > 1 -> numStr.replace(".", "")
                commas > 1 -> numStr.replace(",", "")
                dots == 1 && unit.isBlank() && numStr.substringAfter('.').length == 3 -> numStr.replace(".", "")
                commas == 1 && unit.isBlank() && numStr.substringAfter(',').length == 3 -> numStr.replace(",", "")
                else -> numStr.replace(",", ".")
            }
            val base = numStr.toDoubleOrNull() ?: return 0.0
            val mult = when {
                unit.isBlank() -> 1.0
                unit == "k" || unit == "mil" || unit.startsWith("luca") -> 1_000.0
                else -> 1_000_000.0
            }
            return base * mult
        }
        return 0.0
    }

    private fun parseNumericToken(token: String): Double {
        val expr = token.trim().replace("×", "*").replace("÷", "/")
        if (expr.isBlank()) return 0.0
        // Safe binary arithmetic support (e.g. "15k + 8k", "80.000 / 2")
        val opMatch = Regex("^(.+?)\\s*([+\\-*/])\\s*(.+)$").find(expr)
        if (opMatch != null) {
            val a = parseNumericAtom(opMatch.groupValues[1])
            val b = parseNumericAtom(opMatch.groupValues[3])
            if (a > 0.0 && b > 0.0) {
                return when (opMatch.groupValues[2]) {
                    "+" -> a + b
                    "-" -> (a - b).coerceAtLeast(0.0)
                    "*" -> a * b
                    "/" -> a / b
                    else -> 0.0
                }
            }
        }
        return parseNumericAtom(expr)
    }

    private fun handleSave() {
        stopInlineVoice()
        var titleText = titleInput.text.toString().trim()
        val amountRaw = amountInput.text.toString().trim()
        var amount = parseNumericToken(amountRaw)

        // Allow typing shorthand directly in title box (e.g. "Café 8k")
        if (amount <= 0.0 && titleText.isNotBlank()) {
            val parsed = extractTitleAndAmount(titleText)
            if (parsed.second > 0.0) {
                titleText = parsed.first
                amount = parsed.second
            }
        }

        if (amount <= 0.0) {
            showStatus(str("need_amount"))
            amountInput.requestFocus()
            return
        }

        val finalTitle = titleText.ifBlank { "Gasto" }
        CompiWidgetProvider.enqueueQuickExpense(
            context = this,
            title = finalTitle,
            amount = amount,
            rawText = lastRawCapture.ifBlank { "$finalTitle ${amount.roundToLong()}" },
            source = lastCaptureSource
        )
        onQuickExpenseSaved?.invoke()
        Toast.makeText(this, str("saved_toast"), Toast.LENGTH_SHORT).show()
        finish()
    }

    override fun onDestroy() {
        stopInlineVoice()
        super.onDestroy()
    }

    companion object {
        @Volatile
        var onQuickExpenseSaved: (() -> Unit)? = null
    }
}
