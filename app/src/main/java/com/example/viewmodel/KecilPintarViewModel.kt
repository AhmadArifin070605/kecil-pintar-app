package com.example.viewmodel

import android.content.Context
import android.graphics.ImageDecoder
import android.net.Uri
import android.os.Build
import android.provider.MediaStore
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.BuildConfig
import com.example.data.LevelProgressManager
import com.example.data.CurriculumData
import com.example.data.QuizRepository
import com.example.model.AppThemeMode
import com.example.model.GradeLevel
import com.example.model.Question
import com.example.model.QuizResult
import com.example.model.ScanSample
import com.example.model.Subject
import com.example.model.UserBadge
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

sealed class Screen {
  data object Login : Screen()
  data object Home : Screen()
  data class Quiz(
    val title: String,
    val subject: Subject,
    val isFromScan: Boolean = false,
    val isDaily: Boolean = false,
    val sourceGradeLevel: GradeLevel? = null,
    val sourceClassLevel: Int? = null
  ) : Screen()
  data object ScanLatih : Screen()
  data class Result(val quizResult: QuizResult) : Screen()
  data class LevelSelection(val subject: Subject, val gradeLevel: GradeLevel, val classLevel: Int) : Screen()
  data object Badges : Screen()
  data object Settings : Screen()
  data object Leaderboard : Screen()
}

data class QuizSessionState(
  val questions: List<Question> = emptyList(),
  val currentIndex: Int = 0,
  val userAnswers: Map<Int, Int> = emptyMap(),
  val timeRemainingSeconds: Int = 120,
  val initialTimeSeconds: Int = 120,
  val timeElapsedSeconds: Int = 0,
  val showHint: Boolean = false,
  val subject: Subject = Subject.MATEMATIKA,
  val quizTitle: String = "",
  val isFromScan: Boolean = false,
  val isDaily: Boolean = false,
  val isLoading: Boolean = false,
  val sourceGradeLevel: GradeLevel? = null,
  val sourceClassLevel: Int? = null,
  val sourceTopic: String? = null
)

data class ScanFeatureState(
  val selectedPreset: ScanSample? = null,
  val scanPresets: List<ScanSample> = emptyList(),
  val customImageUri: Uri? = null,
  val isScanning: Boolean = false,
  val scanProgress: Float = 0f,
  val scanStepText: String = "",
  val generatedQuestions: List<Question> = emptyList(),
  val scanCompleted: Boolean = false,
  val isLoading: Boolean = false,
  val requestedQuestionCount: Int = 5,
  val customFileName: String? = null,
  // "groq" | "gemini" | "fallback" | null (belum diproses)
  val aiSource: String? = null
)

data class UserProfileState(
  val isLoggedIn: Boolean = false,
  val username: String = "",
  val name: String = "Budi Pratama",
  val avatarEmoji: String = "🚀",
  val stars: Int = 0,
  val streakDays: Int = 0,
  val quizzesFinished: Int = 0,
  val schoolName: String = "SD Nusantara Pintar",
  val gradeClassText: String = "Kelas 5A",
  val studentBio: String = "Siswa rajin & gemar berhitung!",
  val favoriteSubject: Subject = Subject.MATEMATIKA,
  val soundEnabled: Boolean = true
)

data class KecilPintarUiState(
  val currentScreen: Screen = Screen.Login,
  val gradeLevel: GradeLevel = GradeLevel.SD,
  val selectedClassLevel: Int = 5,
  val showSubjectPickerForGrade: GradeLevel? = null,
  val showGradePickerForSubject: Subject? = null,
  val selectedSubjectForClassPicker: Subject? = null,
  val themeMode: AppThemeMode = AppThemeMode.SYSTEM,
  val userProfile: UserProfileState = UserProfileState(),
  val quizSession: QuizSessionState = QuizSessionState(),
  val scanFeature: ScanFeatureState = ScanFeatureState(),
  val badges: List<UserBadge> = emptyList(),
  val leaderboardUsers: List<com.example.model.UserDto> = emptyList(),
  val isLeaderboardLoading: Boolean = false,
  val recentResults: List<QuizResult> = emptyList()
)

class KecilPintarViewModel : ViewModel() {

