package com.ccadvisor.app.ui

import android.Manifest
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.os.Build
import android.provider.Settings
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.rememberTransformableState
import androidx.compose.foundation.gestures.transformable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.MutableState
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import androidx.core.net.toUri
import androidx.lifecycle.compose.LifecycleResumeEffect
import com.ccadvisor.app.BuildConfig
import com.ccadvisor.app.capture.CaptureStore
import com.ccadvisor.app.core.CaptureName
import com.ccadvisor.app.core.CaptureSource
import com.ccadvisor.app.overlay.OverlayService
import com.ccadvisor.app.overlay.OverlayState
import com.ccadvisor.app.overlay.ScrollService
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File
import java.time.format.DateTimeFormatter

@Composable
fun App(screen: MutableState<Screen>) {
    when (val s = screen.value) {
        Screen.Home -> HomeScreen(onOpenCaptures = { screen.value = Screen.Captures() })
        is Screen.Captures -> {
            BackHandler { screen.value = Screen.Home }
            CapturesScreen(s.select, onBack = { screen.value = Screen.Home }, onOpen = { screen.value = Screen.Viewer(it) })
        }
        is Screen.Viewer -> {
            BackHandler { screen.value = Screen.Captures() }
            ViewerScreen(s.file, onBack = { screen.value = Screen.Captures() })
        }
    }
}

// ------------------------------------------------------------------------------------ Home

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun HomeScreen(onOpenCaptures: () -> Unit) {
    val context = LocalContext.current
    var hasOverlay by remember { mutableStateOf(Settings.canDrawOverlays(context)) }
    var hasNotif by remember { mutableStateOf(notificationsAllowed(context)) }
    var hasScroller by remember { mutableStateOf(ScrollService.isEnabled(context)) }
    LifecycleResumeEffect(Unit) {
        hasOverlay = Settings.canDrawOverlays(context)
        hasNotif = notificationsAllowed(context)
        hasScroller = ScrollService.isEnabled(context)
        onPauseOrDispose { }
    }
    val bubbleOn by OverlayState.bubbleRunning.collectAsState()
    val sessionOn by OverlayState.captureSessionActive.collectAsState()
    val version by CaptureStore.version.collectAsState()
    val captureCount = remember(version) { CaptureStore.list(context).size }

    val notifLauncher = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { hasNotif = it }

    Scaffold(topBar = { TopAppBar(title = { Text("CC Contract Advisor") }) }) { pad ->
        Column(
            Modifier
                .padding(pad)
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 16.dp, vertical = 8.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            Text(
                "v${BuildConfig.VERSION_NAME} · works offline (no internet permission)",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )

            StepCard(
                number = 1,
                title = "Notifications",
                done = hasNotif,
                body = "Android shows a small notification while the bubble is on. It has a Stop button.",
            ) {
                if (Build.VERSION.SDK_INT >= 33) {
                    Button(onClick = { notifLauncher.launch(Manifest.permission.POST_NOTIFICATIONS) }) { Text("Allow notifications") }
                }
            }

            StepCard(
                number = 2,
                title = "Display over other apps",
                done = hasOverlay,
                body = "Lets the bubble float on top of Cricket Captain. On the next screen, find CC Advisor and switch it on, then come back.",
            ) {
                Button(onClick = {
                    context.startActivity(
                        Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, "package:${context.packageName}".toUri()),
                    )
                }) { Text("Open setting") }
            }

            StepCard(
                number = 3,
                title = "Screen capture",
                done = sessionOn,
                body = "The first time you tap the bubble, Android asks to share your screen. " +
                    "Pick \"A single app\" → Cricket Captain 2026 (recommended), or \"Entire screen\". " +
                    "Android asks again each time a new capture session starts. The bubble's ring turns green while a session is active.",
            ) {}

            StepCard(
                number = 4,
                title = "Auto-scroll (recommended)",
                done = hasScroller,
                body = "Lets the scan scroll the player list for you. It only swipes inside the table; it never taps and can't read the screen. " +
                    "Android blocks this for apps installed outside the Play Store until you allow it:\n" +
                    "a) Tap Accessibility settings → Installed apps → CC Advisor scroller. Android says \"Restricted setting\". Tap OK.\n" +
                    "b) Tap App info → ⋮ (top right) → Allow restricted settings → confirm.\n" +
                    "c) Back in Accessibility settings → CC Advisor scroller → switch On → Allow.\n" +
                    "Without it, the scan still works: you scroll by hand and it saves each new view.",
            ) {
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Button(onClick = { context.startActivity(Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS)) }) { Text("Accessibility settings") }
                    OutlinedButton(onClick = {
                        context.startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, "package:${context.packageName}".toUri()))
                    }) { Text("App info") }
                }
            }

            Card(colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerHigh)) {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(if (bubbleOn) "Bubble is on" else "Bubble is off", fontWeight = FontWeight.Bold)
                    Text(
                        "Open a contracts list in the game, then tap the bubble once: it scans the list. " +
                            "Switch tab or filter and it scans that too. Tap the bubble again to finish: the scan opens in the Claude app with the question ready; tap Send. " +
                            "Copy Claude's reply, come back to the game, long-press the bubble → Claude's advice. " +
                            "Long-press = menu. Ring: orange scanning · yellow list done · red paused (close the pop-up).",
                        style = MaterialTheme.typography.bodyMedium,
                    )
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        if (bubbleOn) {
                            OutlinedButton(onClick = { OverlayService.stop(context) }) { Text("Stop bubble") }
                        } else {
                            Button(enabled = hasOverlay, onClick = { OverlayService.start(context) }) { Text("Start bubble") }
                        }
                        FilledTonalButton(onClick = onOpenCaptures) { Text("View captures ($captureCount)") }
                    }
                    if (!hasOverlay) {
                        Text("Finish step 2 first.", color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodySmall)
                    }
                }
            }

            StepCard(
                number = null,
                title = "Fallback: share a screenshot",
                done = false,
                body = "If capture fails or comes back black, take a normal screenshot, tap Share, and pick CC Advisor. " +
                    "It goes into the same list.",
            ) {}

            Text(
                "Screenshots stay on this phone and are deleted after 7 days.",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
            Spacer(Modifier.height(16.dp))
        }
    }
}

