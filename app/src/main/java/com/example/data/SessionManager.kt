package com.example.data

import android.content.Context
import android.content.SharedPreferences
import com.example.model.AppThemeMode
import com.example.model.GradeLevel
import com.example.model.Subject
import com.example.viewmodel.UserProfileState

/**
 * Menyimpan sesi login dan profil pengguna secara persisten di SharedPreferences
 * agar pengguna tidak perlu login ulang saat aplikasi ditutup dan dibuka kembali.
 */
object SessionManager {
  private const val PREF_NAME = "kecil_pintar_session_pref"

  private const val KEY_IS_LOGGED_IN = "is_logged_in"
  private const val KEY_USERNAME = "username"
  private const val KEY_NAME = "name"
  private const val KEY_AVATAR = "avatar_emoji"
  private const val KEY_SCHOOL = "school_name"
  private const val KEY_GRADE_CLASS = "grade_class_text"
  private const val KEY_BIO = "student_bio"
  private const val KEY_FAV_SUBJECT = "favorite_subject"
  private const val KEY_GRADE_LEVEL = "grade_level"
  private const val KEY_CLASS_LEVEL = "selected_class_level"
  private const val KEY_STARS = "stars"
  private const val KEY_QUIZZES_FINISHED = "quizzes_finished"
  private const val KEY_SOUND_ENABLED = "sound_enabled"
  private const val KEY_THEME_MODE = "theme_mode"

  private fun getPrefs(context: Context): SharedPreferences {
    return context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
  }

  fun isLoggedIn(context: Context): Boolean {
    return getPrefs(context).getBoolean(KEY_IS_LOGGED_IN, false)
  }

  fun saveSession(
    context: Context,
    profile: UserProfileState,
    gradeLevel: GradeLevel,
    classLevel: Int,
    themeMode: AppThemeMode
  ) {
    getPrefs(context).edit()
      .putBoolean(KEY_IS_LOGGED_IN, profile.isLoggedIn)
      .putString(KEY_USERNAME, profile.username)
      .putString(KEY_NAME, profile.name)
      .putString(KEY_AVATAR, profile.avatarEmoji)
      .putString(KEY_SCHOOL, profile.schoolName)
      .putString(KEY_GRADE_CLASS, profile.gradeClassText)
      .putString(KEY_BIO, profile.studentBio)
      .putString(KEY_FAV_SUBJECT, profile.favoriteSubject.name)
      .putString(KEY_GRADE_LEVEL, gradeLevel.name)
      .putInt(KEY_CLASS_LEVEL, classLevel)
      .putInt(KEY_STARS, profile.stars)
      .putInt(KEY_QUIZZES_FINISHED, profile.quizzesFinished)
      .putBoolean(KEY_SOUND_ENABLED, profile.soundEnabled)
      .putString(KEY_THEME_MODE, themeMode.name)
      .apply()
  }

  data class RestoredSession(
    val profile: UserProfileState,
    val gradeLevel: GradeLevel,
    val classLevel: Int,
    val themeMode: AppThemeMode
  )

  fun loadSession(context: Context): RestoredSession? {
    val prefs = getPrefs(context)
    if (!prefs.getBoolean(KEY_IS_LOGGED_IN, false)) return null

    val favSubjName = prefs.getString(KEY_FAV_SUBJECT, Subject.MATEMATIKA.name) ?: Subject.MATEMATIKA.name
    val favSubj = runCatching { Subject.valueOf(favSubjName) }.getOrDefault(Subject.MATEMATIKA)

    val gradeName = prefs.getString(KEY_GRADE_LEVEL, GradeLevel.SD.name) ?: GradeLevel.SD.name
    val gradeLevel = runCatching { GradeLevel.valueOf(gradeName) }.getOrDefault(GradeLevel.SD)

    val themeName = prefs.getString(KEY_THEME_MODE, AppThemeMode.SYSTEM.name) ?: AppThemeMode.SYSTEM.name
    val themeMode = runCatching { AppThemeMode.valueOf(themeName) }.getOrDefault(AppThemeMode.SYSTEM)

    val profile = UserProfileState(
      isLoggedIn = true,
      username = prefs.getString(KEY_USERNAME, "guest") ?: "guest",
      name = prefs.getString(KEY_NAME, "Budi Pratama") ?: "Budi Pratama",
      avatarEmoji = prefs.getString(KEY_AVATAR, "🚀") ?: "🚀",
      schoolName = prefs.getString(KEY_SCHOOL, "SD Nusantara Ceria") ?: "SD Nusantara Ceria",
      gradeClassText = prefs.getString(KEY_GRADE_CLASS, "Kelas 5 SD") ?: "Kelas 5 SD",
      studentBio = prefs.getString(KEY_BIO, "Siswa rajin & gemar berhitung!") ?: "Siswa rajin & gemar berhitung!",
      favoriteSubject = favSubj,
      stars = prefs.getInt(KEY_STARS, 50),
      streakDays = StreakManager.checkAndRefreshStreak(context),
      quizzesFinished = prefs.getInt(KEY_QUIZZES_FINISHED, 0),
      soundEnabled = prefs.getBoolean(KEY_SOUND_ENABLED, true)
    )

    return RestoredSession(
      profile = profile,
      gradeLevel = gradeLevel,
      classLevel = prefs.getInt(KEY_CLASS_LEVEL, 5),
      themeMode = themeMode
    )
  }

  fun clearSession(context: Context) {
    getPrefs(context).edit().clear().apply()
  }
}
