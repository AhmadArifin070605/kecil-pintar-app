package com.example.ui.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.withFrameNanos
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.rotate
import kotlin.math.cos
import kotlin.math.sin
import kotlin.random.Random

private data class ConfettiParticle(
  val isLeftCannon: Boolean,
  val startYFraction: Float,
  val vx: Float,
  val vy: Float,
  val color: Color,
  val width: Float,
  val height: Float,
  val initialRotation: Float,
  val rotationSpeed: Float,
  val flutterSpeed: Float,
  val flutterPhase: Float
)

/**
 * Efek animasi kertas berterbangan (confetti) yang ditembakkan dari sisi kiri dan kanan layar,
 * lalu melayang jatuh dan menghilang secara halus.
 */
@Composable
fun ConfettiCelebrationOverlay(
  modifier: Modifier = Modifier,
  durationMillis: Long = 3400L
) {
  var elapsedSeconds by remember { mutableFloatStateOf(0f) }
  var isFinished by remember { mutableFloatStateOf(0f) }

  val colors = remember {
    listOf(
      Color(0xFFEF4444), // Merah
      Color(0xFF3B82F6), // Biru
      Color(0xFFF59E0B), // Kuning Emas
      Color(0xFF10B981), // Hijau
      Color(0xFF8B5CF6), // Ungu
      Color(0xFFEC4899), // Pink
      Color(0xFF06B6D4)  // Cyan
    )
  }

  val particles = remember {
    val rand = Random(System.currentTimeMillis())
    List(80) { index ->
      val isLeft = index % 2 == 0
      val angleDeg = if (isLeft) {
        rand.nextFloat() * 55f - 70f // -70 to -15 deg (up & right)
      } else {
        rand.nextFloat() * 55f - 165f // -165 to -110 deg (up & left)
      }
      val angleRad = Math.toRadians(angleDeg.toDouble()).toFloat()
      val speed = rand.nextFloat() * 900f + 650f // px/sec

      ConfettiParticle(
        isLeftCannon = isLeft,
        startYFraction = 0.28f + rand.nextFloat() * 0.14f,
        vx = cos(angleRad) * speed,
        vy = sin(angleRad) * speed,
        color = colors[rand.nextInt(colors.size)],
        width = rand.nextFloat() * 14f + 12f,
        height = rand.nextFloat() * 8f + 7f,
        initialRotation = rand.nextFloat() * 360f,
        rotationSpeed = (rand.nextFloat() - 0.5f) * 540f,
        flutterSpeed = rand.nextFloat() * 8f + 4f,
        flutterPhase = rand.nextFloat() * 6.28f
      )
    }
  }

  LaunchedEffect(Unit) {
    val startTimeNanos = withFrameNanos { it }
    while (true) {
      val nowNanos = withFrameNanos { it }
      val elapsedMs = (nowNanos - startTimeNanos) / 1_000_000L
      elapsedSeconds = elapsedMs / 1000f
      if (elapsedMs >= durationMillis) {
        isFinished = 1f
        break
      }
    }
  }

  if (isFinished >= 1f) return

  val totalSec = durationMillis / 1000f
  val globalAlpha = when {
    elapsedSeconds > totalSec - 0.8f -> ((totalSec - elapsedSeconds) / 0.8f).coerceIn(0f, 1f)
    else -> 1f
  }

  Canvas(modifier = modifier.fillMaxSize()) {
    val w = size.width
    val h = size.height
    val t = elapsedSeconds
    val gravity = 1150f // px/s^2

    particles.forEach { p ->
      val startX = if (p.isLeftCannon) -10f else w + 10f
      val startY = h * p.startYFraction

      // Simulasi drag horizontal halus: x(t) = startX + vx * t * (1 - 0.18*t)
      val dragFactor = (1f - 0.16f * t).coerceAtLeast(0.25f)
      val x = startX + p.vx * t * dragFactor
      val y = startY + p.vy * t + 0.5f * gravity * t * t

      if (y < h + 40f) {
        val rot = p.initialRotation + p.rotationSpeed * t
        val flutterScale = cos(p.flutterPhase + p.flutterSpeed * t).let {
          if (kotlin.math.abs(it) < 0.2f) 0.2f else it
        }
        val drawnWidth = p.width * kotlin.math.abs(flutterScale)

        rotate(degrees = rot, pivot = Offset(x, y)) {
          drawRect(
            color = p.color.copy(alpha = globalAlpha),
            topLeft = Offset(x - drawnWidth / 2f, y - p.height / 2f),
            size = Size(drawnWidth, p.height)
          )
        }
      }
    }
  }
}
