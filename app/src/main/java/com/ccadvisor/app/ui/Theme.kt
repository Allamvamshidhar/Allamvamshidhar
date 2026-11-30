package com.ccadvisor.app.ui

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val Scheme = darkColorScheme(
    primary = Color(0xFF7FB2FF),
    onPrimary = Color(0xFF00305F),
    primaryContainer = Color(0xFF0E4C92),
    onPrimaryContainer = Color(0xFFD6E3FF),
    secondary = Color(0xFF3DDC84),
    background = Color(0xFF121417),
    surface = Color(0xFF121417),
    surfaceContainer = Color(0xFF1C2026),
    surfaceContainerHigh = Color(0xFF242931),
    error = Color(0xFFFFB4AB),
)

@Composable
fun AppTheme(content: @Composable () -> Unit) = MaterialTheme(colorScheme = Scheme, content = content)
