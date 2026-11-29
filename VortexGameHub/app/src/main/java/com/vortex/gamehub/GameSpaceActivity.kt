package com.vortex.gamehub

import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Apps
import androidx.compose.material.icons.filled.Balance
import androidx.compose.material.icons.filled.BatterySaver
import androidx.compose.material.icons.filled.Bolt
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.MonitorHeart
import androidx.compose.material.icons.filled.NetworkCheck
import androidx.compose.material.icons.filled.PowerSettingsNew
import androidx.compose.material.icons.filled.ScreenRotation
import androidx.compose.material.icons.filled.Tune
import androidx.compose.material.icons.filled.Wifi
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.blur
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.graphics.drawable.toBitmap
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.lifecycle.repeatOnLifecycle
import com.vortex.gamehub.data.GameMode
import com.vortex.gamehub.data.GameRepository
import com.vortex.gamehub.data.formatDuration
import com.vortex.gamehub.system.DeviceStats
import com.vortex.gamehub.system.GameSession
import com.vortex.gamehub.system.Monitor
import com.vortex.gamehub.system.Net
import com.vortex.gamehub.system.NetProbe
import com.vortex.gamehub.system.PingResult
import com.vortex.gamehub.system.Snapshot
import com.vortex.gamehub.system.StopAll
import com.vortex.gamehub.ui.Sparkline
import com.vortex.gamehub.ui.VColors
import com.vortex.gamehub.ui.VortexTheme
import com.vortex.gamehub.ui.readiness
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/** Full-screen landscape launcher for one game: pick a mode, check the phone, launch. */
class GameSpaceActivity : ComponentActivity() {

    companion object {
        private const val EXTRA_PKG = "pkg"
        fun open(ctx: Context, pkg: String) {
            ctx.startActivity(Intent(ctx, GameSpaceActivity::class.java).putExtra(EXTRA_PKG, pkg))
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        WindowCompat.getInsetsController(window, window.decorView).apply {
            hide(WindowInsetsCompat.Type.systemBars())
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }
        val pkg = intent.getStringExtra(EXTRA_PKG) ?: run { finish(); return }
        setContent { VortexTheme { GameSpaceScreen(pkg) { finish() } } }
    }
}

private fun accentOf(m: GameMode) = when (m) {
    GameMode.BALANCED -> VColors.Violet
    GameMode.PERFORMANCE -> Color(0xFFFF5A36)
    GameMode.BATTERY -> VColors.Good
    GameMode.CUSTOM -> VColors.Cyan
}

private fun iconOf(m: GameMode): ImageVector = when (m) {
    GameMode.BALANCED -> Icons.Filled.Balance
    GameMode.PERFORMANCE -> Icons.Filled.Bolt
    GameMode.BATTERY -> Icons.Filled.BatterySaver
    GameMode.CUSTOM -> Icons.Filled.Tune
}

@Composable
private fun GameSpaceScreen(pkg: String, close: () -> Unit) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
    val repo = remember { GameRepository(ctx.applicationContext) }
    val pm = ctx.packageManager
    val info = remember(pkg) { runCatching { pm.getApplicationInfo(pkg, 0) }.getOrNull() }
    val label = remember(pkg) { info?.loadLabel(pm)?.toString() ?: pkg }
    val icon = remember(pkg) { runCatching { info?.loadIcon(pm)?.toBitmap(256, 256)?.asImageBitmap() }.getOrNull() }
    val version = remember(pkg) { runCatching { pm.getPackageInfo(pkg, 0).versionName }.getOrNull() ?: "" }
    var playTime by remember { mutableStateOf("") }

    var mode by remember { mutableStateOf(repo.mode(pkg)) }
    val accent by animateColorAsState(accentOf(mode), label = "accent")
    var snap by remember { mutableStateOf(Snapshot()) }
    val pings = remember { mutableStateListOf<Int>() }
    var net by remember { mutableStateOf("…" to -1) }
    var controlCenter by remember { mutableStateOf(false) }
    var busy by remember { mutableStateOf(false) }

