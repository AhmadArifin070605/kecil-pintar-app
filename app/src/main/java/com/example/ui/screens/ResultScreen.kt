package com.example.ui.screens

import android.content.Context
import android.content.Intent
import androidx.compose.animation.core.animateIntAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.List
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.Timer
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.CurriculumData
import com.example.model.QuizResult
import com.example.ui.theme.CardBorder
import com.example.ui.theme.ErrorRed
import com.example.ui.theme.SkyBluePrimary
import com.example.ui.theme.StarGold
import com.example.ui.theme.StarGoldSoft
import com.example.ui.theme.SuccessGreen
import com.example.util.SoundEffectsManager

@Composable
fun ResultScreen(
  result: QuizResult,
  onRestartQuiz: () -> Unit,
  onBackHome: () -> Unit,
  onNextLevel: ((String) -> Unit)? = null,
  onSelectLevel: (() -> Unit)? = null,
  soundEnabled: Boolean = true,
  modifier: Modifier = Modifier
) {
  val context = LocalContext.current

  // Putar efek audio sesuai kelulusan saat ResultScreen pertama kali dibuka
  androidx.compose.runtime.LaunchedEffect(Unit) {
    if (result.score >= 60) {
      SoundEffectsManager.playVictoryCelebration(context, soundEnabled)
    } else {
      SoundEffectsManager.playTryAgainSound(context, soundEnabled)
    }
  }

  val currentQuestion = result.questions.firstOrNull()
  val currentTopic = currentQuestion?.topic
  val classLevel = currentQuestion?.classLevel ?: 0
  val nextTopic = if (classLevel in 2..9) {
    CurriculumData.getNextTopic(result.subject, classLevel, currentTopic)
  } else null
  val hasLevelSelection = classLevel in 2..9 && !result.isFromScan

  val animatedScore by animateIntAsState(
    targetValue = result.score,
    animationSpec = tween(durationMillis = 1000),
    label = "animated_score"
  )

  val starsEarned = when {
    result.score >= 80 -> 3
    result.score >= 50 -> 2
    else -> 1
  }

  val celebrationTitle = when {
    result.score >= 90 -> "Luar Biasa! Jenius! 🌟"
    result.score >= 75 -> "Hebat Sekali! Pintar! 👏"
    result.score >= 50 -> "Bagus! Terus Berlatih! 💪"
    else -> "Jangan Menyerah, Coba Lagi! 🚀"
  }

  val celebrationMessage = when {
    result.score >= 90 -> "Kamu menguasai materi ini dengan sempurna. Pertahankan prestasimu!"
    result.score >= 75 -> "Hasil yang sangat membanggakan! Sedikit lagi menuju skor sempurna."
    result.score >= 50 -> "Kamu sudah berusaha dengan baik. Pelajari lagi soal yang salah ya."
    else -> "Kegagalan adalah awal keberhasilan. Ayo ulangi dan raih nilai terbaikmu!"
  }

  Box(modifier = modifier.fillMaxSize()) {
    LazyColumn(
      modifier = Modifier
        .fillMaxSize()
        .background(MaterialTheme.colorScheme.background)
        .testTag("result_screen_container"),
      contentPadding = PaddingValues(bottom = 40.dp)
    ) {
    // 1. Celebration Header Card
    item {
      CelebrationCard(
        score = animatedScore,
        starsEarned = starsEarned,
        title = celebrationTitle,
        message = celebrationMessage,
        subjectEmoji = result.subject.emoji,
        subjectName = result.subject.displayName
      )
    }

    // 2. Metrics Summary Row (Benar, Salah, Waktu, Akurasi)
    item {
      MetricsSummarySection(result = result)
    }

    // 3. Action Buttons (Next Level, Share, Coba Lagi, Beranda)
    item {
      ResultActionButtons(
        nextTopic = nextTopic,
        hasLevelSelection = hasLevelSelection,
        isPassed = result.score >= 60,
        onNextLevelClick = { nextTopic?.let { onNextLevel?.invoke(it) } },
        onSelectLevelClick = { onSelectLevel?.invoke() },
        onShareClick = { shareAchievement(context, result) },
        onRestartClick = onRestartQuiz,
        onHomeClick = onBackHome
      )
    }

    // 4. Section Title: Tinjauan Jawaban
    item {
      Column(
        modifier = Modifier
          .fillMaxWidth()
          .padding(horizontal = 20.dp, vertical = 12.dp)
      ) {
        Text(
          text = "Tinjauan Jawaban Soal 📝",
          style = MaterialTheme.typography.titleLarge,
          fontWeight = FontWeight.Bold,
          color = MaterialTheme.colorScheme.onBackground
        )
        Text(
          text = "Pelajari pembahasan setiap nomor untuk meningkatkan pemahamanmu",
          style = MaterialTheme.typography.bodyMedium,
          color = MaterialTheme.colorScheme.onSurfaceVariant
        )
      }
    }

    // 5. Questions review list
    itemsIndexed(result.questions) { index, question ->
      val userSelected = result.userAnswers[index]
      val isCorrect = userSelected == question.correctAnswerIndex

      QuestionReviewCard(
        questionNumber = index + 1,
        question = question,
        userSelectedIndex = userSelected,
        isCorrect = isCorrect
      )
    }
    }

    if (result.score >= 60) {
      ConfettiCelebrationOverlay()
    }
  }
}

