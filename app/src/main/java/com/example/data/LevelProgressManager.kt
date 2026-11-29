package com.example.data

import android.content.Context
import android.content.SharedPreferences
import com.example.model.Subject

/**
 * Mengelola progres kelulusan level/bab per mata pelajaran dan kelas.
 * Data disimpan secara persisten di SharedPreferences.
 */
object LevelProgressManager {
  private const val PREF_NAME = "kecil_pintar_level_progress"
  private var activeUser: String = "guest"

  fun setActiveUser(username: String) {
    activeUser = username.ifBlank { "guest" }
  }

  private fun getPrefs(context: Context): SharedPreferences {
    return context.getSharedPreferences("${PREF_NAME}_$activeUser", Context.MODE_PRIVATE)
  }

  /**
   * Membuat key unik: "prog_{subject}_{classLevel}"
   */
  private fun buildKey(subject: Subject, classLevel: Int): String {
    return "prog_${subject.name}_$classLevel"
  }

  private fun buildScoreKey(subject: Subject, classLevel: Int, topic: String): String {
    return "score_${subject.name}_${classLevel}_$topic"
  }

  /**
   * Mengambil level tertinggi yang telah terbuka (1-based index).
   * Level 1 selalu terbuka secara default.
   */
  fun getUnlockedLevel(context: Context, subject: Subject, classLevel: Int): Int {
    return getPrefs(context).getInt(buildKey(subject, classLevel), 1)
  }

  /**
   * Menyimpan progres level ketika siswa berhasil lulus level tertentu.
   */
  fun unlockNextLevel(context: Context, subject: Subject, classLevel: Int, completedLevelIndex: Int, score: Int, topic: String) {
    val prefs = getPrefs(context)
    val currentUnlocked = prefs.getInt(buildKey(subject, classLevel), 1)
    
    // Simpan skor tertinggi untuk topik ini
    val scoreKey = buildScoreKey(subject, classLevel, topic)
    val prevBestScore = prefs.getInt(scoreKey, 0)
    if (score > prevBestScore) {
      prefs.edit().putInt(scoreKey, score).apply()
    }

    // Jika siswa lulus level ini (completedLevelIndex adalah 1-based, misal Level 1 = 1)
    // dan sebelumnya yang terbuka masih <= completedLevelIndex, maka buka level berikutnya
    val nextLevel = completedLevelIndex + 1
    if (nextLevel > currentUnlocked) {
      prefs.edit().putInt(buildKey(subject, classLevel), nextLevel).apply()
    }
  }

  /**
   * Mengambil skor terbaik siswa pada level tertentu (0-100).
   */
  fun getBestScore(context: Context, subject: Subject, classLevel: Int, topic: String): Int {
    return getPrefs(context).getInt(buildScoreKey(subject, classLevel, topic), 0)
  }

  /**
   * Mereset seluruh progres level (misal saat reset data statistik).
   */
  fun resetAllProgress(context: Context) {
    getPrefs(context).edit().clear().apply()
  }
}
