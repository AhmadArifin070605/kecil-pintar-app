package com.example.ui.screens

import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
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
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.CameraAlt
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Description
import androidx.compose.material.icons.filled.DocumentScanner
import androidx.compose.material.icons.filled.FolderOpen
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Psychology
import androidx.compose.material.icons.filled.Quiz
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.QuizRepository
import com.example.model.ScanSample
import com.example.ui.theme.AiPurple
import com.example.ui.theme.AiPurpleDark
import com.example.ui.theme.AiPurpleSoft
import com.example.ui.theme.CardBorder
import com.example.ui.theme.SkyBluePrimary
import com.example.ui.theme.StarGold
import com.example.ui.theme.SuccessGreen
import com.example.viewmodel.ScanFeatureState

@Composable
fun ScanLatihScreen(
  scanState: ScanFeatureState,
  onSelectPreset: (ScanSample) -> Unit,
  onSetCustomImage: (Uri?, String?) -> Unit,
  onSetQuestionCount: (Int) -> Unit,
  onTriggerScan: (android.content.Context) -> Unit,
  onStartQuiz: () -> Unit,
  modifier: Modifier = Modifier
) {
  val photoPickerLauncher = rememberLauncherForActivityResult(
    contract = ActivityResultContracts.PickVisualMedia()
  ) { uri: Uri? ->
    if (uri != null) {
      onSetCustomImage(uri, "Foto Galeri")
    }
  }
  
  val context = LocalContext.current

  val documentPickerLauncher = rememberLauncherForActivityResult(
    contract = ActivityResultContracts.OpenDocument()
  ) { uri: Uri? ->
    if (uri != null) {
      var fileName = "Dokumen.pdf"
      var fileSize: Long = 0
      try {
        context.contentResolver.query(uri, null, null, null, null)?.use { cursor ->
          val nameIndex = cursor.getColumnIndex(android.provider.OpenableColumns.DISPLAY_NAME)
          val sizeIndex = cursor.getColumnIndex(android.provider.OpenableColumns.SIZE)
          if (cursor.moveToFirst()) {
            if (nameIndex != -1) {
              fileName = cursor.getString(nameIndex)
            }
            if (sizeIndex != -1) {
              fileSize = cursor.getLong(sizeIndex)
            }
          }
        }
      } catch (_: Exception) {}

      val maxBytes = 10 * 1024 * 1024L // Batas maksimal 10 MB
      if (fileSize > maxBytes) {
        val sizeMb = String.format("%.1f", fileSize / (1024.0 * 1024.0))
        android.widget.Toast.makeText(
          context,
          "Ukuran PDF terlalu besar ($sizeMb MB). Maksimal 10 MB agar aplikasi tetap ringan!",
          android.widget.Toast.LENGTH_LONG
        ).show()
      } else {
        val sizeLabel = if (fileSize > 0) {
          val mb = fileSize / (1024.0 * 1024.0)
          if (mb >= 0.1) String.format(" (%.1f MB)", mb) else " (<1 MB)"
        } else ""
        onSetCustomImage(uri, fileName + sizeLabel)
      }
    }
  }

  // Camera take picture preview
  val cameraLauncher = rememberLauncherForActivityResult(
    contract = ActivityResultContracts.TakePicturePreview()
  ) { bitmap ->
    if (bitmap != null) {
      // In sample/simulator, mark scanned custom trigger
      onSetCustomImage(Uri.parse("content://dummy/camera_photo"), "Foto Kamera")
    }
  }

  // Laser scanner animation
  val infiniteTransition = rememberInfiniteTransition(label = "scan_laser")
  val laserOffset by infiniteTransition.animateFloat(
    initialValue = 0f,
    targetValue = 180f,
    animationSpec = infiniteRepeatable(
      animation = tween(1200, easing = LinearEasing),
      repeatMode = RepeatMode.Reverse
    ),
    label = "laser_pos"
  )

  Column(
    modifier = modifier
      .fillMaxSize()
      .background(MaterialTheme.colorScheme.background)
      .verticalScroll(rememberScrollState())
      .padding(bottom = 96.dp)
      .testTag("scan_latih_screen")
  ) {
    // 1. Header Banner
    Box(
      modifier = Modifier
        .fillMaxWidth()
        .background(
          brush = Brush.verticalGradient(
            colors = listOf(AiPurple, Color(0xFF6D28D9))
          )
        )
        .statusBarsPadding()
        .padding(start = 20.dp, end = 20.dp, top = 16.dp, bottom = 24.dp)
    ) {
      Column {
        Row(
          verticalAlignment = Alignment.CenterVertically
        ) {
          Surface(
            shape = RoundedCornerShape(12.dp),
            color = Color.White.copy(alpha = 0.2f)
          ) {
            Row(
              modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
              verticalAlignment = Alignment.CenterVertically
            ) {
              Icon(
                imageVector = Icons.Default.AutoAwesome,
                contentDescription = null,
                tint = StarGold,
                modifier = Modifier.size(16.dp)
              )
              Spacer(modifier = Modifier.width(6.dp))
              Text(
                text = "AI Dokumen PDF • Model Khusus",
                style = MaterialTheme.typography.labelSmall,
                color = Color.White,
                fontWeight = FontWeight.Bold
              )
            }
          }
        }

        Spacer(modifier = Modifier.height(10.dp))

        Text(
          text = "Buat Kuis dari PDF",
          style = MaterialTheme.typography.headlineMedium,
          color = Color.White,
          fontWeight = FontWeight.Bold
        )

        Spacer(modifier = Modifier.height(4.dp))

        Text(
          text = "Pilih file PDF materi pelajaran (Maks. 10 MB). AI akan menganalisis isi materi dan otomatis menyusun latihan kuis pilihan ganda.",
          style = MaterialTheme.typography.bodyMedium,
          color = Color.White.copy(alpha = 0.95f)
        )
      }
    }

    Spacer(modifier = Modifier.height(16.dp))

    // 2. Card Tunggal: Pilih PDF, Atur Soal, dan Tombol Proses
    val isPdfChosen = scanState.customFileName?.contains(".pdf", ignoreCase = true) == true
    Card(
      modifier = Modifier
        .fillMaxWidth()
        .padding(horizontal = 20.dp)
        .shadow(4.dp, RoundedCornerShape(22.dp)),
      shape = RoundedCornerShape(22.dp),
      colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
      border = androidx.compose.foundation.BorderStroke(
        width = if (isPdfChosen) 1.5.dp else 1.dp,
        color = if (isPdfChosen) SuccessGreen.copy(alpha = 0.5f) else MaterialTheme.colorScheme.outline.copy(alpha = 0.3f)
      )
    ) {
      Column(modifier = Modifier.padding(18.dp)) {
        // Area Unggah PDF (Bisa Diklik)
        Surface(
          shape = RoundedCornerShape(16.dp),
          color = if (isPdfChosen) SuccessGreen.copy(alpha = 0.08f) else MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.4f),
          border = androidx.compose.foundation.BorderStroke(
            width = 1.dp,
            color = if (isPdfChosen) SuccessGreen.copy(alpha = 0.5f) else MaterialTheme.colorScheme.outline.copy(alpha = 0.35f)
          ),
          modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .clickable {
              documentPickerLauncher.launch(arrayOf("application/pdf"))
            }
            .testTag("doc_upload_btn")
        ) {
          Row(
            modifier = Modifier
              .fillMaxWidth()
              .padding(14.dp),
            verticalAlignment = Alignment.CenterVertically
          ) {
            Box(
              modifier = Modifier
                .size(46.dp)
                .clip(CircleShape)
                .background(if (isPdfChosen) SuccessGreen else MaterialTheme.colorScheme.primaryContainer),
              contentAlignment = Alignment.Center
            ) {
              Icon(
                imageVector = if (isPdfChosen) Icons.Default.CheckCircle else Icons.Default.Description,
                contentDescription = "Pilih Dokumen PDF",
                tint = if (isPdfChosen) Color.White else MaterialTheme.colorScheme.primary,
                modifier = Modifier.size(24.dp)
              )
            }

            Spacer(modifier = Modifier.width(12.dp))

            Column(modifier = Modifier.weight(1f)) {
              Text(
                text = if (isPdfChosen) {
                  scanState.customFileName ?: "Dokumen PDF Terpilih"
                } else {
                  "Pilih Dokumen PDF"
                },
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onSurface,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
              )

              Spacer(modifier = Modifier.height(2.dp))

              Text(
                text = if (isPdfChosen) {
                  "Dokumen siap dianalisis AI"
                } else {
                  "Ketuk di sini untuk memilih file PDF materi"
                },
                style = MaterialTheme.typography.bodySmall,
                color = if (isPdfChosen) SuccessGreen else MaterialTheme.colorScheme.onSurfaceVariant,
                fontWeight = if (isPdfChosen) FontWeight.SemiBold else FontWeight.Normal
              )
            }

            // Tombol Ganti File jika sudah ada file
            if (isPdfChosen) {
              Surface(
                shape = RoundedCornerShape(8.dp),
                color = SuccessGreen.copy(alpha = 0.15f)
              ) {
                Text(
                  text = "Ganti",
                  style = MaterialTheme.typography.labelSmall,
                  fontWeight = FontWeight.Bold,
                  color = SuccessGreen,
                  modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                )
              }
            }
          }
        }

        Spacer(modifier = Modifier.height(18.dp))

        // AI Scan Progress or Trigger Button
        if (scanState.isScanning) {
          Column(
            modifier = Modifier.fillMaxWidth(),
            horizontalAlignment = Alignment.CenterHorizontally
          ) {
            LinearProgressIndicator(
              progress = { scanState.scanProgress },
              modifier = Modifier
                .fillMaxWidth()
                .height(8.dp)
                .clip(RoundedCornerShape(4.dp)),
              color = AiPurple,
              trackColor = AiPurpleSoft
            )

            Spacer(modifier = Modifier.height(10.dp))

            Row(verticalAlignment = Alignment.CenterVertically) {
              CircularProgressIndicator(
                modifier = Modifier.size(16.dp),
                color = AiPurple,
                strokeWidth = 2.dp
              )
              Spacer(modifier = Modifier.width(8.dp))
              Text(
                text = scanState.scanStepText,
                style = MaterialTheme.typography.bodySmall,
                color = AiPurpleDark,
                fontWeight = FontWeight.SemiBold
              )
            }
          }
        } else {
          // Slider Target Jumlah Soal
          var sliderPosition by remember { mutableFloatStateOf(scanState.requestedQuestionCount.toFloat().coerceIn(3f, 20f)) }
          Column(modifier = Modifier.fillMaxWidth().padding(bottom = 16.dp)) {
            Row(
              modifier = Modifier.fillMaxWidth(),
              horizontalArrangement = Arrangement.SpaceBetween,
              verticalAlignment = Alignment.CenterVertically
            ) {
              Text(
                text = "Target Jumlah Soal",
                style = MaterialTheme.typography.bodyMedium,
                fontWeight = FontWeight.Bold,
                color = MaterialTheme.colorScheme.onSurface
              )
              Text(
                text = "${sliderPosition.toInt()} Soal",
                style = MaterialTheme.typography.bodyMedium,
                color = AiPurple,
                fontWeight = FontWeight.Bold
              )
            }
            Slider(
              value = sliderPosition,
              onValueChange = { 
                sliderPosition = it 
                onSetQuestionCount(it.toInt())
              },
              valueRange = 3f..20f,
              steps = 16,
              colors = SliderDefaults.colors(
                thumbColor = AiPurple,
                activeTrackColor = AiPurple,
                inactiveTrackColor = AiPurpleSoft
              )
            )
          }

          // Tombol Proses Dokumen
          Button(
            onClick = { 
              if (isPdfChosen) {
                onTriggerScan(context)
              } else {
                documentPickerLauncher.launch(arrayOf("application/pdf"))
              }
            },
            shape = RoundedCornerShape(16.dp),
            colors = ButtonDefaults.buttonColors(containerColor = AiPurple),
            modifier = Modifier
              .fillMaxWidth()
              .height(52.dp)
              .testTag("trigger_ai_scan_btn")
          ) {
            Icon(
              imageVector = Icons.Default.AutoAwesome,
              contentDescription = null,
              tint = Color.White,
              modifier = Modifier.size(20.dp)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
              text = if (isPdfChosen) "Proses Dokumen Jadi Soal Kuis" else "Pilih File & Proses Kuis",
              style = MaterialTheme.typography.titleMedium,
              color = Color.White,
              fontWeight = FontWeight.Bold
            )
          }
        }
      }
    }

    Spacer(modifier = Modifier.height(16.dp))

    // 4b. Offline / Failed AI Warning
    AnimatedVisibility(visible = scanState.scanCompleted && scanState.generatedQuestions.isEmpty()) {
      Card(
        modifier = Modifier
          .fillMaxWidth()
          .padding(horizontal = 20.dp)
          .shadow(4.dp, RoundedCornerShape(20.dp)),
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        border = androidx.compose.foundation.BorderStroke(1.5.dp, Color(0xFFEF4444).copy(alpha = 0.6f))
      ) {
        Column(
          modifier = Modifier.padding(20.dp),
          horizontalAlignment = Alignment.CenterHorizontally,
          verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
          Box(
            modifier = Modifier
              .size(52.dp)
              .clip(CircleShape)
              .background(Color(0xFFFEE2E2)),
            contentAlignment = Alignment.Center
          ) {
            Text(text = "📡", fontSize = 26.sp)
          }
          Text(
            text = "Koneksi Internet Terputus",
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.onSurface
          )
          Text(
            text = "Fitur AI PDF membutuhkan koneksi data atau Wi-Fi untuk menyusun soal otomatis. Pastikan internetmu aktif lalu coba proses lagi!",
            style = MaterialTheme.typography.bodySmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            textAlign = androidx.compose.ui.text.style.TextAlign.Center
          )
        }
      }
    }

    // 5. Results Section (Generated Questions & Launch Quiz)
    AnimatedVisibility(visible = scanState.generatedQuestions.isNotEmpty()) {
      Card(
        modifier = Modifier
          .fillMaxWidth()
          .padding(horizontal = 20.dp)
          .shadow(6.dp, RoundedCornerShape(20.dp)),
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        border = androidx.compose.foundation.BorderStroke(1.5.dp, SuccessGreen.copy(alpha = 0.6f))
      ) {
        Column(modifier = Modifier.padding(18.dp)) {
          Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
              modifier = Modifier
                .size(36.dp)
                .clip(CircleShape)
                .background(SuccessGreen),
              contentAlignment = Alignment.Center
            ) {
              Icon(
                imageVector = Icons.Default.CheckCircle,
                contentDescription = null,
                tint = Color.White,
                modifier = Modifier.size(22.dp)
              )
            }
            Spacer(modifier = Modifier.width(10.dp))
            Column {
              Text(
                text = "Soal Berhasil Diekstrak! 🎉",
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
                color = SuccessGreen
              )
              Text(
                text = "${scanState.generatedQuestions.size} Soal Pilihan Ganda siap untuk kamu kerjakan.",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
              )
            }
          }

          // Badge AI Source
          Spacer(modifier = Modifier.height(10.dp))
          val (badgeBg, badgeDot, badgeLabel) = when (scanState.aiSource) {
            "groq"    -> Triple(SuccessGreen.copy(alpha = 0.15f), SuccessGreen, "🤖 AI Aktif — Groq Qwen 3.8")
            "gemini"  -> Triple(AiPurple.copy(alpha = 0.15f), AiPurple, "🤖 AI Aktif — Gemini Flash")
            "fallback"-> Triple(MaterialTheme.colorScheme.surfaceVariant, MaterialTheme.colorScheme.onSurfaceVariant, "📋 Mode Fallback — Soal Statis")
            else      -> Triple(MaterialTheme.colorScheme.surfaceVariant, MaterialTheme.colorScheme.onSurfaceVariant, "📋 Mode Fallback — Soal Statis")
          }
          Row(
            modifier = Modifier
              .fillMaxWidth()
              .clip(RoundedCornerShape(10.dp))
              .background(badgeBg)
              .padding(horizontal = 12.dp, vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically
          ) {
            Box(
              modifier = Modifier
                .size(10.dp)
                .clip(CircleShape)
                .background(badgeDot)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
              text = badgeLabel,
              style = MaterialTheme.typography.labelMedium,
              fontWeight = FontWeight.SemiBold,
              color = if (scanState.aiSource == "groq") SuccessGreen else if (scanState.aiSource == "gemini") AiPurple else MaterialTheme.colorScheme.onSurface
            )
          }

          Spacer(modifier = Modifier.height(14.dp))

          // Preview question items
          scanState.generatedQuestions.take(2).forEachIndexed { idx, q ->
            Surface(
              shape = RoundedCornerShape(12.dp),
              color = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f),
              border = androidx.compose.foundation.BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = 0.4f)),
              modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 4.dp)
            ) {
              Row(
                modifier = Modifier.padding(12.dp),
                verticalAlignment = Alignment.Top
              ) {
                Text(
                  text = "${idx + 1}.",
                  style = MaterialTheme.typography.labelMedium,
                  fontWeight = FontWeight.Bold,
                  color = SuccessGreen
                )
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                  text = q.questionText,
                  style = MaterialTheme.typography.bodySmall,
                  color = MaterialTheme.colorScheme.onSurface,
                  maxLines = 2,
                  overflow = TextOverflow.Ellipsis
                )
              }
            }
          }

          Spacer(modifier = Modifier.height(14.dp))

          // Big Start Button
          Button(
            onClick = onStartQuiz,
            shape = RoundedCornerShape(16.dp),
            colors = ButtonDefaults.buttonColors(containerColor = SuccessGreen),
            modifier = Modifier
              .fillMaxWidth()
              .height(54.dp)
              .testTag("start_quiz_from_scan_btn")
          ) {
            Icon(
              imageVector = Icons.Default.PlayArrow,
              contentDescription = null,
              tint = Color.White,
              modifier = Modifier.size(24.dp)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
              text = "Mulai Latihan Kuis",
              style = MaterialTheme.typography.titleMedium,
              color = Color.White,
              fontWeight = FontWeight.Bold
            )
          }
        }
      }
    }
  }
}
