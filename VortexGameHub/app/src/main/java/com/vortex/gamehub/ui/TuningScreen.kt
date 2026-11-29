package com.vortex.gamehub.ui

import android.os.Build
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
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
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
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
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.vortex.gamehub.AppState
import com.vortex.gamehub.data.AppEntry
import com.vortex.gamehub.data.GameProfile
import com.vortex.gamehub.system.Shell
import com.vortex.gamehub.system.Tweaks
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

@Composable
fun TuningScreen(state: AppState, modifier: Modifier) {
    val adv = state.shizuku == Shell.State.READY
    var selectedPkg by remember { mutableStateOf<String?>(null) }
    val selected: AppEntry? = state.library.firstOrNull { it.pkg == selectedPkg } ?: state.library.firstOrNull()
    var profile by remember(selected?.pkg) { mutableStateOf(selected?.let { state.repo.profile(it.pkg) } ?: GameProfile()) }
    var log by remember { mutableStateOf("") }
    var angleInfo by remember { mutableStateOf<String?>(null) }

    LaunchedEffect(adv) {
        if (adv) angleInfo = withContext(Dispatchers.IO) { Tweaks.angleSystemDriver() }
    }

    fun update(p: GameProfile) {
        profile = p
        selected?.let {
            state.repo.saveProfile(it.pkg, p)
            state.repo.setMode(it.pkg, com.vortex.gamehub.data.GameMode.CUSTOM) // hand-tuned → Custom mode in Game Space
        }
    }

    Column(modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = 16.dp)) {
        Row(Modifier.padding(top = 20.dp), verticalAlignment = Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) {
                Text("GRAPHICS", fontSize = 28.sp, fontWeight = FontWeight.Black, letterSpacing = 4.sp)
                Text("Per-game rendering tweaks", color = VColors.Muted, fontSize = 13.sp)
            }
            ShizukuBadge(state.shizuku)
        }

        if (!adv) {
            Spacer(Modifier.height(12.dp))
            VCard(Modifier.fillMaxWidth()) {
                Text("Advanced mode is off", fontWeight = FontWeight.Bold, color = VColors.Warn)
                Text(
                    "These tweaks change system settings that need ADB-level access. Install Shizuku and connect it in the Setup tab.",
                    color = VColors.Muted, fontSize = 13.sp
                )
            }
        }

        SectionTitle("Game", Modifier.padding(top = 12.dp))
        Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            state.library.forEach { g ->
                val sel = g.pkg == selected?.pkg
                Column(
                    Modifier
                        .width(76.dp)
                        .border(2.dp, if (sel) VColors.Violet else VColors.Bg, RoundedCornerShape(14.dp))
                        .clickable { selectedPkg = g.pkg }
                        .padding(8.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    AppIcon(g, 48)
                    Text(g.label, fontSize = 10.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                }
            }
        }
        if (state.library.isEmpty()) Text("Add games in the Games tab first.", color = VColors.Muted)

        selected?.let { game ->
            Spacer(Modifier.height(12.dp))
            VCard(Modifier.fillMaxWidth()) {
                Text("Smooth preset", fontWeight = FontWeight.Bold)
                Text(
                    "Best for smoothness on most phones: system graphics driver, Performance mode, 90% resolution, " +
                            "no FPS cap, 120 Hz screen and background apps cleared at launch. Overlay off (it costs a little performance).",
                    color = VColors.Muted, fontSize = 12.sp
                )
                Spacer(Modifier.height(8.dp))
                Button(
                    enabled = adv,
                    onClick = {
                        val p = profile.copy(
                            driver = "default", gameMode = "performance", downscale = 90, fpsCap = 0,
                            refreshRate = 120, killBackground = true, overlay = false
                        )
                        update(p)
                        state.scope.launch {
                            log = withContext(Dispatchers.IO) { Tweaks.applyGraphics(game.pkg, p) }.joinToString("\n")
                            state.toast("Smooth preset applied – restart ${game.label}")
                        }
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = VColors.Cyan)
                ) { Text("Apply smooth preset", color = VColors.Bg, fontWeight = FontWeight.Bold) }
            }

            SectionTitle("Graphics driver (ANGLE)", Modifier.padding(top = 12.dp))
            Text(
                "ANGLE runs the game's OpenGL ES on top of Vulkan. It can fix glitches or improve smoothness in some games, " +
                        "and make others worse – try it per game." +
                        (angleInfo?.let { "\nSystem ANGLE: $it" } ?: ""),
                color = VColors.Muted, fontSize = 12.sp
            )
            Spacer(Modifier.height(6.dp))
            ChipRow(listOf("default" to "System default", "angle" to "ANGLE (Vulkan)", "native" to "Native GL"),
                profile.driver, adv) { update(profile.copy(driver = it)) }
            if (profile.driver == "angle") Text(
                "⚠ ANGLE often lowers FPS on Samsung Xclipse / Mali GPUs. Use it only if the game has visual glitches.",
                color = VColors.Warn, fontSize = 11.sp, modifier = Modifier.padding(top = 4.dp)
            )

            SectionTitle("Game mode", Modifier.padding(top = 12.dp))
            val gmOk = Build.VERSION.SDK_INT >= Build.VERSION_CODES.S
            ChipRow(
                listOf("none" to "Don't change", "standard" to "Standard", "performance" to "Performance", "battery" to "Battery"),
                profile.gameMode, adv && gmOk
            ) { update(profile.copy(gameMode = it)) }
            if (!gmOk) Text("Requires Android 12+", color = VColors.Muted, fontSize = 11.sp)

            val setOk = Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU
            SectionTitle("Render resolution", Modifier.padding(top = 12.dp))
            Text("Lower resolution = more FPS and less heat. Works on games that support Android's Game Mode interventions.",
                color = VColors.Muted, fontSize = 12.sp)
            Spacer(Modifier.height(6.dp))
            ChipRow(listOf(100 to "100%", 90 to "90%", 80 to "80%", 70 to "70%", 50 to "50%"),
                profile.downscale, adv && setOk) { update(profile.copy(downscale = it)) }

            SectionTitle("FPS cap", Modifier.padding(top = 12.dp))
            ChipRow(listOf(0 to "Off", 30 to "30", 45 to "45", 60 to "60", 90 to "90", 120 to "120"),
                profile.fpsCap, adv && setOk) { update(profile.copy(fpsCap = it)) }
            if (profile.fpsCap in 1..60) Text(
                "⚠ A cap of ${profile.fpsCap} limits smoothness if the game supports 90/120 FPS. Caps are for saving battery and heat.",
                color = VColors.Warn, fontSize = 11.sp, modifier = Modifier.padding(top = 4.dp)
            )
            if (!setOk) Text("Resolution and FPS cap require Android 13+", color = VColors.Muted, fontSize = 11.sp)

            Spacer(Modifier.height(16.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                Button(
                    enabled = adv,
                    onClick = {
                        state.scope.launch {
                            log = withContext(Dispatchers.IO) { Tweaks.applyGraphics(game.pkg, profile) }.joinToString("\n")
                            state.toast("Applied – restart ${game.label} for it to take effect")
                        }
                    },
                    modifier = Modifier.weight(1f),
                    colors = ButtonDefaults.buttonColors(containerColor = VColors.Violet)
                ) { Text("Apply now") }
                OutlinedButton(
                    enabled = adv,
                    onClick = {
                        update(profile.copy(driver = "default", gameMode = "none", downscale = 100, fpsCap = 0))
                        state.scope.launch {
                            log = withContext(Dispatchers.IO) {
                                Tweaks.setDriver(game.pkg, "default") + "\n" +
                                        Shell.run("cmd game reset ${game.pkg}").text.ifBlank { "Game mode reset" }
                            }
                        }
                    },
                    modifier = Modifier.weight(1f)
                ) { Text("Reset") }
            }
            Text("Settings are also applied automatically each time you launch the game from Vortex.",
                color = VColors.Muted, fontSize = 11.sp, modifier = Modifier.padding(top = 8.dp))

            if (log.isNotBlank()) {
                Spacer(Modifier.height(12.dp))
                Text(
                    log, fontFamily = FontFamily.Monospace, fontSize = 11.sp, color = VColors.Cyan,
                    modifier = Modifier.fillMaxWidth().background(VColors.Surface, RoundedCornerShape(12.dp)).padding(12.dp)
                )
            }
        }
        Spacer(Modifier.height(24.dp))
    }
}
