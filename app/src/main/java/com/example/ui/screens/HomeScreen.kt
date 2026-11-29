package com.example.ui.screens

import androidx.compose.animation.animateColorAsState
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
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.CameraAlt
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.filled.Description
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.LocalFireDepartment
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Psychology
import androidx.compose.material.icons.filled.School
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.Notifications
import androidx.compose.material.icons.filled.WarningAmber
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Bolt
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.QuizRepository
import com.example.model.GradeLevel
import com.example.model.Subject
import com.example.ui.theme.AiPurple
import com.example.ui.theme.AiPurpleDark
import com.example.ui.theme.AiPurpleSoft
import com.example.ui.theme.SkyBluePrimary
import com.example.ui.theme.StarGold
import com.example.ui.theme.StarGoldSoft
import com.example.ui.theme.bouncyClick
import com.example.viewmodel.KecilPintarUiState
import androidx.compose.material.icons.filled.Notifications

@Composable
fun HomeScreen(
  uiState: KecilPintarUiState,
  onSubjectClick: (Subject) -> Unit,
  onScanClick: () -> Unit,
  onDailyChallengeClick: () -> Unit,
  onGradeLevelChange: (GradeLevel) -> Unit,
  onViewBadgesClick: () -> Unit,
  onSettingsClick: () -> Unit = {},
  modifier: Modifier = Modifier
) {
  var showNotificationsDialog by androidx.compose.runtime.remember { androidx.compose.runtime.mutableStateOf(false) }
  val context = androidx.compose.ui.platform.LocalContext.current

  val notificationPermissionLauncher = androidx.activity.compose.rememberLauncherForActivityResult(
    contract = androidx.activity.result.contract.ActivityResultContracts.RequestPermission()
  ) { isGranted ->
    if (isGranted) {
      com.example.util.NotificationHelper.scheduleDailyReminder(context)
    }
  }

  androidx.compose.runtime.LaunchedEffect(Unit) {
    if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.TIRAMISU) {
      val hasPermission = androidx.core.content.ContextCompat.checkSelfPermission(
        context,
        android.Manifest.permission.POST_NOTIFICATIONS
      ) == android.content.pm.PackageManager.PERMISSION_GRANTED
      if (!hasPermission) {
        notificationPermissionLauncher.launch(android.Manifest.permission.POST_NOTIFICATIONS)
      } else {
        com.example.util.NotificationHelper.scheduleDailyReminder(context)
      }
    } else {
      com.example.util.NotificationHelper.scheduleDailyReminder(context)
    }
  }
  var hasReadNotifications by androidx.compose.runtime.remember {
    androidx.compose.runtime.mutableStateOf(com.example.data.StreakManager.isNotificationReadToday(context))
  }
  val streakStatus = androidx.compose.runtime.remember(uiState.userProfile.streakDays) {
    com.example.data.StreakManager.getStreakStatus(context)
  }

  // Hitung jumlah notifikasi aktif
  val notifCount = androidx.compose.runtime.remember(uiState.userProfile.streakDays, uiState.badges, uiState.userProfile.quizzesFinished, hasReadNotifications) {
    if (hasReadNotifications) {
      0
    } else {
      var count = 1 // Notifikasi 1: Tantangan Otak Harian selalu ada
      if (!streakStatus.isCompletedToday) count++ // Notifikasi 2: Peringatan Api Padam
      val hasLockedBadge = uiState.badges.any { badge ->
        !com.example.data.BadgeManager.isBadgeUnlocked(context, badge, uiState.userProfile.quizzesFinished)
      }
      if (hasLockedBadge) count++ // Notifikasi 3: Target Lencana Berikutnya
      count
    }
  }

  if (showNotificationsDialog) {
    androidx.compose.material3.AlertDialog(
      onDismissRequest = { showNotificationsDialog = false },
      title = {
        Row(verticalAlignment = Alignment.CenterVertically) {
          Icon(
            imageVector = Icons.Default.Notifications,
            contentDescription = null,
            tint = SkyBluePrimary,
            modifier = Modifier.size(24.dp)
          )
          Spacer(modifier = Modifier.width(8.dp))
          Text(text = "Pusat Notifikasi Belajar", fontWeight = FontWeight.Bold)
        }
      },
      text = {
        Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
          // 1. Notifikasi Status Streak
          if (!streakStatus.isCompletedToday) {
            Card(
              colors = CardDefaults.cardColors(
                containerColor = if (androidx.compose.foundation.isSystemInDarkTheme()) Color(0xFF431407) else Color(0xFFFFF7ED)
              ),
              shape = RoundedCornerShape(14.dp),
              modifier = Modifier.fillMaxWidth().border(1.dp, Color(0xFFF97316), RoundedCornerShape(14.dp))
            ) {
              Row(
                modifier = Modifier.padding(12.dp),
                verticalAlignment = Alignment.Top
              ) {
                Text(text = "🔥", style = MaterialTheme.typography.titleLarge)
                Spacer(modifier = Modifier.width(10.dp))
                Column {
                  Text(
                    text = "Awas! Api Belajarmu Berisiko Padam",
                    fontWeight = FontWeight.Bold,
                    color = if (androidx.compose.foundation.isSystemInDarkTheme()) Color(0xFFFFEDD5) else Color(0xFFC2410C),
                    style = MaterialTheme.typography.bodyMedium
                  )
                  Spacer(modifier = Modifier.height(3.dp))
                  Text(
                    text = "Kamu punya streak ${uiState.userProfile.streakDays} hari. Selesaikan minimal 1 kuis hari ini sebelum tengah malam agar apimu tetap menyala membara! 🚀",
                    style = MaterialTheme.typography.bodySmall,
                    color = if (androidx.compose.foundation.isSystemInDarkTheme()) Color(0xFFFED7AA) else Color(0xFF9A3412)
                  )
                }
              }
            }
          } else {
            Card(
              colors = CardDefaults.cardColors(
                containerColor = if (androidx.compose.foundation.isSystemInDarkTheme()) Color(0xFF064E3B) else Color(0xFFF0FDF4)
              ),
              shape = RoundedCornerShape(14.dp),
              modifier = Modifier.fillMaxWidth().border(1.dp, Color(0xFF22C55E), RoundedCornerShape(14.dp))
            ) {
              Row(
                modifier = Modifier.padding(12.dp),
                verticalAlignment = Alignment.Top
              ) {
                Text(text = "✨", style = MaterialTheme.typography.titleLarge)
                Spacer(modifier = Modifier.width(10.dp))
                Column {
                  Text(
                    text = "Hebat! Api Streak Hari Ini Aman",
                    fontWeight = FontWeight.Bold,
                    color = if (androidx.compose.foundation.isSystemInDarkTheme()) Color(0xFFDCFCE7) else Color(0xFF15803D),
                    style = MaterialTheme.typography.bodyMedium
                  )
                  Spacer(modifier = Modifier.height(3.dp))
                  Text(
                    text = "Streak ${uiState.userProfile.streakDays} harimu terjaga dengan baik. Sampai jumpa besok untuk menambah api belajarmu!",
                    style = MaterialTheme.typography.bodySmall,
                    color = if (androidx.compose.foundation.isSystemInDarkTheme()) Color(0xFFBBF7D0) else Color(0xFF166534)
                  )
                }
              }
            }
          }

          // 2. Notifikasi Progres Lencana (Badges)
          val nextLockedBadge = uiState.badges.firstOrNull { badge ->
            !com.example.data.BadgeManager.isBadgeUnlocked(context, badge, uiState.userProfile.quizzesFinished)
          }
          if (nextLockedBadge != null) {
            Card(
              colors = CardDefaults.cardColors(
                containerColor = if (androidx.compose.foundation.isSystemInDarkTheme()) Color(0xFF451A03) else StarGoldSoft.copy(alpha = 0.25f)
              ),
              shape = RoundedCornerShape(14.dp),
              modifier = Modifier.fillMaxWidth().border(1.dp, Color(0xFFF59E0B), RoundedCornerShape(14.dp))
            ) {
              Row(
                modifier = Modifier.padding(12.dp),
                verticalAlignment = Alignment.Top
              ) {
                Text(text = "🏆", style = MaterialTheme.typography.titleLarge)
                Spacer(modifier = Modifier.width(10.dp))
                Column {
                  Text(
                    text = "Target Lencana Berikutnya",
                    fontWeight = FontWeight.Bold,
                    color = if (androidx.compose.foundation.isSystemInDarkTheme()) Color(0xFFFEF3C7) else Color(0xFFB45309),
                    style = MaterialTheme.typography.bodyMedium
                  )
                  Spacer(modifier = Modifier.height(3.dp))
                  Text(
                    text = "Buka lencana \"${nextLockedBadge.name}\": ${nextLockedBadge.description}. Ayo kumpulkan lebih banyak bintang!",
                    style = MaterialTheme.typography.bodySmall,
                    color = if (androidx.compose.foundation.isSystemInDarkTheme()) Color(0xFFFDE68A) else Color(0xFF92400E)
                  )
                }
              }
            }
          }

          // 3. Notifikasi Tantangan Harian
          Card(
            colors = CardDefaults.cardColors(
              containerColor = if (androidx.compose.foundation.isSystemInDarkTheme()) Color(0xFF1E293B) else SkyBluePrimary.copy(alpha = 0.1f)
            ),
            shape = RoundedCornerShape(14.dp),
            modifier = Modifier.fillMaxWidth().border(1.dp, Color(0xFF38BDF8), RoundedCornerShape(14.dp))
          ) {
            Row(
              modifier = Modifier.padding(12.dp),
              verticalAlignment = Alignment.Top
            ) {
              Text(text = "⚡", style = MaterialTheme.typography.titleLarge)
              Spacer(modifier = Modifier.width(10.dp))
              Column {
                Text(
                  text = "Tantangan Otak Harian Siap!",
                  fontWeight = FontWeight.Bold,
                  color = if (androidx.compose.foundation.isSystemInDarkTheme()) Color(0xFF7DD3FC) else SkyBluePrimary,
                  style = MaterialTheme.typography.bodyMedium
                )
                Spacer(modifier = Modifier.height(3.dp))
                Text(
                  text = "Uji kemampuan 10 soal lintas mata pelajaran dan raih bonus +30 Bintang ekstra sekarang!",
                  style = MaterialTheme.typography.bodySmall,
                  color = if (androidx.compose.foundation.isSystemInDarkTheme()) Color(0xFFE2E8F0) else MaterialTheme.colorScheme.onSurfaceVariant
                )
              }
            }
          }
        }
      },
      confirmButton = {
        androidx.compose.material3.TextButton(onClick = { showNotificationsDialog = false }) {
          Text("Mengerti", fontWeight = FontWeight.Bold, color = SkyBluePrimary)
        }
      },
      shape = RoundedCornerShape(20.dp),
      containerColor = MaterialTheme.colorScheme.surface
    )
  }

  LazyColumn(
    modifier = modifier
      .fillMaxSize()
      .background(MaterialTheme.colorScheme.background)
      .testTag("home_screen_lazy_column"),
    contentPadding = PaddingValues(bottom = 96.dp)
  ) {
    // 1. Header with Avatar & Greeting
    item {
      UserHeaderSection(
        userName = uiState.userProfile.name,
        avatarEmoji = uiState.userProfile.avatarEmoji,
        stars = uiState.userProfile.stars,
        streakDays = uiState.userProfile.streakDays,
        unreadNotifCount = notifCount,
        onProfileClick = onSettingsClick,
        onNotificationClick = {
          com.example.data.StreakManager.markNotificationAsRead(context)
          hasReadNotifications = true
          showNotificationsDialog = true
        }
      )
    }

    // 1. Grade Selection Cards (Metode A)
    item {
      Spacer(modifier = Modifier.height(8.dp))
      GradeSelectionCardsSection(
        onGradeClick = onGradeLevelChange
      )
    }

    // 2. Featured Quick Action: "Scan & Latih" AI Banner
    item {
      ScanAndLearnBanner(onScanClick = onScanClick)
    }

    // 3. Section Title: Pilihan Mata Pelajaran (Metode B)
    item {
      Row(
        modifier = Modifier
          .fillMaxWidth()
          .padding(horizontal = 20.dp, vertical = 12.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
      ) {
        Column {
          Text(
            text = "Pilihan Mata Pelajaran 📚",
            style = MaterialTheme.typography.titleLarge,
            color = MaterialTheme.colorScheme.onBackground,
            fontWeight = FontWeight.Bold
          )
          Text(
            text = "Pilih mata pelajaran yang ingin dipelajari hari ini",
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant
          )
        }
      }
    }

    // 4. Subject Grid (2 x 2)
    item {
      SubjectGridSection(
        gradeLevel = uiState.gradeLevel,
        onSubjectClick = onSubjectClick
      )
    }

// Removed Pilihan Mata Pelajaran from HomeScreen as it moved to BottomSheet

    // 7. Daily Brain Challenge Banner
    item {
      DailyChallengeCard(
        gradeLevel = uiState.gradeLevel,
        onStartClick = onDailyChallengeClick
      )
    }

    // 8. Recent Achievements & Badges preview
    item {
      val dynamicBadges = uiState.badges.map { badge ->
        val isUnlocked = com.example.data.BadgeManager.isBadgeUnlocked(
          context = context,
          badge = badge,
          totalQuizzesFinished = uiState.userProfile.quizzesFinished
        )
        badge.copy(unlocked = isUnlocked)
      }

      BadgesPreviewSection(
        badges = dynamicBadges,
        onViewAllClick = onViewBadgesClick
      )
    }
  }
}

