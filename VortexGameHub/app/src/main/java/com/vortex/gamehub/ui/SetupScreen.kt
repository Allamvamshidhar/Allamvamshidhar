package com.vortex.gamehub.ui

import android.content.Intent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.ErrorOutline
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.vortex.gamehub.AppState
import com.vortex.gamehub.BuildConfig
import com.vortex.gamehub.system.Diagnostics
import com.vortex.gamehub.system.GameSession
import com.vortex.gamehub.system.Perms
import com.vortex.gamehub.system.Shell
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

@Composable
fun SetupScreen(state: AppState, modifier: Modifier) {
    val ctx = LocalContext.current
    @Suppress("UNUSED_VARIABLE") val tick = state.permTick // re-read permissions on resume
    fun open(i: Intent?) {
        if (i == null) return
        try { ctx.startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) } catch (_: Exception) {
            state.toast("Couldn't open that settings page on this phone")
        }
    }

    Column(modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = 16.dp)) {
        Text("SETUP", fontSize = 28.sp, fontWeight = FontWeight.Black, letterSpacing = 4.sp,
            modifier = Modifier.padding(top = 20.dp))
        Text("Version ${BuildConfig.VERSION_NAME}", color = VColors.Muted, fontSize = 13.sp)

        // ---------- Shizuku ----------
        SectionTitle("Advanced mode (Shizuku)", Modifier.padding(top = 12.dp))
        VCard(Modifier.fillMaxWidth()) {
            val installed = Perms.shizukuInstalled(ctx)
            val s = state.shizuku
            Row(verticalAlignment = Alignment.CenterVertically) {
                StatusIcon(s == Shell.State.READY)
                Spacer(Modifier.size(10.dp))
                Column(Modifier.weight(1f)) {
                    Text(
                        when {
                            s == Shell.State.READY -> "Connected (${Shell.backend()})"
                            s == Shell.State.NO_PERMISSION -> "Shizuku running – permission needed"
                            installed -> "Shizuku installed but not running"
                            else -> "Shizuku not installed"
                        },
                        fontWeight = FontWeight.SemiBold
                    )
                    Text("Unlocks graphics driver, refresh rate, game mode, FPS counter and full RAM clearing.",
                        color = VColors.Muted, fontSize = 12.sp)
                }
            }
            Spacer(Modifier.height(10.dp))
            when {
                s == Shell.State.READY -> OutlinedButton(onClick = {
                    state.scope.launch {
                        val msg = withContext(Dispatchers.IO) { Perms.grantAllWithShizuku(ctx) }
                        state.refreshPerms(); state.toast(msg)
                    }
                }) { Text("Grant all permissions below automatically") }
                s == Shell.State.NO_PERMISSION -> Button(
                    onClick = { Shell.requestPermission() },
                    colors = ButtonDefaults.buttonColors(containerColor = VColors.Violet)
                ) { Text("Allow Vortex in Shizuku") }
                installed -> Button(
                    onClick = { open(Perms.shizukuOpenIntent(ctx)) },
                    colors = ButtonDefaults.buttonColors(containerColor = VColors.Violet)
                ) { Text("Open Shizuku and start it") }
                else -> Button(
                    onClick = { open(Perms.shizukuStoreIntent()) },
                    colors = ButtonDefaults.buttonColors(containerColor = VColors.Violet)
                ) { Text("Get Shizuku (free)") }
            }
            if (s != Shell.State.READY) {
                Spacer(Modifier.height(10.dp))
                Text(
                    "How to start Shizuku without root (Android 11+):\n" +
                            "1. Settings › About phone › tap Build number 7× to enable Developer options\n" +
                            "2. Developer options › turn on Wireless debugging\n" +
                            "3. Open Shizuku › Start via Wireless debugging › Pairing, and enter the code shown\n" +
                            "4. Tap Start, then come back here and tap 'Allow Vortex'\n" +
                            "Shizuku has to be started again after every reboot.",
                    color = VColors.Muted, fontSize = 12.sp
                )
            }
        }

        // ---------- Basic permissions ----------
        SectionTitle("Permissions", Modifier.padding(top = 12.dp))
        PermRow("Display over other apps", "In-game performance overlay", Perms.overlay(ctx)) { open(Perms.overlayIntent(ctx)) }
        PermRow("Do Not Disturb access", "Silence notifications while playing", Perms.dnd(ctx)) { open(Perms.dndIntent()) }
        PermRow("Modify system settings", "Lock screen brightness while playing", Perms.writeSettings(ctx)) { open(Perms.writeSettingsIntent(ctx)) }
        PermRow("Usage access", "Weekly play time per game", Perms.usage(ctx)) { open(Perms.usageIntent()) }
        PermRow("Notifications", "Shows that a game session is running", Perms.notifications(ctx)) {
            open(Intent(android.provider.Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                .putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, ctx.packageName))
        }

        DiagnosticsCard(state)

        SectionTitle("About", Modifier.padding(top = 12.dp))
        Text(
            "Vortex never changes anything permanently: everything a session changes is restored when you end it " +
                    "(✕ on the overlay or 'End session' on the Boost tab). Graphics driver and game-mode tweaks stay set per game until you reset them.",
            color = VColors.Muted, fontSize = 12.sp
        )
        Spacer(Modifier.height(24.dp))
    }
}

