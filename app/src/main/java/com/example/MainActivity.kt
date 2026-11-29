package com.example

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.model.AppThemeMode
import com.example.ui.KecilPintarApp
import com.example.ui.theme.MyApplicationTheme
import com.example.viewmodel.KecilPintarViewModel

class MainActivity : ComponentActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    enableEdgeToEdge()

    com.example.util.NotificationHelper.createNotificationChannel(this)
    setContent {
      val viewModel: KecilPintarViewModel = viewModel()
      val uiState by viewModel.uiState.collectAsState()

      val systemDark = isSystemInDarkTheme()
      val isDarkTheme = when (uiState.themeMode) {
        AppThemeMode.LIGHT -> false
        AppThemeMode.DARK -> true
        AppThemeMode.SYSTEM -> systemDark
      }

      MyApplicationTheme(darkTheme = isDarkTheme) {
        Surface(modifier = Modifier.fillMaxSize()) {
          KecilPintarApp(viewModel = viewModel)
        }
      }
    }
  }
}

@Preview(showBackground = true)
@Composable
fun KecilPintarAppPreview() {
  MyApplicationTheme {
    KecilPintarApp()
  }
}