// Classes composable removed

@Composable
fun UserHeaderSection(
  userName: String,
  avatarEmoji: String,
  stars: Int,
  streakDays: Int,
  unreadNotifCount: Int = 0,
  onProfileClick: () -> Unit,
  onNotificationClick: () -> Unit
) {
  Box(
    modifier = Modifier
      .fillMaxWidth()
      .background(
        brush = Brush.verticalGradient(
          colors = listOf(
            SkyBluePrimary,
            SkyBluePrimary.copy(alpha = 0.92f),
            MaterialTheme.colorScheme.background
          )
        )
      )
      .statusBarsPadding()
      .padding(start = 20.dp, end = 20.dp, top = 16.dp, bottom = 16.dp)
  ) {
    Column {
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
      ) {
        // Left: Avatar + Friendly Greeting
        Row(
          verticalAlignment = Alignment.CenterVertically,
          modifier = Modifier
            .weight(1f)
            .padding(end = 8.dp)
            .clickable(onClick = onProfileClick)
            .testTag("profile_header_btn")
        ) {
          Box(
            modifier = Modifier
              .size(54.dp)
              .clip(CircleShape)
              .background(Color.White)
              .border(2.dp, StarGold, CircleShape),
            contentAlignment = Alignment.Center
          ) {
            Text(text = avatarEmoji, fontSize = 28.sp)
          }

          Spacer(modifier = Modifier.width(12.dp))

          Column(modifier = Modifier.weight(1f)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
              Text(
                text = "Halo, $userName!",
                style = MaterialTheme.typography.titleLarge,
                color = Color.White,
                fontWeight = FontWeight.Bold,
                maxLines = 1,
                overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis,
                modifier = Modifier.weight(1f, fill = false)
              )
              Spacer(modifier = Modifier.width(4.dp))
              Text(text = "👋", fontSize = 16.sp)
            }
            Text(
              text = "Siap asah otak hari ini? 🧠",
              style = MaterialTheme.typography.bodyMedium,
              color = Color.White.copy(alpha = 0.9f),
              maxLines = 1,
              overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis
            )
          }
        }

        // Right: Badges / Stars, Streak & Settings
        Row(
          horizontalArrangement = Arrangement.spacedBy(10.dp),
          verticalAlignment = Alignment.CenterVertically
        ) {
          // Streak pill
          Surface(
            shape = RoundedCornerShape(20.dp),
            color = Color(0xFFEA580C),
            modifier = Modifier.shadow(4.dp, RoundedCornerShape(20.dp))
          ) {
            Row(
              modifier = Modifier.padding(horizontal = 9.dp, vertical = 6.dp),
              verticalAlignment = Alignment.CenterVertically
            ) {
              Icon(
                imageVector = Icons.Default.LocalFireDepartment,
                contentDescription = "Streak",
                tint = Color.Yellow,
                modifier = Modifier.size(16.dp)
              )
              Spacer(modifier = Modifier.width(2.dp))
              Text(
                text = "$streakDays Hari",
                style = MaterialTheme.typography.labelMedium,
                color = Color.White,
                fontWeight = FontWeight.Bold
              )
            }
          }

          // Stars pill
          Surface(
            shape = RoundedCornerShape(20.dp),
            color = Color(0xFFD97706),
            modifier = Modifier.shadow(4.dp, RoundedCornerShape(20.dp))
          ) {
            Row(
              modifier = Modifier.padding(horizontal = 9.dp, vertical = 6.dp),
              verticalAlignment = Alignment.CenterVertically
            ) {
              Icon(
                imageVector = Icons.Default.Star,
                contentDescription = "Stars",
                tint = Color.Yellow,
                modifier = Modifier.size(16.dp)
              )
              Spacer(modifier = Modifier.width(2.dp))
              Text(
                text = "$stars",
                style = MaterialTheme.typography.labelMedium,
                color = Color.White,
                fontWeight = FontWeight.Bold
              )
            }
          }

          // Notifications Button with Numbered Red Badge
          Box(contentAlignment = Alignment.TopEnd) {
            IconButton(
              onClick = onNotificationClick,
              modifier = Modifier
                .size(36.dp)
                .clip(CircleShape)
                .background(Color.White.copy(alpha = 0.22f))
                .testTag("header_notif_btn")
            ) {
              Icon(
                imageVector = Icons.Default.Notifications,
                contentDescription = "Notifikasi",
                tint = Color.White,
                modifier = Modifier.size(20.dp)
              )
            }
            if (unreadNotifCount > 0) {
              Box(
                modifier = Modifier
                  .padding(top = 0.dp, end = 0.dp)
                  .size(17.dp)
                  .clip(CircleShape)
                  .background(Color(0xFFEF4444))
                  .border(1.5.dp, Color.White, CircleShape),
                contentAlignment = Alignment.Center
              ) {
                Text(
                  text = if (unreadNotifCount > 9) "9+" else "$unreadNotifCount",
                  style = MaterialTheme.typography.labelSmall,
                  fontSize = 9.sp,
                  fontWeight = FontWeight.ExtraBold,
                  color = Color.White,
                  textAlign = androidx.compose.ui.text.style.TextAlign.Center
                )
              }
            }
          }
        }
      }
    }
  }
}


