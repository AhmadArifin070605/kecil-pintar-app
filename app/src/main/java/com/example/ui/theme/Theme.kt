package com.example.ui.theme

import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.dynamicDarkColorScheme
import androidx.compose.material3.dynamicLightColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext

private val DarkColorScheme =
  darkColorScheme(
    primary = SkyBlueLight,
    onPrimary = DeepNavy,
    primaryContainer = Color(0xFF1E3A8A),
    onPrimaryContainer = Color(0xFFEFF6FF),
    secondary = MathOrange,
    onSecondary = DeepNavy,
    secondaryContainer = Color(0xFF7C2D12),
    onSecondaryContainer = Color(0xFFFFEDD5),
    tertiary = ScienceGreen,
    background = Color(0xFF0F172A),      // Slate 900
    surface = Color(0xFF1E293B),         // Slate 800
    onBackground = Color(0xFFF8FAFC),    // Slate 50 (Kontras tinggi, sangat terang dan tajam)
    onSurface = Color(0xFFF8FAFC),       // Slate 50 (Teks utama tajam terbaca jelas)
    surfaceVariant = Color(0xFF334155),  // Slate 700
    onSurfaceVariant = Color(0xFFE2E8F0),// Slate 200 (Teks pendukung terang dan jelas)
    outline = Color(0xFF64748B)          // Slate 500 (Garis batas terlihat jelas)
  )

private val LightColorScheme =
  lightColorScheme(
    primary = SkyBluePrimary,
    onPrimary = Color.White,
    primaryContainer = SkyBlueSoft,
    onPrimaryContainer = SkyBluePrimary,
    secondary = MathOrange,
    onSecondary = Color.White,
    secondaryContainer = MathOrangeSoft,
    onSecondaryContainer = MathOrangeDark,
    tertiary = ScienceGreen,
    onTertiary = Color.White,
    tertiaryContainer = ScienceGreenSoft,
    onTertiaryContainer = ScienceGreenDark,
    background = LightBackground,
    surface = LightSurface,
    onBackground = DeepNavy,
    onSurface = DeepNavy,
    surfaceVariant = Color(0xFFF1F5F9),
    onSurfaceVariant = SlateGray,
    outline = CardBorder
  )

@Composable
fun MyApplicationTheme(
  darkTheme: Boolean = isSystemInDarkTheme(),
  // For branded educational look, default to our cheerful bright palette
  dynamicColor: Boolean = false,
  content: @Composable () -> Unit,
) {
  val colorScheme =
    when {
      dynamicColor && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S -> {
        val context = LocalContext.current
        if (darkTheme) dynamicDarkColorScheme(context) else dynamicLightColorScheme(context)
      }
      darkTheme -> DarkColorScheme
      else -> LightColorScheme
    }

  MaterialTheme(
    colorScheme = colorScheme,
    typography = Typography,
    content = content
  )
}

