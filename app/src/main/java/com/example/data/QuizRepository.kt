package com.example.data

import android.graphics.Bitmap
import com.example.model.ClassLevelOption
import com.example.model.GradeLevel
import com.example.model.Question
import com.example.model.ScanSample
import com.example.model.Subject
import com.example.model.UserBadge
import com.example.network.RetrofitInstance
import com.google.ai.client.generativeai.GenerativeModel
import com.google.ai.client.generativeai.type.content
import com.google.ai.client.generativeai.type.generationConfig
import com.squareup.moshi.Moshi
import com.squareup.moshi.Types
import com.squareup.moshi.kotlin.reflect.KotlinJsonAdapterFactory
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import android.content.Context
import android.net.Uri
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import org.json.JSONArray
import org.json.JSONObject
import java.util.concurrent.TimeUnit

object QuizRepository {

  private val fallbackBadges = listOf(
    UserBadge(
      id = "badge_1",
      name = "Pendatang Baru",
      description = "Selesaikan 1 Kuis Pertama",
      emoji = "🌱",
      unlocked = true,
      conditionType = "QUIZ_COUNT",
      conditionValue = 1
    ),
    UserBadge(
      id = "badge_2",
      name = "Si Rajin",
      description = "Selesaikan 10 Kuis",
      emoji = "🔥",
      unlocked = true,
      conditionType = "QUIZ_COUNT",
      conditionValue = 10
    ),
    UserBadge(
      id = "badge_3",
      name = "Master Matematika",
      description = "Dapatkan Nilai 100 di Matematika",
      emoji = "🧮",
      unlocked = false,
      conditionType = "SCORE",
      conditionValue = 100
    ),
    UserBadge(
      id = "badge_4",
      name = "Ilmuwan Cilik",
      description = "Selesaikan 5 Kuis IPA",
      emoji = "🔬",
      unlocked = false,
      conditionType = "SUBJECT_COUNT",
      conditionValue = 5
    ),
    UserBadge(
      id = "badge_5",
      name = "Si Paling Global",
      description = "Dapatkan Nilai 100 di Bahasa Inggris",
      emoji = "🌍",
      unlocked = false,
      conditionType = "SCORE",
      conditionValue = 100
    )
  )

  suspend fun getBadges(): List<UserBadge> {
    return try {
      val remote = RetrofitInstance.api.getBadges()
      if (remote.isNotEmpty()) remote else fallbackBadges
    } catch (e: Exception) {
      fallbackBadges
    }
  }

  suspend fun login(request: com.example.model.LoginRequest): com.example.model.AuthResponse {
    return try {
      RetrofitInstance.api.login(request)
    } catch (e: retrofit2.HttpException) {
      val errorMsg = if (e.code() == 401) "Username atau Password yang kamu masukkan salah! 😢" else e.localizedMessage
      com.example.model.AuthResponse(success = false, message = errorMsg ?: "Gagal terhubung ke server")
    } catch (e: Exception) {
      com.example.model.AuthResponse(success = false, message = e.localizedMessage ?: "Gagal terhubung ke server")
    }
  }

  suspend fun register(request: com.example.model.RegisterRequest): com.example.model.AuthResponse {
    return try {
      RetrofitInstance.api.register(request)
    } catch (e: retrofit2.HttpException) {
      val errorMsg = try {
        val errorJson = e.response()?.errorBody()?.string()
        val jsonObj = org.json.JSONObject(errorJson ?: "{}")
        jsonObj.optString("message", null.toString()).takeIf { it != "null" }
      } catch (_: Exception) { null }
      val friendlyMsg = when {
        errorMsg?.contains("sudah digunakan", ignoreCase = true) == true ->
          "Username \"${request.username}\" sudah digunakan. Coba username lain!"
        errorMsg?.contains("wajib", ignoreCase = true) == true ->
          "Username dan Password wajib diisi!"
        e.code() == 400 -> errorMsg ?: "Data tidak valid, periksa kembali isian kamu!"
        else -> errorMsg ?: "Gagal mendaftar (${e.code()})"
      }
      com.example.model.AuthResponse(success = false, message = friendlyMsg)
    } catch (e: Exception) {
      com.example.model.AuthResponse(success = false, message = e.localizedMessage ?: "Gagal terhubung ke server")
    }
  }

  suspend fun updateProgress(username: String, request: com.example.model.UpdateProgressRequest): com.example.model.AuthResponse {
    return try {
      RetrofitInstance.api.updateProgress(username, request)
    } catch (e: Exception) {
      com.example.model.AuthResponse(success = false, message = e.localizedMessage ?: "Gagal menyimpan progres ke server")
    }
  }

  suspend fun getScanPresets(): List<ScanSample> {
    return try {
      RetrofitInstance.api.getScanPresets()
    } catch (e: Exception) {
      emptyList()
    }
  }

  suspend fun getLeaderboard(): List<com.example.model.UserDto> {
    return try {
      RetrofitInstance.api.getLeaderboard()
    } catch (e: Exception) {
      emptyList()
    }
  }

  suspend fun getAllQuestions(): List<Question> {
    return try {
      RetrofitInstance.api.getQuestions()
    } catch (e: Exception) {
      emptyList()
    }
  }

  suspend fun getQuestionsForClass(subject: Subject, gradeLevel: GradeLevel, classLevel: Int): List<Question> {
    return try {
      val questions = RetrofitInstance.api.getQuestions(gradeLevel.name, subject.name)
      val filteredQuestions = questions.filter { it.classLevel == classLevel }
      
      if (filteredQuestions.isNotEmpty()) {
        filteredQuestions
      } else {
        emptyList()
      }
    } catch (e: Exception) {
      android.util.Log.e("QuizRepository", "Error fetching questions: ${e.message}", e)
      emptyList()
    }
  }

