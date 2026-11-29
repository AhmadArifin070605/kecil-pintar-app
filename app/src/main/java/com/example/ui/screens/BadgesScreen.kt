package com.example.ui.screens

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
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.Leaderboard
import androidx.compose.material.icons.filled.LocalFireDepartment
import androidx.compose.material.icons.filled.School
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.model.UserBadge
import com.example.ui.theme.CardBorder
import com.example.ui.theme.SkyBluePrimary
import com.example.ui.theme.AiPurple
import com.example.ui.theme.StarGold
import com.example.ui.theme.StarGoldSoft
import com.example.ui.theme.SuccessGreen
import com.example.viewmodel.KecilPintarUiState

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun BadgesScreen(
  uiState: KecilPintarUiState,
  onBackClick: () -> Unit,
  onLeaderboardClick: () -> Unit = {},
  modifier: Modifier = Modifier
) {
  val context = androidx.compose.ui.platform.LocalContext.current
  Column(
    modifier = modifier
      .fillMaxSize()
      .background(MaterialTheme.colorScheme.background)
      .testTag("badges_screen")
  ) {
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
          .padding(horizontal = 12.dp, vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically
      ) {
        IconButton(
          onClick = onBackClick
        ) {
          Icon(
            imageVector = Icons.AutoMirrored.Filled.ArrowBack,
            contentDescription = "Kembali",
            tint = MaterialTheme.colorScheme.onSurface
          )
        }

        Spacer(modifier = Modifier.width(8.dp))

        Column {
          Text(
            text = "Profil & Prestasi Belajar 🏆",
            style = MaterialTheme.typography.titleLarge,
            color = MaterialTheme.colorScheme.onSurface,
            fontWeight = FontWeight.Bold
          )
          Text(
            text = "Koleksi lencana dan statistik belajarmu",
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant
          )
        }
      }
    }

    LazyColumn(
      modifier = Modifier.fillMaxSize(),
      contentPadding = PaddingValues(20.dp),
      verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
      // Profile Hero Card
      item {
        Card(
          modifier = Modifier
            .fillMaxWidth()
            .shadow(6.dp, RoundedCornerShape(22.dp)),
          shape = RoundedCornerShape(22.dp),
          colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
        ) {
          Column(
            modifier = Modifier
              .fillMaxWidth()
              .background(
                brush = Brush.verticalGradient(
                  colors = listOf(SkyBluePrimary.copy(alpha = 0.12f), MaterialTheme.colorScheme.surface)
                )
              )
              .padding(20.dp),
            horizontalAlignment = Alignment.CenterHorizontally
          ) {
            Box(
              modifier = Modifier
                .size(76.dp)
                .clip(CircleShape)
                .background(Color.White)
                .border(3.dp, StarGold, CircleShape),
              contentAlignment = Alignment.Center
            ) {
              Text(text = uiState.userProfile.avatarEmoji, fontSize = 40.sp)
            }

            Spacer(modifier = Modifier.height(10.dp))

            Text(
              text = uiState.userProfile.name,
              style = MaterialTheme.typography.titleLarge,
              fontWeight = FontWeight.Bold
            )

            Text(
              text = "Pelajar Cilik ${uiState.gradeLevel.shortLabel} • Level Bintang",
              style = MaterialTheme.typography.bodyMedium,
              color = SkyBluePrimary,
              fontWeight = FontWeight.SemiBold
            )

            Spacer(modifier = Modifier.height(18.dp))

            // Stats row (Bintang, Streak, Selesai)
            Row(
              modifier = Modifier.fillMaxWidth(),
              horizontalArrangement = Arrangement.SpaceEvenly
            ) {
              StatColumn(
                icon = Icons.Default.Star,
                color = StarGold,
                title = "${uiState.userProfile.stars}",
                subtitle = "Total Bintang"
              )
              StatColumn(
                icon = Icons.Default.LocalFireDepartment,
                color = Color(0xFFEA580C),
                title = "${uiState.userProfile.streakDays} Hari",
                subtitle = "Streak Belajar"
              )
              StatColumn(
                icon = Icons.Default.School,
                color = SuccessGreen,
                title = "${uiState.userProfile.quizzesFinished}",
                subtitle = "Kuis Selesai"
              )
              // Peringkat Stat (Clickable)
              val rank = uiState.leaderboardUsers.indexOfFirst { it.username == uiState.userProfile.username } + 1
              val rankText = if (rank > 0) "#$rank" else "-"
              StatColumn(
                icon = androidx.compose.material.icons.Icons.Default.Leaderboard,
                color = AiPurple,
                title = rankText,
                subtitle = "Peringkat",
                modifier = Modifier
                  .clip(RoundedCornerShape(8.dp))
                  .clickable(onClick = onLeaderboardClick)
              )
            }
          }
        }
      }

      // Section Title: Lencana Prestasi
      item {
        Text(
          text = "Daftar Lencana Asah Otak 🎖️",
          style = MaterialTheme.typography.titleMedium,
          fontWeight = FontWeight.Bold,
          color = MaterialTheme.colorScheme.onBackground
        )
      }

      // List of Badges
      items(uiState.badges) { badge ->
        val isUnlocked = com.example.data.BadgeManager.isBadgeUnlocked(
          context = context,
          badge = badge,
          totalQuizzesFinished = uiState.userProfile.quizzesFinished
        )
        BadgeItemCard(badge = badge.copy(unlocked = isUnlocked))
      }
    }
  }
}

