package com.example.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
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
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.ColorLens
import androidx.compose.material.icons.filled.DarkMode
import androidx.compose.material.icons.filled.DeleteForever
import androidx.compose.material.icons.filled.Edit
import androidx.compose.material.icons.filled.ExitToApp
import androidx.compose.material.icons.filled.FormatQuote
import androidx.compose.material.icons.filled.LightMode
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.Save
import androidx.compose.material.icons.filled.School
import androidx.compose.material.icons.filled.SettingsBrightness
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.VolumeUp
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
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
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.model.AppThemeMode
import com.example.model.GradeLevel
import com.example.model.Subject
import com.example.ui.theme.AiPurple
import com.example.ui.theme.SkyBluePrimary
import com.example.ui.theme.StarGold
import com.example.ui.theme.SuccessGreen
import com.example.viewmodel.KecilPintarUiState
import kotlinx.coroutines.delay

private val avatarOptions = listOf(
  "🚀", "👦", "👧", "🦁", "🦉", "🎓", "🌟", "🤖", "🎨", "🔬", "⚽", "🐼"
)

@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
fun SettingsScreen(
  uiState: KecilPintarUiState,
  onThemeModeChange: (AppThemeMode) -> Unit,
  onSaveProfile: (
    name: String,
    avatar: String,
    school: String,
    gradeClass: String,
    bio: String,
    favSubject: Subject,
    gradeLevel: GradeLevel
  ) -> Unit,
  onToggleSound: (Boolean) -> Unit,
  onResetStatistics: () -> Unit,
  onBackClick: () -> Unit,
  onLogout: () -> Unit = {},
  modifier: Modifier = Modifier
) {
  val profile = uiState.userProfile

  // Profile editable form states
  var nameInput by remember(profile.name) { mutableStateOf(profile.name) }
  var selectedAvatar by remember(profile.avatarEmoji) { mutableStateOf(profile.avatarEmoji) }
  var schoolInput by remember(profile.schoolName) { mutableStateOf(profile.schoolName) }
  var gradeClassInput by remember(profile.gradeClassText) { mutableStateOf(profile.gradeClassText) }
  var bioInput by remember(profile.studentBio) { mutableStateOf(profile.studentBio) }
  var selectedFavSubject by remember(profile.favoriteSubject) { mutableStateOf(profile.favoriteSubject) }
  var selectedGradeLevel by remember(uiState.gradeLevel) { mutableStateOf(uiState.gradeLevel) }

  var showSuccessBanner by remember { mutableStateOf(false) }
  var showResetConfirmDialog by remember { mutableStateOf(false) }
  var isEditingProfile by remember { mutableStateOf(false) }

  LaunchedEffect(showSuccessBanner) {
    if (showSuccessBanner) {
      delay(3000)
      showSuccessBanner = false
    }
  }

  Column(
    modifier = modifier
      .fillMaxSize()
      .background(MaterialTheme.colorScheme.background)
      .testTag("settings_screen")
  ) {
    // 1. Top Bar Hero Gradasi Biru Mewah (Menyatu dengan status bar)
    Box(
      modifier = Modifier
        .fillMaxWidth()
        .clip(RoundedCornerShape(bottomStart = 28.dp, bottomEnd = 28.dp))
        .background(
          brush = Brush.verticalGradient(
            colors = listOf(
              SkyBluePrimary,
              Color(0xFF2563EB)
            )
          )
        )
        .statusBarsPadding()
        .padding(top = 10.dp, bottom = 18.dp, start = 12.dp, end = 16.dp)
    ) {
      Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically
      ) {
        IconButton(
          onClick = onBackClick,
          modifier = Modifier
            .size(42.dp)
            .clip(CircleShape)
            .background(Color.White.copy(alpha = 0.2f))
            .testTag("settings_back_btn")
        ) {
          Icon(
            imageVector = Icons.AutoMirrored.Filled.ArrowBack,
            contentDescription = "Kembali",
            tint = Color.White
          )
        }

        Spacer(modifier = Modifier.width(12.dp))

        Column {
          Text(
            text = "Pengaturan & Profil",
            style = MaterialTheme.typography.titleLarge,
            color = Color.White,
            fontWeight = FontWeight.ExtraBold
          )
          Text(
            text = "Sesuaikan tema, avatar & data belajarmu",
            style = MaterialTheme.typography.bodySmall,
            color = Color.White.copy(alpha = 0.9f)
          )
        }
      }
    }

    // Success Toast/Banner
    AnimatedVisibility(
      visible = showSuccessBanner,
      enter = fadeIn(tween(250)),
      exit = fadeOut(tween(250))
    ) {
      Surface(
        color = SuccessGreen,
        modifier = Modifier
          .fillMaxWidth()
          .padding(horizontal = 20.dp, vertical = 8.dp),
        shape = RoundedCornerShape(12.dp),
        shadowElevation = 4.dp
      ) {
        Row(
          modifier = Modifier.padding(horizontal = 16.dp, vertical = 10.dp),
          verticalAlignment = Alignment.CenterVertically
        ) {
          Icon(
            imageVector = Icons.Default.Check,
            contentDescription = null,
            tint = Color.White,
            modifier = Modifier.size(20.dp)
          )
          Spacer(modifier = Modifier.width(10.dp))
          Text(
            text = "Perubahan profil berhasil disimpan! ✨",
            style = MaterialTheme.typography.labelLarge,
            color = Color.White,
            fontWeight = FontWeight.Bold
          )
        }
      }
    }

    // Scrollable Settings Content
    LazyColumn(
      modifier = Modifier
        .fillMaxSize()
        .padding(horizontal = 20.dp),
      verticalArrangement = Arrangement.spacedBy(18.dp),
      contentPadding = androidx.compose.foundation.layout.PaddingValues(bottom = 100.dp)
    ) {
      item { Spacer(modifier = Modifier.height(6.dp)) }



      // SECTION B: PRATINJAU KARTU IDENTITAS SISWA
      item {
        ProfilePreviewCard(
          avatar = selectedAvatar,
          name = nameInput,
          school = schoolInput,
          gradeClass = gradeClassInput,
          gradeLevel = selectedGradeLevel,
          favSubject = selectedFavSubject,
          bio = bioInput,
          stars = profile.stars,
          quizzesFinished = profile.quizzesFinished,
          isEditing = isEditingProfile,
          onToggleEdit = { isEditingProfile = true }
        )
      }

      // SECTION A: MODE TEMA (TERANG / GELAP / SISTEM)
      item {
        ThemeModeSection(
          currentMode = uiState.themeMode,
          onModeSelect = onThemeModeChange
        )
      }

      // SECTION D: PENGATURAN LAINNYA (SUARA & RESET)
      item {
        Card(
          modifier = Modifier
            .fillMaxWidth()
            .shadow(3.dp, RoundedCornerShape(22.dp)),
          shape = RoundedCornerShape(22.dp),
          colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
        ) {
          Column(modifier = Modifier.padding(18.dp)) {
            Row(
              verticalAlignment = Alignment.CenterVertically,
              modifier = Modifier.padding(bottom = 12.dp)
            ) {
              Box(
                modifier = Modifier
                  .size(36.dp)
                  .clip(CircleShape)
                  .background(StarGold.copy(alpha = 0.15f)),
                contentAlignment = Alignment.Center
              ) {
                Icon(
                  imageVector = Icons.Default.VolumeUp,
                  contentDescription = null,
                  tint = StarGold,
                  modifier = Modifier.size(20.dp)
                )
              }
              Spacer(modifier = Modifier.width(10.dp))
              Text(
                text = "Preferensi Belajar",
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onSurface
              )
            }

            // Sound effects toggle
            Row(
              modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(14.dp))
                .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.35f))
                .padding(horizontal = 14.dp, vertical = 10.dp),
              horizontalArrangement = Arrangement.SpaceBetween,
              verticalAlignment = Alignment.CenterVertically
            ) {
              Column(modifier = Modifier.weight(1f)) {
                Text(
                  text = "Suara & Efek Kuis",
                  style = MaterialTheme.typography.bodyMedium,
                  fontWeight = FontWeight.Bold,
                  color = MaterialTheme.colorScheme.onSurface
                )
                Text(
                  text = "Suara jawaban benar & selebrasi kuis",
                  style = MaterialTheme.typography.bodySmall,
                  color = MaterialTheme.colorScheme.onSurfaceVariant
                )
              }

              Switch(
                checked = profile.soundEnabled,
                onCheckedChange = onToggleSound,
                colors = SwitchDefaults.colors(
                  checkedThumbColor = Color.White,
                  checkedTrackColor = SkyBluePrimary
                ),
                modifier = Modifier.testTag("sound_toggle_switch")
              )
            }

            Spacer(modifier = Modifier.height(14.dp))

            // Reset progress option
            Row(
              modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(14.dp))
                .background(MaterialTheme.colorScheme.errorContainer.copy(alpha = 0.15f))
                .padding(horizontal = 14.dp, vertical = 10.dp),
              horizontalArrangement = Arrangement.SpaceBetween,
              verticalAlignment = Alignment.CenterVertically
            ) {
              Column(modifier = Modifier.weight(1f)) {
                Text(
                  text = "Reset Data Belajar",
                  style = MaterialTheme.typography.bodyMedium,
                  fontWeight = FontWeight.Bold,
                  color = MaterialTheme.colorScheme.error
                )
                Text(
                  text = "Kembalikan bintang & streak ke awal",
                  style = MaterialTheme.typography.bodySmall,
                  color = MaterialTheme.colorScheme.onSurfaceVariant
                )
              }

              OutlinedButton(
                onClick = { showResetConfirmDialog = true },
                shape = RoundedCornerShape(12.dp),
                colors = ButtonDefaults.outlinedButtonColors(
                  containerColor = Color.Transparent,
                  contentColor = MaterialTheme.colorScheme.error
                ),
                border = androidx.compose.foundation.BorderStroke(1.dp, MaterialTheme.colorScheme.error.copy(alpha = 0.5f)),
                modifier = Modifier.testTag("reset_stats_button")
              ) {
                Icon(
                  imageVector = Icons.Default.DeleteForever,
                  contentDescription = null,
                  modifier = Modifier.size(16.dp)
                )
                Spacer(modifier = Modifier.width(4.dp))
                Text("Reset", style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold)
              }
            }
          }
        }
      }

      // SECTION E: AKUN & KELUAR
      item {
        Card(
          shape = RoundedCornerShape(22.dp),
          colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
          elevation = CardDefaults.cardElevation(defaultElevation = 3.dp),
          modifier = Modifier.fillMaxWidth()
        ) {
          Row(
            modifier = Modifier
              .fillMaxWidth()
              .padding(16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
          ) {
            Row(
              verticalAlignment = Alignment.CenterVertically,
              modifier = Modifier.weight(1f)
            ) {
              Box(
                modifier = Modifier
                  .size(38.dp)
                  .clip(CircleShape)
                  .background(MaterialTheme.colorScheme.error.copy(alpha = 0.12f)),
                contentAlignment = Alignment.Center
              ) {
                Icon(
                  imageVector = Icons.Default.ExitToApp,
                  contentDescription = null,
                  tint = MaterialTheme.colorScheme.error,
                  modifier = Modifier.size(20.dp)
                )
              }
              Spacer(modifier = Modifier.width(12.dp))
              Column {
                Text(
                  text = "Keluar Akun",
                  style = MaterialTheme.typography.titleSmall,
                  fontWeight = FontWeight.Bold,
                  color = MaterialTheme.colorScheme.onSurface
                )
                Text(
                  text = "Ganti siswa atau kembali ke halaman login",
                  style = MaterialTheme.typography.bodySmall,
                  color = MaterialTheme.colorScheme.onSurfaceVariant
                )
              }
            }

            Button(
              onClick = onLogout,
              shape = RoundedCornerShape(14.dp),
              colors = ButtonDefaults.buttonColors(
                containerColor = MaterialTheme.colorScheme.error.copy(alpha = 0.12f),
                contentColor = MaterialTheme.colorScheme.error
              ),
              elevation = ButtonDefaults.buttonElevation(defaultElevation = 0.dp),
              modifier = Modifier.testTag("settings_logout_btn")
            ) {
              Text("Keluar", fontWeight = FontWeight.Bold)
            }
          }
        }
      }

      // App Version info
      item {
        Column(
          modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 12.dp),
          horizontalAlignment = Alignment.CenterHorizontally
        ) {
          Text(
            text = "Kecil Pintar v1.2",
            style = MaterialTheme.typography.labelMedium,
            fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.onSurfaceVariant
          )
          Text(
            text = "Aplikasi Asah Otak Ceria Jenjang SD & SMP",
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.7f)
          )
        }
      }

      item { Spacer(modifier = Modifier.height(30.dp)) }
    }
  }

  // Confirmation dialog for reset
  if (showResetConfirmDialog) {
    AlertDialog(
      onDismissRequest = { showResetConfirmDialog = false },
      title = {
        Text("Reset Statistik Belajar?", fontWeight = FontWeight.Bold)
      },
      text = {
        Text("Apakah kamu yakin ingin mengulang skor bintang dan streak harian? Data kuis akan diatur ulang.")
      },
      confirmButton = {
        Button(
          onClick = {
            onResetStatistics()
            showResetConfirmDialog = false
          },
          colors = ButtonDefaults.buttonColors(containerColor = MaterialTheme.colorScheme.error)
        ) {
          Text("Ya, Reset", color = Color.White)
        }
      },
      dismissButton = {
        TextButton(onClick = { showResetConfirmDialog = false }) {
          Text("Batal")
        }
      }
    )
  }

  // Edit Profile Bottom Sheet
  if (isEditingProfile) {
    EditProfileBottomSheet(
      initialName = nameInput,
      initialAvatar = selectedAvatar,
      initialSchool = schoolInput,
      initialGradeClass = gradeClassInput,
      initialBio = bioInput,
      initialFavSubject = selectedFavSubject,
      initialGradeLevel = selectedGradeLevel,
      onDismiss = { isEditingProfile = false },
      onSave = { name, avatar, school, gradeClass, bio, favSubj, gradeLevel ->
        nameInput = name
        selectedAvatar = avatar
        schoolInput = school
        gradeClassInput = gradeClass
        bioInput = bio
        selectedFavSubject = favSubj
        selectedGradeLevel = gradeLevel

        onSaveProfile(name, avatar, school, gradeClass, bio, favSubj, gradeLevel)
        showSuccessBanner = true
        isEditingProfile = false
      }
    )
  }
}