  suspend fun getQuestionsForSubject(subject: Subject, gradeLevel: GradeLevel): List<Question> {
    return try {
      RetrofitInstance.api.getQuestions(gradeLevel.name, subject.name)
    } catch (e: Exception) {
      emptyList()
    }
  }

  suspend fun getDailyChallengeQuestions(gradeLevel: GradeLevel): List<Question> {
    return try {
      RetrofitInstance.api.getQuestions(gradeLevel.name, null).shuffled().take(10)
    } catch (e: Exception) {
      emptyList()
    }
  }

  suspend fun generateQuestionsFromScan(preset: ScanSample): List<Question> {
    return try {
      RetrofitInstance.api.getQuestions(preset.gradeLevel.name, preset.subject.name).take(preset.extractedQuestionCount)
    } catch (e: Exception) {
      emptyList()
    }
  }

  fun getClassLevelOptions(gradeLevel: GradeLevel, subject: Subject): List<ClassLevelOption> {
    return when (gradeLevel) {
      GradeLevel.SD -> listOf(
        ClassLevelOption(classLevel = 2, gradeLevel = GradeLevel.SD, label = "Kelas 2", fullTitle = "Kelas 2 SD", description = "Dasar", iconEmoji = "🌱", questionCount = 10),
        ClassLevelOption(classLevel = 3, gradeLevel = GradeLevel.SD, label = "Kelas 3", fullTitle = "Kelas 3 SD", description = "Menengah", iconEmoji = "🌿", questionCount = 10),
        ClassLevelOption(classLevel = 4, gradeLevel = GradeLevel.SD, label = "Kelas 4", fullTitle = "Kelas 4 SD", description = "Lanjut", iconEmoji = "📘", questionCount = 10),
        ClassLevelOption(classLevel = 5, gradeLevel = GradeLevel.SD, label = "Kelas 5", fullTitle = "Kelas 5 SD", description = "Lanjut", iconEmoji = "⭐", questionCount = 10),
        ClassLevelOption(classLevel = 6, gradeLevel = GradeLevel.SD, label = "Kelas 6", fullTitle = "Kelas 6 SD", description = "Mahir", iconEmoji = "🎓", questionCount = 10)
      )
      GradeLevel.SMP -> listOf(
        ClassLevelOption(classLevel = 7, gradeLevel = GradeLevel.SMP, label = "Kelas 7", fullTitle = "Kelas 7 SMP", description = "Dasar SMP", iconEmoji = "📘", questionCount = 10),
        ClassLevelOption(classLevel = 8, gradeLevel = GradeLevel.SMP, label = "Kelas 8", fullTitle = "Kelas 8 SMP", description = "Menengah SMP", iconEmoji = "📙", questionCount = 10),
        ClassLevelOption(classLevel = 9, gradeLevel = GradeLevel.SMP, label = "Kelas 9", fullTitle = "Kelas 9 SMP", description = "Mahir SMP", iconEmoji = "🎓", questionCount = 10)
      )
    }
  }

  private fun scaleDownBitmap(bitmap: Bitmap, maxDimension: Int = 1024): Bitmap {
    val width = bitmap.width
    val height = bitmap.height
    if (width <= maxDimension && height <= maxDimension) return bitmap

    val ratio = width.toFloat() / height.toFloat()
    val newWidth: Int
    val newHeight: Int
    if (ratio > 1) {
      newWidth = maxDimension
      newHeight = (maxDimension / ratio).toInt()
    } else {
      newHeight = maxDimension
      newWidth = (maxDimension * ratio).toInt()
    }
    return Bitmap.createScaledBitmap(bitmap, newWidth, newHeight, true)
  }