  private val _uiState = MutableStateFlow(KecilPintarUiState())
  val uiState: StateFlow<KecilPintarUiState> = _uiState.asStateFlow()

  private var timerJob: Job? = null

  init {
    loadInitialData()
  }

  private fun loadInitialData() {
    viewModelScope.launch {
      val loadedBadges = QuizRepository.getBadges()
      val presets = QuizRepository.getScanPresets()
      
      _uiState.update {
        it.copy(
          badges = loadedBadges,
          scanFeature = it.scanFeature.copy(
            scanPresets = presets,
            selectedPreset = presets.firstOrNull()
          )
        )
      }
      
      val initialPreset = presets.firstOrNull()
      if (initialPreset != null) {
          val initialQuestions = QuizRepository.generateQuestionsFromScan(initialPreset)
          _uiState.update {
              it.copy(
                  scanFeature = it.scanFeature.copy(
                      generatedQuestions = initialQuestions
                  )
              )
          }
      }
      
      fetchLeaderboard()
    }
  }

  fun fetchLeaderboard() {
    viewModelScope.launch {
      _uiState.update { it.copy(isLeaderboardLoading = true) }
      val users = QuizRepository.getLeaderboard()
      _uiState.update { it.copy(leaderboardUsers = users, isLeaderboardLoading = false) }
    }
  }

  fun setGradeLevel(gradeLevel: GradeLevel) {
    _uiState.update { it.copy(gradeLevel = gradeLevel) }
  }

  fun setThemeMode(mode: AppThemeMode) {
    _uiState.update { it.copy(themeMode = mode) }
  }

  fun updateUserProfile(
    name: String,
    avatarEmoji: String,
    schoolName: String,
    gradeClassText: String,
    studentBio: String,
    favoriteSubject: Subject,
    gradeLevel: GradeLevel
  ) {
    _uiState.update {
      it.copy(
        gradeLevel = gradeLevel,
        userProfile = it.userProfile.copy(
          name = name.trim().ifEmpty { "Siswa Pintar" },
          avatarEmoji = avatarEmoji,
          schoolName = schoolName.trim().ifEmpty { "Sekolah Ceria" },
          gradeClassText = gradeClassText.trim().ifEmpty { if (gradeLevel == GradeLevel.SD) "Kelas 5" else "Kelas 8" },
          studentBio = studentBio.trim().ifEmpty { "Rajin belajar dan suka asah otak!" },
          favoriteSubject = favoriteSubject
        )
      )
    }
  }

  fun toggleSound(enabled: Boolean) {
    _uiState.update {
      it.copy(userProfile = it.userProfile.copy(soundEnabled = enabled))
    }
  }

  fun resetStatistics(context: Context? = null) {
    if (context != null) {
      LevelProgressManager.resetAllProgress(context)
      com.example.data.StreakManager.resetStreak(context)
      com.example.data.BadgeManager.resetBadges(context)
    }
    _uiState.update {
      it.copy(
        userProfile = it.userProfile.copy(
          stars = 50,
          streakDays = 1,
          quizzesFinished = 0
        ),
        recentResults = emptyList()
      )
    }
  }

  fun syncStreakOnAppStart(context: Context) {
    val currentStreak = com.example.data.StreakManager.checkAndRefreshStreak(context)
    _uiState.update {
      it.copy(userProfile = it.userProfile.copy(streakDays = currentStreak))
    }
  }

  private fun activateUserStorage(username: String) {
    LevelProgressManager.setActiveUser(username)
    com.example.data.StreakManager.setActiveUser(username)
    com.example.data.BadgeManager.setActiveUser(username)
  }

  fun restoreSession(context: Context) {
    val restored = com.example.data.SessionManager.loadSession(context)
    if (restored != null) {
      activateUserStorage(restored.profile.username)
      _uiState.update {
        it.copy(
          gradeLevel = restored.gradeLevel,
          selectedClassLevel = restored.classLevel,
          themeMode = restored.themeMode,
          currentScreen = Screen.Home,
          userProfile = restored.profile
        )
      }
    } else {
      syncStreakOnAppStart(context)
    }
  }

  fun saveCurrentSession(context: Context) {
    val state = _uiState.value
    if (state.userProfile.isLoggedIn) {
      com.example.data.SessionManager.saveSession(
        context = context,
        profile = state.userProfile,
        gradeLevel = state.gradeLevel,
        classLevel = state.selectedClassLevel,
        themeMode = state.themeMode
      )
    }
  }

