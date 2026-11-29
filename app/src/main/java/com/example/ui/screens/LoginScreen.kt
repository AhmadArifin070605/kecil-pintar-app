package com.example.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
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
import androidx.compose.material3.Tab
import androidx.compose.material3.TabRow
import androidx.compose.material3.TabRowDefaults
import androidx.compose.material3.TabRowDefaults.tabIndicatorOffset
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.RocketLaunch
import androidx.compose.material.icons.filled.School
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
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
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.text.input.PasswordVisualTransformation
import com.example.model.GradeLevel
import com.example.model.LoginRequest
import com.example.model.RegisterRequest
import com.example.ui.theme.AiPurple
import com.example.ui.theme.AiPurpleDark
import com.example.ui.theme.AiPurpleSoft
import com.example.ui.theme.SkyBlueDark
import com.example.ui.theme.SkyBluePrimary
import com.example.ui.theme.SkyBlueSoft
import com.example.ui.theme.StarGold
import com.example.ui.theme.StarGoldSoft

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun LoginScreen(
  onLogin: (LoginRequest, (Boolean, String?) -> Unit) -> Unit,
  onRegister: (RegisterRequest, (Boolean, String?) -> Unit) -> Unit,
  onGuestLogin: () -> Unit,
  modifier: Modifier = Modifier
) {
  val focusManager = LocalFocusManager.current
  var isLoginMode by remember { mutableStateOf(true) }

  var usernameInput by remember { mutableStateOf("") }
  var passwordInput by remember { mutableStateOf("") }


  var nameInput by remember { mutableStateOf("") }
  var schoolInput by remember { mutableStateOf("") }
  var selectedAvatar by remember { mutableStateOf("🚀") }
  var selectedGradeLevel by remember { mutableStateOf(GradeLevel.SD) }
  var selectedClassLevel by remember { mutableIntStateOf(5) }
  var errorMessage by remember { mutableStateOf<String?>(null) }

  val avatarOptions = listOf(
    "🚀", "👦", "👧", "🦁", "🦉", "🎓", "🌟", "🤖", "🎨", "🔬", "⚽", "🐼"
  )

  val sdClasses = listOf(2, 3, 4, 5, 6)
  val smpClasses = listOf(7, 8, 9)

  LazyColumn(
    modifier = modifier
      .fillMaxSize()
      .background(MaterialTheme.colorScheme.background)
      .testTag("login_screen"),
    contentPadding = androidx.compose.foundation.layout.PaddingValues(bottom = 40.dp)
  ) {
    // 1. Hero Header
    item {
      Box(
        modifier = Modifier
          .fillMaxWidth()
          .clip(RoundedCornerShape(bottomStart = 32.dp, bottomEnd = 32.dp))
          .background(
            brush = Brush.verticalGradient(
              colors = listOf(
                SkyBluePrimary,
                SkyBlueDark
              )
            )
          )
          .padding(top = 50.dp, bottom = 40.dp, start = 24.dp, end = 24.dp),
        contentAlignment = Alignment.Center
      ) {
        Column(
          horizontalAlignment = Alignment.CenterHorizontally
        ) {
          // Logo Badge
          Surface(
            shape = CircleShape,
            color = Color.White,
            shadowElevation = 12.dp,
            modifier = Modifier.size(80.dp)
          ) {
            Box(contentAlignment = Alignment.Center) {
              Text(text = "🧠", fontSize = 42.sp)
            }
          }

          Spacer(modifier = Modifier.height(18.dp))
          
          Text(
            text = "Selamat Datang di",
            style = MaterialTheme.typography.titleMedium,
            color = Color.White.copy(alpha = 0.9f),
            fontWeight = FontWeight.SemiBold
          )

          Text(
            text = "Kecil Pintar",
            style = MaterialTheme.typography.headlineLarge,
            color = Color.White,
            fontWeight = FontWeight.ExtraBold,
            letterSpacing = 0.5.sp,
            fontSize = 32.sp
          )

          Spacer(modifier = Modifier.height(10.dp))

          Surface(
            shape = RoundedCornerShape(16.dp),
            color = Color.White.copy(alpha = 0.2f)
          ) {
            Text(
              text = "Aplikasi Asah Otak Pelajar SD & SMP ✨",
              style = MaterialTheme.typography.labelLarge,
              color = Color.White,
              modifier = Modifier.padding(horizontal = 14.dp, vertical = 6.dp),
              fontWeight = FontWeight.Medium
            )
          }
        }
      }
    }

    // 2. Card Form
    item {
      Column(
        modifier = Modifier
          .fillMaxWidth()
          .padding(horizontal = 20.dp)
          .padding(top = 16.dp),
        verticalArrangement = Arrangement.spacedBy(18.dp)
      ) {
        
        // Tab Row for Login / Register
        TabRow(
          selectedTabIndex = if (isLoginMode) 0 else 1,
          containerColor = MaterialTheme.colorScheme.surface,
          contentColor = SkyBluePrimary,
          modifier = Modifier.clip(RoundedCornerShape(12.dp))
        ) {
          Tab(
            selected = isLoginMode,
            onClick = { isLoginMode = true; errorMessage = null },
            text = { Text("Masuk (Login)", fontWeight = FontWeight.Bold) }
          )
          Tab(
            selected = !isLoginMode,
            onClick = { isLoginMode = false; errorMessage = null },
            text = { Text("Daftar Akun", fontWeight = FontWeight.Bold) }
          )
        }

        // --- Avatar Picker Card (Only for Register) ---
        AnimatedVisibility(visible = !isLoginMode) {
          Card(
            shape = RoundedCornerShape(20.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
            modifier = Modifier.fillMaxWidth()
          ) {
            Column(modifier = Modifier.padding(18.dp)) {
              Row(verticalAlignment = Alignment.CenterVertically) {
                Text(text = "1. Pilih Karakter Avatar", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                Spacer(modifier = Modifier.width(6.dp))
                Text(text = "🎨", fontSize = 18.sp)
              }
              Text(
                text = "Karakter ini akan menemanimu belajar dan meraih bintang!",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
              )
  
              Spacer(modifier = Modifier.height(12.dp))
  
              LazyRow(
                horizontalArrangement = Arrangement.spacedBy(10.dp)
              ) {
                items(avatarOptions) { avatar ->
                  val isSelected = avatar == selectedAvatar
                  Box(
                    modifier = Modifier
                      .size(54.dp)
                      .clip(CircleShape)
                      .background(
                        if (isSelected) SkyBluePrimary.copy(alpha = 0.2f)
                        else MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f)
                      )
                      .border(
                        width = if (isSelected) 3.dp else 1.dp,
                        color = if (isSelected) SkyBluePrimary else Color.Transparent,
                        shape = CircleShape
                      )
                      .clickable { selectedAvatar = avatar }
                      .testTag("avatar_option_$avatar"),
                    contentAlignment = Alignment.Center
                  ) {
                    Text(text = avatar, fontSize = 26.sp)
                  }
                }
              }
            }
          }
        }

        // --- Kredensial & Data Siswa ---
        Card(
          shape = RoundedCornerShape(20.dp),
          colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
          elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
          modifier = Modifier.fillMaxWidth()
        ) {
          Column(
            modifier = Modifier.padding(18.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
          ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
              Text(text = if (isLoginMode) "Kredensial Akun" else "2. Kredensial & Data Siswa", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
              Spacer(modifier = Modifier.width(6.dp))
              Text(text = "✏️", fontSize = 18.sp)
            }
            
            // Username
            OutlinedTextField(
              value = usernameInput,
              onValueChange = {
                usernameInput = it
                if (errorMessage != null) errorMessage = null
              },
              label = { Text("Username *") },
              placeholder = { Text("Contoh: budi123") },
              leadingIcon = {
                Icon(imageVector = Icons.Default.Person, contentDescription = null, tint = SkyBluePrimary)
              },
              singleLine = true,
              shape = RoundedCornerShape(14.dp),
              modifier = Modifier.fillMaxWidth(),
              keyboardOptions = KeyboardOptions(imeAction = ImeAction.Next)
            )

            // Password
            OutlinedTextField(
              value = passwordInput,
              onValueChange = { passwordInput = it },
              label = { Text("Password *") },
              placeholder = { Text("Masukkan password") },
              leadingIcon = {
                Icon(imageVector = Icons.Default.Check, contentDescription = null, tint = SkyBluePrimary)
              },
              visualTransformation = PasswordVisualTransformation(),
              singleLine = true,
              shape = RoundedCornerShape(14.dp),
              modifier = Modifier.fillMaxWidth(),
              keyboardOptions = KeyboardOptions(imeAction = if (isLoginMode) ImeAction.Done else ImeAction.Next),
              keyboardActions = KeyboardActions(onDone = { if(isLoginMode) focusManager.clearFocus() })
            )

            AnimatedVisibility(visible = !isLoginMode) {
              Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {

                // Nama Lengkap
                OutlinedTextField(
                  value = nameInput,
                  onValueChange = {
                    nameInput = it
                    if (errorMessage != null) errorMessage = null
                  },
                  label = { Text("Nama Lengkap / Panggilan Siswa *") },
                  placeholder = { Text("Contoh: Budi Pratama") },
                  leadingIcon = {
                    Icon(imageVector = Icons.Default.Person, contentDescription = null, tint = SkyBluePrimary)
                  },
                  singleLine = true,
                  shape = RoundedCornerShape(14.dp),
                  modifier = Modifier
                    .fillMaxWidth()
                    .testTag("login_name_input"),
                  keyboardOptions = KeyboardOptions(imeAction = ImeAction.Next)
                )

                // Nama Sekolah
                OutlinedTextField(
                  value = schoolInput,
                  onValueChange = { schoolInput = it },
                  label = { Text("Nama Sekolah (Opsional)") },
                  placeholder = {
                    Text(if (selectedGradeLevel == GradeLevel.SD) "Contoh: SD Negeri 1 Merdeka" else "Contoh: SMP Bina Prestasi")
                  },
                  leadingIcon = {
                    Icon(imageVector = Icons.Default.School, contentDescription = null, tint = SkyBluePrimary)
                  },
                  singleLine = true,
                  shape = RoundedCornerShape(14.dp),
                  modifier = Modifier
                    .fillMaxWidth()
                    .testTag("login_school_input"),
                  keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
                  keyboardActions = KeyboardActions(onDone = { focusManager.clearFocus() })
                )
              }
            }
          }
        }

        AnimatedVisibility(visible = !isLoginMode) {
          // --- Pilihan Jenjang & Kelas ---
          Card(
            shape = RoundedCornerShape(20.dp),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
            modifier = Modifier.fillMaxWidth()
          ) {
            Column(
              modifier = Modifier.padding(18.dp),
              verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
              Row(verticalAlignment = Alignment.CenterVertically) {
                Text(text = "3. Pilih Jenjang & Kelasmu", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
                Spacer(modifier = Modifier.width(6.dp))
                Text(text = "🏫", fontSize = 18.sp)
              }

              // SD vs SMP Toggle Cards
              Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
              ) {
                // SD Card
                val isSd = selectedGradeLevel == GradeLevel.SD
                Surface(
                  shape = RoundedCornerShape(16.dp),
                  color = if (isSd) SkyBluePrimary else MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.4f),
                  modifier = Modifier
                    .weight(1f)
                    .clip(RoundedCornerShape(16.dp))
                    .clickable {
                      selectedGradeLevel = GradeLevel.SD
                      if (selectedClassLevel !in sdClasses) selectedClassLevel = 5
                    }
                    .testTag("login_sd_btn")
                ) {
                  Column(
                    modifier = Modifier.padding(14.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                  ) {
                    Text(text = "🎒", fontSize = 28.sp)
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                      text = "Sekolah Dasar",
                      fontWeight = FontWeight.Bold,
                      color = if (isSd) Color.White else MaterialTheme.colorScheme.onSurface,
                      style = MaterialTheme.typography.titleSmall
                    )
                    Text(
                      text = "Kelas 2 - 6",
                      style = MaterialTheme.typography.labelSmall,
                      color = if (isSd) Color.White.copy(alpha = 0.9f) else MaterialTheme.colorScheme.onSurfaceVariant
                    )
                  }
                }

                // SMP Card
                val isSmp = selectedGradeLevel == GradeLevel.SMP
                Surface(
                  shape = RoundedCornerShape(16.dp),
                  color = if (isSmp) AiPurple else MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.4f),
                  modifier = Modifier
                    .weight(1f)
                    .clip(RoundedCornerShape(16.dp))
                    .clickable {
                      selectedGradeLevel = GradeLevel.SMP
                      if (selectedClassLevel !in smpClasses) selectedClassLevel = 7
                    }
                    .testTag("login_smp_btn")
                ) {
                  Column(
                    modifier = Modifier.padding(14.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                  ) {
                    Text(text = "🏫", fontSize = 28.sp)
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                      text = "Jenjang SMP",
                      fontWeight = FontWeight.Bold,
                      color = if (isSmp) Color.White else MaterialTheme.colorScheme.onSurface,
                      style = MaterialTheme.typography.titleSmall
                    )
                    Text(
                      text = "Kelas 7 - 9",
                      style = MaterialTheme.typography.labelSmall,
                      color = if (isSmp) Color.White.copy(alpha = 0.9f) else MaterialTheme.colorScheme.onSurfaceVariant
                    )
                  }
                }
              }

              // Pilihan Kelas Chips
              Text(
                text = if (selectedGradeLevel == GradeLevel.SD) "Tingkat Kelas SD:" else "Tingkat Kelas SMP:",
                style = MaterialTheme.typography.labelLarge,
                fontWeight = FontWeight.SemiBold
              )

              val currentClasses = if (selectedGradeLevel == GradeLevel.SD) sdClasses else smpClasses

              Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
              ) {
                currentClasses.forEach { classNum ->
                  val isClassSelected = selectedClassLevel == classNum
                  Surface(
                    shape = RoundedCornerShape(12.dp),
                    color = if (isClassSelected) {
                      if (selectedGradeLevel == GradeLevel.SD) SkyBluePrimary else AiPurple
                    } else {
                      MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f)
                    },
                    modifier = Modifier
                      .weight(1f)
                      .clip(RoundedCornerShape(12.dp))
                      .clickable { selectedClassLevel = classNum }
                      .testTag("login_class_chip_$classNum")
                  ) {
                    Box(
                      modifier = Modifier.padding(vertical = 10.dp),
                      contentAlignment = Alignment.Center
                    ) {
                      Text(
                        text = "Kls $classNum",
                        fontWeight = if (isClassSelected) FontWeight.Bold else FontWeight.Medium,
                        color = if (isClassSelected) Color.White else MaterialTheme.colorScheme.onSurface,
                        style = MaterialTheme.typography.labelMedium
                      )
                    }
                  }
                }
              }
            }
          }
        } // <-- THIS CLOSING BRACE WAS MISSING!

        // Error message if name is empty
        AnimatedVisibility(
          visible = errorMessage != null,
          enter = fadeIn(),
          exit = fadeOut()
        ) {
          Surface(
            shape = RoundedCornerShape(12.dp),
            color = MaterialTheme.colorScheme.errorContainer,
            modifier = Modifier.fillMaxWidth()
          ) {
            Text(
              text = errorMessage ?: "",
              color = MaterialTheme.colorScheme.onErrorContainer,
              style = MaterialTheme.typography.bodyMedium,
              modifier = Modifier.padding(12.dp),
              textAlign = TextAlign.Center
            )
          }
        }

        // Submit Button
        Button(
          onClick = {
            if (usernameInput.isBlank() || passwordInput.isBlank()) {
              errorMessage = "Username dan Password wajib diisi! 😊"
            } else if (passwordInput.length < 6) {
              errorMessage = "Password harus minimal 6 karakter ya! 🔒"
            } else if (!isLoginMode && nameInput.isBlank()) {
              errorMessage = "Silakan masukkan nama siswa terlebih dahulu ya! 😊"
            } else {
              if (isLoginMode) {
                onLogin(LoginRequest(usernameInput.trim(), passwordInput)) { success, msg ->
                  if (!success) {
                    errorMessage = msg ?: "Terjadi kesalahan saat login"
                  }
                }
              } else {
                onRegister(
                  RegisterRequest(
                    username = usernameInput.trim(),
                    password = passwordInput,
                    name = nameInput.trim(),
                    avatar = selectedAvatar,
                    gradeLevel = selectedGradeLevel.name,
                    classLevel = selectedClassLevel,
                    schoolName = schoolInput.trim()
                  )
                ) { success, msg ->
                  if (!success) {
                    errorMessage = msg ?: "Terjadi kesalahan saat mendaftar"
                  }
                }
              }
            }
          },
          shape = RoundedCornerShape(16.dp),
          colors = ButtonDefaults.buttonColors(
            containerColor = if (selectedGradeLevel == GradeLevel.SD) SkyBluePrimary else AiPurple
          ),
          modifier = Modifier
            .fillMaxWidth()
            .height(54.dp)
            .shadow(4.dp, RoundedCornerShape(16.dp))
            .testTag("login_submit_btn")
        ) {
          Icon(
            imageVector = Icons.Default.RocketLaunch,
            contentDescription = null,
            tint = Color.White,
            modifier = Modifier.size(20.dp)
          )
          Spacer(modifier = Modifier.width(8.dp))
          Text(
            text = "Mulai Belajar Sekarang!",
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold,
            color = Color.White
          )
        }

        // Guest Login Button
        OutlinedButton(
          onClick = onGuestLogin,
          shape = RoundedCornerShape(16.dp),
          modifier = Modifier
            .fillMaxWidth()
            .height(50.dp)
            .testTag("login_guest_btn")
        ) {
          Icon(
            imageVector = Icons.Default.Star,
            contentDescription = null,
            tint = StarGold,
            modifier = Modifier.size(20.dp)
          )
          Spacer(modifier = Modifier.width(8.dp))
          Text(
            text = "Masuk Cepat Sebagai Tamu",
            style = MaterialTheme.typography.bodyLarge,
            fontWeight = FontWeight.SemiBold
          )
        }

        // App Features Highlights
        Surface(
          shape = RoundedCornerShape(16.dp),
          color = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.35f),
          modifier = Modifier.fillMaxWidth()
        ) {
          Column(
            modifier = Modifier.padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
          ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
              Text(text = "✨", fontSize = 16.sp)
              Spacer(modifier = Modifier.width(8.dp))
              Text(
                text = "4 Mapel: Matematika, IPA, PPKn & Bahasa Inggris",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
              )
            }
            Row(verticalAlignment = Alignment.CenterVertically) {
              Text(text = "📄", fontSize = 16.sp)
              Spacer(modifier = Modifier.width(8.dp))
              Text(
                text = "Unggah materi PDF, AI otomatis buat soal kuis untukmu",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
              )
            }
            Row(verticalAlignment = Alignment.CenterVertically) {
              Text(text = "🏆", fontSize = 16.sp)
              Spacer(modifier = Modifier.width(8.dp))
              Text(
                text = "Kuis adaptif dengan timer, bintang, dan lencana prestasi",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
              )
            }
          }
        }
      }
    }
  }
}