  suspend fun generateQuestionsFromImage(bitmap: Bitmap, apiKey: String, questionCount: Int = 5): List<Question> = withContext(Dispatchers.IO) {
    val validKey = if (apiKey.isNotBlank() && apiKey != "dummy_key") apiKey else com.example.BuildConfig.GEMINI_API_KEY
    if (validKey.isBlank() || validKey == "dummy_key") {
      return@withContext emptyList()
    }
    
    try {
      val scaledBitmap = scaleDownBitmap(bitmap, 1024)
      val generativeModel = GenerativeModel(
        modelName = "gemini-3.8-flash",
        apiKey = validKey,
        generationConfig = generationConfig {
          responseMimeType = "application/json"
          temperature = 0.2f
        }
      )
      
      val prompt = """
        Kamu adalah seorang guru ahli. Analisis gambar berikut (bisa berupa soal latihan, buku pelajaran, materi bacaan, atau LKS). 
        Buatkan $questionCount soal pilihan ganda berdasarkan konteks tersebut. Jika gambar berisi soal, variasikan atau jawab soal tersebut menjadi format kuis. Jika berisi materi, buat pertanyaan berdasarkan teks/gambar.
        PENTING: Untuk kolom "subject" HANYA gunakan MATEMATIKA, IPA, PPKN, atau BAHASA_INGGRIS. Untuk "gradeLevel" HANYA gunakan SD atau SMP.
        Kembalikan hasilnya HANYA dalam format array JSON murni tanpa markdown block.
        Format setiap objek JSON harus persis seperti ini:
        {
          "id": "q1",
          "subject": "MATEMATIKA",
          "gradeLevel": "SD",
          "classLevel": 5,
          "topic": "Topik Utama",
          "questionText": "Pertanyaan soal...",
          "options": ["Opsi A", "Opsi B", "Opsi C", "Opsi D"],
          "correctAnswerIndex": 0,
          "explanation": "Penjelasan mengapa jawaban tersebut benar",
          "hint": "Petunjuk singkat untuk menjawab soal"
        }
      """.trimIndent()
      
      val inputContent = content {
        image(scaledBitmap)
        text(prompt)
      }
      
      val response = generativeModel.generateContent(inputContent)
      val jsonText = response.text?.let { Regex("\\[.*\\]", RegexOption.DOT_MATCHES_ALL).find(it)?.value } ?: "[]"
      
      val moshi = Moshi.Builder().add(KotlinJsonAdapterFactory()).build()
      val listType = Types.newParameterizedType(List::class.java, Question::class.java)
      val adapter = moshi.adapter<List<Question>>(listType)
      
      val questions = adapter.fromJson(jsonText) ?: emptyList()
      questions.mapIndexed { index, q ->
        q.copy(id = "ai_scan_img_${System.currentTimeMillis()}_$index")
      }
    } catch (e: Exception) {
      android.util.Log.e("QuizRepository", "AI Error", e)
      val stackString = e.stackTraceToString().take(500)
      listOf(
        Question(
          id = "error",
          subject = Subject.MATEMATIKA,
          gradeLevel = GradeLevel.SD,
          topic = "Error AI",
          questionText = "Error: ${e.javaClass.simpleName} - ${e.message}\nCause: ${e.cause?.javaClass?.simpleName} - ${e.cause?.message}",
          options = listOf("OK", "Tutup", "Abaikan", "Coba Lagi"),
          correctAnswerIndex = 0,
          explanation = "Pesan error: $stackString",
          hint = "Baca pesan error"
        )
      )
    }
  }

