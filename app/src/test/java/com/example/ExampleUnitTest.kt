package com.example

import com.example.data.QuizRepository
import com.example.model.GradeLevel
import com.example.model.Subject
import kotlinx.coroutines.runBlocking
import org.junit.Assert.*
import org.junit.Test

class ExampleUnitTest {
  @Test
  fun addition_isCorrect() {
    assertEquals(4, 2 + 2)
  }

  @Test
  fun testGradeLevelQuestionsSeparation() = runBlocking {
    for (subject in Subject.entries) {
      val sdQuestions = QuizRepository.getQuestionsForSubject(subject, GradeLevel.SD)
      val smpQuestions = QuizRepository.getQuestionsForSubject(subject, GradeLevel.SMP)

      assertTrue("SD questions for $subject should not be empty", sdQuestions.isNotEmpty())
      assertTrue("SMP questions for $subject should not be empty", smpQuestions.isNotEmpty())

      // Verify each question is mapped to the right grade
      sdQuestions.forEach { assertEquals(GradeLevel.SD, it.gradeLevel) }
      smpQuestions.forEach { assertEquals(GradeLevel.SMP, it.gradeLevel) }

      // Verify that SD and SMP question texts are distinct
      val sdTexts = sdQuestions.map { it.questionText }.toSet()
      val smpTexts = smpQuestions.map { it.questionText }.toSet()
      assertTrue("SD and SMP questions should have distinct content", sdTexts.intersect(smpTexts).isEmpty())
    }
  }

  @Test
  fun testDailyChallengeQuestionsForGrades() = runBlocking {
    val sdChallenge = QuizRepository.getDailyChallengeQuestions(GradeLevel.SD)
    val smpChallenge = QuizRepository.getDailyChallengeQuestions(GradeLevel.SMP)

    assertEquals(4, sdChallenge.size)
    assertEquals(4, smpChallenge.size)

    sdChallenge.forEach { assertEquals(GradeLevel.SD, it.gradeLevel) }
    smpChallenge.forEach { assertEquals(GradeLevel.SMP, it.gradeLevel) }
  }

  @Test
  fun testThemeModesExist() {
    val modes = com.example.model.AppThemeMode.entries
    assertEquals(3, modes.size)
    assertTrue(modes.contains(com.example.model.AppThemeMode.LIGHT))
    assertTrue(modes.contains(com.example.model.AppThemeMode.DARK))
    assertTrue(modes.contains(com.example.model.AppThemeMode.SYSTEM))
  }

  @Test
  fun testClassLevelOptionsForSDAndSMP() {
    for (subject in Subject.entries) {
      val sdOptions = QuizRepository.getClassLevelOptions(GradeLevel.SD, subject)
      val smpOptions = QuizRepository.getClassLevelOptions(GradeLevel.SMP, subject)

      assertEquals(5, sdOptions.size) // Classes 2, 3, 4, 5, 6
      val sdClasses = sdOptions.map { it.classLevel }
      assertEquals(listOf(2, 3, 4, 5, 6), sdClasses)

      assertEquals(3, smpOptions.size) // Classes 7, 8, 9
      val smpClasses = smpOptions.map { it.classLevel }
      assertEquals(listOf(7, 8, 9), smpClasses)
    }
  }

  @Test
  fun testGetQuestionsForClassLevel() = runBlocking {
    val k2Mtk = QuizRepository.getQuestionsForClass(Subject.MATEMATIKA, GradeLevel.SD, 2)
    assertTrue("Questions for Class 2 SD should not be empty", k2Mtk.isNotEmpty())
    assertEquals(GradeLevel.SD, k2Mtk.first().gradeLevel)

    val k7Mtk = QuizRepository.getQuestionsForClass(Subject.MATEMATIKA, GradeLevel.SMP, 7)
    assertTrue("Questions for Class 7 SMP should not be empty", k7Mtk.isNotEmpty())
    assertEquals(GradeLevel.SMP, k7Mtk.first().gradeLevel)
  }

  @Test
  fun testViewModelLoginAndClassSelectionFlow() {
    val viewModel = com.example.viewmodel.KecilPintarViewModel()
    // Initially on Login screen
    assertEquals(com.example.viewmodel.Screen.Login, viewModel.uiState.value.currentScreen)
    assertFalse(viewModel.uiState.value.userProfile.isLoggedIn)

    // Perform login
    viewModel.login("Ahmad Cerdas", "🦉", GradeLevel.SD, 4, "SD Harapan Bangsa")
    assertTrue(viewModel.uiState.value.userProfile.isLoggedIn)
    assertEquals("Ahmad Cerdas", viewModel.uiState.value.userProfile.name)
    assertEquals("🦉", viewModel.uiState.value.userProfile.avatarEmoji)
    assertEquals(GradeLevel.SD, viewModel.uiState.value.gradeLevel)
    assertEquals(com.example.viewmodel.Screen.Home, viewModel.uiState.value.currentScreen)

    // User clicks a subject -> triggers class picker
    viewModel.openClassPicker(Subject.IPA)
    assertEquals(Subject.IPA, viewModel.uiState.value.selectedSubjectForClassPicker)

    // User selects class 4
    viewModel.startClassQuiz(Subject.IPA, GradeLevel.SD, 4)
    assertNull(viewModel.uiState.value.selectedSubjectForClassPicker)
    assertTrue(viewModel.uiState.value.currentScreen is com.example.viewmodel.Screen.Quiz)
    assertTrue(viewModel.uiState.value.quizSession.questions.isNotEmpty())

    // Logout
    viewModel.logout()
    assertEquals(com.example.viewmodel.Screen.Login, viewModel.uiState.value.currentScreen)
    assertFalse(viewModel.uiState.value.userProfile.isLoggedIn)
  }
}