  fun login(name: String, avatar: String, gradeLevel: GradeLevel, classLevel: Int, schoolName: String) {
    activateUserStorage("guest")
    val cleanName = name.ifBlank { "Budi Pratama" }
    val cleanSchool = schoolName.ifBlank {
      if (gradeLevel == GradeLevel.SD) "SD Nusantara Ceria" else "SMP Bina Bangsa"
    }
    _uiState.update {
      it.copy(
        gradeLevel = gradeLevel,
        selectedClassLevel = classLevel,
        currentScreen = Screen.Home,
        userProfile = it.userProfile.copy(
          isLoggedIn = true,
          username = "guest",
          name = cleanName,
          avatarEmoji = avatar,
          schoolName = cleanSchool,
          gradeClassText = "Kelas $classLevel ${gradeLevel.shortLabel}"
        )
      )
    }
  }

  fun guestLogin() {
    activateUserStorage("guest")
    _uiState.update {
      it.copy(
        currentScreen = Screen.Home,
        userProfile = it.userProfile.copy(
          isLoggedIn = true,
          name = "Bintang Cilik",
          avatarEmoji = "⭐"
        )
      )
    }
  }

  fun logout(context: Context? = null) {
    if (context != null) {
      com.example.data.SessionManager.clearSession(context)
    }
    _uiState.update {
      it.copy(
        currentScreen = Screen.Login,
        userProfile = it.userProfile.copy(isLoggedIn = false)
      )
    }
  }

  fun loginWithApi(request: com.example.model.LoginRequest, onResult: (Boolean, String?) -> Unit) {
    viewModelScope.launch {
      val response = QuizRepository.login(request)
      if (response.success && response.user != null) {
        val u = response.user
        activateUserStorage(u.username)
        activateUserStorage(u.username)
        _uiState.update {
          it.copy(
            gradeLevel = GradeLevel.valueOf(u.gradeLevel),
            selectedClassLevel = u.classLevel,
            currentScreen = Screen.Home,
            userProfile = it.userProfile.copy(
              isLoggedIn = true,
              username = u.username,
              name = u.name,
              avatarEmoji = u.avatar,
              schoolName = u.schoolName,
              gradeClassText = "Kelas ${u.classLevel} ${u.gradeLevel}",
              stars = u.stars,
              streakDays = u.streakDays,
              quizzesFinished = u.quizzesFinished
            )
          )
        }
        onResult(true, null)
      } else {
        onResult(false, response.message)
      }
    }
  }

  fun registerWithApi(request: com.example.model.RegisterRequest, onResult: (Boolean, String?) -> Unit) {
    viewModelScope.launch {
      val response = QuizRepository.register(request)
      if (response.success && response.user != null) {
        val u = response.user
        activateUserStorage(u.username)
        activateUserStorage(u.username)
        _uiState.update {
          it.copy(
            gradeLevel = GradeLevel.valueOf(u.gradeLevel),
            selectedClassLevel = u.classLevel,
            currentScreen = Screen.Home,
            userProfile = it.userProfile.copy(
              isLoggedIn = true,
              username = u.username,
              name = u.name,
              avatarEmoji = u.avatar,
              schoolName = u.schoolName,
              gradeClassText = "Kelas ${u.classLevel} ${u.gradeLevel}",
              stars = u.stars,
              streakDays = u.streakDays,
              quizzesFinished = u.quizzesFinished
            )
          )
        }
        onResult(true, null)
      } else {
        onResult(false, response.message)
      }
    }
  }

  fun openSubjectPicker(gradeLevel: GradeLevel) {
    _uiState.update { it.copy(showSubjectPickerForGrade = gradeLevel) }
  }

  fun closeSubjectPicker() {
    _uiState.update { it.copy(showSubjectPickerForGrade = null) }
  }

  fun openGradePicker(subject: Subject) {
    _uiState.update { it.copy(showGradePickerForSubject = subject) }
  }

  fun closeGradePicker() {
    _uiState.update { it.copy(showGradePickerForSubject = null) }
  }