    val lifecycle = LocalLifecycleOwner.current.lifecycle
    LaunchedEffect(Unit) {
        playTime = withContext(Dispatchers.IO) { formatDuration(repo.weeklyPlayTime()[pkg] ?: 0) }
        val stats = DeviceStats(ctx.applicationContext)
        lifecycle.repeatOnLifecycle(Lifecycle.State.RESUMED) {
            while (true) {
                withContext(Dispatchers.IO) {
                    val ms = NetProbe.ping(Net.pingTarget(ctx))
                    net = NetProbe.network(ctx)
                    snap = stats.snapshot(withFps = false, full = true)
                    ms
                }.let { pings.add(it); if (pings.size > 40) pings.removeAt(0) }
                delay(1500)
            }
        }
    }

    val okPings = pings.filter { it >= 0 }
    val ping = PingResult(okPings.lastOrNull() ?: -1, if (okPings.size > 2) (okPings.takeLast(6).max() - okPings.takeLast(6).min()) else 0)
    val (score, _) = readiness(snap, ping)

    Box(Modifier.fillMaxSize().background(VColors.Bg)) {
        // Background: blurred game art + accent glow
        if (icon != null) {
            Image(
                icon, null, contentScale = ContentScale.Crop,
                modifier = Modifier.fillMaxSize()
                    .then(if (Build.VERSION.SDK_INT >= 31) Modifier.blur(48.dp) else Modifier)
                    .alpha(if (Build.VERSION.SDK_INT >= 31) 0.45f else 0.12f)
            )
        }
        Box(
            Modifier.fillMaxSize().background(
                Brush.horizontalGradient(listOf(VColors.Bg.copy(alpha = 0.55f), VColors.Bg.copy(alpha = 0.92f)))
            )
        )
        Box(
            Modifier.fillMaxSize().background(
                Brush.radialGradient(listOf(accent.copy(alpha = 0.22f), Color.Transparent), center = Offset(220f, 900f), radius = 900f)
            )
        )

        Row(Modifier.fillMaxSize().padding(horizontal = 28.dp, vertical = 18.dp), horizontalArrangement = Arrangement.spacedBy(24.dp)) {
            // ---------------- left: game + modes + launch ----------------
            Column(Modifier.weight(1.15f).fillMaxHeight().verticalScroll(rememberScrollState())) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text("VORTEX", fontWeight = FontWeight.Black, fontSize = 22.sp, letterSpacing = 4.sp, color = accent)
                    Text("  GAME SPACE", fontWeight = FontWeight.Bold, fontSize = 13.sp, letterSpacing = 3.sp, color = VColors.Muted)
                }
                Spacer(Modifier.height(14.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    if (icon != null) Image(icon, null, Modifier.size(76.dp).clip(RoundedCornerShape(20.dp)).border(2.dp, accent, RoundedCornerShape(20.dp)))
                    Spacer(Modifier.width(14.dp))
                    Column {
                        Text(label, fontSize = 24.sp, fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Text(
                            listOfNotNull(playTime.ifBlank { null }?.let { "$it this week" }, version.ifBlank { null }?.let { "v$it" }).joinToString(" · "),
                            color = VColors.Muted, fontSize = 12.sp
                        )
                    }
                }
                Spacer(Modifier.height(16.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    GameMode.entries.forEach { m ->
                        val sel = m == mode
                        val c = accentOf(m)
                        Row(
                            Modifier
                                .clip(RoundedCornerShape(12.dp))
                                .background(if (sel) c.copy(alpha = 0.22f) else VColors.Surface.copy(alpha = 0.8f))
                                .border(1.5.dp, if (sel) c else VColors.SurfaceHi, RoundedCornerShape(12.dp))
                                .clickable { mode = m; repo.setMode(pkg, m) }
                                .padding(horizontal = 12.dp, vertical = 9.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Icon(iconOf(m), null, tint = if (sel) c else VColors.Muted, modifier = Modifier.size(18.dp))
                            if (sel) {
                                Spacer(Modifier.width(6.dp))
                                Text(m.title, color = c, fontWeight = FontWeight.Bold, fontSize = 13.sp)
                            }
                        }
                    }
                }
                Text(mode.subtitle, color = VColors.Muted, fontSize = 12.sp, modifier = Modifier.padding(top = 6.dp))
                Spacer(Modifier.height(16.dp))

                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    Box(
                        Modifier
                            .clip(RoundedCornerShape(14.dp))
                            .background(Brush.horizontalGradient(listOf(accent, accent.copy(alpha = 0.7f))))
                            .clickable(enabled = !busy) {
                                busy = true
                                scope.launch {
                                    withContext(Dispatchers.IO) { GameSession.start(ctx, pkg, repo.profile(pkg)) }
                                    close()
                                }
                            }
                            .padding(horizontal = 34.dp, vertical = 16.dp)
                    ) {
                        Text(if (busy) "BOOSTING…" else "LAUNCH", color = VColors.Bg, fontWeight = FontWeight.Black, fontSize = 20.sp, letterSpacing = 3.sp)
                    }
                    SmallAction("Direct", Icons.Filled.PowerSettingsNew) { GameSession.launchDirect(ctx, pkg); close() }
                    SmallAction("Control", Icons.Filled.Apps) { controlCenter = true }
                    SmallAction("Exit", Icons.Filled.Close) { close() }
                }
                Spacer(Modifier.height(16.dp))
                ReadyBar(score, accent)
            }

            // ---------------- right: live tiles ----------------
            Column(Modifier.weight(1f).fillMaxHeight(), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Row(Modifier.weight(1f), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Tile("PING", Modifier.weight(1f)) {
                        Text(if (ping.ms >= 0) "${ping.ms} ms" else "--", fontSize = 24.sp, fontWeight = FontWeight.Bold, color = pingColorOf(ping.ms))
                        Sparkline(pings.toList(), 150, accent, Modifier.fillMaxWidth().height(34.dp))
                    }
                    Tile("TEMPERATURE", Modifier.weight(1f)) {
                        val t = snap.cpuTempC.takeIf { !it.isNaN() } ?: snap.batteryTempC
                        Text(if (t.isNaN()) "--" else "%.1f°C".format(t), fontSize = 24.sp, fontWeight = FontWeight.Bold)
                        HeatBar(t)
                    }
                }
                Row(Modifier.weight(1f), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Tile("CPU SPEED", Modifier.weight(1f)) {
                        Gauge(
                            if (snap.cpuPct >= 0) snap.cpuPct / 100f else 0f, accent,
                            if (snap.cpuCurGhz.isNaN()) "--" else "%.2f".format(snap.cpuCurGhz), "GHz"
                        )
                    }
                    Tile("NETWORK", Modifier.weight(1f)) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(if (net.first == "Wi-Fi") Icons.Filled.Wifi else Icons.Filled.NetworkCheck, null, tint = accent)
                            Spacer(Modifier.width(8.dp))
                            Text(net.first, fontSize = 22.sp, fontWeight = FontWeight.Bold)
                        }
                        SignalBars(net.second, accent)
                        Text("Tuner ${if (Monitor.tuner(ctx)) "on" else "off"} · ${Net.pingTarget(ctx)}", color = VColors.Muted, fontSize = 11.sp)
                    }
                }
            }
        }

