package com.example.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.viewmodel.KecilPintarUiState
import com.example.ui.theme.SkyBluePrimary
import com.example.ui.theme.StarGold

@Composable
fun LeaderboardScreen(
    uiState: KecilPintarUiState,
    modifier: Modifier = Modifier
) {
    val users = uiState.leaderboardUsers
    val currentUsername = uiState.userProfile.username

    val top1 = users.getOrNull(0)
    val top2 = users.getOrNull(1)
    val top3 = users.getOrNull(2)
    val remainingUsers = if (users.size > 3) users.subList(3, users.size) else emptyList()

    val statusBarTop = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()

    Scaffold(
        modifier = modifier.fillMaxSize(),
        containerColor = MaterialTheme.colorScheme.background,
        contentWindowInsets = WindowInsets(0, 0, 0, 0)
    ) { innerPadding ->
        if (uiState.isLeaderboardLoading) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(innerPadding),
                contentAlignment = Alignment.Center
            ) {
                Text("Memuat Peringkat...", color = MaterialTheme.colorScheme.onBackground)
            }
        } else if (users.isEmpty()) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(innerPadding),
                contentAlignment = Alignment.Center
            ) {
                Text("Belum ada data peringkat.", color = MaterialTheme.colorScheme.onBackground)
            }
        } else {
            LazyColumn(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(innerPadding)
            ) {
                // Header + Podium menyatu dalam satu kanvas gradasi biru mewah
                item {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(bottomStart = 32.dp, bottomEnd = 32.dp))
                            .background(
                                brush = Brush.verticalGradient(
                                    colors = listOf(
                                        Color(0xFF1D4ED8), // Deep Royal Blue
                                        Color(0xFF2563EB), // Blue Vibrant
                                        Color(0xFF3B82F6), // Sky/Cobalt Blue
                                        Color(0xFF60A5FA)  // Soft Accent Blue
                                    )
                                )
                            )
                            .padding(top = statusBarTop + 12.dp, bottom = 28.dp, start = 16.dp, end = 16.dp)
                    ) {
                        Column(
                            horizontalAlignment = Alignment.CenterHorizontally,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            // Badge Icon Piala
                            Box(
                                modifier = Modifier
                                    .size(56.dp)
                                    .clip(CircleShape)
                                    .background(Color.White.copy(alpha = 0.2f))
                                    .border(1.5.dp, Color.White.copy(alpha = 0.5f), CircleShape),
                                contentAlignment = Alignment.Center
                            ) {
                                Icon(
                                    imageVector = Icons.Default.EmojiEvents,
                                    contentDescription = "Piala",
                                    tint = StarGold,
                                    modifier = Modifier.size(34.dp)
                                )
                            }
                            Spacer(modifier = Modifier.height(8.dp))
                            Text(
                                text = "Peringkat Global 🏆",
                                style = MaterialTheme.typography.headlineSmall,
                                color = Color.White,
                                fontWeight = FontWeight.ExtraBold
                            )
                            Text(
                                text = "Kumpulkan bintang dan raih tahta tertinggi!",
                                style = MaterialTheme.typography.bodySmall,
                                color = Color.White.copy(alpha = 0.9f)
                            )

                            Spacer(modifier = Modifier.height(20.dp))

                            // Panggung Podium (Tanpa card terpisah, langsung menyatu di kanvas biru)
                            PodiumSection(
                                top1 = top1,
                                top2 = top2,
                                top3 = top3,
                                currentUsername = currentUsername
                            )
                        }
                    }
                }

                // Sisa Peringkat #4 ke bawah
                if (remainingUsers.isNotEmpty()) {
                    item {
                        Spacer(modifier = Modifier.height(16.dp))
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            modifier = Modifier.padding(start = 20.dp, bottom = 8.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .width(4.dp)
                                    .height(18.dp)
                                    .clip(RoundedCornerShape(2.dp))
                                    .background(SkyBluePrimary)
                            )
                            Spacer(modifier = Modifier.width(8.dp))
                            Text(
                                text = "Peringkat Lainnya",
                                style = MaterialTheme.typography.titleMedium,
                                fontWeight = FontWeight.Bold,
                                color = MaterialTheme.colorScheme.onBackground
                            )
                        }
                    }
                    itemsIndexed(remainingUsers) { idx, user ->
                        val rank = idx + 4
                        val isMe = user.username == currentUsername
                        Box(modifier = Modifier.padding(horizontal = 16.dp, vertical = 6.dp)) {
                            LeaderboardItem(rank = rank, user = user, isCurrentUser = isMe)
                        }
                    }
                }
                
                item {
                    Spacer(modifier = Modifier.height(72.dp))
                }
            }
        }
    }
}