  fun openClassPicker(subject: Subject) {
    _uiState.update { it.copy(selectedSubjectForClassPicker = subject) }
  }

  fun closeClassPicker() {
    _uiState.update { it.copy(selectedSubjectForClassPicker = null) }
  }

  fun startClassQuiz(subject: Subject, gradeLevel: GradeLevel, classLevel: Int) {
    if ((subject == Subject.PPKN || subject == Subject.BAHASA_INGGRIS || subject == Subject.IPA || subject == Subject.MATEMATIKA) && (classLevel in 2..9)) {
        _uiState.update {
            it.copy(
                selectedSubjectForClassPicker = null,
                selectedClassLevel = classLevel,
                gradeLevel = gradeLevel,
                currentScreen = Screen.LevelSelection(subject, gradeLevel, classLevel)
            )
        }
        return
    }

    val classTitle = "Latihan ${subject.displayName} Kelas $classLevel ${gradeLevel.shortLabel}"
    _uiState.update {
      it.copy(
        selectedSubjectForClassPicker = null,
        selectedClassLevel = classLevel,
        gradeLevel = gradeLevel,
        currentScreen = Screen.Quiz(
          title = classTitle,
          subject = subject,
          sourceGradeLevel = gradeLevel,
          sourceClassLevel = classLevel
        ),
        quizSession = QuizSessionState(
          isLoading = true,
          quizTitle = classTitle,
          subject = subject,
          sourceGradeLevel = gradeLevel,
          sourceClassLevel = classLevel
        )
      )
    }
    
    viewModelScope.launch {
        val allQuestions = QuizRepository.getQuestionsForClass(subject, gradeLevel, classLevel)
        val questions = allQuestions.shuffled().take(10)
        val timeLimit = questions.size * 45
        _uiState.update {
            it.copy(
                quizSession = it.quizSession.copy(
                    questions = questions,
                    currentIndex = 0,
                    userAnswers = emptyMap(),
                    timeRemainingSeconds = timeLimit,
                    initialTimeSeconds = timeLimit,
                    isLoading = false
                )
            )
        }
        startQuizTimer()
    }
  }

  fun startTopicQuiz(subject: Subject, gradeLevel: GradeLevel, classLevel: Int, topic: String) {
    val topicTitle = topic
    _uiState.update {
      it.copy(
        currentScreen = Screen.Quiz(
          title = topicTitle,
          subject = subject,
          sourceGradeLevel = gradeLevel,
          sourceClassLevel = classLevel
        ),
        quizSession = QuizSessionState(
          isLoading = true,
          quizTitle = topicTitle,
          subject = subject,
          sourceGradeLevel = gradeLevel,
          sourceClassLevel = classLevel,
          sourceTopic = topic
        )
      )
    }

    viewModelScope.launch {
        val allQuestions = QuizRepository.getQuestionsForClass(subject, gradeLevel, classLevel)
        val matchedQuestions = allQuestions.filter { it.topic == topic }
        val topicQuestions = if (matchedQuestions.isNotEmpty()) {
            matchedQuestions.take(10)
        } else {
            allQuestions.take(10)
        }
        val timeLimit = topicQuestions.size * 45
        _uiState.update {
            it.copy(
                quizSession = it.quizSession.copy(
                    questions = topicQuestions,
                    timeRemainingSeconds = timeLimit,
                    initialTimeSeconds = timeLimit,
                    isLoading = false
                )
            )
        }
        startQuizTimer()
    }
  }

  fun navigateTo(screen: Screen) {
    if (screen !is Screen.Quiz) {
      stopTimer()
    }
    if (screen is Screen.Leaderboard || screen is Screen.Badges) {
      fetchLeaderboard()
    }
    _uiState.update { it.copy(currentScreen = screen) }
  }

