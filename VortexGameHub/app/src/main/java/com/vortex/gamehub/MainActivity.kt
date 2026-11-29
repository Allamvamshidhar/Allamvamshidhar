package com.vortex.gamehub

import android.Manifest
import android.content.Context
import android.os.Build
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AdminPanelSettings
import androidx.compose.material.icons.filled.Science
import androidx.compose.material.icons.filled.Speed
import androidx.compose.material.icons.filled.SportsEsports
import androidx.compose.material.icons.filled.Tune
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.sp
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect
import com.vortex.gamehub.data.AppEntry
import com.vortex.gamehub.data.GameRepository
import com.vortex.gamehub.system.Shell
import com.vortex.gamehub.ui.DashboardScreen
import com.vortex.gamehub.ui.LabsScreen
import com.vortex.gamehub.ui.LibraryScreen
import com.vortex.gamehub.ui.SetupScreen
import com.vortex.gamehub.ui.TuningScreen
import com.vortex.gamehub.ui.VColors
import com.vortex.gamehub.ui.VortexTheme
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import rikka.shizuku.Shizuku

/** Shared UI state for all tabs. */
class AppState(ctx: Context, val scope: CoroutineScope, val snackbar: SnackbarHostState) {
    val repo = GameRepository(ctx.applicationContext)
    var apps by mutableStateOf<List<AppEntry>>(emptyList())
    var library by mutableStateOf<List<AppEntry>>(emptyList())
    var playTime by mutableStateOf<Map<String, Long>>(emptyMap())
    var shizuku by mutableStateOf(Shell.state())
    var permTick by mutableIntStateOf(0)
    var loading by mutableStateOf(true)

    fun reload() {
        scope.launch {
            val (all, time) = withContext(Dispatchers.IO) { repo.launchableApps() to repo.weeklyPlayTime() }
            recency = withContext(Dispatchers.IO) { repo.lastUsed() }
            apps = all
            library = repo.library(all, recency)
            playTime = time
            loading = false
        }
    }

    private var recency: Map<String, Long> = emptyMap()

    fun refreshLibrary() {
        library = repo.library(apps, recency)
    }

    fun refreshPerms() {
        shizuku = Shell.state()
        permTick++
    }

    fun toast(msg: String) {
        scope.launch { snackbar.showSnackbar(msg) }
    }
}

class MainActivity : ComponentActivity() {

    private var onShizukuChange: (() -> Unit)? = null
    private val binderListener = Shizuku.OnBinderReceivedListener { runOnUiThread { onShizukuChange?.invoke() } }
    private val deadListener = Shizuku.OnBinderDeadListener { runOnUiThread { onShizukuChange?.invoke() } }
    private val permListener = Shizuku.OnRequestPermissionResultListener { _, _ -> runOnUiThread { onShizukuChange?.invoke() } }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        Shizuku.addBinderReceivedListenerSticky(binderListener)
        Shizuku.addBinderDeadListener(deadListener)
        Shizuku.addRequestPermissionResultListener(permListener)

        // Notifications (session controls) + phone state (5G/4G type in the latency log).
        val wanted = listOfNotNull(
            if (Build.VERSION.SDK_INT >= 33) Manifest.permission.POST_NOTIFICATIONS else null,
            Manifest.permission.READ_PHONE_STATE,
        ).filter { checkSelfPermission(it) != android.content.pm.PackageManager.PERMISSION_GRANTED }
        if (wanted.isNotEmpty()) requestPermissions(wanted.toTypedArray(), 1)

        setContent {
            VortexTheme {
                val scope = rememberCoroutineScope()
                val snackbar = remember { SnackbarHostState() }
                val ctx = LocalContext.current
                val state = remember { AppState(ctx, scope, snackbar) }
                onShizukuChange = { state.refreshPerms() }

                LifecycleEventEffect(Lifecycle.Event.ON_RESUME) {
                    state.refreshPerms()
                    state.reload()
                }
                VortexApp(state, intent?.getStringExtra("tab"))
            }
        }
    }

    override fun onDestroy() {
        Shizuku.removeBinderReceivedListener(binderListener)
        Shizuku.removeBinderDeadListener(deadListener)
        Shizuku.removeRequestPermissionResultListener(permListener)
        onShizukuChange = null
        super.onDestroy()
    }
}

private enum class Tab(val label: String) { Library("Games"), Dashboard("Boost"), Tuning("Graphics"), Labs("Labs"), Setup("Setup") }

@Composable
private fun VortexApp(state: AppState, startTab: String?) {
    var tab by rememberSaveable { mutableStateOf(Tab.entries.firstOrNull { it.name == startTab } ?: Tab.Library) }
    Scaffold(
        containerColor = VColors.Bg,
        snackbarHost = { SnackbarHost(state.snackbar) },
        bottomBar = {
            NavigationBar(containerColor = VColors.Surface) {
                Tab.entries.forEach { t ->
                    NavigationBarItem(
                        selected = tab == t,
                        onClick = { tab = t },
                        icon = {
                            Icon(
                                when (t) {
                                    Tab.Library -> Icons.Filled.SportsEsports
                                    Tab.Dashboard -> Icons.Filled.Speed
                                    Tab.Tuning -> Icons.Filled.Tune
                                    Tab.Labs -> Icons.Filled.Science
                                    Tab.Setup -> Icons.Filled.AdminPanelSettings
                                }, contentDescription = t.label
                            )
                        },
                        label = { Text(t.label, fontSize = 11.sp, maxLines = 1) },
                        colors = NavigationBarItemDefaults.colors(
                            selectedIconColor = VColors.Cyan,
                            selectedTextColor = VColors.Cyan,
                            indicatorColor = VColors.SurfaceHi,
                            unselectedIconColor = VColors.Muted,
                            unselectedTextColor = VColors.Muted,
                        )
                    )
                }
            }
        }
    ) { pad ->
        val m = Modifier.padding(pad)
        when (tab) {
            Tab.Library -> LibraryScreen(state, m)
            Tab.Dashboard -> DashboardScreen(state, m)
            Tab.Tuning -> TuningScreen(state, m)
            Tab.Labs -> LabsScreen(state, m)
            Tab.Setup -> SetupScreen(state, m)
        }
    }
}
