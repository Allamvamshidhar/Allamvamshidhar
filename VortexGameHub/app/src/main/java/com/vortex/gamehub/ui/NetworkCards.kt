@file:OptIn(ExperimentalLayoutApi::class)

package com.vortex.gamehub.ui

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.vortex.gamehub.AppState
import com.vortex.gamehub.overlay.OverlayService
import com.vortex.gamehub.system.GameSession
import com.vortex.gamehub.system.Metric
import com.vortex.gamehub.system.Monitor
import com.vortex.gamehub.system.NetLog
import com.vortex.gamehub.system.Perms

/** Line chart of ping values; spikes drawn as red dots, packet loss as gaps. */
@Composable
fun Sparkline(values: List<Int>, threshold: Int, color: Color, modifier: Modifier) {
    Canvas(modifier) {
        if (values.size < 2) return@Canvas
        val ok = values.filter { it >= 0 }
        val maxV = (ok.maxOrNull() ?: 100).coerceAtLeast(threshold + 20).toFloat()
        val stepX = size.width / (values.size - 1)
        fun y(v: Int) = size.height - (v / maxV) * size.height
        // threshold line
        val ty = y(threshold)
        drawLine(VColors.Bad.copy(alpha = 0.35f), Offset(0f, ty), Offset(size.width, ty), strokeWidth = 1.dp.toPx())
        val path = Path()
        var started = false
        values.forEachIndexed { i, v ->
            if (v < 0) { started = false; return@forEachIndexed }
            val p = Offset(i * stepX, y(v))
            if (!started) { path.moveTo(p.x, p.y); started = true } else path.lineTo(p.x, p.y)
        }
        drawPath(path, color, style = Stroke(2.dp.toPx(), cap = StrokeCap.Round))
        values.forEachIndexed { i, v ->
            if (v > threshold) drawCircle(VColors.Bad, 3.dp.toPx(), Offset(i * stepX, y(v)))
        }
    }
}

@Composable
fun LatencyCard(state: AppState) {
    val ctx = LocalContext.current
    LaunchedEffect(Unit) { NetLog.load(ctx) }
    val samples by NetLog.samples.collectAsState()
    var tuner by remember { mutableStateOf(Monitor.tuner(ctx)) }
    val live = GameSession.activePackage(ctx) != null

    VCard(Modifier.fillMaxWidth()) {
        Text(if (live) "Live session latency" else "Last session latency", fontWeight = FontWeight.Bold)
        val summary = NetLog.summarize(samples)
        if (summary == null) {
            Text("Start a game from Vortex – ping, network type and spikes are recorded for the whole match.",
                color = VColors.Muted, fontSize = 12.sp)
        } else {
            val threshold = NetLog.spikeThreshold(samples)
            Spacer(Modifier.height(8.dp))
            Sparkline(samples.takeLast(300).map { it.ms }, threshold, VColors.Cyan, Modifier.fillMaxWidth().height(70.dp))
            Spacer(Modifier.height(8.dp))
            Text(
                "Avg ${summary.avg} ms · median ${summary.median} · max ${summary.max} · loss ${summary.lossPct}%",
                fontSize = 12.sp, color = pingColor(summary.median)
            )
            Text(
                "${summary.spikes} spikes (> $threshold ms) · ${summary.switches} network switches · ${summary.networks}",
                fontSize = 12.sp, color = if (summary.spikes > 0) VColors.Warn else VColors.Muted
            )
            if (summary.spikes > 0) {
                Text(
                    when {
                        summary.spikesNearSwitch * 2 >= summary.spikes ->
                            "Most spikes happened right when the network switched (e.g. 5G↔4G or Wi-Fi↔mobile). " +
                                    "Turn on the game's Network Boost or stay on one network."
                        summary.lossPct > 3 -> "Packet loss suggests a weak signal – move closer to the router or tower."
                        else -> "Spikes without network switches usually come from congestion on the network itself."
                    },
                    color = VColors.Muted, fontSize = 11.sp, modifier = Modifier.padding(top = 4.dp)
                )
            }
        }
        ToggleRow(
            "Latency Tuner",
            "Keep-alive probe every second during games – stops the modem/Wi-Fi from dozing (tiny data use)",
            tuner
        ) { tuner = it; Monitor.setTuner(ctx, it) }
    }
}

@Composable
fun MonitorCard(state: AppState) {
    val ctx = LocalContext.current
    var metrics by remember { mutableStateOf(Monitor.metrics(ctx)) }
    var ramAvail by remember { mutableStateOf(Monitor.ramAvailable(ctx)) }
    VCard(Modifier.fillMaxWidth()) {
        Text("Session monitor", fontWeight = FontWeight.Bold)
        Text("Pick what the in-game stats pill shows. Mini shows the first 3 – tap the pill for all.",
            color = VColors.Muted, fontSize = 12.sp)
        Spacer(Modifier.height(8.dp))
        FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
            Metric.entries.forEach { m ->
                FilterChip(
                    selected = m in metrics,
                    onClick = { metrics = Monitor.toggle(ctx, m) },
                    label = { Text(m.label, fontSize = 12.sp) },
                    colors = FilterChipDefaults.filterChipColors(
                        selectedContainerColor = VColors.Violet, selectedLabelColor = VColors.Text
                    )
                )
            }
        }
        if (Metric.RAM in metrics) {
            Row(Modifier.padding(top = 4.dp)) {
                ChipRow(listOf(false to "RAM used", true to "RAM available"), ramAvail) {
                    ramAvail = it; Monitor.setRamAvailable(ctx, it)
                }
            }
        }
        Spacer(Modifier.height(8.dp))
        Button(
            onClick = {
                if (Perms.overlay(ctx)) {
                    OverlayService.start(ctx, true)
                    state.toast("Stats on – tap to expand, drag to move, ✕ to hide")
                } else state.toast("Allow 'Display over other apps' in Setup")
            },
            colors = ButtonDefaults.buttonColors(containerColor = VColors.Violet)
        ) { Text("Show stats now") }
    }
}
