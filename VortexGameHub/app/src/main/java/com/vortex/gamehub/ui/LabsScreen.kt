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
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.ui.text.input.KeyboardType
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
    var nav by remember { mutableStateOf<Map<String, Boolean>>(emptyMap()) }
    var wText by remember { mutableStateOf("") }
    var hText by remember { mutableStateOf("") }
    var dpText by remember { mutableStateOf("") }
    var dpiText by remember { mutableStateOf("") }
    var revertTo by remember { mutableStateOf<Display.Info?>(null) }
    var countdown by remember { mutableIntStateOf(15) }

    suspend fun refresh() {
        withContext(Dispatchers.IO) {
            val i = Display.info()
            info = i
            taps = Display.showTaps()
            pointer = Display.pointerLocation()
            nav = Display.navModes()
            if (i != null) {
                wText = i.w.toString(); hText = i.h.toString()
                dpiText = i.density.toString(); dpText = i.dp.toString()
            }
        }
    }
    LaunchedEffect(adv) { if (adv) refresh() }

    /** Runs a display change, then asks to keep it (auto-reverts to the previous values after 15 s). */
    fun change(block: () -> String) {
        val before = info ?: return
        state.scope.launch {
            val msg = withContext(Dispatchers.IO) { block() }
            refresh()
            state.toast(msg)
            countdown = 15
            revertTo = before
        }
    }

    SectionTitle("Touch & navigation", Modifier.padding(top = 16.dp))
    VCard(Modifier.fillMaxWidth()) {
        ToggleRow("Show taps", "Draws a dot where you touch – handy for recording gameplay", taps, adv) { on ->
            taps = on; state.scope.launch(Dispatchers.IO) { Display.setShowTaps(on) }
        }
        ToggleRow("Show coordinates", "Pointer location overlay with X/Y and touch traces", pointer, adv) { on ->
            pointer = on; state.scope.launch(Dispatchers.IO) { Display.setPointerLocation(on) }
        }
        Text("Navigation mode", modifier = Modifier.padding(top = 8.dp, bottom = 6.dp))
        val available = Display.NAV_MODES.filter { nav.isEmpty() || it.first in nav }
        val current = nav.entries.firstOrNull { it.value }?.key ?: ""
        ChipRow(available, current, adv) { mode ->
            state.scope.launch {
                val msg = withContext(Dispatchers.IO) { Display.setNav(mode) }
                refresh(); state.toast(msg)
            }
        }
        Text("Gestures give games the full screen and avoid accidental button taps.",
            color = VColors.Muted, fontSize = 11.sp, modifier = Modifier.padding(top = 4.dp))
    }

    SectionTitle("Display tuning", Modifier.padding(top = 16.dp))
    VCard(Modifier.fillMaxWidth()) {
        val i = info
        Text(
            if (i == null) (if (adv) "Reading display…" else "Needs Shizuku")
            else "${i.w}x${i.h} · ${i.density} dpi · ${i.dp}dp  (native ${i.physW}x${i.physH} · ${i.physDensity} dpi)",
            fontWeight = FontWeight.SemiBold, color = VColors.Cyan
        )
        Text(
            "Quick scale renders the whole system at fewer pixels: more FPS and less heat, slightly softer image. " +
                    "Every change asks you to confirm within 15 s, otherwise it reverts.",
            color = VColors.Muted, fontSize = 12.sp, modifier = Modifier.padding(vertical = 6.dp)
        )
        ChipRow(listOf(100 to "Native", 90 to "90%", 80 to "80%", 75 to "75%", 67 to "67%"), i?.scalePct ?: 100, adv && i != null) { pct ->
            change { Display.applyScale(pct) }
        }

        // Custom resolution
        Text("Resolution", fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(top = 14.dp))
        if (i != null) {
            val w = wText.toIntOrNull() ?: 0; val h = hText.toIntOrNull() ?: 0
            Text(
                "Ratio %.2f · W-scale %.2f · H-scale %.2f".format(
                    if (w > 0) h.toFloat() / w else 0f,
                    if (i.physW > 0) w.toFloat() / i.physW else 0f,
                    if (i.physH > 0) h.toFloat() / i.physH else 0f
                ), color = VColors.Muted, fontSize = 11.sp
            )
        }
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            NumberField(wText, "Width", Modifier.weight(1f)) { wText = it }
            Text("×", color = VColors.Muted)
            NumberField(hText, "Height", Modifier.weight(1f)) { hText = it }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(top = 6.dp)) {
            Button(
                enabled = adv && i != null,
                onClick = {
                    val w = wText.toIntOrNull(); val h = hText.toIntOrNull()
                    if (w == null || h == null || w < 480 || h < 480 || i == null || w > i.physW * 2 || h > i.physH * 2) {
                        state.toast("Enter a size between 480 and ${(i?.physW ?: 0) * 2}")
                    } else change { Display.setSize(w, h); "Resolution ${w}x$h" }
                },
                modifier = Modifier.weight(1f),
                colors = ButtonDefaults.buttonColors(containerColor = VColors.Violet)
            ) { Text("Apply") }
            OutlinedButton(enabled = adv, onClick = {
                state.scope.launch { withContext(Dispatchers.IO) { Shell.run("wm size reset") }; refresh() }
            }, modifier = Modifier.weight(1f)) { Text("Reset") }
        }

        // Smallest width / density
        Text("Smallest width", fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(top = 14.dp))
        Text("Bigger dp = smaller icons and more content on screen. Edit either box.",
            color = VColors.Muted, fontSize = 11.sp)
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            NumberField(dpText, "dp", Modifier.weight(1f)) { v ->
                dpText = v
                val d = v.toIntOrNull(); val w = info?.w
                if (d != null && d > 0 && w != null) dpiText = (w * 160 / d).toString()
            }
            Text("=", color = VColors.Muted)
            NumberField(dpiText, "dpi", Modifier.weight(1f)) { v ->
                dpiText = v
                val d = v.toIntOrNull(); val w = info?.w
                if (d != null && d > 0 && w != null) dpText = (w * 160 / d).toString()
            }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(top = 6.dp)) {
            Button(
                enabled = adv && i != null,
                onClick = {
                    val d = dpiText.toIntOrNull()
                    if (d == null || i == null || d < i.physDensity / 2 || d > i.physDensity * 2) {
                        state.toast("Enter a density between ${(i?.physDensity ?: 0) / 2} and ${(i?.physDensity ?: 0) * 2}")
                    } else change { Display.setDensity(d); "Density $d dpi" }
                },
                modifier = Modifier.weight(1f),
                colors = ButtonDefaults.buttonColors(containerColor = VColors.Violet)
            ) { Text("Apply") }
            OutlinedButton(enabled = adv, onClick = {
                state.scope.launch { withContext(Dispatchers.IO) { Shell.run("wm density reset") }; refresh() }
            }, modifier = Modifier.weight(1f)) { Text("Reset") }
        }
        Spacer(Modifier.height(10.dp))
        OutlinedButton(enabled = adv, onClick = {
            state.scope.launch { withContext(Dispatchers.IO) { Display.reset() }; refresh() }
        }, modifier = Modifier.fillMaxWidth()) { Text("Reset everything to native") }
    }

    revertTo?.let { prev ->
        LaunchedEffect(prev) {
            while (countdown > 0) { delay(1000); countdown-- }
            withContext(Dispatchers.IO) { Display.restore(prev) }
            refresh()
            revertTo = null
        }
        AlertDialog(
            onDismissRequest = {},
            title = { Text("Keep these display settings?") },
            text = { Text("Reverting in $countdown s") },
            confirmButton = { TextButton(onClick = { revertTo = null }) { Text("Keep") } },
            dismissButton = {
                TextButton(onClick = {
                    revertTo = null
                    state.scope.launch { withContext(Dispatchers.IO) { Display.restore(prev) }; refresh() }
                }) { Text("Revert") }
            }
        )
    }
}

@Composable
private fun NumberField(value: String, label: String, modifier: Modifier, onChange: (String) -> Unit) {
    OutlinedTextField(
        value = value,
        onValueChange = { v -> onChange(v.filter { it.isDigit() }.take(5)) },
        label = { Text(label) },
        singleLine = true,
        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
        modifier = modifier
    )
}