  suspend fun generateQuestionsFromPdf(
    uri: Uri,
    context: Context,
    apiKey: String,
    questionCount: Int = 5,
    subject: Subject = Subject.MATEMATIKA,
    gradeLevel: GradeLevel = GradeLevel.SD,
    classLevel: Int = 5
  ): Pair<List<Question>, String> = withContext(Dispatchers.IO) {
    var bytes: ByteArray? = null
    var fileName = "Dokumen PDF"

    try {
      context.contentResolver.query(uri, null, null, null, null)?.use { cursor ->
        val nameIndex = cursor.getColumnIndex(android.provider.OpenableColumns.DISPLAY_NAME)
        if (nameIndex != -1 && cursor.moveToFirst()) {
          fileName = cursor.getString(nameIndex)
        }
      }
      val inputStream = context.contentResolver.openInputStream(uri)
      bytes = inputStream?.readBytes()
      inputStream?.close()
    } catch (e: Exception) {
      android.util.Log.e("QuizRepository", "Error reading PDF file: ${e.message}")
    }

    if (bytes == null || bytes.isEmpty()) {
      return@withContext Pair(emptyList(), "fallback")
    }

    // 1. Ekstrak teks dari PDF secara langsung
    val rawExtractedPdfText = extractTextFromPdf(bytes)
    val topicName = fileName.substringBeforeLast(".").replace("_", " ").replace("-", " ")

    // Bersihkan kata pengantar/halaman hak cipta agar AI fokus ke bab materi inti
    val cleanContentText = filterLearningContent(rawExtractedPdfText)
    
    // Tentukan mata pelajaran yang tepat dari isi teks materi atau nama file agar AI tidak salah subjek (misal: Geografi / Astronomi jadi IPA bukan PKN)
    val lowerMeta = (fileName + " " + cleanContentText.take(1000)).lowercase()
    val resolvedSubject = when {
      lowerMeta.contains("astronomi") || lowerMeta.contains("tata surya") || lowerMeta.contains("planet") ||
      lowerMeta.contains("geografi") || lowerMeta.contains("bumi") || lowerMeta.contains("cuaca") ||
      lowerMeta.contains("biologi") || lowerMeta.contains("hewan") || lowerMeta.contains("tumbuhan") ||
      lowerMeta.contains("fisika") || lowerMeta.contains("kimia") || lowerMeta.contains("sains") ||
      lowerMeta.contains("ipa") -> Subject.IPA
      
      lowerMeta.contains("pancasila") || lowerMeta.contains("kewarganegaraan") || lowerMeta.contains("ppkn") ||
      lowerMeta.contains("pkn") || lowerMeta.contains("uud") || lowerMeta.contains("hak dan kewajiban") -> Subject.PPKN
      
      lowerMeta.contains("matematika") || lowerMeta.contains("pecahan") || lowerMeta.contains("penjumlahan") ||
      lowerMeta.contains("perkalian") || lowerMeta.contains("bangun datar") || lowerMeta.contains("geometri") -> Subject.MATEMATIKA
      
      lowerMeta.contains("english") || lowerMeta.contains("bahasa inggris") || lowerMeta.contains("vocabulary") -> Subject.BAHASA_INGGRIS
      
      else -> subject
    }

    val contextForAi = if (cleanContentText.isNotBlank()) {
      cleanContentText.take(4000)
    } else {
      "Materi pelajaran $topicName untuk ${resolvedSubject.displayName} tingkat ${gradeLevel.name} Kelas $classLevel kurikulum nasional Indonesia."
    }

    // 1. PRIORITAS UTAMA: Gunakan Backend Render (karena memiliki engine pdf-parse resmi untuk membaca teks buku murni)
    try {
      android.util.Log.i("QuizRepository", "Mengirim dokumen ke Backend (pdf-parse engine)...")
      // Batasi payload maksimal 2MB agar upload dari HP super cepat (< 1 detik)
      val uploadBytes = if (bytes.size > 2 * 1024 * 1024) bytes.copyOfRange(0, 2 * 1024 * 1024) else bytes
      val base64Pdf = android.util.Base64.encodeToString(uploadBytes, android.util.Base64.NO_WRAP)
      val request = com.example.model.PdfQuizRequest(
        pdfBase64 = base64Pdf,
        questionCount = questionCount,
        subject = resolvedSubject.name,
        gradeLevel = gradeLevel.name,
        classLevel = classLevel
      )

      val response = RetrofitInstance.api.generateQuizFromPdf(request)
      if (response.success && response.questions.isNotEmpty()) {
        android.util.Log.i("QuizRepository", "Berhasil membuat ${response.questions.size} soal dari backend pdf-parse!")
        return@withContext Pair(response.questions, response.source ?: "groq")
      }
    } catch (e: Exception) {
      android.util.Log.w("QuizRepository", "Backend pdf-parse notice: ${e.message}, beralih ke Groq On-Device...")
    }

    // 2. CADANGAN: Panggil GROQ Cloud API langsung dari HP
    val defaultGroqKey = ""
    val groqKey = try {
      if (com.example.BuildConfig.GROQ_API_KEY.isNotBlank() && com.example.BuildConfig.GROQ_API_KEY.startsWith("gsk_")) {
        com.example.BuildConfig.GROQ_API_KEY
      } else {
        defaultGroqKey
      }
    } catch (_: Exception) {
      defaultGroqKey
    }

    if (groqKey.isNotBlank()) {
      try {
        android.util.Log.i("QuizRepository", "Menghubungi Groq API langsung dari HP...")
        val groqQuestions = generateWithGroqLlama(
          apiKey = groqKey,
          contextText = contextForAi,
          topic = topicName,
          questionCount = questionCount,
          subject = resolvedSubject,
          gradeLevel = gradeLevel,
          classLevel = classLevel
        )
        if (groqQuestions.isNotEmpty()) {
          android.util.Log.i("QuizRepository", "Berhasil mendapatkan ${groqQuestions.size} soal dari Groq Qwen!")
          return@withContext Pair(groqQuestions, "groq")
        }
      } catch (e: Exception) {
        android.util.Log.e("QuizRepository", "Groq API error: ${e.message}", e)
      }
    }

    // 3. CADANGAN: Gemini AI Multimodal jika tersedia
    val validKey = if (apiKey.isNotBlank() && apiKey != "dummy_key") apiKey else com.example.BuildConfig.GEMINI_API_KEY
    if (validKey.isNotBlank() && validKey != "dummy_key" && bytes.size < 4 * 1024 * 1024) {
      try {
        val generativeModel = GenerativeModel(
          modelName = "gemini-2.5-flash-lite",
          apiKey = validKey,
          generationConfig = generationConfig {
            responseMimeType = "application/json"
            temperature = 0.2f
          }
        )

        val prompt = """
          Kamu adalah AI Guru pembuat soal ujian kurikulum nasional.
          Materi: "$topicName" (${resolvedSubject.displayName} ${gradeLevel.name} Kelas $classLevel).
          Buatkan $questionCount butir soal pilihan ganda dari isi dokumen ini.
          Format WAJIB murni array JSON:
          [{"id":"q1","subject":"${resolvedSubject.name}","gradeLevel":"${gradeLevel.name}","classLevel":$classLevel,"topic":"$topicName","questionText":"...","options":["A","B","C","D"],"correctAnswerIndex":0,"explanation":"...","hint":"..."}]
        """.trimIndent()

        val inputContent = content {
          blob("application/pdf", bytes)
          text(prompt)
        }

        val response = generativeModel.generateContent(inputContent)
        val jsonText = response.text?.let { Regex("\\[.*\\]", RegexOption.DOT_MATCHES_ALL).find(it)?.value }
        if (!jsonText.isNullOrBlank()) {
          val moshi = Moshi.Builder().add(KotlinJsonAdapterFactory()).build()
          val listType = Types.newParameterizedType(List::class.java, Question::class.java)
          val adapter = moshi.adapter<List<Question>>(listType)
          val questions = adapter.fromJson(jsonText)
          if (!questions.isNullOrEmpty()) {
            return@withContext Pair(
              questions.mapIndexed { index, q -> q.copy(id = "gemini_pdf_${System.currentTimeMillis()}_$index") },
              "gemini"
            )
          }
        }
      } catch (e: Exception) {
        android.util.Log.e("QuizRepository", "Gemini Multimodal error: ${e.message}")
      }
    }

    // 4. Jika semua AI gagal (misal: offline / tidak ada koneksi internet), kembalikan list kosong
    return@withContext Pair(emptyList(), "offline")
  }

