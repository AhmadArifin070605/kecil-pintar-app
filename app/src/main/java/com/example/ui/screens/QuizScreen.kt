package com.example.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Lightbulb
import androidx.compose.material.icons.filled.Timer
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.compositeOver
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.model.Question
import com.example.model.Subject
import com.example.ui.theme.CardBorder
import com.example.ui.theme.DeepNavy
import com.example.ui.theme.SkyBluePrimary
import com.example.ui.theme.StarGold
import com.example.ui.theme.StarGoldSoft
import com.example.ui.theme.SuccessGreen
import com.example.util.SoundEffectsManager
import com.example.viewmodel.QuizSessionState

@Composable
fun QuizScreen(
  session: QuizSessionState,
  onSelectOption: (Int) -> Unit,
  onNextQuestion: () -> Unit,
  onPrevQuestion: () -> Unit,
  onJumpQuestion: (Int) -> Unit,
  onToggleHint: () -> Unit,
  onFinishQuiz: () -> Unit,
  onExitQuiz: () -> Unit,
  onRetryLoad: (() -> Unit)? = null,
  soundEnabled: Boolean = true,
  modifier: Modifier = Modifier
) {
  var showExitDialog by remember { mutableStateOf(false) }
  val context = androidx.compose.ui.platform.LocalContext.current

  val questions = session.questions
  if (questions.isEmpty()) {
    Box(
      modifier = modifier
        .fillMaxSize()
        .background(
          brush = Brush.verticalGradient(
            colors = listOf(
              SkyBluePrimary.copy(alpha = 0.18f),
              MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.35f),
              MaterialTheme.colorScheme.background
            )
          )
        )
        .padding(24.dp),
      contentAlignment = Alignment.Center
    ) {
      Card(
        shape = RoundedCornerShape(26.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
        border = androidx.compose.foundation.BorderStroke(
          width = 1.dp,
          color = MaterialTheme.colorScheme.outline.copy(alpha = 0.2f)
        ),
        modifier = Modifier.fillMaxWidth()
      ) {
        if (session.isLoading) {
          Column(
            modifier = Modifier.padding(horizontal = 28.dp, vertical = 34.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(16.dp)
          ) {
            Box(
              modifier = Modifier
                .size(76.dp)
                .clip(CircleShape)
                .background(SkyBluePrimary.copy(alpha = 0.12f)),
              contentAlignment = Alignment.Center
            ) {
              CircularProgressIndicator(
                modifier = Modifier.size(56.dp),
                color = SkyBluePrimary,
                strokeWidth = 3.5.dp
              )
              Icon(
                imageVector = Icons.Default.AutoAwesome,
                contentDescription = null,
                tint = SkyBluePrimary,
                modifier = Modifier.size(28.dp)
              )
            }

            Text(
              text = "Sedang Menyiapkan Soal Kuis...",
              style = MaterialTheme.typography.titleMedium,
              fontWeight = FontWeight.Bold,
              color = MaterialTheme.colorScheme.onSurface,
              textAlign = androidx.compose.ui.text.style.TextAlign.Center
            )

            Text(
              text = "Mohon tunggu sebentar, kuis akan otomatis dimulai saat materi siap.",
              style = MaterialTheme.typography.bodyMedium,
              color = MaterialTheme.colorScheme.onSurfaceVariant,
              textAlign = androidx.compose.ui.text.style.TextAlign.Center
            )
          }
        } else {
          Column(
            modifier = Modifier.padding(horizontal = 28.dp, vertical = 30.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(14.dp)
          ) {
            Box(
              modifier = Modifier
                .size(72.dp)
                .clip(CircleShape)
                .background(Color(0xFFFEE2E2)),
              contentAlignment = Alignment.Center
            ) {
              Text(text = "📡", fontSize = 34.sp)
            }

            Text(
              text = "Koneksi Internet Terputus",
              style = MaterialTheme.typography.titleMedium,
              fontWeight = FontWeight.Bold,
              color = MaterialTheme.colorScheme.onSurface,
              textAlign = androidx.compose.ui.text.style.TextAlign.Center
            )

            Text(
              text = "Aplikasi membutuhkan koneksi data atau Wi-Fi untuk mengambil soal dari server. Pastikan internetmu aktif lalu coba lagi!",
              style = MaterialTheme.typography.bodyMedium,
              color = MaterialTheme.colorScheme.onSurfaceVariant,
              textAlign = androidx.compose.ui.text.style.TextAlign.Center
            )

            Spacer(modifier = Modifier.height(4.dp))

            Row(
              modifier = Modifier.fillMaxWidth(),
              horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
              OutlinedButton(
                onClick = onExitQuiz,
                shape = RoundedCornerShape(14.dp),
                modifier = Modifier
                  .weight(1f)
                  .height(48.dp)
              ) {
                Text("Kembali", fontWeight = FontWeight.SemiBold)
              }

              Button(
                onClick = { onRetryLoad?.invoke() },
                shape = RoundedCornerShape(14.dp),
                colors = ButtonDefaults.buttonColors(containerColor = SkyBluePrimary),
                modifier = Modifier
                  .weight(1f)
                  .height(48.dp)
              ) {
                Icon(
                  imageVector = Icons.Default.Refresh,
                  contentDescription = null,
                  tint = Color.White,
                  modifier = Modifier.size(18.dp)
                )
                Spacer(modifier = Modifier.width(6.dp))
                Text("Coba Lagi", color = Color.White, fontWeight = FontWeight.Bold)
              }
            }
          }
        }
      }
    }
    return
  }

  val currentQuestion = questions.getOrElse(session.currentIndex) { questions.first() }
  val displaySubject = currentQuestion.subject
  val totalQuestions = questions.size
  val selectedOption = session.userAnswers[session.currentIndex]
  val isLastQuestion = session.currentIndex == totalQuestions - 1

  // Animated progress calculation
  val progressTarget = ((session.currentIndex + 1).toFloat() / totalQuestions.toFloat())
  val animatedProgress by animateFloatAsState(
    targetValue = progressTarget,
    animationSpec = tween(300, easing = FastOutSlowInEasing),
    label = "quiz_progress"
  )

  // Timer format (mm:ss)
  val minutes = session.timeRemainingSeconds / 60
  val seconds = session.timeRemainingSeconds % 60
  val timerFormatted = String.format("%02d:%02d", minutes, seconds)
  val isTimerLow = session.timeRemainingSeconds <= 20

  val timerBgColor by animateColorAsState(
    targetValue = if (isTimerLow) Color(0xFFFEE2E2) else Color(0xFFEFF6FF),
    label = "timer_bg"
  )
  val timerTextColor = if (isTimerLow) Color(0xFFDC2626) else SkyBluePrimary

  Column(
    modifier = modifier
      .fillMaxSize()
      .background(
        brush = Brush.verticalGradient(
          colors = listOf(
            displaySubject.primaryColor.copy(alpha = 0.08f),
            MaterialTheme.colorScheme.background,
            MaterialTheme.colorScheme.background
          )
        )
      )
      .testTag("quiz_screen_container")
  ) {
    // 1. Top Header Bar
    Surface(
      color = MaterialTheme.colorScheme.surface,
      shadowElevation = 2.dp,
      modifier = Modifier
        .fillMaxWidth()
        .statusBarsPadding()
    ) {
      Row(
        modifier = Modifier
          .fillMaxWidth()
          .padding(horizontal = 16.dp, vertical = 10.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
      ) {
        // Exit button
        IconButton(
          onClick = { showExitDialog = true },
          modifier = Modifier.testTag("exit_quiz_button")
        ) {
          Icon(
            imageVector = Icons.Default.Close,
            contentDescription = "Keluar Kuis",
            tint = MaterialTheme.colorScheme.onSurface
          )
        }

        // Subject & Grade Chip
        Box(
          modifier = Modifier.weight(1f).padding(horizontal = 8.dp),
          contentAlignment = Alignment.Center
        ) {
          Surface(
            shape = RoundedCornerShape(12.dp),
            color = displaySubject.softColor
          ) {
            Row(
              modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp),
              verticalAlignment = Alignment.CenterVertically
            ) {
              Text(text = displaySubject.emoji, fontSize = 16.sp)
              Spacer(modifier = Modifier.width(6.dp))
              Text(
                text = "${displaySubject.displayName} (${currentQuestion.gradeLevel.shortLabel})",
                style = MaterialTheme.typography.labelLarge,
                color = displaySubject.darkColor,
                fontWeight = FontWeight.Bold,
                maxLines = 1,
                overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis
              )
            }
          }
        }

        // Friendly Timer Pill
        Surface(
          shape = RoundedCornerShape(20.dp),
          color = timerBgColor,
          border = if (isTimerLow) androidx.compose.foundation.BorderStroke(1.5.dp, Color(0xFFEF4444)) else null,
          modifier = Modifier.testTag("timer_pill")
        ) {
          Row(
            modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically
          ) {
            Icon(
              imageVector = Icons.Default.Timer,
              contentDescription = "Timer",
              tint = timerTextColor,
              modifier = Modifier.size(16.dp)
            )
            Spacer(modifier = Modifier.width(4.dp))
            Text(
              text = timerFormatted,
              style = MaterialTheme.typography.labelMedium,
              color = timerTextColor,
              fontWeight = FontWeight.Bold
            )
          }
        }
      }
    }

    // 2. Progress Indicator & Question Numbers
    Column(
      modifier = Modifier
        .fillMaxWidth()
        .padding(horizontal = 20.dp, vertical = 10.dp)
    ) {
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
      ) {
        Text(
          text = "Soal ${session.currentIndex + 1} dari $totalQuestions",
          style = MaterialTheme.typography.titleMedium,
          color = MaterialTheme.colorScheme.onBackground,
          fontWeight = FontWeight.Bold
        )

        val answeredCount = session.userAnswers.size
        Text(
          text = "$answeredCount Terjawab",
          style = MaterialTheme.typography.labelMedium,
          color = displaySubject.primaryColor,
          fontWeight = FontWeight.SemiBold
        )
      }

      Spacer(modifier = Modifier.height(8.dp))

      LinearProgressIndicator(
        progress = { animatedProgress },
        modifier = Modifier
          .fillMaxWidth()
          .height(10.dp)
          .clip(RoundedCornerShape(5.dp)),
        color = displaySubject.primaryColor,
        trackColor = displaySubject.softColor
      )

      Spacer(modifier = Modifier.height(10.dp))

      // Number jump pills
      LazyRow(
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        modifier = Modifier.fillMaxWidth()
      ) {
        items(totalQuestions) { index ->
          val isCurrent = index == session.currentIndex
          val isAnswered = session.userAnswers.containsKey(index)
          val pillBg = when {
            isCurrent -> displaySubject.primaryColor
            isAnswered -> SuccessGreen.copy(alpha = 0.2f)
            else -> MaterialTheme.colorScheme.surfaceVariant
          }
          val pillText = when {
            isCurrent -> Color.White
            isAnswered -> Color(0xFF15803D)
            else -> MaterialTheme.colorScheme.onSurfaceVariant
          }

          Box(
            modifier = Modifier
              .size(34.dp)
              .clip(CircleShape)
              .background(pillBg)
              .clickable { onJumpQuestion(index) }
              .testTag("jump_question_$index"),
            contentAlignment = Alignment.Center
          ) {
            Text(
              text = "${index + 1}",
              style = MaterialTheme.typography.labelMedium,
              color = pillText,
              fontWeight = if (isCurrent) FontWeight.Bold else FontWeight.Medium
            )
          }
        }
      }
    }

    // 3. Scrollable Question & Options Content
    Column(
      modifier = Modifier
        .weight(1f)
        .verticalScroll(rememberScrollState())
        .padding(horizontal = 20.dp, vertical = 6.dp)
    ) {
      // Question Card
      Card(
        modifier = Modifier
          .fillMaxWidth()
          .shadow(4.dp, RoundedCornerShape(20.dp)),
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
      ) {
        Column(modifier = Modifier.padding(20.dp)) {
          // Topic & Grade tags
          Row(
            modifier = Modifier.padding(bottom = 10.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.CenterVertically
          ) {
            Surface(
              shape = RoundedCornerShape(8.dp),
              color = displaySubject.primaryColor
            ) {
              Text(
                text = currentQuestion.gradeLevel.label,
                style = MaterialTheme.typography.labelSmall,
                color = Color.White,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
              )
            }

            Surface(
              shape = RoundedCornerShape(8.dp),
              color = displaySubject.softColor
            ) {
              Text(
                text = currentQuestion.topic,
                style = MaterialTheme.typography.labelSmall,
                color = displaySubject.darkColor,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
              )
            }
          }

          Text(
            text = currentQuestion.questionText,
            style = MaterialTheme.typography.titleLarge,
            color = MaterialTheme.colorScheme.onSurface,
            fontWeight = FontWeight.SemiBold,
            lineHeight = 28.sp
          )
        }
      }

      Spacer(modifier = Modifier.height(16.dp))

      // Hint Toggle Banner
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.End
      ) {
        Surface(
          shape = RoundedCornerShape(14.dp),
          color = StarGoldSoft,
          modifier = Modifier
            .clickable {
              if (!session.showHint) {
                SoundEffectsManager.playHintSound(soundEnabled)
              }
              onToggleHint()
            }
            .testTag("hint_button")
        ) {
          Row(
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp),
            verticalAlignment = Alignment.CenterVertically
          ) {
            Icon(
              imageVector = Icons.Default.Lightbulb,
              contentDescription = "Petunjuk",
              tint = Color(0xFFB45309),
              modifier = Modifier.size(16.dp)
            )
            Spacer(modifier = Modifier.width(6.dp))
            Text(
              text = if (session.showHint) "Sembunyikan Petunjuk" else "Butuh Petunjuk? 💡",
              style = MaterialTheme.typography.labelMedium,
              color = Color(0xFFB45309),
              fontWeight = FontWeight.Bold
            )
          }
        }
      }

      // Animated Hint Box
      AnimatedVisibility(visible = session.showHint) {
        Card(
          modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 8.dp),
          shape = RoundedCornerShape(16.dp),
          colors = CardDefaults.cardColors(containerColor = Color(0xFFFEF9C3)),
          border = androidx.compose.foundation.BorderStroke(1.dp, Color(0xFFFDE047))
        ) {
          Row(
            modifier = Modifier.padding(14.dp),
            verticalAlignment = Alignment.Top
          ) {
            Text(text = "💡", fontSize = 20.sp)
            Spacer(modifier = Modifier.width(10.dp))
            Column {
              Text(
                text = "Tips Pintar:",
                style = MaterialTheme.typography.labelMedium,
                fontWeight = FontWeight.Bold,
                color = Color(0xFF854D0E)
              )
              Text(
                text = currentQuestion.hint,
                style = MaterialTheme.typography.bodyMedium,
                color = Color(0xFF713F12)
              )
            }
          }
        }
      }

      Spacer(modifier = Modifier.height(8.dp))

      // Multiple Choice Options (A, B, C, D)
      val optionPrefixes = listOf("A", "B", "C", "D")
      currentQuestion.options.forEachIndexed { optIndex, optionText ->
        val isSelected = selectedOption == optIndex
        val optionLetter = optionPrefixes.getOrElse(optIndex) { "${optIndex + 1}" }

        QuizOptionCard(
          letter = optionLetter,
          text = optionText,
          isSelected = isSelected,
          subject = displaySubject,
          onClick = {
            SoundEffectsManager.playClickSound(context, soundEnabled)
            onSelectOption(optIndex)
          }
        )

        Spacer(modifier = Modifier.height(12.dp))
      }
    }

    // 4. Bottom Navigation Action Row
    Surface(
      color = MaterialTheme.colorScheme.surface,
      shadowElevation = 8.dp,
      modifier = Modifier
        .fillMaxWidth()
        .navigationBarsPadding()
    ) {
      Row(
        modifier = Modifier
          .fillMaxWidth()
          .padding(horizontal = 20.dp, vertical = 10.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
      ) {
        // Prev button
        OutlinedButton(
          onClick = onPrevQuestion,
          enabled = session.currentIndex > 0,
          shape = RoundedCornerShape(16.dp),
          modifier = Modifier
            .height(48.dp)
            .testTag("quiz_prev_button")
        ) {
          Icon(
            imageVector = Icons.AutoMirrored.Filled.ArrowBack,
            contentDescription = null,
            modifier = Modifier.size(18.dp)
          )
          Spacer(modifier = Modifier.width(6.dp))
          Text(text = "Sebelumnya", fontWeight = FontWeight.SemiBold)
        }

        Spacer(modifier = Modifier.width(12.dp))

        // Next or Finish button
        if (isLastQuestion) {
          Button(
            onClick = onFinishQuiz,
            shape = RoundedCornerShape(16.dp),
            colors = ButtonDefaults.buttonColors(containerColor = SuccessGreen),
            modifier = Modifier
              .weight(1f)
              .height(48.dp)
              .testTag("quiz_finish_button")
          ) {
            Icon(
              imageVector = Icons.Default.CheckCircle,
              contentDescription = null,
              tint = Color.White,
              modifier = Modifier.size(20.dp)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
              text = "Selesai & Kumpulkan",
              style = MaterialTheme.typography.titleMedium,
              color = Color.White,
              fontWeight = FontWeight.Bold
            )
          }
        } else {
          Button(
            onClick = onNextQuestion,
            shape = RoundedCornerShape(16.dp),
            colors = ButtonDefaults.buttonColors(containerColor = displaySubject.primaryColor),
            modifier = Modifier
              .weight(1f)
              .height(48.dp)
              .testTag("quiz_next_button")
          ) {
            Text(
              text = "Lanjut Soal",
              style = MaterialTheme.typography.titleMedium,
              color = Color.White,
              fontWeight = FontWeight.Bold
            )
            Spacer(modifier = Modifier.width(6.dp))
            Icon(
              imageVector = Icons.AutoMirrored.Filled.ArrowForward,
              contentDescription = null,
              modifier = Modifier.size(18.dp)
            )
          }
        }
      }
    }
  }

  // Exit confirmation dialog
  if (showExitDialog) {
    AlertDialog(
      onDismissRequest = { showExitDialog = false },
      title = {
        Text("Keluar dari Latihan?", fontWeight = FontWeight.Bold)
      },
      text = {
        Text("Progres latihan dan jawabanmu saat ini belum tersimpan jika keluar sekarang.")
      },
      confirmButton = {
        Button(
          onClick = {
            showExitDialog = false
            onExitQuiz()
          },
          colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFEF4444))
        ) {
          Text("Ya, Keluar", color = Color.White)
        }
      },
      dismissButton = {
        TextButton(onClick = { showExitDialog = false }) {
          Text("Lanjut Latihan")
        }
      }
    )
  }
}

