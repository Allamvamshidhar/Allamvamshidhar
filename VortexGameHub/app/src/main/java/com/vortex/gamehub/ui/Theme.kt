package com.vortex.gamehub.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

object VColors {
    val Bg = Color(0xFF0B0B14)
    val Surface = Color(0xFF151524)
    val SurfaceHi = Color(0xFF1E1E33)
    val Violet = Color(0xFF8B5CF6)
    val Cyan = Color(0xFF22D3EE)
    val Text = Color(0xFFECECF5)
    val Muted = Color(0xFF9A9AB8)
    val Good = Color(0xFF34D399)
    val Warn = Color(0xFFFBBF24)
    val Bad = Color(0xFFF87171)
    val Accent = Brush.linearGradient(listOf(Violet, Cyan))
}

@Composable
fun VortexTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = darkColorScheme(
            primary = VColors.Violet,
            onPrimary = Color.White,
            secondary = VColors.Cyan,
            onSecondary = Color.Black,
            background = VColors.Bg,
            onBackground = VColors.Text,
            surface = VColors.Bg,
            onSurface = VColors.Text,
            surfaceVariant = VColors.Surface,
            onSurfaceVariant = VColors.Muted,
            surfaceContainer = VColors.Surface,
            surfaceContainerHigh = VColors.SurfaceHi,
            surfaceContainerLow = VColors.Surface,
            secondaryContainer = VColors.SurfaceHi,
            onSecondaryContainer = VColors.Cyan,
            outline = VColors.SurfaceHi,
        ),
        content = content
    )
}

/** Rounded card with a subtle violet outline. */
@Composable
fun VCard(modifier: Modifier = Modifier, content: @Composable ColumnScope.() -> Unit) {
    Box(
        modifier
            .background(VColors.Surface, RoundedCornerShape(18.dp))
            .border(1.dp, VColors.SurfaceHi, RoundedCornerShape(18.dp))
            .padding(16.dp)
    ) {
        Column(content = content)
    }
}

@Composable
fun SectionTitle(text: String, modifier: Modifier = Modifier) {
    Text(
        text.uppercase(),
        modifier = modifier.padding(top = 8.dp, bottom = 8.dp),
        color = VColors.Muted,
        fontSize = 12.sp,
        fontWeight = FontWeight.SemiBold,
        letterSpacing = 1.4.sp
    )
}
