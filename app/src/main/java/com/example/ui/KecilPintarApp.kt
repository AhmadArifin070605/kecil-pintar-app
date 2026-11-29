package com.example.ui

import androidx.activity.compose.BackHandler
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.CameraAlt
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.outlined.AutoAwesome
import androidx.compose.material.icons.outlined.CameraAlt
import androidx.compose.material.icons.outlined.EmojiEvents
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.Settings
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.ui.screens.BadgesScreen
import com.example.ui.screens.ClassSelectionBottomSheet
import com.example.ui.screens.HomeScreen
import com.example.ui.screens.LeaderboardScreen
import com.example.ui.screens.LevelSelectionScreen
import com.example.ui.screens.LoginScreen
import com.example.ui.screens.QuizScreen
import com.example.ui.screens.ResultScreen
import com.example.ui.screens.ScanLatihScreen
import com.example.ui.screens.SettingsScreen
import com.example.ui.screens.GradeSelectionBottomSheet
import com.example.ui.screens.SubjectSelectionBottomSheet
import com.example.ui.theme.AiPurple
import com.example.ui.theme.SkyBluePrimary
import com.example.ui.theme.StarGold
import com.example.viewmodel.KecilPintarViewModel
import com.example.viewmodel.Screen
import androidx.compose.material.icons.filled.Leaderboard
import androidx.compose.material.icons.outlined.Leaderboard