  fun startSubjectQuiz(subject: Subject, gradeLevel: GradeLevel? = null) {
    if (gradeLevel != null) {
      _uiState.update { it.copy(gradeLevel = gradeLevel) }
    }
    val grade = gradeLevel ?: _uiState.value.gradeLevel
    val quizTitle = "Kuis ${subject.getTitle(grade)}"

    _uiState.update {
      it.copy(
        currentScreen = Screen.Quiz(title = "Latihan ${subject.displayName}", subject = subject),
        quizSession = QuizSessionState(isLoading = true, quizTitle = quizTitle, subject = subject)
      )
    }
    
    viewModelScope.launch {
        val allQuestions = QuizRepository.getQuestionsForSubject(subject, grade)
        val questions = allQuestions.shuffled().take(10)
        val timeLimit = questions.size * 45
        _uiState.update {
            it.copy(
                quizSession = it.quizSession.copy(
                    questions = questions,
                    currentIndex = 0,
                    userAnswers = emptyMap(),
                    timeRemainingSeconds = timeLimit,
                    initialTimeSeconds = timeLimit,
                    isLoading = false
                )
            )
        }
        startQuizTimer()
    }
  }

  fun retryLoadQuiz() {
    val session = _uiState.value.quizSession
    if (session.isDaily) {
      startDailyChallenge()
    } else if (session.isFromScan) {
      startQuizFromScan()
    } else if (session.sourceTopic != null && session.sourceGradeLevel != null && session.sourceClassLevel != null) {
      startTopicQuiz(session.subject, session.sourceGradeLevel, session.sourceClassLevel, session.sourceTopic)
    } else if (session.sourceGradeLevel != null && session.sourceClassLevel != null) {
      startClassQuiz(session.subject, session.sourceGradeLevel, session.sourceClassLevel)
    } else {
      startSubjectQuiz(session.subject)
    }
  }

  fun startDailyChallenge() {
    val grade = _uiState.value.gradeLevel
    val quizTitle = "Tantangan Harian ${grade.shortLabel} 🌟"

    _uiState.update {
      it.copy(
        currentScreen = Screen.Quiz(title = "Tantangan Asah Otak (${grade.shortLabel})", subject = Subject.MATEMATIKA, isDaily = true),
        quizSession = QuizSessionState(isLoading = true, quizTitle = quizTitle, subject = Subject.MATEMATIKA, isDaily = true)
      )
    }
    
    viewModelScope.launch {
        val questions = QuizRepository.getDailyChallengeQuestions(grade)
        val timeLimit = questions.size * 45
        _uiState.update {
            it.copy(
                quizSession = it.quizSession.copy(
                    questions = questions,
                    currentIndex = 0,
                    userAnswers = emptyMap(),
                    timeRemainingSeconds = timeLimit,
                    initialTimeSeconds = timeLimit,
                    isLoading = false
                )
            )
        }
        startQuizTimer()
    }
  }

  fun startQuizFromScan() {
    val scanState = _uiState.value.scanFeature
    val subject = scanState.selectedPreset?.subject ?: Subject.MATEMATIKA
    val quizTitle = "Kuis Scan: ${scanState.selectedPreset?.title ?: (scanState.customFileName ?: "Dokumen PDF")}"

    _uiState.update {
      it.copy(
        currentScreen = Screen.Quiz(title = quizTitle, subject = subject, isFromScan = true),
        quizSession = QuizSessionState(isLoading = true, quizTitle = quizTitle, subject = subject, isFromScan = true),
        // Otomatis bersihkan state scan setelah kuis dimulai
        scanFeature = ScanFeatureState(
          scanPresets = it.scanFeature.scanPresets,
          requestedQuestionCount = 5
        )
      )
    }
    
    viewModelScope.launch {
        val questions = if (scanState.generatedQuestions.isNotEmpty()) {
          scanState.generatedQuestions
        } else {
          scanState.selectedPreset?.let { QuizRepository.generateQuestionsFromScan(it) } ?: emptyList()
        }
        val timeLimit = questions.size * 50
        _uiState.update {
            it.copy(
                quizSession = it.quizSession.copy(
                    questions = questions,
                    currentIndex = 0,
                    userAnswers = emptyMap(),
                    timeRemainingSeconds = timeLimit,
                    initialTimeSeconds = timeLimit,
                    isLoading = false
                )
            )
        }
        startQuizTimer()
    }
  }

