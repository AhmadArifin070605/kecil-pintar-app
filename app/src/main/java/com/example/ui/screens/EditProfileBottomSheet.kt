package com.example.ui.screens

import androidx.compose.animation.animateColorAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Face
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.Save
import androidx.compose.material.icons.filled.School
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.SheetState
import androidx.compose.material3.Surface
import androidx.compose.material3.Tab
import androidx.compose.material3.TabRow
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.model.GradeLevel
import com.example.model.Subject
import com.example.ui.theme.AiPurple
import com.example.ui.theme.SkyBluePrimary
import com.example.ui.theme.StarGold

@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
fun EditProfileBottomSheet(
  initialName: String,
  initialAvatar: String,
  initialSchool: String,
  initialGradeClass: String,
  initialBio: String,
  initialFavSubject: Subject,
  initialGradeLevel: GradeLevel,
  sheetState: SheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true),
  onDismiss: () -> Unit,
  onSave: (
    name: String,
    avatar: String,
    school: String,
    gradeClass: String,
    bio: String,
    favSubject: Subject,
    gradeLevel: GradeLevel
  ) -> Unit
) {
  var nameInput by remember { mutableStateOf(initialName) }
  var selectedAvatar by remember { mutableStateOf(initialAvatar) }
  var schoolInput by remember { mutableStateOf(initialSchool) }
  var gradeClassInput by remember { mutableStateOf(initialGradeClass) }
  var bioInput by remember { mutableStateOf(initialBio) }
  var selectedFavSubject by remember { mutableStateOf(initialFavSubject) }
  var selectedGradeLevel by remember { mutableStateOf(initialGradeLevel) }

  var selectedTab by remember { mutableIntStateOf(0) }

  val avatarOptions = listOf(
    "🚀", "🦁", "🦉", "🐱", "🐶", "🦊", "🐼", "🤖",
    "⭐", "🎨", "⚽", "📚", "🔬", "🦖", "🦄", "👑"
  )

  val quickMottoPresets = listOf(
    "Siswa rajin & gemar berhitung! 🧮",
    "Bercita-cita jadi ilmuwan hebat! 🔬",
    "Pantang menyerah, belajar tiap hari! 🚀",
    "Asah otak ceria tanpa henti! 🧠",
    "Suka membaca dan menjelajah dunia! 🌍",
    "Juara kelas penuh semangat! ⭐"
  )

  ModalBottomSheet(
    onDismissRequest = onDismiss,
    sheetState = sheetState,
    containerColor = MaterialTheme.colorScheme.surface,
    shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp),
    dragHandle = {
      Box(
        modifier = Modifier
          .padding(top = 12.dp, bottom = 8.dp)
          .width(42.dp)
          .height(4.dp)
          .clip(RoundedCornerShape(2.dp))
          .background(MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.5f))
      )
    }
  ) {
    Column(
      modifier = Modifier
        .fillMaxWidth()
        .navigationBarsPadding()
        .padding(bottom = 16.dp)
    ) {
      // 1. Header Sheet
      Row(
        modifier = Modifier
          .fillMaxWidth()
          .padding(horizontal = 20.dp, vertical = 6.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
      ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
          Box(
            modifier = Modifier
              .size(42.dp)
              .clip(CircleShape)
              .background(SkyBluePrimary.copy(alpha = 0.15f)),
            contentAlignment = Alignment.Center
          ) {
            Text(text = selectedAvatar, fontSize = 24.sp)
          }
          Spacer(modifier = Modifier.width(12.dp))
          Column {
            Text(
              text = "Edit Profil Pelajar ✏️",
              style = MaterialTheme.typography.titleMedium,
              fontWeight = FontWeight.Bold,
              color = MaterialTheme.colorScheme.onSurface
            )
            Text(
              text = "Ubah karakter, nama & minat belajarmu",
              style = MaterialTheme.typography.bodySmall,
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

      Spacer(modifier = Modifier.height(10.dp))

      // 2. Tab Navigation (Identitas & Karakter vs Minat Belajar)
      TabRow(
        selectedTabIndex = selectedTab,
        containerColor = MaterialTheme.colorScheme.surface,
        contentColor = SkyBluePrimary,
        modifier = Modifier.padding(horizontal = 16.dp)
      ) {
        Tab(
          selected = selectedTab == 0,
          onClick = { selectedTab = 0 },
          text = {
            Text(
              text = "Karakter & Nama 👤",
              fontWeight = if (selectedTab == 0) FontWeight.Bold else FontWeight.Medium
            )
          }
        )
        Tab(
          selected = selectedTab == 1,
          onClick = { selectedTab = 1 },
          text = {
            Text(
              text = "Sekolah & Minat 🎓",
              fontWeight = if (selectedTab == 1) FontWeight.Bold else FontWeight.Medium
            )
          }
        )
      }

      // 3. Scrollable Content Body
      Column(
        modifier = Modifier
          .fillMaxWidth()
          .weight(1f, fill = false)
          .height(360.dp)
          .verticalScroll(rememberScrollState())
          .padding(horizontal = 20.dp, vertical = 14.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
      ) {
        if (selectedTab == 0) {
          // TAB 1: KARAKTER & NAMA
          Text(
            text = "Pilih Karakter Pelajar Kamu:",
            style = MaterialTheme.typography.labelMedium,
            fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.onSurfaceVariant
          )

          FlowRow(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
          ) {
            avatarOptions.forEach { emoji ->
              val isSelected = emoji == selectedAvatar
              val borderCol by animateColorAsState(if (isSelected) SkyBluePrimary else Color.Transparent)
              val bgCol by animateColorAsState(
                if (isSelected) SkyBluePrimary.copy(alpha = 0.2f) else MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f)
              )
              Box(
                modifier = Modifier
                  .size(50.dp)
                  .clip(CircleShape)
                  .background(bgCol)
                  .border(2.5.dp, borderCol, CircleShape)
                  .clickable { selectedAvatar = emoji },
                contentAlignment = Alignment.Center
              ) {
                Text(text = emoji, fontSize = 24.sp)
              }
            }
          }

          OutlinedTextField(
            value = nameInput,
            onValueChange = { nameInput = it },
            label = { Text("Nama Panggilan") },
            placeholder = { Text("Masukkan namamu...") },
            singleLine = true,
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(14.dp)
          )

          Column {
            Text(
              text = "Moto Belajar Ceria:",
              style = MaterialTheme.typography.labelMedium,
              fontWeight = FontWeight.Bold,
              color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Spacer(modifier = Modifier.height(6.dp))
            OutlinedTextField(
              value = bioInput,
              onValueChange = { bioInput = it },
              placeholder = { Text("Tuliskan motto atau pilih di bawah...") },
              singleLine = true,
              modifier = Modifier.fillMaxWidth(),
              shape = RoundedCornerShape(14.dp)
            )
            Spacer(modifier = Modifier.height(8.dp))
            Text(
              text = "Pilihan Cepat Moto:",
              style = MaterialTheme.typography.labelSmall,
              color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Spacer(modifier = Modifier.height(6.dp))
            FlowRow(
              modifier = Modifier.fillMaxWidth(),
              horizontalArrangement = Arrangement.spacedBy(6.dp),
              verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
              quickMottoPresets.forEach { preset ->
                Surface(
                  shape = RoundedCornerShape(10.dp),
                  color = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.45f),
                  border = androidx.compose.foundation.BorderStroke(
                    1.dp,
                    MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.4f)
                  ),
                  modifier = Modifier.clickable { bioInput = preset }
                ) {
                  Text(
                    text = preset,
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
                  )
                }
              }
            }
          }
        } else {
          // TAB 2: SEKOLAH & MINAT
          Text(
            text = "Jenjang Sekolah:",
            style = MaterialTheme.typography.labelMedium,
            fontWeight = FontWeight.Bold,
            color = MaterialTheme.colorScheme.onSurfaceVariant
          )
          Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
          ) {
            GradeLevel.entries.forEach { grade ->
              val isSelected = grade == selectedGradeLevel
              Surface(
                shape = RoundedCornerShape(14.dp),
                color = if (isSelected) SkyBluePrimary else MaterialTheme.colorScheme.surfaceVariant,
                modifier = Modifier
                  .weight(1f)
                  .clickable { selectedGradeLevel = grade }
              ) {
                Row(
                  modifier = Modifier.padding(vertical = 12.dp),
                  horizontalArrangement = Arrangement.Center,
                  verticalAlignment = Alignment.CenterVertically
                ) {
                  Text(
                    text = if (grade == GradeLevel.SD) "🎒 Sekolah Dasar (SD)" else "🏫 Sekolah Menengah (SMP)",
                    style = MaterialTheme.typography.labelMedium,
                    color = if (isSelected) Color.White else MaterialTheme.colorScheme.onSurfaceVariant,
                    fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium
                  )
                }
              }
            }
          }

          OutlinedTextField(
            value = gradeClassInput,
            onValueChange = { gradeClassInput = it },
            label = { Text("Tingkat Kelas (misal: Kelas 5 SD)") },
            singleLine = true,
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(14.dp)
          )

          OutlinedTextField(
            value = schoolInput,
            onValueChange = { schoolInput = it },
            label = { Text("Nama Sekolah Asal") },
            placeholder = { Text("Contoh: SD Negeri 1 Jakarta") },
            singleLine = true,
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(14.dp)
          )

          Column {
            Text(
              text = "Mata Pelajaran Terfavorit:",
              style = MaterialTheme.typography.labelMedium,
              fontWeight = FontWeight.Bold,
              color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Spacer(modifier = Modifier.height(8.dp))
            FlowRow(
              modifier = Modifier.fillMaxWidth(),
              horizontalArrangement = Arrangement.spacedBy(8.dp),
              verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
              Subject.entries.forEach { subj ->
                val isSelected = subj == selectedFavSubject
                Surface(
                  shape = RoundedCornerShape(12.dp),
                  color = if (isSelected) subj.primaryColor else subj.softColor.copy(alpha = 0.5f),
                  border = if (isSelected) null else androidx.compose.foundation.BorderStroke(1.dp, subj.primaryColor.copy(alpha = 0.35f)),
                  modifier = Modifier.clickable { selectedFavSubject = subj }
                ) {
                  Row(
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                    verticalAlignment = Alignment.CenterVertically
                  ) {
                    Text(text = subj.emoji, fontSize = 16.sp)
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                      text = subj.shortName,
                      style = MaterialTheme.typography.labelMedium,
                      color = if (isSelected) Color.White else subj.darkColor,
                      fontWeight = FontWeight.Bold
                    )
                  }
                }
              }
            }
          }
        }
      }

      // 4. Sticky Bottom Action Buttons
      Surface(
        color = MaterialTheme.colorScheme.surface,
        shadowElevation = 8.dp,
        modifier = Modifier.fillMaxWidth()
      ) {
        Row(
          modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 20.dp, vertical = 10.dp),
          horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
          OutlinedButton(
            onClick = onDismiss,
            shape = RoundedCornerShape(14.dp),
            modifier = Modifier
              .weight(1f)
              .height(50.dp)
          ) {
            Text("Batal")
          }

          Button(
            onClick = {
              onSave(
                nameInput,
                selectedAvatar,
                schoolInput,
                gradeClassInput,
                bioInput,
                selectedFavSubject,
                selectedGradeLevel
              )
              onDismiss()
            },
            shape = RoundedCornerShape(14.dp),
            colors = ButtonDefaults.buttonColors(containerColor = SkyBluePrimary),
            modifier = Modifier
              .weight(2f)
              .height(50.dp)
              .shadow(4.dp, RoundedCornerShape(14.dp))
          ) {
            Icon(
              imageVector = Icons.Default.Save,
              contentDescription = null,
              tint = Color.White,
              modifier = Modifier.size(18.dp)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Text(
              text = "Simpan Profil",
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
