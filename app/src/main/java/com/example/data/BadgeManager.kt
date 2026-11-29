package com.example.data

import android.content.Context
import android.content.SharedPreferences
import com.example.model.Subject
import com.example.model.UserBadge

/**
 * Mengelola status buka lencana (Badges) secara dinamis & persisten di SharedPreferences.
 */
object BadgeManager {
  private const val PREF_NAME = "kecil_pintar_badges_pref"
  private var activeUser: String = "guest"

  fun setActiveUser(username: String) {
    activeUser = username.ifBlank { "guest" }
  }

  private fun getPrefs(context: Context): SharedPreferences {
    return context.getSharedPreferences("${PREF_NAME}_$activeUser", Context.MODE_PRIVATE)
  }

  /**
   * Catat rekor nilai 100 atau skor per mata pelajaran.
   */
  fun recordQuizCompletion(context: Context, subject: Subject, score: Int) {
    val prefs = getPrefs(context)
    val editor = prefs.edit()
    
    // Simpan hitungan kuis per mapel
    val countKey = "count_${subject.name}"
    val currentCount = prefs.getInt(countKey, 0)
    editor.putInt(countKey, currentCount + 1)

    // Simpan skor tertinggi mapel
    val maxScoreKey = "max_score_${subject.name}"
    val prevMax = prefs.getInt(maxScoreKey, 0)
    if (score > prevMax) {
      editor.putInt(maxScoreKey, score)
    }

    // Jika dapat nilai 100 di Matematika, buka lencana Master Matematika
    if (subject == Subject.MATEMATIKA && score == 100) {
      editor.putBoolean("badge_unlocked_badge_3", true)
    }

    // Jika dapat nilai 100 di Bahasa Inggris, buka lencana Si Paling Global
    if (subject == Subject.BAHASA_INGGRIS && score == 100) {
      editor.putBoolean("badge_unlocked_badge_5", true)
    }

    // Jika sudah menyelesaikan >= 5 kuis IPA, buka Ilmuwan Cilik
    if (subject == Subject.IPA && (currentCount + 1) >= 5) {
      editor.putBoolean("badge_unlocked_badge_4", true)
    }

    editor.apply()
  }

  /**
   * Mengecek apakah lencana tertentu terbuka berdasarkan kriteria dinamis.
   */
  fun isBadgeUnlocked(context: Context, badge: UserBadge, totalQuizzesFinished: Int): Boolean {
    val prefs = getPrefs(context)
    
    // Cek jika sudah pernah di-unlock secara eksplisit
    if (prefs.getBoolean("badge_unlocked_${badge.id}", false)) {
      return true
    }

    return when (badge.id) {
      "badge_1" -> totalQuizzesFinished >= 1 // Pendatang Baru (1 kuis)
      "badge_2" -> totalQuizzesFinished >= 10 // Si Rajin (10 kuis)
      "badge_3" -> {
        // Master Matematika: Nilai 100 di Matematika
        prefs.getInt("max_score_${Subject.MATEMATIKA.name}", 0) >= 100
      }
      "badge_4" -> {
        // Ilmuwan Cilik: Selesaikan 5 Kuis IPA
        prefs.getInt("count_${Subject.IPA.name}", 0) >= 5
      }
      "badge_5" -> {
        // Si Paling Global: Nilai 100 di Bahasa Inggris
        prefs.getInt("max_score_${Subject.BAHASA_INGGRIS.name}", 0) >= 100
      }
      else -> {
        when (badge.conditionType) {
          "QUIZ_COUNT" -> totalQuizzesFinished >= (badge.conditionValue ?: Int.MAX_VALUE)
          else -> badge.unlocked
        }
      }
    }
  }

  fun resetBadges(context: Context) {
    getPrefs(context).edit().clear().apply()
  }
}