  private fun startQuizTimer() {
    timerJob?.cancel()
    timerJob = viewModelScope.launch {
      while (true) {
        delay(1000)
        val currentSession = _uiState.value.quizSession
        if (currentSession.timeRemainingSeconds <= 1) {
          _uiState.update {
            it.copy(
              quizSession = currentSession.copy(
                timeRemainingSeconds = 0,
                timeElapsedSeconds = currentSession.timeElapsedSeconds + 1
              )
            )
          }
          finishQuiz()
          break
        } else {
          _uiState.update {
            it.copy(
              quizSession = currentSession.copy(
                timeRemainingSeconds = currentSession.timeRemainingSeconds - 1,
                timeElapsedSeconds = currentSession.timeElapsedSeconds + 1
              )
            )
          }
        }
      }
    }
  }

  private fun stopTimer() {
    timerJob?.cancel()
    timerJob = null
  }

  fun selectAnswer(optionIndex: Int) {
    val session = _uiState.value.quizSession
    val updatedAnswers = session.userAnswers.toMutableMap()
    updatedAnswers[session.currentIndex] = optionIndex
    _uiState.update {
      it.copy(quizSession = session.copy(userAnswers = updatedAnswers))
    }
  }

  fun nextQuestion() {
    val session = _uiState.value.quizSession
    if (session.currentIndex < session.questions.size - 1) {
      _uiState.update {
        it.copy(
          quizSession = session.copy(
            currentIndex = session.currentIndex + 1,
            showHint = false
          )
        )
      }
    }
  }

  fun previousQuestion() {
    val session = _uiState.value.quizSession
    if (session.currentIndex > 0) {
      _uiState.update {
        it.copy(
          quizSession = session.copy(
            currentIndex = session.currentIndex - 1,
            showHint = false
          )
        )
      }
    }
  }

  fun jumpToQuestion(index: Int) {
    val session = _uiState.value.quizSession
    if (index in session.questions.indices) {
      _uiState.update {
        it.copy(
          quizSession = session.copy(
            currentIndex = index,
            showHint = false
          )
        )
      }
    }
  }

  fun toggleHint() {
    val session = _uiState.value.quizSession
    _uiState.update {
      it.copy(quizSession = session.copy(showHint = !session.showHint))
    }
  }

  fun finishQuiz(context: Context? = null) {
    stopTimer()
    val session = _uiState.value.quizSession
    val questions = session.questions
    if (questions.isEmpty()) return

    var correct = 0
    for ((qIdx, question) in questions.withIndex()) {
      val userSelected = session.userAnswers[qIdx]
      if (userSelected == question.correctAnswerIndex) {
        correct++
      }
    }
    val wrong = questions.size - correct
    val rawScore = ((correct.toFloat() / questions.size.toFloat()) * 100).toInt()

    // Buka level berikutnya jika kuis berasal dari level/topik dan nilai >= 60%
    if (context != null && session.sourceTopic != null && session.sourceClassLevel != null) {
      val topics = CurriculumData.getTopics(session.subject, session.sourceClassLevel)
      val currentLevelIdx = topics.indexOf(session.sourceTopic)
      if (currentLevelIdx != -1) {
        val levelNumber = currentLevelIdx + 1
        if (rawScore >= 60) {
          LevelProgressManager.unlockNextLevel(
            context = context,
            subject = session.subject,
            classLevel = session.sourceClassLevel,
            completedLevelIndex = levelNumber,
            score = rawScore,
            topic = session.sourceTopic
          )
        } else {
          // Tetap simpan skor percobaan terbaik jika ada
          LevelProgressManager.unlockNextLevel(
            context = context,
            subject = session.subject,
            classLevel = session.sourceClassLevel,
            completedLevelIndex = 0, // tidak menaikkan gembok berikutnya
            score = rawScore,
            topic = session.sourceTopic
          )
        }
      }
    }

    val result = QuizResult(
      id = "res_${System.currentTimeMillis()}",
      subject = session.subject,
      gradeLevel = _uiState.value.gradeLevel,
      questions = questions,
      userAnswers = session.userAnswers,
      score = rawScore,
      correctCount = correct,
      wrongCount = wrong,
      timeSpentSeconds = session.timeElapsedSeconds,
      isFromScan = session.isFromScan,
      sourceTitle = session.quizTitle
    )

    val gainedStars = correct
    var updatedStreak = _uiState.value.userProfile.streakDays
    if (context != null) {
      updatedStreak = com.example.data.StreakManager.recordLearningActivity(context)
      com.example.data.BadgeManager.recordQuizCompletion(context, session.subject, rawScore)
    }

    _uiState.update { current ->
      val newStars = current.userProfile.stars + gainedStars
      val newQuizzesFinished = current.userProfile.quizzesFinished + 1
      
      // Sync to backend if logged in
      if (current.userProfile.isLoggedIn && current.userProfile.username.isNotEmpty() && current.userProfile.username != "guest") {
         viewModelScope.launch {
             QuizRepository.updateProgress(current.userProfile.username, com.example.model.UpdateProgressRequest(newStars, newQuizzesFinished))
             fetchLeaderboard()
         }
      }

      val updatedLeaderboard = if (current.userProfile.username.isNotEmpty() && current.userProfile.username != "guest") {
        val list = current.leaderboardUsers.map { user ->
          if (user.username == current.userProfile.username) {
            user.copy(stars = newStars, quizzesFinished = newQuizzesFinished)
          } else {
            user
          }
        }
        list.sortedByDescending { it.stars }
      } else {
        current.leaderboardUsers
      }

      current.copy(
        currentScreen = Screen.Result(result),
        recentResults = listOf(result) + current.recentResults.take(5),
        leaderboardUsers = updatedLeaderboard,
        userProfile = current.userProfile.copy(
          stars = newStars,
          quizzesFinished = newQuizzesFinished,
          streakDays = updatedStreak
        )
      )
    }
  }