@Composable
fun CelebrationCard(
  score: Int,
  starsEarned: Int,
  title: String,
  message: String,
  subjectEmoji: String,
  subjectName: String
) {
  Box(
    modifier = Modifier
      .fillMaxWidth()
      .background(
        brush = Brush.verticalGradient(
          colors = listOf(
            SkyBluePrimary,
            Color(0xFF1D4ED8),
            MaterialTheme.colorScheme.background
          )
        )
      )
      .statusBarsPadding()
      .padding(start = 20.dp, end = 20.dp, top = 16.dp, bottom = 16.dp)
  ) {
    Card(
      modifier = Modifier
        .fillMaxWidth()
        .shadow(8.dp, RoundedCornerShape(24.dp)),
      shape = RoundedCornerShape(24.dp),
      colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
    ) {
      Column(
        modifier = Modifier
          .fillMaxWidth()
          .padding(20.dp),
        horizontalAlignment = Alignment.CenterHorizontally
      ) {
        // Trophy Badge
        Box(
          modifier = Modifier
            .size(72.dp)
            .clip(CircleShape)
            .background(StarGoldSoft)
            .border(3.dp, StarGold, CircleShape),
          contentAlignment = Alignment.Center
        ) {
          Icon(
            imageVector = Icons.Default.EmojiEvents,
            contentDescription = "Piala",
            tint = Color(0xFFD97706),
            modifier = Modifier.size(42.dp)
          )
        }

        Spacer(modifier = Modifier.height(10.dp))

        // Stars Row (1 - 3 stars)
        Row(
          horizontalArrangement = Arrangement.spacedBy(6.dp),
          verticalAlignment = Alignment.CenterVertically
        ) {
          for (i in 1..3) {
            Icon(
              imageVector = Icons.Default.Star,
              contentDescription = null,
              tint = if (i <= starsEarned) StarGold else Color(0xFFCBD5E1),
              modifier = Modifier.size(28.dp)
            )
          }
        }

        Spacer(modifier = Modifier.height(8.dp))

        Text(
          text = title,
          style = MaterialTheme.typography.titleLarge,
          fontWeight = FontWeight.Bold,
          color = MaterialTheme.colorScheme.onSurface
        )

        Spacer(modifier = Modifier.height(4.dp))

        Text(
          text = "$subjectEmoji $subjectName",
          style = MaterialTheme.typography.labelMedium,
          fontWeight = FontWeight.SemiBold,
          color = SkyBluePrimary
        )

        Spacer(modifier = Modifier.height(14.dp))

        // Big Score Pill
        val isDark = androidx.compose.foundation.isSystemInDarkTheme()
        val pillBgColor = when {
          score >= 70 -> if (isDark) Color(0xFF064E3B) else Color(0xFFDCFCE7)
          else -> if (isDark) Color(0xFF451A03) else Color(0xFFFEF3C7)
        }
        val scoreColor = when {
          score >= 70 -> if (isDark) Color(0xFF4ADE80) else Color(0xFF15803D)
          else -> if (isDark) Color(0xFFFBBF24) else Color(0xFFB45309)
        }
        val maxScoreColor = if (isDark) Color(0xFFE2E8F0) else Color(0xFF64748B)

        Surface(
          shape = RoundedCornerShape(20.dp),
          color = pillBgColor,
          border = androidx.compose.foundation.BorderStroke(
            1.5.dp,
            if (score >= 70) SuccessGreen else StarGold
          )
        ) {
          Row(
            modifier = Modifier.padding(horizontal = 24.dp, vertical = 10.dp),
            verticalAlignment = Alignment.Bottom
          ) {
            Text(
              text = "$score",
              style = MaterialTheme.typography.headlineLarge,
              fontWeight = FontWeight.ExtraBold,
              color = scoreColor,
              fontSize = 44.sp
            )
            Text(
              text = " / 100",
              style = MaterialTheme.typography.titleLarge,
              fontWeight = FontWeight.Bold,
              color = maxScoreColor,
              modifier = Modifier.padding(bottom = 6.dp)
            )
          }
        }

        Spacer(modifier = Modifier.height(12.dp))

        Text(
          text = message,
          style = MaterialTheme.typography.bodyMedium,
          color = MaterialTheme.colorScheme.onSurfaceVariant,
          textAlign = androidx.compose.ui.text.style.TextAlign.Center,
          modifier = Modifier.padding(horizontal = 12.dp)
        )
      }
    }
  }
}

