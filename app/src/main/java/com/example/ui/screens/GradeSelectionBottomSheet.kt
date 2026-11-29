package com.example.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.SheetState
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.model.GradeLevel
import com.example.model.Subject
import com.example.ui.theme.AiPurple
import com.example.ui.theme.SkyBluePrimary

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun GradeSelectionBottomSheet(
  subject: Subject,
  onDismiss: () -> Unit,
  onSelectGrade: (Subject, GradeLevel) -> Unit,
  sheetState: SheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
) {
  val grades = GradeLevel.values().toList()

  ModalBottomSheet(
    onDismissRequest = onDismiss,
    sheetState = sheetState,
    containerColor = MaterialTheme.colorScheme.surface,
    shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp),
    modifier = Modifier.testTag("grade_selection_sheet")
  ) {
    Column(
      modifier = Modifier
        .fillMaxWidth()
        .padding(horizontal = 20.dp)
        .padding(bottom = 32.dp)
    ) {
      // Header
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
      ) {
        Row(
          verticalAlignment = Alignment.CenterVertically,
          modifier = Modifier.weight(1f)
        ) {
          Box(
            modifier = Modifier
              .size(48.dp)
              .clip(RoundedCornerShape(16.dp))
              .background(subject.primaryColor),
            contentAlignment = Alignment.Center
          ) {
            Text(text = subject.emoji, fontSize = 24.sp)
          }

          Spacer(modifier = Modifier.width(12.dp))

          Column {
            Text(
              text = "Pilih Jenjang",
              style = MaterialTheme.typography.titleLarge,
              fontWeight = FontWeight.Bold,
              color = MaterialTheme.colorScheme.onSurface
            )

            Text(
              text = "Untuk pelajaran ${subject.displayName}",
              style = MaterialTheme.typography.bodyMedium,
              color = MaterialTheme.colorScheme.onSurfaceVariant
            )
          }
        }

        IconButton(
          onClick = onDismiss,
          modifier = Modifier
            .size(36.dp)
            .clip(CircleShape)
            .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f))
        ) {
          Icon(
            imageVector = Icons.Default.Close,
            contentDescription = "Tutup",
            tint = MaterialTheme.colorScheme.onSurfaceVariant,
            modifier = Modifier.size(18.dp)
          )
        }
      }

      Spacer(modifier = Modifier.height(24.dp))

      // Grade Cards Row
      Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(16.dp)
      ) {
        grades.forEach { grade ->
          val color = if (grade == GradeLevel.SD) SkyBluePrimary else AiPurple
          val emoji = if (grade == GradeLevel.SD) "🎒" else "🎓"
          
          Card(
            modifier = Modifier
              .weight(1f)
              .height(130.dp)
              .shadow(2.dp, RoundedCornerShape(18.dp))
              .clip(RoundedCornerShape(18.dp))
              .clickable {
                onSelectGrade(subject, grade)
              }
              .testTag("grade_option_${grade.name}"),
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            border = androidx.compose.foundation.BorderStroke(
              width = 1.dp,
              color = color.copy(alpha = 0.5f)
            )
          ) {
            Box(
              modifier = Modifier
                .fillMaxSize()
                .background(
                  brush = Brush.verticalGradient(
                    colors = listOf(
                      color.copy(alpha = 0.15f),
                      MaterialTheme.colorScheme.surface
                    )
                  )
                )
            ) {
              Column(
                modifier = Modifier.fillMaxSize(),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.Center
              ) {
                Text(text = emoji, fontSize = 32.sp)
                Spacer(modifier = Modifier.height(12.dp))
                Text(
                  text = if (grade == GradeLevel.SD) "Sekolah Dasar" else "Sekolah Menengah",
                  style = MaterialTheme.typography.titleMedium,
                  color = color,
                  fontWeight = FontWeight.Bold
                )
                Spacer(modifier = Modifier.height(6.dp))
                androidx.compose.material3.Surface(
                  shape = RoundedCornerShape(8.dp),
                  color = color.copy(alpha = 0.15f)
                ) {
                  Text(
                    text = if (grade == GradeLevel.SD) "Kelas 2 - 6" else "Kelas 7 - 9",
                    style = MaterialTheme.typography.labelSmall,
                    color = color,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
                  )
                }
              }
            }
          }
        }
      }
    }
  }
}