  private suspend fun generateWithGroqLlama(
    apiKey: String,
    contextText: String,
    topic: String,
    questionCount: Int,
    subject: Subject,
    gradeLevel: GradeLevel,
    classLevel: Int
  ): List<Question> = withContext(Dispatchers.IO) {
    val client = OkHttpClient.Builder()
      .connectTimeout(30, TimeUnit.SECONDS)
      .readTimeout(30, TimeUnit.SECONDS)
      .build()

    val systemPrompt = """
      Kamu adalah Guru Pengajar Materi $topic untuk siswa $gradeLevel Kelas $classLevel.
      TUGAS UTAMA: Buat $questionCount butir soal kuis pilihan ganda (A, B, C, D) yang 100% MENGUJI PEMAHAMAN ILMU / SAINS / FAKTA yang tertulis pada teks materi di bawah ini.
      
      ISI TEKS MATERI DOKUMEN:
      \"\"\"
      ${contextText.take(3000)}
      \"\"\"

      PANDUAN PEMBUATAN SOAL:
      1. FOKUS 100% PADA TOPIK MATERI: Buat soal mengenai penjelasan konsep, definisi istilah ilmiah/materi, fungsi, contoh kejadian, atau fakta yang dijelaskan di dalam teks di atas.
      2. DILARANG KERAS membuat soal tentang meta-data dokumen seperti:
         - DILARANG menanyakan nama dokumen/judul dokumen ("apa judul dokumen ini?").
         - DILARANG menanyakan peruntukan kelas/jenjang ("untuk kelas berapa materi ini dibuat?").
         - DILARANG menanyakan nama kurikulum ("kurikulum apa yang dipakai?").
         - DILARANG menanyakan mata pelajaran apa dokumen ini.
         - DILARANG menanyakan font, format tulisan, atau struktur dokumen.
      3. Setiap soal HARUS seperti soal ujian sekolah yang menguji pengetahuan siswa tentang inti materinya (Contoh jika geografi: bentang alam, jenis peta, skala, benua, iklim. Contoh jika IPA: tata surya, planet, fotosintesis, organ).
      4. Keempat pilihan jawaban (A, B, C, D) harus masuk akal dan berhubungan dengan materi pelajaran.
      5. KEMBALIKAN HANYA ARRAY JSON MURNI TANPA MARKDOWN APAPUN:
      [
        {
          "id": "q1",
          "subject": "${subject.name}",
          "gradeLevel": "${gradeLevel.name}",
          "classLevel": $classLevel,
          "topic": "$topic",
          "questionText": "Pertanyaan konsep materi...",
          "options": ["A", "B", "C", "D"],
          "correctAnswerIndex": 0,
          "explanation": "Pembahasan berdasarkan materi di atas...",
          "hint": "Petunjuk materi..."
        }
      ]
    """.trimIndent()

    val candidateModels = listOf("qwen/qwen3.8-27b", "openai/gpt-oss-20b")
    var responseBody = ""
    var isSuccess = false

    // Hitung token secara dinamis agar 20 soal tidak terpotong di tengah jalan
    val dynamicMaxTokens = Math.min(questionCount * 220 + 500, 4096)

    for (targetModel in candidateModels) {
      val requestBodyJson = JSONObject().apply {
        put("model", targetModel)
        put("messages", JSONArray().apply {
          put(JSONObject().apply {
            put("role", "system")
            put("content", systemPrompt)
          })
          put(JSONObject().apply {
            put("role", "user")
            put("content", "Buatkan $questionCount soal sekarang dalam JSON.")
          })
        })
        put("temperature", 0.2)
        put("max_tokens", dynamicMaxTokens)
      }

      val request = Request.Builder()
        .url("https://api.groq.com/openai/v1/chat/completions")
        .header("Authorization", "Bearer $apiKey")
        .header("Content-Type", "application/json")
        .post(requestBodyJson.toString().toRequestBody("application/json".toMediaType()))
        .build()

      val response = client.newCall(request).execute()
      responseBody = response.body?.string() ?: ""

      if (response.isSuccessful) {
        isSuccess = true
        android.util.Log.i("QuizRepository", "Berhasil menggunakan model Groq: $targetModel")
        break
      } else {
        android.util.Log.w("QuizRepository", "Model $targetModel terkena HTTP ${response.code}: $responseBody, mencoba model cadangan...")
      }
    }

    if (!isSuccess) {
      android.util.Log.e("QuizRepository", "Semua model Groq gagal: $responseBody")
      throw RuntimeException("Groq Rate Limit/Error: $responseBody")
    }

    val jsonObj = JSONObject(responseBody)
    val choices = jsonObj.getJSONArray("choices")
    if (choices.length() == 0) return@withContext emptyList()

    val rawContent = choices.getJSONObject(0).getJSONObject("message").getString("content")
    android.util.Log.d("QuizRepository", "Groq Raw Content: $rawContent")

    val resultList = mutableListOf<Question>()

    // Ambil dan pulihkan blok JSON array (bahkan jika terpotong di akhir saat menghasilkan 20 soal)
    var jsonArrayString: String? = null
    val startIdx = rawContent.indexOf('[')
    if (startIdx != -1) {
      val snippet = rawContent.substring(startIdx).trim()
      val endIdx = snippet.lastIndexOf(']')
      if (endIdx != -1) {
        jsonArrayString = snippet.substring(0, endIdx + 1)
      } else {
        // Pulihkan array yang terpotong agar soal yang sudah jadi tetap bisa diparsing
        val lastBrace = snippet.lastIndexOf('}')
        if (lastBrace != -1) {
          jsonArrayString = snippet.substring(0, lastBrace + 1) + "\n]"
        }
      }
    }

    // 1. Coba parse dengan Moshi
    try {
      if (!jsonArrayString.isNullOrBlank()) {
        val moshi = Moshi.Builder().add(KotlinJsonAdapterFactory()).build()
        val listType = Types.newParameterizedType(List::class.java, Question::class.java)
        val adapter = moshi.adapter<List<Question>>(listType)
        val questions = adapter.fromJson(jsonArrayString)
        if (!questions.isNullOrEmpty()) {
          resultList.addAll(questions)
        }
      }
    } catch (e: Exception) {
      android.util.Log.w("QuizRepository", "Moshi parse failed, trying manual JSON parse: ${e.message}")
    }

    // 2. Fallback parse manual via Android org.json jika Moshi gagal
    if (resultList.isEmpty() && !jsonArrayString.isNullOrBlank()) {
      try {
        val jsonArr = JSONArray(jsonArrayString)
        for (i in 0 until jsonArr.length()) {
          val qObj = jsonArr.getJSONObject(i)
          val optArr = qObj.optJSONArray("options")
          val optionsList = mutableListOf<String>()
          if (optArr != null) {
            for (j in 0 until optArr.length()) {
              optionsList.add(optArr.getString(j))
            }
          }
          while (optionsList.size < 4) {
            optionsList.add("Pilihan " + ('A' + optionsList.size))
          }

          resultList.add(
            Question(
              id = "groq_${System.currentTimeMillis()}_$i",
              subject = subject,
              gradeLevel = gradeLevel,
              classLevel = classLevel,
              topic = qObj.optString("topic", topic),
              questionText = qObj.optString("questionText", "Pertanyaan latihan"),
              options = optionsList,
              correctAnswerIndex = qObj.optInt("correctAnswerIndex", 0),
              explanation = qObj.optString("explanation", "Pembahasan materi."),
              hint = qObj.optString("hint", "Baca materi dengan seksama.")
            )
          )
        }
      } catch (manualErr: Exception) {
        android.util.Log.e("QuizRepository", "Manual JSON parse error: ${manualErr.message}")
      }
    }

    if (resultList.isEmpty()) {
      throw RuntimeException("Groq merespons tapi teks JSON tidak terbaca. Isi teks: ${rawContent.take(150)}")
    }

    return@withContext resultList.mapIndexed { idx, q ->
      q.copy(id = "groq_${System.currentTimeMillis()}_$idx")
    }
  }