@Composable
fun MetricsSummarySection(result: QuizResult) {
  Row(
    modifier = Modifier
      .fillMaxWidth()
      .padding(horizontal = 20.dp, vertical = 8.dp),
    horizontalArrangement = Arrangement.spacedBy(10.dp)
  ) {
    // Benar
    MetricCard(
      title = "Benar",
      value = "${result.correctCount}",
      iconBg = Color(0xFFDCFCE7),
      iconColor = SuccessGreen,
      isCorrect = true,
      modifier = Modifier.weight(1f)
    )

    // Salah
    MetricCard(
      title = "Salah",
      value = "${result.wrongCount}",
      iconBg = Color(0xFFFEE2E2),
      iconColor = ErrorRed,
      isCorrect = false,
      modifier = Modifier.weight(1f)
    )

    // Waktu
    val mins = result.timeSpentSeconds / 60
    val secs = result.timeSpentSeconds % 60
    val timeStr = if (mins > 0) "${mins}m ${secs}d" else "${secs}d"

    MetricCard(
      title = "Waktu",
      value = timeStr,
      iconBg = Color(0xFFEFF6FF),
      iconColor = SkyBluePrimary,
      isTimer = true,
      modifier = Modifier.weight(1f)
    )
  }
}

@Composable
fun MetricCard(
  title: String,
  value: String,
  iconBg: Color,
  iconColor: Color,
  isCorrect: Boolean = false,
  isTimer: Boolean = false,
  modifier: Modifier = Modifier
) {
  Card(
    modifier = modifier.shadow(2.dp, RoundedCornerShape(16.dp)),
    shape = RoundedCornerShape(16.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
  ) {
    Column(
      modifier = Modifier
        .fillMaxWidth()
        .padding(12.dp),
      horizontalAlignment = Alignment.CenterHorizontally
    ) {
      Box(
        modifier = Modifier
          .size(34.dp)
          .clip(CircleShape)
          .background(iconBg),
        contentAlignment = Alignment.Center
      ) {
        if (isTimer) {
          Icon(
            imageVector = Icons.Default.Timer,
            contentDescription = null,
            tint = iconColor,
            modifier = Modifier.size(18.dp)
          )
        } else if (isCorrect) {
          Icon(
            imageVector = Icons.Default.Check,
            contentDescription = null,
            tint = iconColor,
            modifier = Modifier.size(18.dp)
          )
        } else {
          Icon(
            imageVector = Icons.Default.Close,
            contentDescription = null,
            tint = iconColor,
            modifier = Modifier.size(18.dp)
          )
        }
      }

      Spacer(modifier = Modifier.height(8.dp))

      Text(
        text = value,
        style = MaterialTheme.typography.titleMedium,
        fontWeight = FontWeight.Bold,
        color = MaterialTheme.colorScheme.onSurface
      )

      Text(
        text = title,
        style = MaterialTheme.typography.labelSmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant
      )
    }
  }
}

@Composable
fun ResultActionButtons(
  nextTopic: String?,
  hasLevelSelection: Boolean,
  isPassed: Boolean = true,
  onNextLevelClick: () -> Unit,
  onSelectLevelClick: () -> Unit,
  onShareClick: () -> Unit,
  onRestartClick: () -> Unit,
  onHomeClick: () -> Unit
) {
  Column(
    modifier = Modifier
      .fillMaxWidth()
      .padding(horizontal = 20.dp, vertical = 12.dp),
    verticalArrangement = Arrangement.spacedBy(10.dp)
  ) {
    // 1. Next Level Button (Hanya jika siswa lulus nilai >= 60 dan ada level berikutnya)
    if (nextTopic != null && isPassed) {
      Button(
        onClick = onNextLevelClick,
        shape = RoundedCornerShape(16.dp),
        colors = ButtonDefaults.buttonColors(containerColor = SuccessGreen),
        modifier = Modifier
          .fillMaxWidth()
          .height(52.dp)
          .testTag("next_level_button")
      ) {
        Icon(
          imageVector = Icons.Default.PlayArrow,
          contentDescription = "Level Berikutnya",
          tint = Color.White,
          modifier = Modifier.size(24.dp)
        )
        Spacer(modifier = Modifier.width(8.dp))
        Text(
          text = "Level Berikutnya 🚀",
          style = MaterialTheme.typography.titleMedium,
          color = Color.White,
          fontWeight = FontWeight.Bold
        )
      }
    } else if (nextTopic != null && !isPassed) {
      // Jika TIDAK LULUS (<60): Tombol Utama menjadi "Ulangi Level Ini" (Warna Oranye Cerah)
      Button(
        onClick = onRestartClick,
        shape = RoundedCornerShape(16.dp),
        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFFF7043)),
        modifier = Modifier
          .fillMaxWidth()
          .height(52.dp)
          .testTag("retry_level_button")
      ) {
        Icon(
          imageVector = Icons.Default.Refresh,
          contentDescription = "Ulangi Level",
          tint = Color.White,
          modifier = Modifier.size(22.dp)
        )
        Spacer(modifier = Modifier.width(8.dp))
        Text(
          text = "Ulangi Level Ini (Target Nilai 60) 💪",
          style = MaterialTheme.typography.titleMedium,
          color = Color.White,
          fontWeight = FontWeight.Bold
        )
      }
    } else if (hasLevelSelection && isPassed) {
      // Completed all levels in this class
      Button(
        onClick = onSelectLevelClick,
        shape = RoundedCornerShape(16.dp),
        colors = ButtonDefaults.buttonColors(containerColor = SkyBluePrimary),
        modifier = Modifier
          .fillMaxWidth()
          .height(52.dp)
          .testTag("all_levels_button")
      ) {
        Icon(
          imageVector = Icons.Default.Star,
          contentDescription = "Pilih Level",
          tint = Color.White,
          modifier = Modifier.size(20.dp)
        )
        Spacer(modifier = Modifier.width(8.dp))
        Text(
          text = "Semua Level Selesai! Pilih Level Lain 🎯",
          style = MaterialTheme.typography.titleMedium,
          color = Color.White,
          fontWeight = FontWeight.Bold
        )
      }
    }

    // 2. Share Button (prominent)
    Button(
      onClick = onShareClick,
      shape = RoundedCornerShape(16.dp),
      colors = ButtonDefaults.buttonColors(containerColor = StarGold),
      modifier = Modifier
        .fillMaxWidth()
        .height(52.dp)
        .testTag("share_result_button")
    ) {
      Icon(
        imageVector = Icons.Default.Share,
        contentDescription = "Bagikan",
        tint = Color.White,
        modifier = Modifier.size(20.dp)
      )
      Spacer(modifier = Modifier.width(8.dp))
      Text(
        text = "Bagikan Pencapaian 📤",
        style = MaterialTheme.typography.titleMedium,
        color = Color.White,
        fontWeight = FontWeight.Bold
      )
    }

    // 3. Navigation Buttons Row
    Row(
      modifier = Modifier.fillMaxWidth(),
      horizontalArrangement = Arrangement.spacedBy(10.dp)
    ) {
      // Coba Lagi Button
      OutlinedButton(
        onClick = onRestartClick,
        shape = RoundedCornerShape(16.dp),
        modifier = Modifier
          .weight(1f)
          .height(50.dp)
          .testTag("restart_quiz_button")
      ) {
        Icon(
          imageVector = Icons.Default.Refresh,
          contentDescription = null,
          modifier = Modifier.size(18.dp)
        )
        Spacer(modifier = Modifier.width(6.dp))
        Text(text = "Coba Lagi", fontWeight = FontWeight.SemiBold)
      }

      if (hasLevelSelection && nextTopic != null) {
        // Daftar Level Button
        OutlinedButton(
          onClick = onSelectLevelClick,
          shape = RoundedCornerShape(16.dp),
          modifier = Modifier
            .weight(1f)
            .height(50.dp)
            .testTag("level_list_button")
        ) {
          Icon(
            imageVector = Icons.AutoMirrored.Filled.List,
            contentDescription = null,
            modifier = Modifier.size(18.dp)
          )
          Spacer(modifier = Modifier.width(4.dp))
          Text(text = "Level", fontWeight = FontWeight.SemiBold)
        }
      }

      // Kembali ke Beranda Button
      Button(
        onClick = onHomeClick,
        shape = RoundedCornerShape(16.dp),
        colors = ButtonDefaults.buttonColors(containerColor = SkyBluePrimary),
        modifier = Modifier
          .weight(1f)
          .height(50.dp)
          .testTag("back_home_button")
      ) {
        Icon(
          imageVector = Icons.Default.Home,
          contentDescription = null,
          tint = Color.White,
          modifier = Modifier.size(18.dp)
        )
        Spacer(modifier = Modifier.width(if (hasLevelSelection && nextTopic != null) 4.dp else 6.dp))
        Text(text = "Beranda", fontWeight = FontWeight.Bold, color = Color.White)
      }
    }
  }
}

