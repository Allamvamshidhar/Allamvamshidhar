package com.vortex.gamehub.ui

import android.content.Intent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import com.vortex.gamehub.AppState
import com.vortex.gamehub.overlay.OverlayService
import com.vortex.gamehub.system.DeviceStats
import com.vortex.gamehub.system.GameSession
import com.vortex.gamehub.system.Perms
import com.vortex.gamehub.system.Snapshot
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

@Composable
fun DashboardScreen(state: AppState, modifier: Modifier) {
    val ctx = LocalContext.current
    val collector = remember { DeviceStats(ctx.applicationContext) }
    var snap by remember { mutableStateOf(Snapshot()) }
    var ping by remember { mutableStateOf(-1) }
    var active by remember { mutableStateOf(GameSession.activePackage(ctx)) }

    LaunchedEffect(Unit) {
        var tick = 0
        while (true) {
            snap = withContext(Dispatchers.IO) {
                if (tick % 5 == 0) ping = collector.ping()
                collector.snapshot(withFps = false)
            }
            active = GameSession.activePackage(ctx)
            tick++
            delay(1000)
        }
    }

    Column(
        modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = 16.dp)
    ) {
        Text("BOOST", fontSize = 28.sp, fontWeight = FontWeight.Black, letterSpacing = 4.sp,
            modifier = Modifier.padding(top = 20.dp))
        Text("Live device status", color = VColors.Muted, fontSize = 13.sp)
        Spacer(Modifier.height(16.dp))

        // Session card
        VCard(Modifier.fillMaxWidth()) {
            val label = active?.let { pkg -> state.apps.firstOrNull { it.pkg == pkg }?.label ?: pkg }
            Text(if (label != null) "Session active" else "No active session",
                fontWeight = FontWeight.Bold, color = if (label != null) VColors.Good else VColors.Text)
            Text(
                label?.let { "$it is boosted. End the session to restore DND, brightness and refresh rate." }
                    ?: "Launch a game from the Games tab to start a boosted session.",
                color = VColors.Muted, fontSize = 13.sp
            )
            if (label != null) {
                Spacer(Modifier.height(10.dp))
                Button(
                    onClick = {
                        state.scope.launch {
                            withContext(Dispatchers.IO) { GameSession.end(ctx) }
                            active = null
                            state.toast("Session ended – settings restored")
                        }
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = VColors.Violet)
                ) { Text("End session") }
            }
        }

        SectionTitle("Device", Modifier.padding(top = 12.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            StatTile("Battery", if (snap.batteryPct >= 0) "${snap.batteryPct}%" else "--",
                if (snap.charging) "Charging" else "On battery", Modifier.weight(1f),
                fraction = snap.batteryPct / 100f)
            StatTile("Battery temp", tempText(snap.batteryTempC), heatLabel(snap.batteryTempC),
                Modifier.weight(1f), color = heatColor(snap.batteryTempC))
        }
        Spacer(Modifier.height(12.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            StatTile("CPU temp", tempText(snap.cpuTempC),
                if (snap.cpuTempC.isNaN()) "Needs Shizuku on this phone" else heatLabel(snap.cpuTempC),
                Modifier.weight(1f), color = heatColor(snap.cpuTempC))
            StatTile("Network", if (ping >= 0) "$ping ms" else "--",
                when { ping < 0 -> "Offline?"; ping < 60 -> "Great for online games"; ping < 120 -> "Playable"; else -> "High latency" },
                Modifier.weight(1f),
                color = when { ping < 0 -> VColors.Muted; ping < 60 -> VColors.Good; ping < 120 -> VColors.Warn; else -> VColors.Bad })
        }
        Spacer(Modifier.height(12.dp))
        StatTile(
            "Memory",
            "%.1f / %.1f GB".format(snap.ramUsedMb / 1024f, snap.ramTotalMb / 1024f),
            "${if (snap.ramTotalMb > 0) snap.ramUsedMb * 100 / snap.ramTotalMb else 0}% in use",
            Modifier.fillMaxWidth(),
            fraction = if (snap.ramTotalMb > 0) snap.ramUsedMb.toFloat() / snap.ramTotalMb else 0f
        )

        SectionTitle("Quick actions", Modifier.padding(top = 12.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            OutlinedButton(
                onClick = {
                    state.scope.launch {
                        val msg = withContext(Dispatchers.IO) { GameSession.killBackground(ctx) }
                        state.toast(msg)
                    }
                },
                modifier = Modifier.weight(1f)
            ) { Text("Clear RAM") }
            OutlinedButton(
                onClick = {
                    if (Perms.overlay(ctx)) {
                        ContextCompat.startForegroundService(ctx, Intent(ctx, OverlayService::class.java))
                        state.toast("Overlay on – tap ✕ on it to close")
                    } else state.toast("Allow 'Display over other apps' in Setup")
                },
                modifier = Modifier.weight(1f)
            ) { Text("Show overlay") }
        }
        Spacer(Modifier.height(24.dp))
    }
}

private fun tempText(c: Float) = if (c.isNaN()) "--" else "%.1f°C".format(c)
private fun heatLabel(c: Float) = when {
    c.isNaN() -> "Unavailable"; c < 38 -> "Cool"; c < 43 -> "Warm"; else -> "Hot – may throttle"
}
private fun heatColor(c: Float) = when {
    c.isNaN() -> VColors.Muted; c < 38 -> VColors.Good; c < 43 -> VColors.Warn; else -> VColors.Bad
}

@Composable
private fun StatTile(
    title: String, value: String, sub: String, modifier: Modifier,
    color: Color = VColors.Text, fraction: Float? = null,
) {
    VCard(modifier) {
        Text(title, color = VColors.Muted, fontSize = 12.sp)
        Text(value, color = color, fontSize = 24.sp, fontWeight = FontWeight.Bold)
        Text(sub, color = VColors.Muted, fontSize = 11.sp, maxLines = 1)
        if (fraction != null) {
            Spacer(Modifier.height(8.dp))
            Box(Modifier.fillMaxWidth().background(VColors.SurfaceHi, RoundedCornerShape(4.dp))) {
                LinearProgressIndicator(
                    progress = { fraction.coerceIn(0f, 1f) },
                    modifier = Modifier.fillMaxWidth().height(6.dp),
                    color = VColors.Cyan,
                    trackColor = VColors.SurfaceHi,
                )
            }
        }
    }
}
