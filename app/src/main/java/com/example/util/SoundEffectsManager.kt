package com.example.util

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFormat
import android.media.AudioTrack
import android.media.MediaPlayer
import android.media.SoundPool
import com.example.R
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlin.math.PI
import kotlin.math.sin

/**
 * Pengelola efek suara interaktif aplikasi Kecil Pintar.
 * Memutar file audio asli dari res/raw (click_jawaban, victory, lose)
 * serta efek chime untuk tombol petunjuk.
 */
object SoundEffectsManager {
  private val soundScope = CoroutineScope(Dispatchers.IO)

  private var soundPool: SoundPool? = null
  private var clickSoundId: Int = 0
  private var isClickLoaded: Boolean = false

  private fun ensureSoundPool(context: Context) {
    if (soundPool == null) {
      val attrs = AudioAttributes.Builder()
        .setUsage(AudioAttributes.USAGE_GAME)
        .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
        .build()
      soundPool = SoundPool.Builder()
        .setMaxStreams(4)
        .setAudioAttributes(attrs)
        .build()
        .apply {
          setOnLoadCompleteListener { _, sampleId, status ->
            if (status == 0 && sampleId == clickSoundId) {
              isClickLoaded = true
              play(clickSoundId, 1f, 1f, 1, 0, 1f)
            }
          }
          clickSoundId = load(context.applicationContext, R.raw.click_jawaban, 1)
        }
    }
  }

  private fun playRawAudio(context: Context, resId: Int) {
    try {
      val mediaPlayer = MediaPlayer.create(context.applicationContext, resId)
      mediaPlayer?.apply {
        setOnCompletionListener { mp ->
          try {
            mp.release()
          } catch (_: Exception) { }
        }
        setOnErrorListener { mp, _, _ ->
          try {
            mp.release()
          } catch (_: Exception) { }
          true
        }
        start()
      }
    } catch (e: Exception) {
      e.printStackTrace()
    }
  }

  /**
   * Suara klik instan (zero-latency via SoundPool) saat memilih jawaban A/B/C/D.
   */
  fun playClickSound(context: Context, enabled: Boolean) {
    if (!enabled) return
    if (soundPool == null) {
      ensureSoundPool(context)
    } else if (isClickLoaded) {
      soundPool?.play(clickSoundId, 1f, 1f, 1, 0, 1f)
    }
  }

  /**
   * Suara selebrasi kemenangan saat skor >= 60.
   */
  fun playVictoryCelebration(context: Context, enabled: Boolean) {
    if (!enabled) return
    playRawAudio(context, R.raw.victory)
  }

  /**
   * Suara saat skor < 60 (belum lulus).
   */
  fun playTryAgainSound(context: Context, enabled: Boolean) {
    if (!enabled) return
    playRawAudio(context, R.raw.lose)
  }

  /**
   * Suara magis ringan saat membuka petunjuk kuis.
   */
  fun playHintSound(enabled: Boolean) {
    if (!enabled) return
    soundScope.launch {
      playToneSequence(
        notes = listOf(523.25 to 70, 659.25 to 70, 783.99 to 70, 1046.50 to 130),
        volume = 0.25f
      )
    }
  }

  private fun playToneSequence(notes: List<Pair<Double, Int>>, volume: Float) {
    val sampleRate = 44100
    for ((freq, durationMs) in notes) {
      val numSamples = (sampleRate * (durationMs / 1000.0)).toInt()
      val samples = ShortArray(numSamples)
      for (i in 0 until numSamples) {
        val t = i.toDouble() / sampleRate
        val envelope = when {
          i < numSamples * 0.1 -> i / (numSamples * 0.1)
          i > numSamples * 0.7 -> (numSamples - i) / (numSamples * 0.3)
          else -> 1.0
        }
        samples[i] = (sin(2.0 * PI * freq * t) * Short.MAX_VALUE * volume * envelope).toInt().toShort()
      }
      playPcmBuffer(samples, sampleRate)
    }
  }

  private fun playPcmBuffer(samples: ShortArray, sampleRate: Int) {
    try {
      val minBufSize = AudioTrack.getMinBufferSize(
        sampleRate,
        AudioFormat.CHANNEL_OUT_MONO,
        AudioFormat.ENCODING_PCM_16BIT
      )
      val bufferSize = maxOf(minBufSize, samples.size * 2)
      val audioTrack = AudioTrack.Builder()
        .setAudioAttributes(
          AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_GAME)
            .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
            .build()
        )
        .setAudioFormat(
          AudioFormat.Builder()
            .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
            .setSampleRate(sampleRate)
            .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
            .build()
        )
        .setBufferSizeInBytes(bufferSize)
        .setTransferMode(AudioTrack.MODE_STATIC)
        .build()

      audioTrack.write(samples, 0, samples.size)
      audioTrack.play()
      Thread.sleep((samples.size.toDouble() / sampleRate * 1000).toLong() + 15)
      audioTrack.stop()
      audioTrack.release()
    } catch (_: Exception) { }
  }
}