@Composable
fun ScanAndLearnBanner(onScanClick: () -> Unit) {
  Card(
    modifier = Modifier
      .fillMaxWidth()
      .padding(horizontal = 20.dp, vertical = 10.dp)
      .shadow(8.dp, RoundedCornerShape(22.dp))
      .bouncyClick(onClick = onScanClick)
      .testTag("scan_banner_card"),
    shape = RoundedCornerShape(22.dp),
    colors = CardDefaults.cardColors(containerColor = Color.Transparent)
  ) {
    Box(
      modifier = Modifier
        .fillMaxWidth()
        .background(
          brush = Brush.horizontalGradient(
            colors = listOf(AiPurple, Color(0xFF6D28D9), Color(0xFF4338CA))
          )
        )
        .padding(18.dp)
    ) {
      Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
      ) {
        Column(modifier = Modifier.weight(1f)) {
          // Pill badge
          Surface(
            shape = RoundedCornerShape(12.dp),
            color = Color.White.copy(alpha = 0.2f),
            modifier = Modifier.padding(bottom = 6.dp)
          ) {
            Row(
              modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
              verticalAlignment = Alignment.CenterVertically
            ) {
              Icon(
                imageVector = Icons.Default.AutoAwesome,
                contentDescription = null,
                tint = StarGold,
                modifier = Modifier.size(14.dp)
              )
              Spacer(modifier = Modifier.width(4.dp))
              Text(
                text = "FITUR UNGGULAN AI",
                style = MaterialTheme.typography.labelSmall,
                color = Color.White,
                fontWeight = FontWeight.Bold
              )
            }
          }

          Text(
            text = "Buat Kuis dari PDF 📑",
            style = MaterialTheme.typography.titleLarge,
            color = Color.White,
            fontWeight = FontWeight.Bold
          )

          Spacer(modifier = Modifier.height(4.dp))

          Text(
            text = "Unggah file PDF materi pelajaran kamu, AI langsung menyusun soal kuis latihan otomatis!",
            style = MaterialTheme.typography.bodyMedium,
            color = Color.White.copy(alpha = 0.92f),
            maxLines = 2,
            overflow = TextOverflow.Ellipsis
          )

          Spacer(modifier = Modifier.height(10.dp))

          Surface(
            shape = RoundedCornerShape(12.dp),
            color = Color.White,
            modifier = Modifier.shadow(2.dp, RoundedCornerShape(12.dp))
          ) {
            Row(
              modifier = Modifier.padding(horizontal = 14.dp, vertical = 6.dp),
              verticalAlignment = Alignment.CenterVertically
            ) {
              Text(
                text = "Coba Sekarang",
                style = MaterialTheme.typography.labelLarge,
                color = AiPurpleDark,
                fontWeight = FontWeight.Bold
              )
              Spacer(modifier = Modifier.width(4.dp))
              Icon(
                imageVector = Icons.Default.ChevronRight,
                contentDescription = null,
                tint = AiPurpleDark,
                modifier = Modifier.size(18.dp)
              )
            }
          }
        }

        Spacer(modifier = Modifier.width(12.dp))

        // Visual Graphic Box
        Box(
          modifier = Modifier
            .size(76.dp)
            .clip(RoundedCornerShape(20.dp))
            .background(Color.White.copy(alpha = 0.18f))
            .border(2.dp, Color.White.copy(alpha = 0.3f), RoundedCornerShape(20.dp)),
          contentAlignment = Alignment.Center
        ) {
          Icon(
            imageVector = Icons.Default.Description,
            contentDescription = "PDF AI",
            tint = Color.White,
            modifier = Modifier.size(42.dp)
          )
        }
      }
    }
  }
}