@Composable
fun PodiumSection(
    top1: com.example.model.UserDto?,
    top2: com.example.model.UserDto?,
    top3: com.example.model.UserDto?,
    currentUsername: String
) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(24.dp))
            .background(Color.White.copy(alpha = 0.15f)) // Glassmorphism lembut di atas gradasi biru
            .border(
                width = 1.dp,
                color = Color.White.copy(alpha = 0.35f),
                shape = RoundedCornerShape(24.dp)
            )
            .padding(top = 16.dp, bottom = 12.dp, start = 8.dp, end = 8.dp)
    ) {
        Column(
            modifier = Modifier.fillMaxWidth(),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            // Tag pita kecil
            Surface(
                shape = RoundedCornerShape(12.dp),
                color = Color.Black.copy(alpha = 0.18f),
                modifier = Modifier.padding(bottom = 12.dp)
            ) {
                Text(
                    text = "⭐ TOP 3 JUARA ⭐",
                    color = Color(0xFFFDE047),
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 11.sp,
                    letterSpacing = 1.sp,
                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 4.dp)
                )
            }

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(230.dp),
                horizontalArrangement = Arrangement.SpaceEvenly,
                verticalAlignment = Alignment.Bottom
            ) {
                // Juara 2 (Kiri - Silver)
                PodiumColumn(
                    rank = 2,
                    user = top2,
                    isCurrentUser = top2?.username == currentUsername,
                    podiumHeight = 100.dp,
                    pillarColorTop = Color(0xFFF1F5F9),
                    pillarColorBottom = Color(0xFF94A3B8),
                    badgeBorderColor = Color(0xFFE2E8F0),
                    modifier = Modifier.weight(1f)
                )

                Spacer(modifier = Modifier.width(6.dp))

                // Juara 1 (Tengah - Gold)
                PodiumColumn(
                    rank = 1,
                    user = top1,
                    isCurrentUser = top1?.username == currentUsername,
                    podiumHeight = 140.dp,
                    pillarColorTop = Color(0xFFFDE047),
                    pillarColorBottom = Color(0xFFD97706),
                    badgeBorderColor = Color(0xFFFEF08A),
                    modifier = Modifier.weight(1.15f)
                )

                Spacer(modifier = Modifier.width(6.dp))

                // Juara 3 (Kanan - Bronze)
                PodiumColumn(
                    rank = 3,
                    user = top3,
                    isCurrentUser = top3?.username == currentUsername,
                    podiumHeight = 80.dp,
                    pillarColorTop = Color(0xFFFDBA74),
                    pillarColorBottom = Color(0xFFC2410C),
                    badgeBorderColor = Color(0xFFFFEDD5),
                    modifier = Modifier.weight(1f)
                )
            }
        }
    }
}