@OptIn(androidx.compose.material3.ExperimentalMaterial3Api::class)
@Composable
fun KecilPintarApp(
  viewModel: KecilPintarViewModel = viewModel()
) {
  val context = LocalContext.current

  // Pulihkan sesi login & sync streak secara sinkron sebelum frame pertama digambar
  androidx.compose.runtime.remember(viewModel) {
    viewModel.restoreSession(context)
    true
  }

  val uiState by viewModel.uiState.collectAsState()

  // Simpan sesi login secara otomatis setiap ada perubahan profil, tema, atau progres
  androidx.compose.runtime.LaunchedEffect(
    uiState.userProfile,
    uiState.themeMode,
    uiState.gradeLevel,
    uiState.selectedClassLevel
  ) {
    viewModel.saveCurrentSession(context)
  }

  // Handle system back navigation
  BackHandler(enabled = uiState.currentScreen !is Screen.Home && uiState.currentScreen !is Screen.Login) {
    when (val current = uiState.currentScreen) {
      is Screen.Quiz -> {
        if (current.isFromScan) {
          viewModel.navigateTo(Screen.ScanLatih)
        } else if (current.sourceGradeLevel != null && current.sourceClassLevel != null) {
          viewModel.navigateTo(Screen.LevelSelection(current.subject, current.sourceGradeLevel, current.sourceClassLevel))
        } else {
          viewModel.navigateTo(Screen.Home)
        }
      }
      is Screen.LevelSelection -> {
        viewModel.navigateTo(Screen.Home)
      }
      is Screen.Result, is Screen.ScanLatih, is Screen.Badges, is Screen.Settings, is Screen.Leaderboard -> {
        viewModel.navigateTo(Screen.Home)
      }
      else -> Unit
    }
  }

  val showBottomBar = uiState.currentScreen !is Screen.Login &&
    (uiState.currentScreen is Screen.Home ||
    uiState.currentScreen is Screen.ScanLatih ||
    uiState.currentScreen is Screen.Badges ||
    uiState.currentScreen is Screen.Leaderboard ||
    uiState.currentScreen is Screen.Settings)

  Scaffold(
    contentWindowInsets = WindowInsets(0, 0, 0, 0),
    bottomBar = {
      if (showBottomBar) {
        Surface(
          modifier = Modifier
            .navigationBarsPadding()
            .shadow(12.dp, RoundedCornerShape(topStart = 20.dp, topEnd = 20.dp)),
          shape = RoundedCornerShape(topStart = 20.dp, topEnd = 20.dp),
          color = MaterialTheme.colorScheme.surface
        ) {
          NavigationBar(
            containerColor = MaterialTheme.colorScheme.surface,
            tonalElevation = 4.dp,
            modifier = Modifier.height(72.dp)
          ) {
            // Beranda
            val isHome = uiState.currentScreen is Screen.Home
            NavigationBarItem(
              selected = isHome,
              onClick = { viewModel.navigateTo(Screen.Home) },
              icon = {
                Icon(
                  imageVector = if (isHome) Icons.Filled.Home else Icons.Outlined.Home,
                  contentDescription = "Beranda",
                  modifier = Modifier.size(24.dp)
                )
              },
              label = {
                Text(
                  text = "Beranda",
                  fontWeight = if (isHome) FontWeight.Bold else FontWeight.Normal
                )
              },
              colors = NavigationBarItemDefaults.colors(
                selectedIconColor = SkyBluePrimary,
                selectedTextColor = SkyBluePrimary,
                indicatorColor = SkyBluePrimary.copy(alpha = 0.15f)
              ),
              modifier = Modifier.testTag("nav_home")
            )

            // AI PDF Kuis
            val isScan = uiState.currentScreen is Screen.ScanLatih
            NavigationBarItem(
              selected = isScan,
              onClick = { 
                viewModel.resetScanFeature()
                viewModel.navigateTo(Screen.ScanLatih) 
              },
              icon = {
                Icon(
                  imageVector = if (isScan) Icons.Filled.AutoAwesome else Icons.Outlined.AutoAwesome,
                  contentDescription = "AI PDF",
                  modifier = Modifier.size(24.dp)
                )
              },
              label = {
                Text(
                  text = "AI PDF",
                  fontWeight = if (isScan) FontWeight.Bold else FontWeight.Normal
                )
              },
              colors = NavigationBarItemDefaults.colors(
                selectedIconColor = AiPurple,
                selectedTextColor = AiPurple,
                indicatorColor = AiPurple.copy(alpha = 0.15f)
              ),
              modifier = Modifier.testTag("nav_scan")
            )

            // Prestasi & Profil
            val isBadges = uiState.currentScreen is Screen.Badges
            NavigationBarItem(
              selected = isBadges,
              onClick = { viewModel.navigateTo(Screen.Badges) },
              icon = {
                Icon(
                  imageVector = if (isBadges) Icons.Filled.EmojiEvents else Icons.Outlined.EmojiEvents,
                  contentDescription = "Prestasi",
                  modifier = Modifier.size(24.dp)
                )
              },
              label = {
                Text(
                  text = "Prestasi",
                  fontWeight = if (isBadges) FontWeight.Bold else FontWeight.Normal
                )
              },
              colors = NavigationBarItemDefaults.colors(
                selectedIconColor = StarGold,
                selectedTextColor = StarGold,
                indicatorColor = StarGold.copy(alpha = 0.15f)
              ),
              modifier = Modifier.testTag("nav_badges")
            )

            // Pengaturan & Profil
            val isSettings = uiState.currentScreen is Screen.Settings
            NavigationBarItem(
              selected = isSettings,
              onClick = { viewModel.navigateTo(Screen.Settings) },
              icon = {
                Icon(
                  imageVector = if (isSettings) Icons.Filled.Settings else Icons.Outlined.Settings,
                  contentDescription = "Pengaturan",
                  modifier = Modifier.size(24.dp)
                )
              },
              label = {
                Text(
                  text = "Pengaturan",
                  fontWeight = if (isSettings) FontWeight.Bold else FontWeight.Normal
                )
              },
              colors = NavigationBarItemDefaults.colors(
                selectedIconColor = SkyBluePrimary,
                selectedTextColor = SkyBluePrimary,
                indicatorColor = SkyBluePrimary.copy(alpha = 0.15f)
              ),
              modifier = Modifier.testTag("nav_settings")
            )

            // Peringkat (Removed from here, moved to BadgesScreen profile card)
          }
        }
      }
    }
  ) { innerPadding ->
    Box(
      modifier = Modifier
        .fillMaxSize()
        .padding(bottom = innerPadding.calculateBottomPadding())
    ) {
      AnimatedContent(
        targetState = uiState.currentScreen,
        transitionSpec = { fadeIn() togetherWith fadeOut() },
        label = "screen_transition"
      ) { screen ->
        when (screen) {
          is Screen.Login -> {
            LoginScreen(
              onLogin = { request, callback ->
                viewModel.loginWithApi(request) { success, msg ->
                  callback(success, msg)
                }
              },
              onRegister = { request, callback ->
                viewModel.registerWithApi(request) { success, msg ->
                  callback(success, msg)
                }
              },
              onGuestLogin = {
                viewModel.guestLogin()
              }
            )
          }

          is Screen.Home -> {
            HomeScreen(
              uiState = uiState,
              onSubjectClick = { subject -> viewModel.openGradePicker(subject) },
              onScanClick = { 
                viewModel.resetScanFeature()
                viewModel.navigateTo(Screen.ScanLatih) 
              },
              onDailyChallengeClick = { viewModel.startDailyChallenge() },
              onGradeLevelChange = { grade -> 
                viewModel.setGradeLevel(grade)
                viewModel.openSubjectPicker(grade)
              },
              onViewBadgesClick = { viewModel.navigateTo(Screen.Badges) },
              onSettingsClick = { viewModel.navigateTo(Screen.Settings) }
            )
          }

          is Screen.LevelSelection -> {
            LevelSelectionScreen(
              subject = screen.subject,
              gradeLevel = screen.gradeLevel,
              classLevel = screen.classLevel,
              onBackClick = { viewModel.navigateTo(Screen.Home) },
              onLevelClick = { topic ->
                viewModel.startTopicQuiz(screen.subject, screen.gradeLevel, screen.classLevel, topic)
              }
            )
          }

          is Screen.Quiz -> {
            QuizScreen(
              session = uiState.quizSession,
              onSelectOption = { optIdx -> viewModel.selectAnswer(optIdx) },
              onNextQuestion = { viewModel.nextQuestion() },
              onPrevQuestion = { viewModel.previousQuestion() },
              onJumpQuestion = { idx -> viewModel.jumpToQuestion(idx) },
              onToggleHint = { viewModel.toggleHint() },
              onFinishQuiz = { 
                viewModel.finishQuiz(context) 
              },
              onExitQuiz = { 
                if (screen.isFromScan) {
                  viewModel.navigateTo(Screen.ScanLatih)
                } else if (screen.sourceGradeLevel != null && screen.sourceClassLevel != null) {
                  viewModel.navigateTo(Screen.LevelSelection(screen.subject, screen.sourceGradeLevel, screen.sourceClassLevel))
                } else {
                  viewModel.navigateTo(Screen.Home)
                }
              },
              onRetryLoad = { viewModel.retryLoadQuiz() },
              soundEnabled = uiState.userProfile.soundEnabled
            )
          }

          is Screen.ScanLatih -> {
            ScanLatihScreen(
              scanState = uiState.scanFeature,
              onSelectPreset = { preset -> viewModel.selectScanPreset(preset) },
              onSetCustomImage = { uri, name -> viewModel.setCustomScanImage(uri, name) },
              onSetQuestionCount = { count -> viewModel.setRequestedQuestionCount(count) },
              onTriggerScan = { ctx -> viewModel.triggerAiScan(ctx) },
              onStartQuiz = { viewModel.startQuizFromScan() }
            )
          }

          is Screen.Result -> {
            val firstQuestion = screen.quizResult.questions.firstOrNull()
            val classLvl = firstQuestion?.classLevel ?: uiState.selectedClassLevel
            ResultScreen(
              result = screen.quizResult,
              onRestartQuiz = { viewModel.restartCurrentQuiz() },
              onNextLevel = { nextTopic ->
                viewModel.startTopicQuiz(
                  screen.quizResult.subject,
                  screen.quizResult.gradeLevel,
                  classLvl,
                  nextTopic
                )
              },
              onSelectLevel = {
                viewModel.navigateTo(
                  Screen.LevelSelection(
                    screen.quizResult.subject,
                    screen.quizResult.gradeLevel,
                    classLvl
                  )
                )
              },
              onBackHome = { viewModel.navigateTo(Screen.Home) },
              soundEnabled = uiState.userProfile.soundEnabled
            )
          }

          is Screen.Badges -> {
            BadgesScreen(
              uiState = uiState,
              onBackClick = { viewModel.navigateTo(Screen.Home) },
              onLeaderboardClick = { viewModel.navigateTo(Screen.Leaderboard) }
            )
          }

          is Screen.Settings -> {
            SettingsScreen(
              uiState = uiState,
              onThemeModeChange = { mode -> viewModel.setThemeMode(mode) },
              onSaveProfile = { name, avatar, school, gradeClass, bio, favSubj, gradeLevel ->
                viewModel.updateUserProfile(name, avatar, school, gradeClass, bio, favSubj, gradeLevel)
              },
              onToggleSound = { enabled -> viewModel.toggleSound(enabled) },
              onResetStatistics = { viewModel.resetStatistics(context) },
              onBackClick = { viewModel.navigateTo(Screen.Home) },
              onLogout = { viewModel.logout(context) }
            )
          }

          is Screen.Leaderboard -> {
            LeaderboardScreen(
              uiState = uiState
            )
          }
        }
      }

      // 1A. Subject Selection Bottom Sheet (Method A: Grade first)
      if (uiState.showSubjectPickerForGrade != null) {
        SubjectSelectionBottomSheet(
          gradeLevel = uiState.showSubjectPickerForGrade!!,
          onDismiss = { viewModel.closeSubjectPicker() },
          onSelectSubject = { subject, _ ->
            viewModel.closeSubjectPicker()
            viewModel.openClassPicker(subject)
          }
        )
      }

      // 1B. Grade Selection Bottom Sheet (Method B: Subject first)
      if (uiState.showGradePickerForSubject != null) {
        GradeSelectionBottomSheet(
          subject = uiState.showGradePickerForSubject!!,
          onDismiss = { viewModel.closeGradePicker() },
          onSelectGrade = { subject, grade ->
            viewModel.closeGradePicker()
            viewModel.setGradeLevel(grade)
            viewModel.openClassPicker(subject)
          }
        )
      }

      // 2. Class Selection Bottom Sheet (Second Pop-up)
      if (uiState.selectedSubjectForClassPicker != null) {
        ClassSelectionBottomSheet(
          subject = uiState.selectedSubjectForClassPicker!!,
          gradeLevel = uiState.gradeLevel,
          onDismiss = { viewModel.closeClassPicker() },
          onSelectClass = { subject, gradeLevel, classLevel ->
            viewModel.closeClassPicker()
            viewModel.startClassQuiz(subject, gradeLevel, classLevel)
          }
        )
      }
    }
  }
}