@Composable
fun SubjectGridSection(
  gradeLevel: GradeLevel,
  onSubjectClick: (Subject) -> Unit
) {
  Column(
    modifier = Modifier
      .fillMaxWidth()
      .padding(horizontal = 20.dp),
    verticalArrangement = Arrangement.spacedBy(14.dp)
  ) {
    // Row 1: Matematika & IPA
    Row(
      modifier = Modifier.fillMaxWidth(),
      horizontalArrangement = Arrangement.spacedBy(14.dp)
    ) {
      SubjectCard(
        subject = Subject.MATEMATIKA,
        gradeLevel = gradeLevel,
        questionCount = 0,
        modifier = Modifier.weight(1f),
        onClick = { onSubjectClick(Subject.MATEMATIKA) }
      )
      SubjectCard(
        subject = Subject.IPA,
        gradeLevel = gradeLevel,
        questionCount = 0,
        modifier = Modifier.weight(1f),
        onClick = { onSubjectClick(Subject.IPA) }
      )
    }

    // Row 2: PPKn & Bahasa Inggris
    Row(
      modifier = Modifier.fillMaxWidth(),
      horizontalArrangement = Arrangement.spacedBy(14.dp)
    ) {
      SubjectCard(
        subject = Subject.PPKN,
        gradeLevel = gradeLevel,
        questionCount = 0,
        modifier = Modifier.weight(1f),
        onClick = { onSubjectClick(Subject.PPKN) }
      )
      SubjectCard(
        subject = Subject.BAHASA_INGGRIS,
        gradeLevel = gradeLevel,
        questionCount = 0,
        modifier = Modifier.weight(1f),
        onClick = { onSubjectClick(Subject.BAHASA_INGGRIS) }
      )
    }
  }
}

