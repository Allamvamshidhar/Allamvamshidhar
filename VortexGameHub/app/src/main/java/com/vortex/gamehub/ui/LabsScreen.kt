package com.vortex.gamehub.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.vortex.gamehub.AppState
import com.vortex.gamehub.system.DeviceStats
import com.vortex.gamehub.system.Display
import com.vortex.gamehub.system.Net
import com.vortex.gamehub.system.PingResult
import com.vortex.gamehub.system.Shell
import com.vortex.gamehub.system.StopAll
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

@Composable
fun LabsScreen(state: AppState, modifier: Modifier) {
    val adv = state.shizuku == Shell.State.READY
    Column(modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = 16.dp)) {
        Row(Modifier.padding(top = 20.dp), verticalAlignment = Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) {
                Text("LABS", fontSize = 28.sp, fontWeight = FontWeight.Black, letterSpacing = 4.sp)
                Text("Network, display & touch tools", color = VColors.Muted, fontSize = 13.sp)
            }
            ShizukuBadge(state.shizuku)
        }
        Spacer(Modifier.height(12.dp))
        StopAllCard(state)
        NetworkSection(state, adv)
        DisplaySection(state, adv)
        Spacer(Modifier.height(24.dp))
    }
}

@Composable
private fun StopAllCard(state: AppState) {
    val ctx = LocalContext.current
    VCard(Modifier.fillMaxWidth()) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) {
                Text("Stop all features", fontWeight = FontWeight.Bold)
                Text("Ends the session and resets resolution, DNS, show-taps and per-game graphics.",
                    color = VColors.Muted, fontSize = 12.sp)
            }
            Spacer(Modifier.width(8.dp))
            Button(
                onClick = {
                    state.scope.launch {
                        val log = withContext(Dispatchers.IO) { StopAll.run(ctx, state.library.map { it.pkg }) }
                        state.refreshPerms()
                        state.toast(log.joinToString(" · "))
                    }
                },
                colors = ButtonDefaults.buttonColors(containerColor = VColors.Bad)
            ) { Text("Stop") }
        }
    }
}

// ---------------------------------------------------------------- Network