@Composable
fun StatColumn(
  icon: androidx.compose.ui.graphics.vector.ImageVector,
  color: Color,
  title: String,
  subtitle: String,
  modifier: Modifier = Modifier
) {
  Column(
    horizontalAlignment = Alignment.CenterHorizontally,
    modifier = modifier
  ) {
    Box(
      modifier = Modifier
        .size(36.dp)
        .clip(CircleShape)
        .background(color.copy(alpha = 0.15f)),
      contentAlignment = Alignment.Center
    ) {
      Icon(imageVector = icon, contentDescription = null, tint = color, modifier = Modifier.size(20.dp))
    }
    Spacer(modifier = Modifier.height(6.dp))
    Text(
      text = title,
      style = MaterialTheme.typography.titleSmall,
      fontWeight = FontWeight.Bold
    )
    Text(
      text = subtitle,
      style = MaterialTheme.typography.labelSmall,
      color = MaterialTheme.colorScheme.onSurfaceVariant
    )
  }
}

@Composable
fun BadgeItemCard(badge: UserBadge) {
  Card(
    shape = RoundedCornerShape(16.dp),
    colors = CardDefaults.cardColors(
      containerColor = if (badge.unlocked) MaterialTheme.colorScheme.surface else MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.4f)
    ),
    border = androidx.compose.foundation.BorderStroke(1.dp, CardBorder),
    modifier = Modifier.fillMaxWidth()
  ) {
    Row(
      modifier = Modifier.padding(14.dp),
      verticalAlignment = Alignment.CenterVertically
    ) {
      Box(
        modifier = Modifier
          .size(52.dp)
          .clip(CircleShape)
          .background(if (badge.unlocked) StarGoldSoft else Color(0xFFE2E8F0)),
        contentAlignment = Alignment.Center
      ) {
        Text(
          text = if (badge.unlocked) badge.emoji else "🔒",
          fontSize = 26.sp
        )
      }

      Spacer(modifier = Modifier.width(14.dp))

      Column(modifier = Modifier.weight(1f)) {
        Row(
          modifier = Modifier.fillMaxWidth(),
          horizontalArrangement = Arrangement.SpaceBetween,
          verticalAlignment = Alignment.CenterVertically
        ) {
          Text(
            text = badge.name,
            style = MaterialTheme.typography.titleSmall,
            fontWeight = FontWeight.Bold
          )

          Surface(
            shape = RoundedCornerShape(8.dp),
            color = if (badge.unlocked) Color(0xFFDCFCE7) else Color(0xFFF1F5F9)
          ) {
            Text(
              text = if (badge.unlocked) "Terbuka ✨" else "Terkunci",
              style = MaterialTheme.typography.labelSmall,
              color = if (badge.unlocked) Color(0xFF15803D) else Color.Gray,
              fontWeight = FontWeight.Bold,
              modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
            )
          }
        }

        Spacer(modifier = Modifier.height(3.dp))

        Text(
          text = badge.description,
          style = MaterialTheme.typography.bodySmall,
          color = MaterialTheme.colorScheme.onSurfaceVariant
        )
      }
    }
  }
}