@Composable
fun SubjectCard(
  subject: Subject,
  gradeLevel: GradeLevel,
  questionCount: Int,
  modifier: Modifier = Modifier,
  onClick: () -> Unit
) {
  Card(
    modifier = modifier
      .shadow(4.dp, RoundedCornerShape(20.dp))
      .bouncyClick(onClick = onClick)
      .testTag("subject_card_${subject.name}"),
    shape = RoundedCornerShape(20.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
  ) {
    Column(
      modifier = Modifier
        .fillMaxWidth()
        .background(
          brush = Brush.verticalGradient(
            colors = listOf(
              subject.softColor.copy(alpha = 0.6f),
              MaterialTheme.colorScheme.surface
            )
          )
        )
        .padding(16.dp)
    ) {
      // Top icon badge & question count badge
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
      ) {
        Box(
          modifier = Modifier
            .size(46.dp)
            .clip(RoundedCornerShape(14.dp))
            .background(subject.primaryColor),
          contentAlignment = Alignment.Center
        ) {
          Text(text = subject.emoji, fontSize = 24.sp)
        }

        Surface(
          shape = RoundedCornerShape(10.dp),
          color = subject.softColor
        ) {
          Text(
            text = if (gradeLevel == GradeLevel.SD) "Kls 2-6" else "Kls 7-9",
            style = MaterialTheme.typography.labelSmall,
            color = subject.darkColor,
            fontWeight = FontWeight.Bold,
            modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
          )
        }
      }

      Spacer(modifier = Modifier.height(14.dp))

      Text(
        text = subject.getTitle(gradeLevel),
        style = MaterialTheme.typography.titleMedium,
        color = MaterialTheme.colorScheme.onSurface,
        fontWeight = FontWeight.Bold,
        maxLines = 1,
        overflow = TextOverflow.Ellipsis
      )

      Spacer(modifier = Modifier.height(3.dp))

      Text(
        text = subject.getCurriculumTopics(gradeLevel),
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        maxLines = 2,
        minLines = 2,
        overflow = TextOverflow.Ellipsis,
        lineHeight = 16.sp
      )

      Spacer(modifier = Modifier.height(10.dp))

      // Class badge & play button
      Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween,
        modifier = Modifier.fillMaxWidth()
      ) {
        Surface(
          shape = RoundedCornerShape(6.dp),
          color = subject.softColor.copy(alpha = 0.7f)
        ) {
          Text(
            text = "Pilih Kelas ➜",
            style = MaterialTheme.typography.labelSmall,
            color = subject.darkColor,
            fontWeight = FontWeight.Bold,
            modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp)
          )
        }

        Box(
          modifier = Modifier
            .size(28.dp)
            .clip(CircleShape)
            .background(subject.primaryColor),
          contentAlignment = Alignment.Center
        ) {
          Icon(
            imageVector = Icons.Default.PlayArrow,
            contentDescription = "Mulai",
            tint = Color.White,
            modifier = Modifier.size(16.dp)
          )
        }
      }
    }
  }
}