        if (controlCenter) ControlCenter(pkg, accent, repo) { controlCenter = false }
    }
}

@Composable
private fun SmallAction(text: String, icon: ImageVector, onClick: () -> Unit) {
    Column(
        Modifier
            .clip(RoundedCornerShape(14.dp))
            .background(VColors.Surface.copy(alpha = 0.85f))
            .border(1.dp, VColors.SurfaceHi, RoundedCornerShape(14.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 14.dp, vertical = 8.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Icon(icon, null, tint = VColors.Text, modifier = Modifier.size(20.dp))
        Text(text, fontSize = 10.sp, color = VColors.Muted)
    }
}

@Composable
private fun ReadyBar(score: Int, accent: Color) {
    val anim by animateFloatAsState(score / 100f, label = "ready")
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text("$score%", fontSize = 26.sp, fontWeight = FontWeight.Black, color = accent)
        Text("  GAME READY", fontSize = 12.sp, letterSpacing = 2.sp, color = VColors.Muted)
    }
    Row(Modifier.padding(top = 6.dp), horizontalArrangement = Arrangement.spacedBy(4.dp)) {
        repeat(10) { i ->
            Box(
                Modifier.width(22.dp).height(6.dp).clip(RoundedCornerShape(3.dp))
                    .background(if (i < (anim * 10).toInt()) accent else VColors.SurfaceHi)
            )
        }
    }
}

@Composable
private fun Tile(title: String, modifier: Modifier, content: @Composable () -> Unit) {
    Column(
        modifier.fillMaxHeight()
            .clip(RoundedCornerShape(18.dp))
            .background(VColors.Surface.copy(alpha = 0.82f))
            .border(1.dp, VColors.SurfaceHi, RoundedCornerShape(18.dp))
            .padding(14.dp),
        verticalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        Text(title, fontSize = 11.sp, letterSpacing = 2.sp, color = VColors.Muted, fontWeight = FontWeight.SemiBold)
        content()
    }
}

private fun pingColorOf(ms: Int) = when { ms < 0 -> VColors.Muted; ms < 60 -> VColors.Good; ms < 100 -> VColors.Warn; else -> VColors.Bad }

@Composable
private fun HeatBar(t: Float) {
    val pos = if (t.isNaN()) 0f else ((t - 25f) / 30f).coerceIn(0f, 1f)
    Box(Modifier.fillMaxWidth().height(14.dp)) {
        Box(
            Modifier.fillMaxWidth().height(6.dp).align(Alignment.Center).clip(RoundedCornerShape(3.dp))
                .background(Brush.horizontalGradient(listOf(VColors.Good, VColors.Warn, VColors.Bad)))
        )
        Canvas(Modifier.fillMaxSize()) {
            val x = size.width * pos
            drawLine(Color.White, Offset(x, 0f), Offset(x, size.height), strokeWidth = 3.dp.toPx(), cap = StrokeCap.Round)
        }
    }
}

@Composable
private fun Gauge(fraction: Float, accent: Color, value: String, unit: String) {
    val anim by animateFloatAsState(fraction, label = "gauge")
    Box(Modifier.fillMaxWidth().height(86.dp), contentAlignment = Alignment.Center) {
        Canvas(Modifier.size(86.dp)) {
            val stroke = 9.dp.toPx()
            val arc = Size(size.width - stroke, size.height - stroke)
            val tl = Offset(stroke / 2, stroke / 2)
            drawArc(VColors.SurfaceHi, 135f, 270f, false, tl, arc, style = Stroke(stroke, cap = StrokeCap.Round))
            drawArc(accent, 135f, 270f * anim, false, tl, arc, style = Stroke(stroke, cap = StrokeCap.Round))
        }
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Text(value, fontSize = 18.sp, fontWeight = FontWeight.Bold)
            Text(unit, fontSize = 10.sp, color = VColors.Muted)
        }
    }
}

