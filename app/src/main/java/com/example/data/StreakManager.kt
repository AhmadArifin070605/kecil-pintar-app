package com.example.data

import android.content.Context
import android.content.SharedPreferences
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale
import java.util.concurrent.TimeUnit

/**
 * Data status streak harian
 */
data class StreakStatus(
  val currentStreak: Int,
  val isCompletedToday: Boolean,
  val daysUntilRisk: Int // 0 jika hari ini belum belajar (berisiko padam jika hari berganti), 1 jika aman hari ini sudah belajar
)

/**
 * Mengelola kalkulasi dan persistensi streak harian pengguna.
 */
object StreakManager {
  private const val PREF_NAME = "kecil_pintar_streak_pref"
  private var activeUser: String = "guest"

  fun setActiveUser(username: String) {
    activeUser = username.ifBlank { "guest" }
  }

  private const val KEY_STREAK_COUNT = "streak_count"
  private const val KEY_LAST_DATE = "last_activity_date" // Format: yyyy-MM-dd
  private const val KEY_LAST_QUIZ_DATE = "last_quiz_completed_date" // Format: yyyy-MM-dd

  private val dateFormat = SimpleDateFormat("yyyy-MM-dd", Locale.getDefault())

  private fun getPrefs(context: Context): SharedPreferences {
    return context.getSharedPreferences("${PREF_NAME}_$activeUser", Context.MODE_PRIVATE)
  }

  private fun getTodayDateString(): String {
    return dateFormat.format(Date())
  }

  /**
   * Mengambil status streak saat ini tanpa mengubah data.
   */
  fun getStreakStatus(context: Context): StreakStatus {
    val prefs = getPrefs(context)
    val streak = prefs.getInt(KEY_STREAK_COUNT, 1).coerceAtLeast(1)
    val lastDateStr = prefs.getString(KEY_LAST_DATE, null)
    val todayStr = getTodayDateString()

    if (lastDateStr == null) {
      return StreakStatus(currentStreak = 1, isCompletedToday = false, daysUntilRisk = 0)
    }

    return try {
      val today = dateFormat.parse(todayStr)
      val lastDate = dateFormat.parse(lastDateStr)

      val diffInMillis = (today?.time ?: 0) - (lastDate?.time ?: 0)
      val diffInDays = TimeUnit.MILLISECONDS.toDays(diffInMillis).toInt()

      when {
        diffInDays == 0 -> {
          // Hari ini sudah aktif/belajar
          StreakStatus(currentStreak = streak, isCompletedToday = true, daysUntilRisk = 1)
        }
        diffInDays == 1 -> {
          // Terakhir kemarin, hari ini belum belajar -> berisiko padam
          StreakStatus(currentStreak = streak, isCompletedToday = false, daysUntilRisk = 0)
        }
        else -> {
          // Lebih dari 1 hari bolos -> streak padam, reset ke 1
          StreakStatus(currentStreak = 1, isCompletedToday = false, daysUntilRisk = 0)
        }
      }
    } catch (e: Exception) {
      StreakStatus(currentStreak = streak, isCompletedToday = false, daysUntilRisk = 0)
    }
  }

  /**
   * Dipanggil saat aplikasi dibuka (App start) untuk memeriksa dan mengupdate status streak.
   * Mengembalikan nilai streak terkini.
   */
  fun checkAndRefreshStreak(context: Context): Int {
    val prefs = getPrefs(context)
    var streak = prefs.getInt(KEY_STREAK_COUNT, 1).coerceAtLeast(1)
    val lastDateStr = prefs.getString(KEY_LAST_DATE, null)
    val todayStr = getTodayDateString()

    if (lastDateStr == null) {
      prefs.edit()
        .putInt(KEY_STREAK_COUNT, 1)
        .putString(KEY_LAST_DATE, todayStr)
        .apply()
      return 1
    }

    try {
      val today = dateFormat.parse(todayStr)
      val lastDate = dateFormat.parse(lastDateStr)

      val diffInMillis = (today?.time ?: 0) - (lastDate?.time ?: 0)
      val diffInDays = TimeUnit.MILLISECONDS.toDays(diffInMillis).toInt()

      if (diffInDays > 1) {
        // Terlewat lebih dari 1 hari -> streak reset ke 1
        streak = 1
        prefs.edit()
          .putInt(KEY_STREAK_COUNT, 1)
          .putString(KEY_LAST_DATE, todayStr)
          .apply()
      }
    } catch (e: Exception) {
      e.printStackTrace()
    }

    return streak
  }

  /**
   * Dipanggil ketika user menyelesaikan kuis atau sesi belajar hari ini.
   * Jika belajar di hari baru (kemarin -> hari ini), streak bertambah +1.
   * Jika belajar di hari yang sama, streak tetap terjaga.
   */
  fun recordLearningActivity(context: Context): Int {
    val prefs = getPrefs(context)
    var streak = prefs.getInt(KEY_STREAK_COUNT, 1).coerceAtLeast(1)
    val lastDateStr = prefs.getString(KEY_LAST_DATE, null)
    val todayStr = getTodayDateString()

    if (lastDateStr == null) {
      streak = 1
      prefs.edit()
        .putInt(KEY_STREAK_COUNT, 1)
        .putString(KEY_LAST_DATE, todayStr)
        .apply()
      return 1
    }

    try {
      val today = dateFormat.parse(todayStr)
      val lastDate = dateFormat.parse(lastDateStr)

      val diffInMillis = (today?.time ?: 0) - (lastDate?.time ?: 0)
      val diffInDays = TimeUnit.MILLISECONDS.toDays(diffInMillis).toInt()

      when {
        diffInDays == 0 -> {
          // Sudah pernah dihitung hari ini, streak tetap
        }
        diffInDays == 1 -> {
          // Tepat kemarin aktif dan hari ini aktif -> streak + 1!
          streak += 1
          prefs.edit()
            .putInt(KEY_STREAK_COUNT, streak)
            .putString(KEY_LAST_DATE, todayStr)
            .apply()
        }
        else -> {
          // Bolos lebih dari 1 hari -> mulai lagi dari 1
          streak = 1
          prefs.edit()
            .putInt(KEY_STREAK_COUNT, 1)
            .putString(KEY_LAST_DATE, todayStr)
            .apply()
        }
      }
    } catch (e: Exception) {
      streak = 1
    }

    return streak
  }

  private const val KEY_LAST_NOTIF_READ_DATE = "last_notif_read_date" // Format: yyyy-MM-dd

  /**
   * Mengecek apakah notifikasi hari ini sudah pernah dibuka/dibaca oleh user.
   */
  fun isNotificationReadToday(context: Context): Boolean {
    val prefs = getPrefs(context)
    val lastRead = prefs.getString(KEY_LAST_NOTIF_READ_DATE, null)
    return lastRead == getTodayDateString()
  }

  /**
   * Menandai notifikasi hari ini sudah dibuka/dibaca.
   */
  fun markNotificationAsRead(context: Context) {
    getPrefs(context).edit().putString(KEY_LAST_NOTIF_READ_DATE, getTodayDateString()).apply()
  }

  /**
   * Reset streak (misal via tombol Pengaturan).
   */
  fun resetStreak(context: Context) {
    getPrefs(context).edit().clear().apply()
  }
}
