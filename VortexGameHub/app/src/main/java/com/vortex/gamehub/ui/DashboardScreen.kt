package com.vortex.gamehub.ui

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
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
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.lifecycle.repeatOnLifecycle
import com.vortex.gamehub.AppState
import com.vortex.gamehub.overlay.OverlayService
import com.vortex.gamehub.system.DeviceStats
import com.vortex.gamehub.system.GameSession
import com.vortex.gamehub.system.Net
import com.vortex.gamehub.system.Perms
import com.vortex.gamehub.system.PingResult
import com.vortex.gamehub.system.Shell
import com.vortex.gamehub.system.Snapshot
import com.vortex.gamehub.system.SystemInfo
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/** 0–100 "is the phone ready to game" score with the reasons that cost points. */
private fun readiness(s: Snapshot, ping: PingResult): Pair<Int, List<String>> {
    var score = 100f
    val tips = mutableListOf<String>()
    if (!s.cpuTempC.isNaN() && s.cpuTempC > 42) { score -= (s.cpuTempC - 42) * 3; tips += "CPU is warm – let it cool or lower resolution" }
    if (!s.batteryTempC.isNaN() && s.batteryTempC > 38) { score -= (s.batteryTempC - 38) * 4; tips += "Battery is warm – charging while gaming heats it more" }
    if (s.ramPct > 70) { score -= (s.ramPct - 70); tips += "RAM ${s.ramPct}% used – tap Clear RAM" }
    if (ping.ms > 60) { score -= (ping.ms - 60) / 3f; tips += "Ping ${ping.ms} ms – try a closer DNS/ping target in Labs or move nearer the router" }
    if (ping.jitter > 30) { score -= 8; tips += "Unstable connection (±${ping.jitter} ms) – 5 GHz Wi-Fi helps" }
    if (s.batteryPct in 0..19 && !s.charging) { score -= 10; tips += "Battery low" }
    return score.toInt().coerceIn(0, 100) to tips
}

@Composable
fun DashboardScreen(state: AppState, modifier: Modifier) {
    val ctx = LocalContext.current
    val collector = remember { DeviceStats(ctx.applicationContext) }
    var snap by remember { mutableStateOf(Snapshot()) }
    var ping by remember { mutableStateOf(PingResult.NONE) }
    var active by remember { mutableStateOf(GameSession.activePackage(ctx)) }
    var privilege by remember { mutableStateOf("") }

    val lifecycle = LocalLifecycleOwner.current.lifecycle
    // Poll only while Vortex is on screen, so nothing runs in the background while you play.
    LaunchedEffect(Unit) {
        lifecycle.repeatOnLifecycle(Lifecycle.State.RESUMED) {
        var tick = 0
        while (true) {
            snap = withContext(Dispatchers.IO) {
                if (tick % 3 == 0) ping = DeviceStats.ping(Net.pingTarget(ctx), 3)
                if (tick % 10 == 0) privilege = SystemInfo.privilege()
                collector.snapshot(withFps = false)
            }
            active = GameSession.activePackage(ctx)
            tick++
            delay(1000)
        }
        }
    }

    Column(modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = 16.dp)) {
        Text("BOOST", fontSize = 28.sp, fontWeight = FontWeight.Black, letterSpacing = 4.sp,
            modifier = Modifier.padding(top = 20.dp))
        Text("Live device status", color = VColors.Muted, fontSize = 13.sp)
        Spacer(Modifier.height(16.dp))

        // Game-ready score
        val (score, tips) = readiness(snap, ping)
        VCard(Modifier.fillMaxWidth()) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                ScoreRing(score)
                Spacer(Modifier.width(16.dp))
                Column(Modifier.weight(1f)) {
                    Text("Game ready", color = VColors.Muted, fontSize = 12.sp)
                    Text(
                        when { score >= 85 -> "Excellent"; score >= 70 -> "Good"; score >= 50 -> "Fair"; else -> "Poor" },
                        fontSize = 22.sp, fontWeight = FontWeight.Bold, color = scoreColor(score)
                    )
                    Text(tips.firstOrNull() ?: "Everything looks good – have fun!", color = VColors.Muted, fontSize = 12.sp)
                }
            }
            tips.drop(1).forEach { Text("• $it", color = VColors.Muted, fontSize = 12.sp, modifier = Modifier.padding(top = 4.dp)) }
        }

        // Session card
        val label = active?.let { pkg -> state.apps.firstOrNull { it.pkg == pkg }?.label ?: pkg }
        if (label != null) {
            Spacer(Modifier.height(12.dp))
            VCard(Modifier.fillMaxWidth()) {
                Text("Session active · $label", fontWeight = FontWeight.Bold, color = VColors.Good)
                Text("DND, brightness, refresh rate and low-latency Wi-Fi stay on until you end it.",
                    color = VColors.Muted, fontSize = 13.sp)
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

        SectionTitle("Performance", Modifier.padding(top = 12.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            StatTile("CPU speed",
                if (snap.cpuCurGhz.isNaN()) "--" else "%.2f GHz".format(snap.cpuCurGhz),
                if (snap.cpuMaxGhz.isNaN()) "Unavailable" else "Max %.2f GHz · %d%%".format(snap.cpuMaxGhz, snap.cpuPct),
                Modifier.weight(1f), fraction = if (snap.cpuPct >= 0) snap.cpuPct / 100f else null)
            StatTile("CPU temp", tempText(snap.cpuTempC),
                if (snap.cpuTempC.isNaN()) (if (state.shizuku == Shell.State.READY) "Not reported" else "Needs Shizuku") else heatLabel(snap.cpuTempC),
                Modifier.weight(1f), color = heatColor(snap.cpuTempC))
        }
        Spacer(Modifier.height(12.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            StatTile("GPU temp", tempText(snap.gpuTempC),
                if (snap.gpuTempC.isNaN()) "Not reported" else heatLabel(snap.gpuTempC),
                Modifier.weight(1f), color = heatColor(snap.gpuTempC))
            StatTile("Battery temp", tempText(snap.batteryTempC), heatLabel(snap.batteryTempC),
                Modifier.weight(1f), color = heatColor(snap.batteryTempC))
        }

        SectionTitle("Network", Modifier.padding(top = 12.dp))
        StatTile(
            "Ping to ${Net.pingTarget(ctx)}",
            if (ping.ms >= 0) "${ping.ms} ms" else "--",
            when {
                ping.ms < 0 -> "No connection"
                ping.jitter > 30 -> "Unstable · jitter ±${ping.jitter} ms"
                ping.ms < 60 -> "Great · jitter ±${ping.jitter} ms"
                ping.ms < 100 -> "OK · jitter ±${ping.jitter} ms"
                else -> "High · jitter ±${ping.jitter} ms"
            },
            Modifier.fillMaxWidth(), color = pingColor(ping.ms)
        )

        SectionTitle("Resources", Modifier.padding(top = 12.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            StatTile("Battery", if (snap.batteryPct >= 0) "${snap.batteryPct}%" else "--",
                if (snap.charging) "Charging" else "On battery", Modifier.weight(1f),
                fraction = snap.batteryPct / 100f)
            StatTile("RAM", "${snap.ramPct}%",
                "%.1f / %.1f GB".format(snap.ramUsedMb / 1024f, snap.ramTotalMb / 1024f),
                Modifier.weight(1f), fraction = snap.ramPct / 100f)
        }
        Spacer(Modifier.height(12.dp))
        StatTile("Storage", if (snap.storageUsedPct >= 0) "${snap.storageUsedPct}%" else "--",
            "of ${snap.storageTotalGb} GB used", Modifier.fillMaxWidth(),
            fraction = if (snap.storageUsedPct >= 0) snap.storageUsedPct / 100f else null)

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
                        OverlayService.start(ctx, true)
                        state.toast("Stats on – tap to expand, drag to move, ✕ to hide")
                    } else state.toast("Allow 'Display over other apps' in Setup")
                },
                modifier = Modifier.weight(1f)
            ) { Text("Show overlay") }
        }

        Spacer(Modifier.height(20.dp))
        Text("Privilege: ${privilege.ifBlank { "…" }}", color = VColors.Muted, fontSize = 11.sp,
            modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
        Text(SystemInfo.device(), color = VColors.Muted, fontSize = 11.sp,
            modifier = Modifier.fillMaxWidth(), textAlign = TextAlign.Center)
        Spacer(Modifier.height(24.dp))
    }
}