private fun notificationsAllowed(context: Context): Boolean =
    Build.VERSION.SDK_INT < 33 ||
        ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED

@Composable
private fun StepCard(number: Int?, title: String, done: Boolean, body: String, actions: @Composable () -> Unit) {
    Card(colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainer)) {
        Row(Modifier.padding(16.dp), verticalAlignment = Alignment.Top) {
            Box(
                Modifier
                    .size(28.dp)
                    .clip(CircleShape)
                    .background(if (done) MaterialTheme.colorScheme.secondary else MaterialTheme.colorScheme.primaryContainer),
                contentAlignment = Alignment.Center,
            ) {
                Text(
                    if (done) "✓" else number?.toString() ?: "i",
                    color = if (done) Color.Black else MaterialTheme.colorScheme.onPrimaryContainer,
                    fontWeight = FontWeight.Bold,
                )
            }
            Column(Modifier.padding(start = 12.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Text(title, fontWeight = FontWeight.Bold)
                Text(body, style = MaterialTheme.typography.bodyMedium)
                if (!done) actions()
            }
        }
    }
}

// ------------------------------------------------------------------------------------ Viewer

@OptIn(ExperimentalMaterial3Api::class)
@Composable
internal fun ViewerScreen(file: File, onBack: () -> Unit) {
    val context = LocalContext.current
    val bmp by produceState<Bitmap?>(null, file) { value = withContext(Dispatchers.IO) { BitmapFactory.decodeFile(file.path) } }
    var scale by remember { mutableFloatStateOf(1f) }
    var offsetX by remember { mutableFloatStateOf(0f) }
    var offsetY by remember { mutableFloatStateOf(0f) }
    var confirmDelete by remember { mutableIntStateOf(0) }
    val state = rememberTransformableState { zoom, pan, _ ->
        scale = (scale * zoom).coerceIn(1f, 6f)
        offsetX += pan.x
        offsetY += pan.y
    }
    Scaffold(topBar = {
        TopAppBar(
            title = {
                Text(
                    bmp?.let { "${it.width}×${it.height} · ${file.length() / 1024} KB" } ?: "Loading…",
                    style = MaterialTheme.typography.titleSmall,
                )
            },
            navigationIcon = { IconButton(onClick = onBack) { Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back") } },
            actions = {
                TextButton(onClick = { ShareUtil.shareImages(context, listOf(file)) }) { Text("Share") }
                TextButton(onClick = {
                    if (confirmDelete == 1) {
                        CaptureStore.delete(file); onBack()
                    } else confirmDelete = 1
                }) { Text(if (confirmDelete == 1) "Tap again to delete" else "Delete", color = MaterialTheme.colorScheme.error) }
            },
        )
    }) { pad ->
        Box(
            Modifier
                .padding(pad)
                .fillMaxSize()
                .background(Color.Black)
                .transformable(state),
            contentAlignment = Alignment.Center,
        ) {
            bmp?.let {
                Image(
                    it.asImageBitmap(), "Captured screen",
                    contentScale = ContentScale.Fit,
                    modifier = Modifier
                        .widthIn(max = 4000.dp)
                        .fillMaxSize()
                        .graphicsLayer(scaleX = scale, scaleY = scale, translationX = offsetX, translationY = offsetY)
                        .clip(RoundedCornerShape(0.dp)),
                )
            }
        }
    }
}