@Composable
fun QuizOptionCard(
  letter: String,
  text: String,
  isSelected: Boolean,
  subject: Subject,
  onClick: () -> Unit
) {
  val borderColor = if (isSelected) subject.primaryColor else CardBorder
  val bgColor by animateColorAsState(
    targetValue = if (isSelected) {
      subject.primaryColor.copy(alpha = 0.16f).compositeOver(MaterialTheme.colorScheme.surface)
    } else {
      MaterialTheme.colorScheme.surface
    },
    label = "opt_bg"
  )
  val letterBg = if (isSelected) subject.primaryColor else MaterialTheme.colorScheme.surfaceVariant
  val letterText = if (isSelected) Color.White else MaterialTheme.colorScheme.onSurfaceVariant
  val contentTextColor = MaterialTheme.colorScheme.onSurface

  Card(
    modifier = Modifier
      .fillMaxWidth()
      .shadow(if (isSelected) 4.dp else 1.dp, RoundedCornerShape(18.dp))
      .clickable(onClick = onClick)
      .testTag("option_$letter"),
    shape = RoundedCornerShape(18.dp),
    colors = CardDefaults.cardColors(containerColor = bgColor),
    border = androidx.compose.foundation.BorderStroke(if (isSelected) 2.dp else 1.dp, borderColor)
  ) {
    Row(
      modifier = Modifier
        .fillMaxWidth()
        .padding(16.dp),
      verticalAlignment = Alignment.CenterVertically
    ) {
      // Letter Badge (A, B, C, D)
      Box(
        modifier = Modifier
          .size(42.dp)
          .clip(CircleShape)
          .background(letterBg),
        contentAlignment = Alignment.Center
      ) {
        Text(
          text = letter,
          style = MaterialTheme.typography.titleMedium,
          color = letterText,
          fontWeight = FontWeight.Bold
        )
      }

      Spacer(modifier = Modifier.width(14.dp))

      // Option Text
      Text(
        text = text,
        style = MaterialTheme.typography.bodyLarge,
        color = contentTextColor,
        fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Normal,
        modifier = Modifier.weight(1f)
      )

      // Selected checkmark indicator
      if (isSelected) {
        Spacer(modifier = Modifier.width(8.dp))
        Box(
          modifier = Modifier
            .size(26.dp)
            .clip(CircleShape)
            .background(subject.primaryColor),
          contentAlignment = Alignment.Center
        ) {
          Icon(
            imageVector = Icons.Default.Check,
            contentDescription = "Terpilih",
            tint = Color.White,
            modifier = Modifier.size(16.dp)
          )
        }
      }
    }
  }
}
