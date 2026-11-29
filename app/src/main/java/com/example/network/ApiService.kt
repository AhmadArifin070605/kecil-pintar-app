package com.example.network

import com.example.model.Question
import com.example.model.ScanSample
import com.example.model.UserBadge
import com.example.model.AuthResponse
import com.example.model.LoginRequest
import com.example.model.RegisterRequest
import java.util.concurrent.TimeUnit
import okhttp3.OkHttpClient
import retrofit2.Retrofit
import retrofit2.converter.moshi.MoshiConverterFactory
import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.POST
import retrofit2.http.Path
import retrofit2.http.Query

interface ApiService {
    @POST("/api/register")
    suspend fun register(@Body request: RegisterRequest): AuthResponse

    @POST("/api/login")
    suspend fun login(@Body request: LoginRequest): AuthResponse

    @POST("/api/users/{username}/progress")
    suspend fun updateProgress(
        @Path("username") username: String,
        @Body request: com.example.model.UpdateProgressRequest
    ): AuthResponse

    @POST("/api/generate-quiz-from-pdf")
    suspend fun generateQuizFromPdf(@Body request: com.example.model.PdfQuizRequest): com.example.model.PdfQuizResponse

    @GET("/api/questions")
    suspend fun getQuestions(
        @Query("grade") grade: String? = null,
        @Query("subject") subject: String? = null
    ): List<Question>

    @GET("/api/scan-presets")
    suspend fun getScanPresets(): List<ScanSample>

    @GET("/api/badges")
    suspend fun getBadges(): List<UserBadge>

    @GET("/api/users")
    suspend fun getLeaderboard(): List<com.example.model.UserDto>
}

object RetrofitInstance {
    private const val BASE_URL = "https://kecil-pintar-app.onrender.com"

    private val okHttpClient = OkHttpClient.Builder()
        .connectTimeout(60, TimeUnit.SECONDS)
        .readTimeout(60, TimeUnit.SECONDS)
        .writeTimeout(60, TimeUnit.SECONDS)
        .build()

    val api: ApiService by lazy {
        Retrofit.Builder()
            .baseUrl(BASE_URL)
            .client(okHttpClient)
            .addConverterFactory(MoshiConverterFactory.create())
            .build()
            .create(ApiService::class.java)
    }
}