private fun tempText(c: Float) = if (c.isNaN()) "--" else "%.1f°C".format(c)
private fun heatLabel(c: Float) = when {
    c.isNaN() -> "Unavailable"; c < 38 -> "Cool"; c < 45 -> "Warm"; else -> "Hot – may throttle"
}
private fun heatColor(c: Float) = when {
    c.isNaN() -> VColors.Muted; c < 38 -> VColors.Good; c < 45 -> VColors.Warn; else -> VColors.Bad
}
fun pingColor(ms: Int) = when { ms < 0 -> VColors.Muted; ms < 60 -> VColors.Good; ms < 100 -> VColors.Warn; else -> VColors.Bad }
private fun scoreColor(s: Int) = when { s >= 85 -> VColors.Good; s >= 70 -> VColors.Cyan; s >= 50 -> VColors.Warn; else -> VColors.Bad }

@Composable
private fun ScoreRing(score: Int) {
    val color = scoreColor(score)
    Box(Modifier.size(76.dp), contentAlignment = Alignment.Center) {
        Canvas(Modifier.size(76.dp)) {
            val stroke = 8.dp.toPx()
            val inset = stroke / 2
            val arc = Size(size.width - stroke, size.height - stroke)
            drawArc(VColors.SurfaceHi, 135f, 270f, false, Offset(inset, inset), arc, style = Stroke(stroke, cap = StrokeCap.Round))
            drawArc(color, 135f, 270f * score / 100f, false, Offset(inset, inset), arc, style = Stroke(stroke, cap = StrokeCap.Round))
        }
        Text("$score", fontSize = 22.sp, fontWeight = FontWeight.Black, color = color)
    }
}

@Composable
fun StatTile(
    title: String, value: String, sub: String, modifier: Modifier,
    color: Color = VColors.Text, fraction: Float? = null,
) {
    VCard(modifier) {
        Text(title, color = VColors.Muted, fontSize = 12.sp, maxLines = 1)
        Text(value, color = color, fontSize = 24.sp, fontWeight = FontWeight.Bold)
        Text(sub, color = VColors.Muted, fontSize = 11.sp, maxLines = 1)
        if (fraction != null) {
            Spacer(Modifier.height(8.dp))
            LinearProgressIndicator(
                progress = { fraction.coerceIn(0f, 1f) },
                modifier = Modifier.fillMaxWidth().height(6.dp),
                color = VColors.Cyan,
                trackColor = VColors.SurfaceHi,
            )
        }
    }
}
