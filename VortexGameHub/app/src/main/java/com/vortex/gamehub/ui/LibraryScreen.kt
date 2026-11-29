@file:OptIn(ExperimentalMaterial3Api::class, ExperimentalFoundationApi::class)

package com.vortex.gamehub.ui

import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.CheckboxDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Slider
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.graphics.drawable.toBitmap
import com.vortex.gamehub.AppState
import com.vortex.gamehub.data.AppEntry
import com.vortex.gamehub.data.GameProfile
import com.vortex.gamehub.data.formatDuration
import com.vortex.gamehub.system.GameSession
import com.vortex.gamehub.system.Shell
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

@Composable
fun AppIcon(entry: AppEntry, size: Int) {
    val bmp = remember(entry.pkg) {
        runCatching { entry.icon?.toBitmap(128, 128)?.asImageBitmap() }.getOrNull()
    }
    if (bmp != null) {
        Image(bmp, null, Modifier.size(size.dp).clip(RoundedCornerShape((size / 4).dp)))
    } else {
        Box(Modifier.size(size.dp).background(VColors.SurfaceHi, RoundedCornerShape((size / 4).dp)))
    }
}

fun launchGame(state: AppState, ctx: android.content.Context, entry: AppEntry) {
    state.scope.launch {
        val log = withContext(Dispatchers.IO) {
            GameSession.start(ctx, entry.pkg, state.repo.profile(entry.pkg))
        }
        state.toast("${entry.label}: " + log.filterNot { it.contains("skipped") }.size + " boosts applied")
    }
}