@Composable
private fun NetworkSection(state: AppState, adv: Boolean) {
    val ctx = LocalContext.current
    val results = remember { mutableStateMapOf<String, PingResult>() }
    var target by remember { mutableStateOf(Net.pingTarget(ctx)) }
    var privateDns by remember { mutableStateOf<String?>(null) }
    var custom by remember { mutableStateOf("") }
    var testing by remember { mutableStateOf(false) }

    suspend fun testAll() {
        testing = true
        val hosts = Net.SERVERS.map { it.ip } + listOfNotNull(custom.trim().takeIf { it.isNotBlank() })
        withContext(Dispatchers.IO) {
            hosts.map { h -> async { h to DeviceStats.ping(h, 4) } }.awaitAll()
        }.forEach { (h, r) -> results[h] = r }
        testing = false
    }

    LaunchedEffect(adv) {
        if (adv) privateDns = withContext(Dispatchers.IO) { Net.privateDns() }
        testAll()
    }

    SectionTitle("DNS & latency tuner", Modifier.padding(top = 16.dp))
    VCard(Modifier.fillMaxWidth()) {
        Text(
            "Ping to a game server depends on distance and your Wi-Fi – no app can shorten the route. " +
                    "What Vortex does: picks the fastest DNS, turns off Wi-Fi power-save during sessions and keeps " +
                    "the connection warm, which removes most random spikes.",
            color = VColors.Muted, fontSize = 12.sp
        )
        Spacer(Modifier.height(8.dp))
        Text("Private DNS now: ${privateDns ?: if (adv) "…" else "needs Shizuku"}", fontSize = 12.sp, color = VColors.Cyan)
        Spacer(Modifier.height(8.dp))

        val fastest = results.filterValues { it.ms >= 0 }.minByOrNull { it.value.ms }?.key
        Net.SERVERS.forEach { s ->
            val r = results[s.ip]
            val selected = target == s.ip
            Row(
                Modifier
                    .fillMaxWidth()
                    .padding(vertical = 4.dp)
                    .background(if (selected) VColors.SurfaceHi else VColors.Surface, RoundedCornerShape(12.dp))
                    .border(1.dp, if (selected) VColors.Violet else VColors.SurfaceHi, RoundedCornerShape(12.dp))
                    .clickable { target = s.ip; Net.setPingTarget(ctx, s.ip) }
                    .padding(horizontal = 12.dp, vertical = 10.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(Modifier.weight(1f)) {
                    Text(s.name + if (s.ip == fastest) "  ⚡ fastest" else "", fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                    Text(s.ip + (s.dot?.let { " · $it" } ?: " · no Private DNS"), color = VColors.Muted, fontSize = 11.sp)
                }
                Column(horizontalAlignment = Alignment.End) {
                    Text(r?.let { if (it.ms >= 0) "${it.ms} ms" else "fail" } ?: "…",
                        color = pingColor(r?.ms ?: -1), fontWeight = FontWeight.Bold)
                    if (r != null && r.ms >= 0) Text("±${r.jitter}", color = VColors.Muted, fontSize = 10.sp)
                }
            }
        }

        OutlinedTextField(
            value = custom, onValueChange = { custom = it },
            label = { Text("Custom host / game server IP") }, singleLine = true,
            modifier = Modifier.fillMaxWidth().padding(top = 6.dp)
        )
        results[custom.trim()]?.let {
            Text("Custom: ${if (it.ms >= 0) "${it.ms} ms ±${it.jitter}" else "unreachable"}", fontSize = 12.sp, color = pingColor(it.ms))
        }

        Spacer(Modifier.height(10.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            OutlinedButton(onClick = { state.scope.launch { testAll() } }, enabled = !testing, modifier = Modifier.weight(1f)) {
                Text(if (testing) "Testing…" else "Test all")
            }
            OutlinedButton(
                onClick = {
                    val h = custom.trim()
                    if (h.isNotBlank()) { target = h; Net.setPingTarget(ctx, h); state.toast("Ping target: $h") }
                },
                modifier = Modifier.weight(1f)
            ) { Text("Use custom") }
        }
        Spacer(Modifier.height(8.dp))
        val selServer = Net.SERVERS.firstOrNull { it.ip == target }
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(
                enabled = adv && selServer?.dot != null,
                onClick = {
                    state.scope.launch {
                        val msg = withContext(Dispatchers.IO) { Net.setPrivateDns(ctx, selServer?.dot) }
                        privateDns = withContext(Dispatchers.IO) { Net.privateDns() }
                        state.toast(msg)
                    }
                },
                modifier = Modifier.weight(1f),
                colors = ButtonDefaults.buttonColors(containerColor = VColors.Violet)
            ) { Text("Use as Private DNS") }
            OutlinedButton(
                enabled = adv,
                onClick = {
                    state.scope.launch {
                        val msg = withContext(Dispatchers.IO) { Net.setPrivateDns(ctx, null) }
                        privateDns = withContext(Dispatchers.IO) { Net.privateDns() }
                        state.toast(msg)
                    }
                },
                modifier = Modifier.weight(1f)
            ) { Text("Automatic") }
        }
        Text("The selected server is also what the overlay and Boost tab ping.",
            color = VColors.Muted, fontSize = 11.sp, modifier = Modifier.padding(top = 6.dp))
    }
}

// ---------------------------------------------------------------- Display & touch

@Composable
private fun DisplaySection(state: AppState, adv: Boolean) {
    var info by remember { mutableStateOf<Display.Info?>(null) }
    var taps by remember { mutableStateOf(false) }
    var pointer by remember { mutableStateOf(false) }
    var pendingRevert by remember { mutableStateOf(false) }
    var countdown by remember { mutableIntStateOf(15) }

    suspend fun refresh() {
        withContext(Dispatchers.IO) {
            info = Display.info()
            taps = Display.showTaps()
            pointer = Display.pointerLocation()
        }
    }
    LaunchedEffect(adv) { if (adv) refresh() }

    SectionTitle("Touch", Modifier.padding(top = 16.dp))
    VCard(Modifier.fillMaxWidth()) {
        ToggleRow("Show taps", "Draws a dot where you touch – handy for recording gameplay", taps, adv) { on ->
            taps = on; state.scope.launch(Dispatchers.IO) { Display.setShowTaps(on) }
        }
        ToggleRow("Show coordinates", "Pointer location overlay with X/Y and touch traces", pointer, adv) { on ->
            pointer = on; state.scope.launch(Dispatchers.IO) { Display.setPointerLocation(on) }
        }
    }

    SectionTitle("Display tuning", Modifier.padding(top = 16.dp))
    VCard(Modifier.fillMaxWidth()) {
        val i = info
        Text(
            if (i == null) (if (adv) "Reading display…" else "Needs Shizuku")
            else "${i.w}x${i.h} · ${i.density} dpi · ${i.dp}dp  (native ${i.physW}x${i.physH})",
            fontWeight = FontWeight.SemiBold, color = VColors.Cyan
        )
        Text(
            "Renders the whole system at fewer pixels: more FPS and less heat in games, slightly softer image. " +
                    "Layout size stays the same. You get 15 seconds to confirm, otherwise it reverts.",
            color = VColors.Muted, fontSize = 12.sp, modifier = Modifier.padding(vertical = 6.dp)
        )
        ChipRow(listOf(100 to "Native", 90 to "90%", 80 to "80%", 75 to "75%", 67 to "67%"), i?.scalePct ?: 100, adv && i != null) { pct ->
            state.scope.launch {
                val msg = withContext(Dispatchers.IO) { Display.applyScale(pct) }
                refresh()
                state.toast(msg)
                if (pct < 100) { countdown = 15; pendingRevert = true }
            }
        }
        Spacer(Modifier.height(8.dp))
        OutlinedButton(enabled = adv, onClick = {
            state.scope.launch { withContext(Dispatchers.IO) { Display.reset() }; refresh() }
        }) { Text("Reset to native") }
    }

    if (pendingRevert) {
        LaunchedEffect(Unit) {
            while (countdown > 0) { delay(1000); countdown-- }
            withContext(Dispatchers.IO) { Display.reset() }
            refresh()
            pendingRevert = false
        }
        AlertDialog(
            onDismissRequest = {},
            title = { Text("Keep this resolution?") },
            text = { Text("Reverting in $countdown s") },
            confirmButton = { TextButton(onClick = { pendingRevert = false }) { Text("Keep") } },
            dismissButton = {
                TextButton(onClick = {
                    pendingRevert = false
                    state.scope.launch { withContext(Dispatchers.IO) { Display.reset() }; refresh() }
                }) { Text("Revert") }
            }
        )
    }
}