@Composable
fun QuestionReviewCard(
  questionNumber: Int,
  question: com.example.model.Question,
  userSelectedIndex: Int?,
  isCorrect: Boolean
) {
  val statusColor = if (isCorrect) SuccessGreen else ErrorRed
  val statusBg = if (isCorrect) Color(0xFFDCFCE7) else Color(0xFFFEE2E2)

  Card(
    modifier = Modifier
      .fillMaxWidth()
      .padding(horizontal = 20.dp, vertical = 6.dp)
      .shadow(2.dp, RoundedCornerShape(18.dp)),
    shape = RoundedCornerShape(18.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
    border = androidx.compose.foundation.BorderStroke(1.dp, CardBorder)
  ) {
    Column(modifier = Modifier.padding(16.dp)) {
      // Header: Nomor & Status Benar/Salah
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
      ) {
        Text(
          text = "Soal #$questionNumber (${question.topic})",
          style = MaterialTheme.typography.titleSmall,
          fontWeight = FontWeight.Bold,
          color = MaterialTheme.colorScheme.onSurface,
          modifier = Modifier
            .weight(1f)
            .padding(end = 8.dp)
        )

        Surface(
          shape = RoundedCornerShape(8.dp),
          color = statusBg
        ) {
          Row(
            modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
            verticalAlignment = Alignment.CenterVertically
          ) {
            Icon(
              imageVector = if (isCorrect) Icons.Default.Check else Icons.Default.Close,
              contentDescription = null,
              tint = statusColor,
              modifier = Modifier.size(14.dp)
            )
            Spacer(modifier = Modifier.width(4.dp))
            Text(
              text = if (isCorrect) "Benar" else "Salah",
              style = MaterialTheme.typography.labelSmall,
              color = statusColor,
              fontWeight = FontWeight.Bold,
              maxLines = 1,
              softWrap = false
            )
          }
        }
      }

      Spacer(modifier = Modifier.height(8.dp))

      Text(
        text = question.questionText,
        style = MaterialTheme.typography.bodyMedium,
        color = MaterialTheme.colorScheme.onSurface,
        fontWeight = FontWeight.Medium
      )

      Spacer(modifier = Modifier.height(10.dp))

      // User's answer vs Correct answer
      val userSelectedText = if (userSelectedIndex != null && userSelectedIndex in question.options.indices) {
        question.options[userSelectedIndex]
      } else {
        "(Tidak dijawab)"
      }
      val correctText = question.options[question.correctAnswerIndex]

      Surface(
        shape = RoundedCornerShape(10.dp),
        color = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f),
        modifier = Modifier.fillMaxWidth()
      ) {
        Column(modifier = Modifier.padding(10.dp)) {
          Text(
            text = "Jawaban Kamu: $userSelectedText",
            style = MaterialTheme.typography.bodySmall,
            color = if (isCorrect) Color(0xFF15803D) else Color(0xFFB91C1C),
            fontWeight = FontWeight.SemiBold
          )

          if (!isCorrect) {
            Spacer(modifier = Modifier.height(4.dp))
            Text(
              text = "Kunci Jawaban: $correctText",
              style = MaterialTheme.typography.bodySmall,
              color = Color(0xFF15803D),
              fontWeight = FontWeight.Bold
            )
          }
        }
      }

      Spacer(modifier = Modifier.height(8.dp))

      // Pembahasan
      Row(verticalAlignment = Alignment.Top) {
        Text(text = "💡", fontSize = 14.sp)
        Spacer(modifier = Modifier.width(6.dp))
        Text(
          text = question.explanation,
          style = MaterialTheme.typography.bodySmall,
          color = MaterialTheme.colorScheme.onSurfaceVariant
        )
      }
    }
  }
}

private fun shareAchievement(context: Context, result: QuizResult) {
  val shareText = buildString {
    append("🎉 Hore! Aku baru saja menyelesaikan latihan soal di Aplikasi 'Kecil Pintar'!\n\n")
    append("📚 Mata Pelajaran: ${result.subject.displayName} (${result.gradeLevel.shortLabel})\n")
    append("⭐ Skor Akhir: ${result.score}/100\n")
    append("✅ Jawaban Benar: ${result.correctCount} dari ${result.totalQuestions}\n\n")
    append("Ayo terus asah otak dan belajar ceria bersama Kecil Pintar! 🌟🧠")
  }

  val intent = Intent(Intent.ACTION_SEND).apply {
    type = "text/plain"
    putExtra(Intent.EXTRA_SUBJECT, "Pencapaian Kuis Kecil Pintar")
    putExtra(Intent.EXTRA_TEXT, shareText)
  }
  context.startActivity(Intent.createChooser(intent, "Bagikan Skor Pencapaian"))
}