@Composable
fun DailyChallengeCard(
  gradeLevel: GradeLevel,
  onStartClick: () -> Unit
) {
  Card(
    modifier = Modifier
      .fillMaxWidth()
      .padding(horizontal = 20.dp, vertical = 14.dp)
      .shadow(6.dp, RoundedCornerShape(20.dp))
      .testTag("daily_challenge_card"),
    shape = RoundedCornerShape(20.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
  ) {
    Row(
      modifier = Modifier
        .fillMaxWidth()
        .padding(16.dp),
      verticalAlignment = Alignment.CenterVertically,
      horizontalArrangement = Arrangement.SpaceBetween
    ) {
      Row(
        modifier = Modifier.weight(1f),
        verticalAlignment = Alignment.CenterVertically
      ) {
        Box(
          modifier = Modifier
            .size(52.dp)
            .clip(CircleShape)
            .background(StarGoldSoft)
            .border(2.dp, StarGold, CircleShape),
          contentAlignment = Alignment.Center
        ) {
          Icon(
            imageVector = Icons.Default.Psychology,
            contentDescription = null,
            tint = Color(0xFFB45309),
            modifier = Modifier.size(30.dp)
          )
        }

        Spacer(modifier = Modifier.width(14.dp))

        Column {
          Text(
            text = "Tantangan Otak (${gradeLevel.shortLabel}) ⚡",
            style = MaterialTheme.typography.titleMedium,
            color = MaterialTheme.colorScheme.onSurface,
            fontWeight = FontWeight.Bold
          )
          Text(
            text = "10 Soal lintas mapel ${gradeLevel.label} • +30 Bintang!",
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant
          )
        }
      }

      Spacer(modifier = Modifier.width(8.dp))

      Button(
        onClick = onStartClick,
        shape = RoundedCornerShape(14.dp),
        colors = ButtonDefaults.buttonColors(containerColor = StarGold),
        contentPadding = PaddingValues(horizontal = 14.dp, vertical = 8.dp),
        modifier = Modifier.testTag("start_daily_btn")
      ) {
        Text(
          text = "Mulai",
          style = MaterialTheme.typography.labelLarge,
          color = Color.White,
          fontWeight = FontWeight.Bold
        )
      }
    }
  }
}

@Composable
fun BadgesPreviewSection(
  badges: List<com.example.model.UserBadge>,
  onViewAllClick: () -> Unit
) {
  Column(
    modifier = Modifier
      .fillMaxWidth()
      .padding(top = 16.dp, bottom = 24.dp)
  ) {
    Row(
      modifier = Modifier
        .fillMaxWidth()
        .padding(horizontal = 20.dp),
      horizontalArrangement = Arrangement.SpaceBetween,
      verticalAlignment = Alignment.CenterVertically
    ) {
      Text(
        text = "Koleksi Lencana Kamu 🏆",
        style = MaterialTheme.typography.titleMedium,
        color = MaterialTheme.colorScheme.onBackground,
        fontWeight = FontWeight.Bold
      )

      Text(
        text = "Lihat Semua",
        style = MaterialTheme.typography.labelMedium,
        color = SkyBluePrimary,
        fontWeight = FontWeight.Bold,
        modifier = Modifier
          .clickable(onClick = onViewAllClick)
          .padding(4.dp)
          .testTag("view_all_badges_btn")
      )
    }

    Spacer(modifier = Modifier.height(10.dp))

    LazyRow(
      contentPadding = PaddingValues(horizontal = 20.dp),
      horizontalArrangement = Arrangement.spacedBy(16.dp)
    ) {
      items(badges) { badge ->
        Card(
          shape = RoundedCornerShape(16.dp),
          colors = CardDefaults.cardColors(
            containerColor = if (badge.unlocked) MaterialTheme.colorScheme.surface else MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f)
          ),
          elevation = CardDefaults.cardElevation(defaultElevation = if (badge.unlocked) 2.dp else 0.dp),
          modifier = Modifier
            .width(130.dp)
            .height(130.dp)
            .clickable(onClick = onViewAllClick)
        ) {
          Column(
            modifier = Modifier
              .fillMaxSize()
              .padding(12.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
          ) {
            Box(
              modifier = Modifier
                .size(46.dp)
                .clip(CircleShape)
                .background(if (badge.unlocked) StarGoldSoft else Color(0xFFE2E8F0)),
              contentAlignment = Alignment.Center
            ) {
              Text(
                text = if (badge.unlocked) badge.emoji else "🔒",
                fontSize = 24.sp
              )
            }

            Spacer(modifier = Modifier.height(10.dp))

            Text(
              text = badge.name,
              style = MaterialTheme.typography.labelMedium,
              fontWeight = FontWeight.Bold,
              maxLines = 2,
              textAlign = androidx.compose.ui.text.style.TextAlign.Center,
              overflow = TextOverflow.Ellipsis
            )

            Spacer(modifier = Modifier.height(4.dp))

            Text(
              text = if (badge.unlocked) "Terbuka" else "Terkunci",
              style = MaterialTheme.typography.labelSmall,
              color = if (badge.unlocked) Color(0xFF16A34A) else Color.Gray,
              fontWeight = FontWeight.Medium
            )
          }
        }
      }
    }
  }
}

@Composable
fun GradeSelectionCardsSection(
  onGradeClick: (GradeLevel) -> Unit
) {
  Column(
    modifier = Modifier
      .fillMaxWidth()
      .padding(horizontal = 20.dp, vertical = 12.dp)
  ) {
    Text(
      text = "Mulai Belajar 🚀",
      style = MaterialTheme.typography.titleLarge,
      color = MaterialTheme.colorScheme.onBackground,
      fontWeight = FontWeight.Bold,
      modifier = Modifier.padding(bottom = 4.dp)
    )
    Text(
      text = "Pilih jenjang sekolah kamu",
      style = MaterialTheme.typography.bodyMedium,
      color = MaterialTheme.colorScheme.onSurfaceVariant,
      modifier = Modifier.padding(bottom = 16.dp)
    )

    Row(
      modifier = Modifier.fillMaxWidth(),
      horizontalArrangement = Arrangement.spacedBy(16.dp)
    ) {
      // SD Card
      Card(
        modifier = Modifier
          .weight(1f)
          .height(130.dp)
          .bouncyClick { onGradeClick(GradeLevel.SD) }
          .testTag("grade_card_sd"),
        shape = RoundedCornerShape(20.dp),
        colors = androidx.compose.material3.CardDefaults.cardColors(
          containerColor = SkyBluePrimary.copy(alpha = 0.15f)
        )
      ) {
        Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
          Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Text(text = "🎒", fontSize = 32.sp)
            Spacer(modifier = Modifier.height(8.dp))
            Text(
              text = "Sekolah Dasar",
              style = MaterialTheme.typography.titleMedium,
              color = SkyBluePrimary,
              fontWeight = FontWeight.Bold
            )
            Spacer(modifier = Modifier.height(6.dp))
            Surface(
              shape = RoundedCornerShape(8.dp),
              color = SkyBluePrimary.copy(alpha = 0.15f)
            ) {
              Text(
                text = "Kelas 2 - 6",
                style = MaterialTheme.typography.labelSmall,
                color = SkyBluePrimary,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
              )
            }
          }
        }
      }

      // SMP Card
      Card(
        modifier = Modifier
          .weight(1f)
          .height(130.dp)
          .bouncyClick { onGradeClick(GradeLevel.SMP) }
          .testTag("grade_card_smp"),
        shape = RoundedCornerShape(20.dp),
        colors = androidx.compose.material3.CardDefaults.cardColors(
          containerColor = AiPurple.copy(alpha = 0.15f)
        )
      ) {
        Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
          Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Text(text = "🎓", fontSize = 32.sp)
            Spacer(modifier = Modifier.height(8.dp))
            Text(
              text = "Sekolah Menengah",
              style = MaterialTheme.typography.titleMedium,
              color = AiPurple,
              fontWeight = FontWeight.Bold
            )
            Spacer(modifier = Modifier.height(6.dp))
            Surface(
              shape = RoundedCornerShape(8.dp),
              color = AiPurple.copy(alpha = 0.15f)
            ) {
              Text(
                text = "Kelas 7 - 9",
                style = MaterialTheme.typography.labelSmall,
                color = AiPurple,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
              )
            }
          }
        }
      }
    }
  }
}