@Composable
fun LibraryScreen(state: AppState, modifier: Modifier) {
    val ctx = LocalContext.current
    var showAdd by remember { mutableStateOf(false) }
    var editing by remember { mutableStateOf<AppEntry?>(null) }

    LazyVerticalGrid(
        columns = GridCells.Adaptive(96.dp),
        modifier = modifier.fillMaxSize().padding(horizontal = 16.dp),
        horizontalArrangement = Arrangement.spacedBy(12.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp),
    ) {
        item(span = { GridItemSpan(maxLineSpan) }) { Header(state, onAdd = { showAdd = true }) }

        if (state.loading) {
            item(span = { GridItemSpan(maxLineSpan) }) {
                Box(Modifier.fillMaxWidth().padding(40.dp), Alignment.Center) { CircularProgressIndicator() }
            }
        } else if (state.library.isEmpty()) {
            item(span = { GridItemSpan(maxLineSpan) }) {
                VCard {
                    Text("No games found yet", fontWeight = FontWeight.SemiBold)
                    Spacer(Modifier.height(4.dp))
                    Text(
                        "Games that declare themselves as games appear automatically. Tap + to add any other app.",
                        color = VColors.Muted, fontSize = 13.sp
                    )
                }
            }
        }

        items(state.library, key = { it.pkg }) { entry ->
            Column(
                Modifier
                    .clip(RoundedCornerShape(16.dp))
                    .combinedClickable(
                        onClick = { com.vortex.gamehub.GameSpaceActivity.open(ctx, entry.pkg) },
                        onLongClick = { editing = entry }
                    )
                    .padding(vertical = 8.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                AppIcon(entry, 64)
                Spacer(Modifier.height(6.dp))
                Text(entry.label, fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                val t = formatDuration(state.playTime[entry.pkg] ?: 0)
                Text(if (t.isEmpty()) " " else "$t / wk", fontSize = 10.sp, color = VColors.Muted)
            }
        }
        item(span = { GridItemSpan(maxLineSpan) }) {
            Text(
                "Tap to open Game Space · long-press for the game's profile · recently played first",
                color = VColors.Muted, fontSize = 11.sp,
                modifier = Modifier.padding(vertical = 16.dp)
            )
        }
    }

    if (showAdd) AddAppsSheet(state) { showAdd = false }
    editing?.let { e -> ProfileSheet(state, e) { editing = null } }
}

@Composable
private fun Header(state: AppState, onAdd: () -> Unit) {
    Row(Modifier.fillMaxWidth().padding(top = 20.dp, bottom = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text("VORTEX", style = TextStyle(brush = VColors.Accent, fontSize = 30.sp, fontWeight = FontWeight.Black, letterSpacing = 5.sp))
            Text("${state.library.size} games", color = VColors.Muted, fontSize = 13.sp)
        }
        ShizukuBadge(state.shizuku)
        Spacer(Modifier.width(8.dp))
        IconButton(onClick = onAdd, modifier = Modifier.background(VColors.Accent, CircleShape)) {
            Icon(Icons.Filled.Add, "Add apps")
        }
    }
}

@Composable
fun ShizukuBadge(s: Shell.State) {
    val (label, color) = when (s) {
        Shell.State.READY -> "ADVANCED" to VColors.Good
        Shell.State.NO_PERMISSION -> "SHIZUKU?" to VColors.Warn
        Shell.State.NOT_RUNNING -> "BASIC" to VColors.Muted
    }
    Text(
        label,
        color = color,
        fontSize = 10.sp,
        fontWeight = FontWeight.Bold,
        modifier = Modifier
            .background(VColors.SurfaceHi, RoundedCornerShape(50))
            .padding(horizontal = 10.dp, vertical = 5.dp)
    )
}

@Composable
private fun AddAppsSheet(state: AppState, onDismiss: () -> Unit) {
    var query by remember { mutableStateOf("") }
    var tick by remember { mutableStateOf(0) }
    ModalBottomSheet(onDismissRequest = onDismiss, containerColor = VColors.Surface) {
        Column(Modifier.padding(horizontal = 16.dp)) {
            Text("Choose games", fontSize = 20.sp, fontWeight = FontWeight.Bold)
            OutlinedTextField(
                value = query, onValueChange = { query = it },
                placeholder = { Text("Search apps") }, singleLine = true,
                modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp)
            )
            val inLib = remember(tick, state.library) { state.library.map { it.pkg }.toSet() }
            LazyColumn(Modifier.fillMaxWidth().height(480.dp)) {
                items(state.apps.filter { it.label.contains(query, ignoreCase = true) }, key = { it.pkg }) { app ->
                    val checked = app.pkg in inLib
                    Row(
                        Modifier.fillMaxWidth().clickable {
                            state.repo.setInLibrary(app, !checked); state.refreshLibrary(); tick++
                        }.padding(vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        AppIcon(app, 40)
                        Spacer(Modifier.width(12.dp))
                        Column(Modifier.weight(1f)) {
                            Text(app.label, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            if (app.isGame) Text("Detected game", fontSize = 11.sp, color = VColors.Cyan)
                        }
                        Checkbox(
                            checked = checked,
                            onCheckedChange = { state.repo.setInLibrary(app, it); state.refreshLibrary(); tick++ },
                            colors = CheckboxDefaults.colors(checkedColor = VColors.Violet)
                        )
                    }
                }
            }
            Spacer(Modifier.navigationBarsPadding().height(12.dp))
        }
    }
}

@Composable
fun ToggleRow(title: String, subtitle: String, checked: Boolean, enabled: Boolean = true, onChange: (Boolean) -> Unit) {
    Row(Modifier.fillMaxWidth().padding(vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text(title, color = if (enabled) VColors.Text else VColors.Muted)
            Text(subtitle, fontSize = 12.sp, color = VColors.Muted)
        }
        Switch(
            checked = checked, onCheckedChange = onChange, enabled = enabled,
            colors = SwitchDefaults.colors(checkedTrackColor = VColors.Violet)
        )
    }
}

@Composable
fun <T> ChipRow(options: List<Pair<T, String>>, selected: T, enabled: Boolean = true, onSelect: (T) -> Unit) {
    Row(
        Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
        horizontalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        options.forEach { (value, label) ->
            FilterChip(
                selected = value == selected,
                onClick = { onSelect(value) },
                enabled = enabled,
                label = { Text(label, fontSize = 12.sp) },
                colors = FilterChipDefaults.filterChipColors(
                    selectedContainerColor = VColors.Violet,
                    selectedLabelColor = VColors.Text
                )
            )
        }
    }
}

@Composable
private fun ProfileSheet(state: AppState, entry: AppEntry, onDismiss: () -> Unit) {
    val ctx = LocalContext.current
    var p by remember { mutableStateOf(state.repo.profile(entry.pkg)) }
    val adv = state.shizuku == Shell.State.READY
    fun update(np: GameProfile) { p = np; state.repo.saveProfile(entry.pkg, np) }

    ModalBottomSheet(onDismissRequest = onDismiss, containerColor = VColors.Surface) {
        Column(Modifier.padding(horizontal = 20.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                AppIcon(entry, 48)
                Spacer(Modifier.width(12.dp))
                Column {
                    Text(entry.label, fontSize = 20.sp, fontWeight = FontWeight.Bold)
                    Text("Boost profile", color = VColors.Muted, fontSize = 12.sp)
                }
            }
            Spacer(Modifier.height(12.dp))
            ToggleRow("Do Not Disturb", "Silence notifications while playing", p.dnd) { update(p.copy(dnd = it)) }
            ToggleRow(
                "Clear background apps",
                if (adv) "Kills all cached apps via Shizuku" else "Limited without Shizuku",
                p.killBackground
            ) { update(p.copy(killBackground = it)) }
            ToggleRow("Performance overlay", "FPS, temps, battery, RAM, ping", p.overlay) { update(p.copy(overlay = it)) }
            ToggleRow("Lock brightness", "${p.brightness * 100 / 255}%", p.brightnessLock) { update(p.copy(brightnessLock = it)) }
            if (p.brightnessLock) {
                Slider(
                    value = p.brightness.toFloat(), valueRange = 10f..255f,
                    onValueChange = { p = p.copy(brightness = it.toInt()) },
                    onValueChangeFinished = { update(p) }
                )
            }
            SectionTitle("Refresh rate ${if (adv) "" else "· needs Shizuku"}")
            ChipRow(listOf(0 to "Auto", 60 to "60", 90 to "90", 120 to "120", 144 to "144"), p.refreshRate, adv) {
                update(p.copy(refreshRate = it))
            }
            Spacer(Modifier.height(16.dp))
            Button(
                onClick = { onDismiss(); launchGame(state, ctx, entry) },
                modifier = Modifier.fillMaxWidth().height(52.dp),
                colors = ButtonDefaults.buttonColors(containerColor = VColors.Violet)
            ) {
                Icon(Icons.Filled.PlayArrow, null)
                Spacer(Modifier.width(6.dp))
                Text("Play with boost", fontWeight = FontWeight.Bold)
            }
            Spacer(Modifier.navigationBarsPadding().height(16.dp))
        }
    }
}
