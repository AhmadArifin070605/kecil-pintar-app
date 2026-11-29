package com.example.model

import com.squareup.moshi.JsonClass

@JsonClass(generateAdapter = true)
data class RegisterRequest(
    val username: String,
    val password: String,
    val name: String,
    val avatar: String,
    val gradeLevel: String,
    val classLevel: Int,
    val schoolName: String
)

@JsonClass(generateAdapter = true)
data class LoginRequest(
    val username: String,
    val password: String
)

@JsonClass(generateAdapter = true)
data class UserDto(
    val id: String,
    val username: String,
    val name: String,
    val avatar: String,
    val gradeLevel: String,
    val classLevel: Int,
    val schoolName: String,
    val stars: Int,
    val streakDays: Int,
    val quizzesFinished: Int
)

@JsonClass(generateAdapter = true)
data class AuthResponse(
    val success: Boolean,
    val message: String? = null,
    val user: UserDto? = null
)

@JsonClass(generateAdapter = true)
data class UpdateProgressRequest(
    val stars: Int,
    val quizzesFinished: Int
)

@JsonClass(generateAdapter = true)
data class PdfQuizRequest(
    val pdfBase64: String,
    val questionCount: Int = 5,
    val subject: String = "MATEMATIKA",
    val gradeLevel: String = "SD",
    val classLevel: Int = 5
)

@JsonClass(generateAdapter = true)
data class PdfQuizResponse(
    val success: Boolean,
    val message: String? = null,
    val questions: List<Question> = emptyList(),
    // "groq" | "gemini" | "fallback"
    val source: String? = null
)
