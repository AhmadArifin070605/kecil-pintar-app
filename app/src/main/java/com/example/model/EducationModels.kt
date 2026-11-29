package com.example.model

import androidx.compose.ui.graphics.Color
import com.example.ui.theme.EnglishBlue
import com.example.ui.theme.EnglishBlueDark
import com.example.ui.theme.EnglishBlueSoft
import com.example.ui.theme.MathOrange
import com.example.ui.theme.MathOrangeDark
import com.example.ui.theme.MathOrangeSoft
import com.example.ui.theme.PpknRed
import com.example.ui.theme.PpknRedDark
import com.example.ui.theme.PpknRedSoft
import com.example.ui.theme.ScienceGreen
import com.example.ui.theme.ScienceGreenDark
import com.example.ui.theme.ScienceGreenSoft
import com.squareup.moshi.JsonClass

enum class GradeLevel(val label: String, val shortLabel: String, val description: String) {
  SD("Sekolah Dasar (SD)", "SD", "Fokus materi kelas 4 - 6 yang menyenangkan & mudah dipahami"),
  SMP("Sekolah Menengah Pertama (SMP)", "SMP", "Tingkat lanjutan kelas 7 - 9 dengan penalaran kritis")
}

enum class Subject(
  val displayName: String,
  val shortName: String,
  val tagline: String,
  val emoji: String,
  val primaryColor: Color,
  val darkColor: Color,
  val softColor: Color,
  val iconName: String
) {
  MATEMATIKA(
    displayName = "Matematika",
    shortName = "MTK",
    tagline = "Hitung Cepat & Logika Angka",
    emoji = "📐",
    primaryColor = MathOrange,
    darkColor = MathOrangeDark,
    softColor = MathOrangeSoft,
    iconName = "calculate"
  ),
  IPA(
    displayName = "Ilmu Pengetahuan Alam",
    shortName = "IPA",
    tagline = "Sains, Makhluk Hidup & Alam",
    emoji = "🔬",
    primaryColor = ScienceGreen,
    darkColor = ScienceGreenDark,
    softColor = ScienceGreenSoft,
    iconName = "science"
  ),
  PPKN(
    displayName = "Pendidikan Pancasila & Kewarganegaraan",
    shortName = "PPKn",
    tagline = "Nilai Luhur & Cinta Tanah Air",
    emoji = "🛡️",
    primaryColor = PpknRed,
    darkColor = PpknRedDark,
    softColor = PpknRedSoft,
    iconName = "shield"
  ),
  BAHASA_INGGRIS(
    displayName = "Bahasa Inggris",
    shortName = "English",
    tagline = "Vocabulary & Percakapan Seru",
    emoji = "🌍",
    primaryColor = EnglishBlue,
    darkColor = EnglishBlueDark,
    softColor = EnglishBlueSoft,
    iconName = "language"
  );

  fun getTitle(gradeLevel: GradeLevel): String {
    return "$displayName ${gradeLevel.shortLabel}"
  }

  fun getCurriculumTopics(gradeLevel: GradeLevel): String {
    return when (this) {
      MATEMATIKA -> when (gradeLevel) {
        GradeLevel.SD -> "Pecahan, Geometri, KPK & FPB"
        GradeLevel.SMP -> "Aljabar, Pythagoras & Statistika"
      }
      IPA -> when (gradeLevel) {
        GradeLevel.SD -> "Fotosintesis, Ekosistem & Tata Surya"
        GradeLevel.SMP -> "Peredaran Darah, GLB Fisika & Kimia Basa"
      }
      PPKN -> when (gradeLevel) {
        GradeLevel.SD -> "Simbol Sila, Kewajiban & Bhinneka Tunggal Ika"
        GradeLevel.SMP -> "UUD 1945, Norma Hukum & Kedaulatan"
      }
      BAHASA_INGGRIS -> when (gradeLevel) {
        GradeLevel.SD -> "Daily Words, Animals & Opposite Words"
        GradeLevel.SMP -> "Tenses, Reading Text & Expressions"
      }
    }
  }

  fun getTargetClassLabel(gradeLevel: GradeLevel): String {
    return when (gradeLevel) {
      GradeLevel.SD -> "Kelas 4, 5, 6 SD"
      GradeLevel.SMP -> "Kelas 7, 8, 9 SMP"
    }
  }
}

@JsonClass(generateAdapter = true)
data class Question(
  val id: String,
  val subject: Subject,
  val gradeLevel: GradeLevel,
  val classLevel: Int = 5,
  val topic: String,
  val questionText: String,
  val options: List<String>,
  val correctAnswerIndex: Int,
  val explanation: String,
  val hint: String
)

data class ClassLevelOption(
  val classLevel: Int,
  val gradeLevel: GradeLevel,
  val label: String,
  val fullTitle: String,
  val description: String,
  val iconEmoji: String,
  val questionCount: Int = 4
)

data class QuizResult(
  val id: String,
  val subject: Subject,
  val gradeLevel: GradeLevel,
  val questions: List<Question>,
  val userAnswers: Map<Int, Int>, // questionIndex -> selectedIndex
  val score: Int, // 0 - 100
  val correctCount: Int,
  val wrongCount: Int,
  val timeSpentSeconds: Int,
  val timestamp: Long = System.currentTimeMillis(),
  val isFromScan: Boolean = false,
  val sourceTitle: String = ""
) {
  val totalQuestions: Int get() = questions.size
}

@JsonClass(generateAdapter = true)
data class ScanSample(
  val id: String,
  val title: String,
  val subject: Subject,
  val gradeLevel: GradeLevel,
  val description: String,
  val mockDocumentSnippet: String,
  val extractedQuestionCount: Int
)

@JsonClass(generateAdapter = true)
data class UserBadge(
  val id: String,
  val name: String,
  val description: String,
  val emoji: String,
  var unlocked: Boolean,
  val conditionType: String? = null,
  val conditionValue: Int? = null
)

enum class AppThemeMode(val title: String, val subtitle: String, val iconEmoji: String) {
  SYSTEM("Ikuti Sistem", "Otomatis sesuai pengaturan HP", "📱"),
  LIGHT("Mode Terang", "Cerah, ceria & jelas di siang hari", "☀️"),
  DARK("Mode Gelap", "Teduh, hemat baterai & nyaman di mata", "🌙")
}
