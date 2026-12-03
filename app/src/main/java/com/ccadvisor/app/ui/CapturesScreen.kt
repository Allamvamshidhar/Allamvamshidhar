package com.ccadvisor.app.ui

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.widget.Toast
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Close
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.ccadvisor.app.capture.CaptureStore
import com.ccadvisor.app.core.CaptureName
import com.ccadvisor.app.core.CaptureSource
import com.ccadvisor.app.core.ShareNaming
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.File
import java.time.format.DateTimeFormatter

private val LABEL_TIME: DateTimeFormatter = DateTimeFormatter.ofPattern("d MMM HH:mm:ss")

/**
 * Captures gallery. Tap opens a capture; "Select" (or a long-press on a tile) enters select mode,
 * where captures can be shared together, shared as one ZIP, or deleted.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
internal fun CapturesScreen(initialSelect: List<String>, onBack: () -> Unit, onOpen: (File) -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val version by CaptureStore.version.collectAsState()
    val files = remember(version) { CaptureStore.list(context) }

    var selecting by remember(initialSelect) { mutableStateOf(initialSelect.isNotEmpty()) }
    var selectedNames by remember(initialSelect) { mutableStateOf(initialSelect.toSet()) }
    // Drop names of files that no longer exist (deleted or expired).
    val selected = remember(files, selectedNames) { files.filter { it.name in selectedNames } }
    val selectedBytes = remember(selected) { selected.sumOf { it.length() } }
    var confirmDelete by remember { mutableStateOf(false) }
    var busy by remember { mutableStateOf<String?>(null) }

    fun exitSelect() {
        selecting = false
        selectedNames = emptySet()
    }

    fun toggle(f: File) {
        selectedNames = if (f.name in selectedNames) selectedNames - f.name else selectedNames + f.name
    }

    BackHandler(enabled = selecting) { exitSelect() }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(if (selecting) "Select captures" else "Captures (${files.size})") },
                navigationIcon = {
                    if (selecting) {
                        IconButton(onClick = ::exitSelect) { Icon(Icons.Filled.Close, "Exit select mode") }
                    } else {
                        IconButton(onClick = onBack) { Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back") }
                    }
                },
                actions = {
                    if (selecting) {
                        TextButton(onClick = { selectedNames = files.map { it.name }.toSet() }) { Text("Select all") }
                        TextButton(onClick = { selectedNames = emptySet() }) { Text("Clear") }
                    } else if (files.isNotEmpty()) {
                        TextButton(onClick = { selecting = true }) { Text("Select") }
                    }
                },
            )
        },
        bottomBar = {
            if (selecting) {
                SelectionBar(
                    summary = ShareNaming.summary(selected.size, selectedBytes),
                    enabled = selected.isNotEmpty() && busy == null,
                    busy = busy,
                    onShare = { ShareUtil.shareImages(context, selected) },
                    onShareZip = {
                        val toZip = selected
                        scope.launch {
                            busy = "Preparing ZIP of ${toZip.size} screenshots…"
                            val zip = runCatching { withContext(Dispatchers.IO) { ShareUtil.buildZip(context, toZip) } }
                            busy = null
                            zip.onSuccess { ShareUtil.shareZip(context, it) }
                                .onFailure { Toast.makeText(context, "Couldn't build ZIP: ${it.message}", Toast.LENGTH_LONG).show() }
                        }
                    },
                    onDelete = { confirmDelete = true },
                )
            }
        },
    ) { pad ->
        if (files.isEmpty()) {
            Box(Modifier.padding(pad).fillMaxSize().padding(24.dp), contentAlignment = Alignment.Center) {
                Text("No captures yet. Start the bubble, open the game and tap the bubble.")
            }
        } else {
            LazyVerticalGrid(
                columns = GridCells.Adaptive(220.dp),
                modifier = Modifier.padding(pad).fillMaxSize(),
                contentPadding = PaddingValues(12.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                items(files, key = { it.name }) { f ->
                    CaptureTile(
                        file = f,
                        selecting = selecting,
                        selected = f.name in selectedNames,
                        onClick = { if (selecting) toggle(f) else onOpen(f) },
                        onLongClick = {
                            if (!selecting) selecting = true
                            toggle(f)
                        },
                    )
                }
            }
        }
    }

    if (confirmDelete) {
        val toDelete = selected
        AlertDialog(
            onDismissRequest = { confirmDelete = false },
            title = { Text("Delete ${ShareNaming.summary(toDelete.size, selectedBytes).substringBefore(" ·")}?") },
            text = { Text("This frees ${ShareNaming.humanSize(selectedBytes)} and can't be undone.") },
            confirmButton = {
                TextButton(onClick = {
                    confirmDelete = false
                    scope.launch {
                        val n = withContext(Dispatchers.IO) { CaptureStore.deleteAll(toDelete) }
                        Toast.makeText(context, "Deleted $n screenshot(s)", Toast.LENGTH_SHORT).show()
                        exitSelect()
                    }
                }) { Text("Delete", color = MaterialTheme.colorScheme.error) }
            },
            dismissButton = { TextButton(onClick = { confirmDelete = false }) { Text("Cancel") } },
        )
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun SelectionBar(
    summary: String,
    enabled: Boolean,
    busy: String?,
    onShare: () -> Unit,
    onShareZip: () -> Unit,
    onDelete: () -> Unit,
) {
    Surface(color = MaterialTheme.colorScheme.surfaceContainerHigh, tonalElevation = 3.dp) {
        Column(
            Modifier
                .fillMaxWidth()
                .navigationBarsPadding()
                .padding(horizontal = 16.dp, vertical = 10.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            Text(busy ?: summary, fontWeight = FontWeight.Bold)
            if (busy != null) LinearProgressIndicator(Modifier.fillMaxWidth())
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Button(onClick = onShare, enabled = enabled) { Text("Share") }
                FilledTonalButton(onClick = onShareZip, enabled = enabled) { Text("Share as ZIP") }
                OutlinedButton(
                    onClick = onDelete,
                    enabled = enabled,
                    colors = ButtonDefaults.outlinedButtonColors(contentColor = MaterialTheme.colorScheme.error),
                ) { Text("Delete selected") }
            }
        }
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
private fun CaptureTile(file: File, selecting: Boolean, selected: Boolean, onClick: () -> Unit, onLongClick: () -> Unit) {
    val meta = remember(file) { CaptureName.parse(file.name) }
    val thumb by produceState<Bitmap?>(null, file) { value = withContext(Dispatchers.IO) { decodeSampled(file, 480) } }
    val shape = RoundedCornerShape(12.dp)
    Card(
        shape = shape,
        modifier = Modifier
            .clip(shape)
            .then(if (selected) Modifier.border(3.dp, MaterialTheme.colorScheme.primary, shape) else Modifier)
            .combinedClickable(onClick = onClick, onLongClick = onLongClick),
    ) {
        Box(Modifier.fillMaxWidth().aspectRatio(2.17f).background(Color.Black)) {
            thumb?.let { Image(it.asImageBitmap(), null, contentScale = ContentScale.Fit, modifier = Modifier.fillMaxSize()) }
            if (selecting) {
                Box(
                    Modifier
                        .align(Alignment.TopEnd)
                        .padding(8.dp)
                        .size(26.dp)
                        .clip(CircleShape)
                        .background(if (selected) MaterialTheme.colorScheme.primary else Color(0x99000000))
                        .border(2.dp, Color.White, CircleShape),
                    contentAlignment = Alignment.Center,
                ) {
                    if (selected) Text("✓", color = MaterialTheme.colorScheme.onPrimary, fontWeight = FontWeight.Bold)
                }
            }
        }
        Row(Modifier.padding(horizontal = 10.dp, vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(meta?.time?.format(LABEL_TIME) ?: file.name, style = MaterialTheme.typography.bodySmall, modifier = Modifier.weight(1f))
            Text(
                when {
                    meta?.dark == true -> "black!"
                    meta?.source == CaptureSource.SHARE -> "shared"
                    meta?.source == CaptureSource.SCAN -> "scan"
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