  fun restartCurrentQuiz() {
    val session = _uiState.value.quizSession
    val timeLimit = session.initialTimeSeconds
    _uiState.update {
      it.copy(
        currentScreen = Screen.Quiz(
          title = session.quizTitle,
          subject = session.subject,
          isFromScan = session.isFromScan,
          isDaily = session.isDaily
        ),
        quizSession = session.copy(
          currentIndex = 0,
          userAnswers = emptyMap(),
          timeRemainingSeconds = timeLimit,
          timeElapsedSeconds = 0,
          showHint = false
        )
      )
    }
    startQuizTimer()
  }

  fun resetScanFeature() {
    _uiState.update {
      it.copy(
        scanFeature = ScanFeatureState(
          scanPresets = it.scanFeature.scanPresets,
          requestedQuestionCount = 5
        )
      )
    }
  }

  fun selectScanPreset(preset: ScanSample) {
    viewModelScope.launch {
      val gen = QuizRepository.generateQuestionsFromScan(preset)
      _uiState.update {
        it.copy(
          scanFeature = it.scanFeature.copy(
            selectedPreset = preset,
            customImageUri = null,
            scanCompleted = false,
            generatedQuestions = gen
          )
        )
      }
    }
  }

  fun setCustomScanImage(uri: Uri?, fileName: String? = null) {
    _uiState.update {
      it.copy(
        scanFeature = it.scanFeature.copy(
          customImageUri = uri,
          customFileName = fileName,
          scanCompleted = false
        )
      )
    }
  }

  fun setRequestedQuestionCount(count: Int) {
    _uiState.update {
      it.copy(
        scanFeature = it.scanFeature.copy(
          requestedQuestionCount = count
        )
      )
    }
  }