@Composable
fun PodiumColumn(
    rank: Int,
    user: com.example.model.UserDto?,
    isCurrentUser: Boolean,
    podiumHeight: androidx.compose.ui.unit.Dp,
    pillarColorTop: Color,
    pillarColorBottom: Color,
    badgeBorderColor: Color,
    modifier: Modifier = Modifier
) {
    if (user == null) {
        Box(modifier = modifier)
        return
    }

    Column(
        modifier = modifier,
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Bottom
    ) {
        // Mahkota / Crown untuk Juara 1
        if (rank == 1) {
            Text(
                text = "👑",
                fontSize = 22.sp,
                modifier = Modifier.offset(y = 4.dp)
            )
        }

        // Avatar dengan border & badge
        Box(
            contentAlignment = Alignment.Center,
            modifier = Modifier.padding(bottom = 6.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(if (rank == 1) 58.dp else 48.dp)
                    .clip(CircleShape)
                    .background(Color.White)
                    .border(
                        width = if (isCurrentUser) 3.dp else 2.5.dp,
                        color = if (isCurrentUser) SkyBluePrimary else badgeBorderColor,
                        shape = CircleShape
                    )
                    .shadow(if (rank == 1) 6.dp else 2.dp, CircleShape),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = user.avatar,
                    fontSize = if (rank == 1) 28.sp else 22.sp
                )
            }

            // Indikator "Kamu" jika user sendiri berada di podium
            if (isCurrentUser) {
                Surface(
                    shape = RoundedCornerShape(6.dp),
                    color = SkyBluePrimary,
                    modifier = Modifier
                        .align(Alignment.BottomCenter)
                        .offset(y = 6.dp)
                ) {
                    Text(
                        text = "Kamu",
                        fontSize = 9.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White,
                        modifier = Modifier.padding(horizontal = 4.dp, vertical = 1.dp)
                    )
                }
            }
        }

        // Nama & Jenjang
        Text(
            text = user.name.ifEmpty { user.username },
            style = MaterialTheme.typography.labelMedium,
            fontWeight = FontWeight.Bold,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
            textAlign = TextAlign.Center,
            color = if (isCurrentUser) Color(0xFF60A5FA) else Color.White,
            modifier = Modifier.fillMaxWidth().padding(horizontal = 2.dp)
        )

        Spacer(modifier = Modifier.height(4.dp))

        // Pilar Podium 3D Bertingkat
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(podiumHeight)
                .clip(RoundedCornerShape(topStart = 12.dp, topEnd = 12.dp))
                .background(
                    brush = Brush.verticalGradient(
                        colors = listOf(pillarColorTop, pillarColorBottom)
                    )
                )
                .border(
                    width = 1.5.dp,
                    color = Color.White.copy(alpha = 0.5f),
                    shape = RoundedCornerShape(topStart = 12.dp, topEnd = 12.dp)
                ),
            contentAlignment = Alignment.TopCenter
        ) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(top = 8.dp, bottom = 6.dp, start = 4.dp, end = 4.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                // Angka Podium 1, 2, 3
                Text(
                    text = "$rank",
                    fontSize = if (rank == 1) 32.sp else 26.sp,
                    fontWeight = FontWeight.Black,
                    color = Color.White.copy(alpha = 0.95f)
                )

                // Pill Bintang Bawah
                Surface(
                    shape = RoundedCornerShape(12.dp),
                    color = Color.Black.copy(alpha = 0.18f),
                    modifier = Modifier.padding(bottom = 4.dp)
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 6.dp, vertical = 3.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            imageVector = Icons.Default.Star,
                            contentDescription = null,
                            tint = StarGold,
                            modifier = Modifier.size(13.dp)
                        )
                        Spacer(modifier = Modifier.width(3.dp))
                        Text(
                            text = "${user.stars}",
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color.White
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun LeaderboardItem(rank: Int, user: com.example.model.UserDto, isCurrentUser: Boolean = false) {
    val backgroundColor = when {
        isCurrentUser -> Color(0xFFE3F2FD) // Biru muda — milik sendiri
        else -> MaterialTheme.colorScheme.surface
    }

    val rankColor = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.6f)
    val borderColor = if (isCurrentUser) SkyBluePrimary else Color.Transparent
    val cardElevation = if (isCurrentUser) 6.dp else 1.dp
    val verticalPadding = if (isCurrentUser) 14.dp else 12.dp

    Card(
        modifier = Modifier
            .fillMaxWidth()
            .then(if (isCurrentUser) Modifier.border(2.dp, borderColor, RoundedCornerShape(16.dp)) else Modifier)
            .shadow(cardElevation, RoundedCornerShape(if (isCurrentUser) 16.dp else 12.dp)),
        shape = RoundedCornerShape(if (isCurrentUser) 16.dp else 12.dp),
        colors = CardDefaults.cardColors(containerColor = backgroundColor)
    ) {
        Column {
            // Label "Peringkatmu" jika milik sendiri
            if (isCurrentUser) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(SkyBluePrimary)
                        .padding(horizontal = 12.dp, vertical = 4.dp)
                ) {
                    Text(
                        text = "Peringkatmu",
                        style = MaterialTheme.typography.labelSmall,
                        color = Color.White,
                        fontWeight = FontWeight.Bold
                    )
                }
            }
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 12.dp, vertical = verticalPadding),
                verticalAlignment = Alignment.CenterVertically
            ) {
                // Rank Number
                Box(
                    modifier = Modifier
                        .size(if (isCurrentUser) 40.dp else 36.dp)
                        .clip(CircleShape)
                        .background(if (isCurrentUser) SkyBluePrimary.copy(alpha = 0.15f) else rankColor.copy(alpha = 0.1f)),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = "#$rank",
                        fontWeight = FontWeight.Bold,
                        color = if (isCurrentUser) SkyBluePrimary else rankColor,
                        fontSize = 14.sp
                    )
                }

                Spacer(modifier = Modifier.width(12.dp))

                // Avatar
                Box(
                    modifier = Modifier
                        .size(if (isCurrentUser) 52.dp else 48.dp)
                        .clip(CircleShape)
                        .background(Color.White)
                        .border(if (isCurrentUser) 2.dp else 1.dp, if (isCurrentUser) SkyBluePrimary else Color.LightGray, CircleShape),
                    contentAlignment = Alignment.Center
                ) {
                    Text(text = user.avatar, fontSize = if (isCurrentUser) 26.sp else 24.sp)
                }

                Spacer(modifier = Modifier.width(12.dp))

                // User Info
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = user.name.ifEmpty { user.username },
                        style = if (isCurrentUser) MaterialTheme.typography.titleMedium else MaterialTheme.typography.titleSmall,
                        fontWeight = FontWeight.Bold,
                        color = if (isCurrentUser) SkyBluePrimary else MaterialTheme.colorScheme.onSurface
                    )
                    Text(
                        text = "${user.gradeLevel} • Kuis: ${user.quizzesFinished}",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurface.copy(alpha = 0.6f)
                    )
                }

                // Stars
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = "${user.stars}",
                        style = if (isCurrentUser) MaterialTheme.typography.titleLarge else MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                        color = StarGold
                    )
                    Spacer(modifier = Modifier.width(4.dp))
                    Icon(
                        imageVector = Icons.Default.Star,
                        contentDescription = "Stars",
                        tint = StarGold,
                        modifier = Modifier.size(if (isCurrentUser) 22.dp else 20.dp)
                    )
                }
            }
        }
    }
}