@Composable
private fun ThemeModeSection(
  currentMode: AppThemeMode,
  onModeSelect: (AppThemeMode) -> Unit
) {
  Card(
    modifier = Modifier
      .fillMaxWidth()
      .shadow(4.dp, RoundedCornerShape(20.dp)),
    shape = RoundedCornerShape(20.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
  ) {
    Column(modifier = Modifier.padding(18.dp)) {
      Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween,
        modifier = Modifier.fillMaxWidth()
      ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
          Icon(
            imageVector = Icons.Default.ColorLens,
            contentDescription = null,
            tint = SkyBluePrimary,
            modifier = Modifier.size(22.dp)
          )
          Spacer(modifier = Modifier.width(8.dp))
          Text(
            text = "Tema & Tampilan Layar",
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.onSurface
          )
        }

        Surface(
          shape = RoundedCornerShape(8.dp),
          color = SkyBluePrimary.copy(alpha = 0.12f)
        ) {
          Text(
            text = currentMode.title,
            style = MaterialTheme.typography.labelSmall,
            color = SkyBluePrimary,
            fontWeight = FontWeight.Bold,
            modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
          )
        }
      }

      Spacer(modifier = Modifier.height(14.dp))

      // 3 Theme Choices Cards
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
      ) {
        AppThemeMode.entries.forEach { mode ->
          val isSelected = mode == currentMode
          val cardBg by animateColorAsState(
            targetValue = if (isSelected) SkyBluePrimary.copy(alpha = 0.1f) else MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.4f),
            label = "theme_card_bg"
          )
          val borderColor by animateColorAsState(
            targetValue = if (isSelected) SkyBluePrimary else Color.Transparent,
            label = "theme_card_border"
          )

          Card(
            modifier = Modifier
              .weight(1f)
              .clip(RoundedCornerShape(14.dp))
              .border(2.dp, borderColor, RoundedCornerShape(14.dp))
              .clickable { onModeSelect(mode) }
              .testTag("theme_mode_${mode.name}"),
            colors = CardDefaults.cardColors(containerColor = cardBg),
            shape = RoundedCornerShape(14.dp)
          ) {
            Column(
              modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 12.dp, horizontal = 6.dp),
              horizontalAlignment = Alignment.CenterHorizontally
            ) {
              Box(
                modifier = Modifier
                  .size(40.dp)
                  .clip(CircleShape)
                  .background(if (isSelected) SkyBluePrimary else MaterialTheme.colorScheme.surface),
                contentAlignment = Alignment.Center
              ) {
                when (mode) {
                  AppThemeMode.LIGHT -> Icon(
                    imageVector = Icons.Default.LightMode,
                    contentDescription = null,
                    tint = if (isSelected) Color.White else StarGold,
                    modifier = Modifier.size(22.dp)
                  )
                  AppThemeMode.DARK -> Icon(
                    imageVector = Icons.Default.DarkMode,
                    contentDescription = null,
                    tint = if (isSelected) Color.White else Color(0xFF6366F1),
                    modifier = Modifier.size(22.dp)
                  )
                  AppThemeMode.SYSTEM -> Icon(
                    imageVector = Icons.Default.SettingsBrightness,
                    contentDescription = null,
                    tint = if (isSelected) Color.White else MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.size(22.dp)
                  )
                }
              }

              Spacer(modifier = Modifier.height(8.dp))

              Text(
                text = mode.title,
                style = MaterialTheme.typography.labelMedium,
                fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
                color = if (isSelected) SkyBluePrimary else MaterialTheme.colorScheme.onSurface,
                textAlign = TextAlign.Center
              )

              Spacer(modifier = Modifier.height(2.dp))

              Text(
                text = mode.iconEmoji,
                fontSize = 14.sp
              )
            }
          }
        }
      }

      Spacer(modifier = Modifier.height(10.dp))

      Text(
        text = currentMode.subtitle,
        style = MaterialTheme.typography.bodySmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        fontSize = 12.sp
      )
    }
  }
}