  fun triggerAiScan(context: Context) {
    viewModelScope.launch {
      _uiState.update {
        it.copy(
          scanFeature = it.scanFeature.copy(
            isScanning = true,
            scanProgress = 0.2f,
            scanStepText = "Membaca teks dari dokumen PDF...",
            scanCompleted = false
          )
        )
      }

      delay(500)
      _uiState.update {
        it.copy(scanFeature = it.scanFeature.copy(scanProgress = 0.5f, scanStepText = "AI Model menganalisis materi dokumen PDF..."))
      }

      val scanState = _uiState.value.scanFeature
      var questions: List<Question> = emptyList()
      var aiSource = "fallback"

      if (scanState.customImageUri != null && scanState.customImageUri.toString() != "content://dummy/camera_photo") {
          _uiState.update {
            it.copy(scanFeature = it.scanFeature.copy(scanProgress = 0.75f, scanStepText = "AI Model menyusun soal pilihan ganda & pembahasan..."))
          }
          
          try {
              val mimeType = context.contentResolver.getType(scanState.customImageUri)
              val fileName = scanState.customFileName ?: ""
              val isPdf = mimeType == "application/pdf" || fileName.contains(".pdf", ignoreCase = true)
              
              if (isPdf) {
                  val detectedSubject = when {
                      fileName.contains("pancasila", ignoreCase = true) || fileName.contains("pkn", ignoreCase = true) || fileName.contains("ppkn", ignoreCase = true) -> Subject.PPKN
                      fileName.contains("ipa", ignoreCase = true) || fileName.contains("sains", ignoreCase = true) -> Subject.IPA
                      fileName.contains("matematika", ignoreCase = true) || fileName.contains("mtk", ignoreCase = true) -> Subject.MATEMATIKA
                      fileName.contains("inggris", ignoreCase = true) || fileName.contains("english", ignoreCase = true) -> Subject.BAHASA_INGGRIS
                      else -> _uiState.value.selectedSubjectForClassPicker ?: Subject.PPKN
                  }

                  val detectedClass = when {
                      fileName.contains("kls-iii", ignoreCase = true) || fileName.contains("kelas-3", ignoreCase = true) || fileName.contains("kelas 3", ignoreCase = true) -> 3
                      fileName.contains("kls-iv", ignoreCase = true) || fileName.contains("kelas-4", ignoreCase = true) || fileName.contains("kelas 4", ignoreCase = true) -> 4
                      fileName.contains("kls-v", ignoreCase = true) || fileName.contains("kelas-5", ignoreCase = true) || fileName.contains("kelas 5", ignoreCase = true) -> 5
                      fileName.contains("kls-vi", ignoreCase = true) || fileName.contains("kelas-6", ignoreCase = true) || fileName.contains("kelas 6", ignoreCase = true) -> 6
                      fileName.contains("kls-vii", ignoreCase = true) || fileName.contains("kelas-7", ignoreCase = true) || fileName.contains("kelas 7", ignoreCase = true) -> 7
                      fileName.contains("kls-viii", ignoreCase = true) || fileName.contains("kelas-8", ignoreCase = true) || fileName.contains("kelas 8", ignoreCase = true) -> 8
                      fileName.contains("kls-ix", ignoreCase = true) || fileName.contains("kelas-9", ignoreCase = true) || fileName.contains("kelas 9", ignoreCase = true) -> 9
                      else -> _uiState.value.selectedClassLevel
                  }

                  val pdfResult = QuizRepository.generateQuestionsFromPdf(
                      scanState.customImageUri,
                      context,
                      BuildConfig.GEMINI_API_KEY,
                      scanState.requestedQuestionCount,
                      subject = detectedSubject,
                      gradeLevel = _uiState.value.gradeLevel,
                      classLevel = detectedClass
                  )
                  questions = pdfResult.first
                  aiSource = pdfResult.second
              } else {
                  val bitmap = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                      val source = ImageDecoder.createSource(context.contentResolver, scanState.customImageUri)
                      ImageDecoder.decodeBitmap(source)
                  } else {
                      MediaStore.Images.Media.getBitmap(context.contentResolver, scanState.customImageUri)
                  }
                  questions = QuizRepository.generateQuestionsFromImage(bitmap, BuildConfig.GEMINI_API_KEY, scanState.requestedQuestionCount)
              }
          } catch (e: Exception) {
              e.printStackTrace()
          }
      } else {
          // Use mock data / preset
          delay(800)
          _uiState.update {
            it.copy(scanFeature = it.scanFeature.copy(scanProgress = 0.8f, scanStepText = "AI Pintar menyusun opsi pilihan ganda dan kunci jawaban..."))
          }
          val preset = scanState.selectedPreset
          questions = preset?.let { QuizRepository.generateQuestionsFromScan(it) } ?: emptyList()
      }
      
      _uiState.update {
        it.copy(
          scanFeature = it.scanFeature.copy(
            isScanning = false,
            scanProgress = 1.0f,
            scanStepText = if (questions.isNotEmpty()) "Berhasil! ${questions.size} Soal siap dijadikan latihan interaktif." else "Gagal membaca materi dari PDF. Pastikan file PDF memuat teks.",
            generatedQuestions = questions,
            scanCompleted = true,
            aiSource = if (questions.isNotEmpty()) aiSource else null
          )
        )
      }
    }
  }

  override fun onCleared() {
    super.onCleared()
    stopTimer()
  }
}