@Composable
private fun SignalBars(level: Int, accent: Color) {
    Row(verticalAlignment = Alignment.Bottom, horizontalArrangement = Arrangement.spacedBy(3.dp), modifier = Modifier.height(18.dp)) {
        repeat(4) { i ->
            Box(
                Modifier.width(6.dp).height((6 + i * 4).dp).clip(RoundedCornerShape(2.dp))
                    .background(if (level > i) accent else VColors.SurfaceHi)
            )
        }
    }
}

@Composable
private fun ControlCenter(pkg: String, accent: Color, repo: GameRepository, dismiss: () -> Unit) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
    var tuner by remember { mutableStateOf(Monitor.tuner(ctx)) }
    var monitor by remember { mutableStateOf(repo.profile(pkg).overlay) }
    var note by remember { mutableStateOf("") }

    Box(Modifier.fillMaxSize().background(Color.Black.copy(alpha = 0.55f)).clickable(onClick = dismiss)) {
        Column(
            Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth()
                .clip(RoundedCornerShape(topStart = 24.dp, topEnd = 24.dp))
                .background(VColors.Surface)
                .clickable(indication = null, interactionSource = remember { MutableInteractionSource() }) {}
                .padding(20.dp)
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.width(4.dp).height(20.dp).background(accent))
                Text("  Control Center", fontSize = 20.sp, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
                Row(
                    Modifier.clip(RoundedCornerShape(10.dp)).background(VColors.Bad.copy(alpha = 0.25f))
                        .clickable {
                            scope.launch {
                                val lib = listOf(pkg)
                                note = withContext(Dispatchers.IO) { StopAll.run(ctx, lib) }.joinToString(" · ")
                            }
                        }.padding(horizontal = 14.dp, vertical = 8.dp)
                ) { Text("Stop all features", color = VColors.Bad, fontWeight = FontWeight.Bold) }
                Spacer(Modifier.width(10.dp))
                Icon(Icons.Filled.Close, "Close", Modifier.clickable(onClick = dismiss), tint = VColors.Muted)
            }
            Spacer(Modifier.height(14.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                CcTile("NETWORK", "Latency Tuner", Icons.Filled.NetworkCheck, tuner, accent) {
                    tuner = !tuner; Monitor.setTuner(ctx, tuner)
                }
                CcTile("VISUAL", "Session Monitor", Icons.Filled.MonitorHeart, monitor, accent) {
                    monitor = !monitor; repo.saveProfile(pkg, repo.profile(pkg).copy(overlay = monitor))
                }
                CcTile("CONFIG", "Display & Touch", Icons.Filled.ScreenRotation, null, accent) {
                    ctx.startActivity(Intent(ctx, MainActivity::class.java).putExtra("tab", "Labs").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
                }
                CcTile("CONFIG", "Graphics", Icons.Filled.Tune, null, accent) {
                    ctx.startActivity(Intent(ctx, MainActivity::class.java).putExtra("tab", "Tuning").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
                }
            }
            if (note.isNotBlank()) Text(note, color = VColors.Muted, fontSize = 11.sp, fontFamily = FontFamily.Monospace, modifier = Modifier.padding(top = 10.dp))
        }
    }
}

@Composable
private fun RowScope.CcTile(kind: String, title: String, icon: ImageVector, on: Boolean?, accent: Color, onClick: () -> Unit) {
    Row(
        Modifier.weight(1f).widthIn(min = 120.dp)
            .clip(RoundedCornerShape(16.dp))
            .background(VColors.SurfaceHi)
            .clickable(onClick = onClick)
            .padding(12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(
            Modifier.size(40.dp).clip(CircleShape).background(if (on == true) accent else VColors.Surface),
            contentAlignment = Alignment.Center
        ) { Icon(icon, null, tint = if (on == true) VColors.Bg else VColors.Text) }
        Spacer(Modifier.width(10.dp))
        Column(Modifier.weight(1f)) {
            Text(kind, fontSize = 9.sp, letterSpacing = 2.sp, color = VColors.Muted)
            Text(title, fontSize = 13.sp, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        if (on != null) Text(if (on) "ON" else "OFF", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = if (on) accent else VColors.Muted)
    }
}
