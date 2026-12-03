package com.ccadvisor.app.ui

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.mutableStateOf
import androidx.core.content.IntentCompat
import androidx.lifecycle.lifecycleScope
import com.ccadvisor.app.capture.CaptureStore
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.File

class MainActivity : ComponentActivity() {
    private val screen = mutableStateOf<Screen>(Screen.Home)

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        lifecycleScope.launch(Dispatchers.IO) { CaptureStore.cleanup(this@MainActivity) }
        handleIntent(intent)
        setContent { AppTheme { App(screen) } }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleIntent(intent)
    }

    private fun handleIntent(intent: Intent?) {
        if (intent == null) return
        if (intent.getBooleanExtra(EXTRA_OPEN_CAPTURES, false)) screen.value = Screen.Captures()
        intent.getStringArrayListExtra(EXTRA_SELECT)?.let {
            screen.value = Screen.Captures(it)
            intent.removeExtra(EXTRA_SELECT) // don't reselect after rotation
        }
        val uris: List<Uri> = when (intent.action) {
            Intent.ACTION_SEND ->
                listOfNotNull(IntentCompat.getParcelableExtra(intent, Intent.EXTRA_STREAM, Uri::class.java)).ifEmpty { clipUris(intent) }
            Intent.ACTION_SEND_MULTIPLE ->
                IntentCompat.getParcelableArrayListExtra(intent, Intent.EXTRA_STREAM, Uri::class.java).orEmpty().ifEmpty { clipUris(intent) }
            else -> emptyList()
        }.distinct()
        if (uris.isEmpty()) return
        // Consume the share so a rotation doesn't import it twice.
        intent.action = Intent.ACTION_MAIN
        lifecycleScope.launch {
            val saved: List<File> = withContext(Dispatchers.IO) { uris.mapNotNull { CaptureStore.importUri(this@MainActivity, it) } }
            val failed = uris.size - saved.size
            Toast.makeText(
                this@MainActivity,
                "Imported ${saved.size} screenshot(s)" + if (failed > 0) ", $failed failed" else "",
                Toast.LENGTH_SHORT,
            ).show()
            screen.value = if (saved.size == 1) Screen.Viewer(saved.first()) else Screen.Captures()
        }
    }

    /** Some apps only put the shared images in ClipData, not EXTRA_STREAM. */
    private fun clipUris(intent: Intent): List<Uri> {
        val clip = intent.clipData ?: return emptyList()
        return (0 until clip.itemCount).mapNotNull { clip.getItemAt(it).uri }
    }

    companion object {
        const val EXTRA_OPEN_CAPTURES = "openCaptures"
        const val EXTRA_SELECT = "selectCaptures"
    }
}

sealed interface Screen {
    data object Home : Screen
    /** [select]: capture file names to open pre-selected (e.g. a finished scan). */
    data class Captures(val select: List<String> = emptyList()) : Screen
    data class Viewer(val file: File) : Screen
}