@Composable
private fun DiagnosticsCard(state: AppState) {
    val ctx = LocalContext.current
    var output by remember { mutableStateOf(ctx.getSharedPreferences("diag", 0).getString("last", "").orEmpty()) }
    var running by remember { mutableStateOf(false) }
    val clipboard = LocalClipboardManager.current
    SectionTitle("Diagnostics", Modifier.padding(top = 12.dp))
    VCard(Modifier.fillMaxWidth()) {
        Text(
            "Tap Run, then open your game within 10 seconds and play for a few seconds. Come back here and " +
                    "screenshot or copy the result – it shows what your phone reports for FPS, temperatures and refresh rate.",
            color = VColors.Muted, fontSize = 12.sp
        )
        Spacer(Modifier.height(8.dp))
        Row(horizontalArrangement = androidx.compose.foundation.layout.Arrangement.spacedBy(8.dp)) {
            Button(
                enabled = !running,
                onClick = {
                    running = true
                    output = "Waiting 10 s – switch to your game now…"
                    state.scope.launch {
                        delay(10_000)
                        val pkg = GameSession.activePackage(ctx) ?: state.library.firstOrNull()?.pkg
                        output = withContext(Dispatchers.IO) { Diagnostics.run(ctx, pkg) }
                        ctx.getSharedPreferences("diag", 0).edit().putString("last", output).apply()
                        running = false
                    }
                },
                colors = ButtonDefaults.buttonColors(containerColor = VColors.Violet)
            ) { Text(if (running) "Running…" else "Run (10 s delay)") }
            OutlinedButton(enabled = output.isNotBlank(), onClick = {
                clipboard.setText(AnnotatedString(output)); state.toast("Copied")
            }) { Text("Copy") }
        }
        if (output.isNotBlank()) {
            Spacer(Modifier.height(8.dp))
            Text(output, fontFamily = FontFamily.Monospace, fontSize = 10.sp, color = VColors.Cyan)
        }
    }
}

@Composable
private fun StatusIcon(ok: Boolean) {
    Icon(
        if (ok) Icons.Filled.CheckCircle else Icons.Filled.ErrorOutline, null,
        tint = if (ok) VColors.Good else VColors.Warn
    )
}

@Composable
private fun PermRow(title: String, sub: String, granted: Boolean, onGrant: () -> Unit) {
    VCard(Modifier.fillMaxWidth().padding(bottom = 10.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            StatusIcon(granted)
            Spacer(Modifier.size(10.dp))
            Column(Modifier.weight(1f)) {
                Text(title, fontWeight = FontWeight.SemiBold)
                Text(sub, color = VColors.Muted, fontSize = 12.sp)
            }
            if (!granted) OutlinedButton(onClick = onGrant) { Text("Allow") }
        }
    }
}