@Composable
private fun ProfilePreviewCard(
  avatar: String,
  name: String,
  school: String,
  gradeClass: String,
  gradeLevel: GradeLevel,
  favSubject: Subject,
  bio: String,
  stars: Int,
  quizzesFinished: Int,
  isEditing: Boolean = false,
  onToggleEdit: () -> Unit = {}
) {
  Card(
    modifier = Modifier
      .fillMaxWidth()
      .shadow(4.dp, RoundedCornerShape(22.dp)),
    shape = RoundedCornerShape(22.dp),
    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
    border = androidx.compose.foundation.BorderStroke(
      width = 1.dp,
      color = MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.6f)
    )
  ) {
    Column(
      modifier = Modifier
        .fillMaxWidth()
        .background(
          brush = Brush.verticalGradient(
            colors = listOf(
              SkyBluePrimary.copy(alpha = 0.12f),
              MaterialTheme.colorScheme.surface
            )
          )
        )
        .padding(18.dp)
    ) {
      Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically
      ) {
        // Large Avatar Box with Glow
        Box(
          modifier = Modifier
            .size(70.dp)
            .clip(CircleShape)
            .background(
              brush = Brush.linearGradient(
                listOf(SkyBluePrimary, AiPurple)
              )
            )
            .border(3.dp, Color.White, CircleShape)
            .shadow(4.dp, CircleShape),
          contentAlignment = Alignment.Center
        ) {
          Text(text = avatar, fontSize = 36.sp)
        }

        Spacer(modifier = Modifier.width(14.dp))

        Column(modifier = Modifier.weight(1f)) {
          Text(
            text = name.ifEmpty { "Siswa Pintar" },
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.ExtraBold,
            color = MaterialTheme.colorScheme.onSurface
          )
          Text(
            text = if (school.isNotBlank()) "$school • $gradeClass" else gradeClass,
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant
          )

          Spacer(modifier = Modifier.height(6.dp))

          Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            Surface(
              shape = RoundedCornerShape(8.dp),
              color = SkyBluePrimary.copy(alpha = 0.15f)
            ) {
              Text(
                text = gradeLevel.shortLabel,
                style = MaterialTheme.typography.labelSmall,
                color = SkyBluePrimary,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
              )
            }

            Surface(
              shape = RoundedCornerShape(8.dp),
              color = favSubject.softColor
            ) {
              Text(
                text = "${favSubject.emoji} ${favSubject.shortName}",
                style = MaterialTheme.typography.labelSmall,
                color = favSubject.darkColor,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
              )
            }
          }
        }

        // Tombol Edit Profil
        Surface(
          shape = RoundedCornerShape(14.dp),
          color = SkyBluePrimary.copy(alpha = 0.12f),
          modifier = Modifier
            .clip(RoundedCornerShape(14.dp))
            .clickable { onToggleEdit() }
        ) {
          Row(
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically
          ) {
            Icon(
              imageVector = Icons.Default.Edit,
              contentDescription = "Edit Profil",
              tint = SkyBluePrimary,
              modifier = Modifier.size(16.dp)
            )
            Spacer(modifier = Modifier.width(5.dp))
            Text(
              text = "Edit",
              style = MaterialTheme.typography.labelMedium,
              fontWeight = FontWeight.Bold,
              color = SkyBluePrimary
            )
          }
        }
      }

      if (bio.isNotBlank()) {
        Spacer(modifier = Modifier.height(14.dp))
        Surface(
          shape = RoundedCornerShape(12.dp),
          color = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f),
          border = androidx.compose.foundation.BorderStroke(
            1.dp,
            MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.4f)
          ),
          modifier = Modifier.fillMaxWidth()
        ) {
          Text(
            text = "\"$bio\"",
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            fontWeight = FontWeight.Medium,
            modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp)
          )
        }
      }

      Spacer(modifier = Modifier.height(14.dp))

      // Stats row
      Row(
        modifier = Modifier
          .fillMaxWidth()
          .clip(RoundedCornerShape(14.dp))
          .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.35f))
          .border(
            1.dp,
            MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.4f),
            RoundedCornerShape(14.dp)
          )
          .padding(vertical = 10.dp),
        horizontalArrangement = Arrangement.SpaceAround
      ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
          Row(verticalAlignment = Alignment.CenterVertically) {
            Icon(
              imageVector = Icons.Default.Star,
              contentDescription = null,
              tint = StarGold,
              modifier = Modifier.size(18.dp)
            )
            Spacer(modifier = Modifier.width(4.dp))
            Text(
              text = "$stars",
              style = MaterialTheme.typography.titleMedium,
              fontWeight = FontWeight.ExtraBold,
              color = MaterialTheme.colorScheme.onSurface
            )
          }
          Text(
            text = "Total Bintang",
            style = MaterialTheme.typography.labelSmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant
          )
        }

        Box(
          modifier = Modifier
            .width(1.dp)
            .height(28.dp)
            .background(MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.5f))
        )

        Column(horizontalAlignment = Alignment.CenterHorizontally) {
          Row(verticalAlignment = Alignment.CenterVertically) {
            Text(
              text = "🎯",
              fontSize = 16.sp
            )
            Spacer(modifier = Modifier.width(4.dp))
            Text(
              text = "$quizzesFinished",
              style = MaterialTheme.typography.titleMedium,
              fontWeight = FontWeight.ExtraBold,
              color = MaterialTheme.colorScheme.onSurface
            )
          }
          Text(
            text = "Kuis Selesai",
            style = MaterialTheme.typography.labelSmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant
          )
        }
      }
    }
  }
}