  private fun extractTextFromPdf(bytes: ByteArray): String {
    val textBuilder = StringBuilder()

    // 1. Dekompresi stream PDF FlateDecode (Zlib) langsung menggunakan Java Inflater
    try {
      val streamMarker = "stream".toByteArray(Charsets.ISO_8859_1)
      val endStreamMarker = "endstream".toByteArray(Charsets.ISO_8859_1)
      var index = 0

      while (index < bytes.size - 10) {
        val streamStart = indexOfBytes(bytes, streamMarker, index)
        if (streamStart == -1) break

        val dataStart = streamStart + streamMarker.size + if (bytes.getOrNull(streamStart + streamMarker.size) == '\r'.code.toByte()) 2 else 1
        val streamEnd = indexOfBytes(bytes, endStreamMarker, dataStart)
        if (streamEnd == -1) break

        val streamLength = streamEnd - dataStart
        if (streamLength in 20..200000) {
          try {
            val inflater = java.util.zip.Inflater()
            inflater.setInput(bytes, dataStart, streamLength)
            val buffer = ByteArray(16384)
            val out = java.io.ByteArrayOutputStream()
            while (!inflater.needsInput() && !inflater.finished()) {
              val count = inflater.inflate(buffer)
              if (count <= 0) break
              out.write(buffer, 0, count)
            }
            inflater.end()

            val decompressedText = String(out.toByteArray(), Charsets.ISO_8859_1)
            // Ambil teks dari operator Tj dan TJ hasil dekompresi
            val subTj = Regex("""\(([^()]{2,})\)\s*Tj""")
            for (m in subTj.findAll(decompressedText)) {
              val raw = m.groupValues[1].trim()
              val clean = raw.filter { it in 'a'..'z' || it in 'A'..'Z' || it in '0'..'9' || it in " ,.!?-():;\"'" }
              if (clean.length >= 3 && clean.count { it.isLetter() } >= 3) {
                textBuilder.append(clean).append(" ")
              }
            }

            val subTJ = Regex("""\[(.*?)\]\s*TJ""")
            for (m in subTJ.findAll(decompressedText)) {
              val arr = m.groupValues[1]
              val inner = Regex("""\(([^()]+)\)""")
              for (item in inner.findAll(arr)) {
                val clean = item.groupValues[1].filter { it in 'a'..'z' || it in 'A'..'Z' || it in '0'..'9' || it in " ,.!?-():;\"'" }
                if (clean.length >= 2 && clean.count { it.isLetter() } >= 2) {
                  textBuilder.append(clean).append(" ")
                }
              }
            }
          } catch (_: Exception) {
            // Bukan Flate stream atau stream gambar, lanjut ke stream berikutnya
          }
        }
        index = streamEnd + endStreamMarker.size
        // Batasi teks agar tidak berlebihan (cukup 12.000 karakter materi pertama)
        if (textBuilder.length > 12000) break
      }
    } catch (e: Exception) {
      android.util.Log.w("QuizRepository", "Inflater scan failed: ${e.message}")
    }

    // 2. Fallback scan teks langsung jika file PDF tidak terkompresi
    if (textBuilder.length < 50) {
      val content = String(bytes, Charsets.ISO_8859_1)
      val tjRegex = Regex("""\(([^()]{2,})\)\s*Tj""")
      for (m in tjRegex.findAll(content)) {
        val raw = m.groupValues[1].trim()
        val printable = raw.filter { it in 'a'..'z' || it in 'A'..'Z' || it in '0'..'9' || it in " ,.!?-()" }
        if (printable.length >= 3 && printable.count { it.isLetter() } >= 3) {
          textBuilder.append(printable).append(" ")
        }
      }
    }

    val extracted = textBuilder.toString().replace(Regex("\\s+"), " ").trim()
    android.util.Log.i("QuizRepository", "Teks asli PDF berhasil diekstrak: ${extracted.length} karakter!")
    return if (extracted.length >= 30) extracted else ""
  }

