package com.example.util

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import com.example.data.StreakManager

/**
 * Receiver yang berjalan sesuai jadwal harian untuk mengecek apakah siswa
 * sudah belajar hari ini. Jika belum, tampilkan popup notifikasi.
 */
class DailyReminderReceiver : BroadcastReceiver() {
  override fun onReceive(context: Context, intent: Intent?) {
    val status = StreakManager.getStreakStatus(context)
    if (!status.isCompletedToday) {
      NotificationHelper.showDailyReminderNotification(context, status.currentStreak)
    }
  }
}
