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
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File
import java.time.format.DateTimeFormatter

@Composable
fun App(screen: MutableState<Screen>) {
    when (val s = screen.value) {
        Screen.Home -> HomeScreen(onOpenCaptures = { screen.value = Screen.Captures })
        Screen.Captures -> {
            BackHandler { screen.value = Screen.Home }
            CapturesScreen(onBack = { screen.value = Screen.Home }, onOpen = { screen.value = Screen.Viewer(it) })
        }
        is Screen.Viewer -> {
            BackHandler { screen.value = Screen.Captures }
            ViewerScreen(s.file, onBack = { screen.value = Screen.Captures })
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
    LifecycleResumeEffect(Unit) {
        hasOverlay = Settings.canDrawOverlays(context)
        hasNotif = notificationsAllowed(context)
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
                "Phase 1 · v${BuildConfig.VERSION_NAME} · works offline (no internet permission)",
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

            Card(colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerHigh)) {
                Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(if (bubbleOn) "Bubble is on" else "Bubble is off", fontWeight = FontWeight.Bold)
                    Text(
                        "Tap the bubble = capture the screen. Long-press = menu. Drag to move; it snaps to the side.",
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

// ------------------------------------------------------------------------------------ Captures

private val LABEL_TIME: DateTimeFormatter = DateTimeFormatter.ofPattern("d MMM HH:mm:ss")

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun CapturesScreen(onBack: () -> Unit, onOpen: (File) -> Unit) {
    val context = LocalContext.current
    val version by CaptureStore.version.collectAsState()
    val files = remember(version) { CaptureStore.list(context) }
    Scaffold(topBar = {
        TopAppBar(
            title = { Text("Captures (${files.size})") },
            navigationIcon = { IconButton(onClick = onBack) { Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back") } },
        )
    }) { pad ->
        if (files.isEmpty()) {
            Box(Modifier.padding(pad).fillMaxSize().padding(24.dp), contentAlignment = Alignment.Center) {
                Text("No captures yet. Start the bubble, open the game and tap the bubble.")
            }
        } else {
            LazyVerticalGrid(
                columns = GridCells.Adaptive(220.dp),
                modifier = Modifier.padding(pad).fillMaxSize(),
                contentPadding = androidx.compose.foundation.layout.PaddingValues(12.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                items(files, key = { it.name }) { f -> CaptureTile(f) { onOpen(f) } }
            }
        }
    }
}

@Composable
private fun CaptureTile(file: File, onClick: () -> Unit) {
    val meta = remember(file) { CaptureName.parse(file.name) }
    val thumb by produceState<Bitmap?>(null, file) { value = withContext(Dispatchers.IO) { decodeSampled(file, 480) } }
    Card(Modifier.clickable(onClick = onClick)) {
        Box(Modifier.fillMaxWidth().aspectRatio(2.17f).background(Color.Black), contentAlignment = Alignment.Center) {
            thumb?.let { Image(it.asImageBitmap(), null, contentScale = ContentScale.Fit, modifier = Modifier.fillMaxSize()) }
        }
        Row(Modifier.padding(horizontal = 10.dp, vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(meta?.time?.format(LABEL_TIME) ?: file.name, style = MaterialTheme.typography.bodySmall, modifier = Modifier.weight(1f))
            Text(
                when {
                    meta?.dark == true -> "black!"
                    meta?.source == CaptureSource.SHARE -> "shared"
                    else -> "bubble"
                },
                style = MaterialTheme.typography.labelSmall,
                color = if (meta?.dark == true) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.onSurfaceVariant,
            )
        }
    }
}

private fun decodeSampled(file: File, targetWidth: Int): Bitmap? {
    val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
    BitmapFactory.decodeFile(file.path, bounds)
    var sample = 1
    while (bounds.outWidth / (sample * 2) >= targetWidth) sample *= 2
    return BitmapFactory.decodeFile(file.path, BitmapFactory.Options().apply { inSampleSize = sample })
}

// ------------------------------------------------------------------------------------ Viewer

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun ViewerScreen(file: File, onBack: () -> Unit) {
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
                TextButton(onClick = { shareFile(context, file) }) { Text("Share") }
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

private fun shareFile(context: Context, file: File) {
    val uri = FileProvider.getUriForFile(context, "${context.packageName}.files", file)
    val send = Intent(Intent.ACTION_SEND)
        .setType(if (file.extension == "png") "image/png" else "image/*")
        .putExtra(Intent.EXTRA_STREAM, uri)
        .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
    context.startActivity(Intent.createChooser(send, "Share capture"))
}