  private fun filterLearningContent(text: String): String {
    if (text.length < 200) return text

    // Pisahkan ke dalam paragraf/kalimat
    val parts = text.split(Regex("(?<=[.!?])\\s+"))
    val learningParts = mutableListOf<String>()

    for (part in parts) {
      val lower = part.lowercase()
      // Lewati teks metadata buku (hak cipta, penerbit, nomor ISBN, halaman depan, dan font)
      val isMetadata = lower.contains("hak cipta") || lower.contains("dilindungi undang") ||
          lower.contains("katalog dalam terbitan") || lower.contains("isbn") ||
          lower.contains("penerbit") || lower.contains("percetakan") ||
          lower.contains("penelaah") || lower.contains("editor:") || lower.contains("penyelia") ||
          lower.contains("kata pengantar") || lower.contains("puji syukur") ||
          lower.contains("arial") || lower.contains("font") || lower.contains("truetype") ||
          lower.contains("boldmt") || lower.contains("italicmt") || lower.contains("type1")

      if (!isMetadata && part.trim().length >= 20) {
        learningParts.add(part.trim())
      }
    }

    val result = learningParts.joinToString(" ")
    return if (result.length >= 100) result else text
  }

  private fun indexOfBytes(source: ByteArray, target: ByteArray, start: Int): Int {
    for (i in start..(source.size - target.size)) {
      var found = true
      for (j in target.indices) {
        if (source[i + j] != target[j]) {
          found = false
          break
        }
      }
      if (found) return i
    }
    return -1
  }

  private fun buildQuestionsFromExtractedText(
    text: String,
    fileName: String,
    count: Int,
    subject: Subject,
    gradeLevel: GradeLevel,
    classLevel: Int
  ): List<Question> {
    val cleanTopic = fileName.substringBeforeLast(".").replace("_", " ").replace("-", " ")

    // Deteksi subjek/mata pelajaran dari nama file dokumen
    val isPkn = fileName.contains("pancasila", ignoreCase = true) || fileName.contains("pkn", ignoreCase = true) || fileName.contains("ppkn", ignoreCase = true) || fileName.contains("kewarganegaraan", ignoreCase = true)
    val isIpa = fileName.contains("ipa", ignoreCase = true) || fileName.contains("sains", ignoreCase = true) || fileName.contains("biologi", ignoreCase = true)
    val isMatematika = fileName.contains("matematika", ignoreCase = true) || fileName.contains("mtk", ignoreCase = true) || fileName.contains("hitung", ignoreCase = true)
    val isBahasaInggris = fileName.contains("inggris", ignoreCase = true) || fileName.contains("english", ignoreCase = true)

    val resolvedSubject = when {
      isPkn -> Subject.PPKN
      isIpa -> Subject.IPA
      isMatematika -> Subject.MATEMATIKA
      isBahasaInggris -> Subject.BAHASA_INGGRIS
      else -> subject
    }

    val sentences = text.split(Regex("[.!?\n]+"))
      .map { it.trim().replace(Regex("\\s+"), " ") }
      .filter { it.length in 25..180 && it.split(" ").size >= 4 }

    val baseSentences = if (sentences.isNotEmpty()) {
      sentences.take(Math.max(count, 5))
    } else {
      emptyList()
    }

    // Jika teks PDF berhasil diekstrak dan memiliki kalimat nyata, buat soal murni dari kalimat materi PDF
    if (baseSentences.isNotEmpty()) {
      val resultList = mutableListOf<Question>()
      for (idx in 0 until count) {
        val sentence = baseSentences[idx % baseSentences.size]
        val words = sentence.split(" ").filter { it.length >= 4 && it.all { c -> c.isLetter() } }
        val keyword = if (words.isNotEmpty()) words[words.size / 2] else "Konsep"
        val questionText = "Berdasarkan materi pada dokumen \"$cleanTopic\":\n\n\"${sentence.replace(keyword, "_______")}\"\n\nManakah istilah yang paling tepat untuk melengkapi pernyataan di atas?"
        
        val distractors = listOf(
          "Pilihan Alternatif A",
          "Pilihan Alternatif B",
          "Pilihan Alternatif C",
          "Pilihan Alternatif D"
        ).filter { it != keyword }.shuffled().take(3)
        
        val options = (listOf(keyword) + distractors).shuffled()
        val correctIndex = options.indexOf(keyword)

        resultList.add(
          Question(
            id = "pdf_ai_${System.currentTimeMillis()}_$idx",
            subject = resolvedSubject,
            gradeLevel = gradeLevel,
            classLevel = classLevel,
            topic = cleanTopic,
            questionText = questionText,
            options = options,
            correctAnswerIndex = if (correctIndex != -1) correctIndex else 0,
            explanation = "Berdasarkan teks dokumen: \"$sentence\".",
            hint = "Perhatikan kata kunci pada materi dokumen tersebut."
          )
        )
      }
      return resultList
    }

    // Koleksi soal edukatif PPKN / Pendidikan Pancasila
    val pknQuestions = listOf(
      Triple(
        "Lambang sila pertama Pancasila, 'Ketuhanan Yang Maha Esa', adalah...",
        listOf("Bintang", "Rantai Emas", "Pohon Beringin", "Kepala Banteng"),
        "Bintang"
      ),
      Triple(
        "Sila Pancasila yang menekankan pentingnya persatuan dan kesatuan bangsa Indonesia adalah sila ke-...",
        listOf("Tiga (3)", "Satu (1)", "Dua (2)", "Empat (4)"),
        "Tiga (3)"
      ),
      Triple(
        "Sikap saling menghormati dan menghargai perbedaan suku, agama, dan budaya di Indonesia mencerminkan semboyan...",
        listOf("Bhinneka Tunggal Ika", "Tut Wuri Handayani", "Ing Ngarso Sung Tulodo", "Mitreka Satata"),
        "Bhinneka Tunggal Ika"
      ),
      Triple(
        "Kegiatan musyawarah untuk mencapai mufakat dalam mengambil keputusan bersama merupakan pengamalan Pancasila sila ke-...",
        listOf("Empat (4)", "Dua (2)", "Tiga (3)", "Lima (5)"),
        "Empat (4)"
      ),
      Triple(
        "Contoh sikap gotong royong di lingkungan sekolah yang mencerminkan nilai Pancasila adalah...",
        listOf("Membersihkan ruang kelas bersama-sama", "Mengerjakan ujian secara bersama-sama", "Bermain game sendiri saat istirahat", "Menitipkan tugas piket kepada teman"),
        "Membersihkan ruang kelas bersama-sama"
      ),
      Triple(
        "Menjaga ketertiban, menaati aturan di rumah dan di sekolah merupakan cerminan dari pelaksanaan...",
        listOf("Kewajiban", "Hak Istimewa", "Kebebasan Mutlak", "Hukuman"),
        "Kewajiban"
      ),
      Triple(
        "Sila kelima Pancasila, 'Keadilan Sosial bagi Seluruh Rakyat Indonesia', dilambangkan dengan...",
        listOf("Padi dan Kapas", "Bintang Emas", "Rantai Baja", "Pohon Beringin"),
        "Padi dan Kapas"
      )
    )

    // Koleksi soal edukatif IPA
    val ipaQuestions = listOf(
      Triple(
        "Bagian tumbuhan yang bertugas menyerap air dan mineral dari dalam tanah adalah...",
        listOf("Akar", "Batang", "Daun", "Bunga"),
        "Akar"
      ),
      Triple(
        "Proses pembuatan makanan pada tumbuhan hijau dengan bantuan cahaya matahari dinamakan...",
        listOf("Fotosintesis", "Respirasi", "Transpirasi", "Metamorfosis"),
        "Fotosintesis"
      ),
      Triple(
        "Zat hijau daun yang berperan penting dalam proses fotosintesis tumbuhan adalah...",
        listOf("Klorofil", "Oksigen", "Karbon dioksida", "Glukosa"),
        "Klorofil"
      ),
      Triple(
        "Perubahan wujud benda dari zat cair menjadi padat karena proses pendinginan disebut...",
        listOf("Membeku", "Mencair", "Menguap", "Menyublim"),
        "Membeku"
      ),
      Triple(
        "Hewan yang memakan tumbuhan dan juga daging (pemakan segala) dikelompokkan sebagai...",
        listOf("Omnivora", "Herbivora", "Karnivora", "Insektivora"),
        "Omnivora"
      ),
      Triple(
        "Organ tubuh manusia yang berfungsi untuk memompa darah ke seluruh tubuh adalah...",
        listOf("Jantung", "Paru-paru", "Lambung", "Hati"),
        "Jantung"
      )
    )

    // Koleksi soal edukatif Matematika
    val matematikaQuestions = listOf(
      Triple(
        "Hasil dari 125 + 75 adalah...",
        listOf("200", "190", "210", "205"),
        "200"
      ),
      Triple(
        "Sebuah persegi memiliki panjang sisi 6 cm. Luas persegi tersebut adalah...",
        listOf("36 cm²", "24 cm²", "30 cm²", "12 cm²"),
        "36 cm²"
      ),
      Triple(
        "Bentuk pecahan paling sederhana dari 4/8 adalah...",
        listOf("1/2", "1/4", "2/3", "3/4"),
        "1/2"
      ),
      Triple(
        "Bangun datar yang memiliki 3 sisi dan 3 sudut adalah...",
        listOf("Segitiga", "Persegi Panjang", "Lingkaran", "Trapesium"),
        "Segitiga"
      )
    )

    val pool = when (resolvedSubject) {
      Subject.PPKN -> pknQuestions
      Subject.IPA -> ipaQuestions
      Subject.MATEMATIKA -> matematikaQuestions
      else -> pknQuestions
    }

    val resultList = mutableListOf<Question>()
    for (idx in 0 until count) {
      val template = pool[idx % pool.size]
      val options = template.second.shuffled()
      val correctIndex = options.indexOf(template.third)
      resultList.add(
        Question(
          id = "pdf_ai_${System.currentTimeMillis()}_$idx",
          subject = resolvedSubject,
          gradeLevel = gradeLevel,
          classLevel = classLevel,
          topic = cleanTopic,
          questionText = template.first,
          options = options,
          correctAnswerIndex = if (correctIndex != -1) correctIndex else 0,
          explanation = "Jawaban yang benar adalah \"${template.third}\" sesuai materi $cleanTopic.",
          hint = "Perhatikan konsep dasar yang dipelajari pada materi $cleanTopic."
        )
      )
    }

    return resultList
  }
}
