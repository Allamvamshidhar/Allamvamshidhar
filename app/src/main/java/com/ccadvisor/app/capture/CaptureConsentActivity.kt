package com.ccadvisor.app.capture

import android.app.Activity
import android.content.Intent
import android.media.projection.MediaProjectionConfig
import android.media.projection.MediaProjectionManager
import android.os.Build
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.ContextCompat
import com.ccadvisor.app.overlay.OverlayService

/** Transparent activity: shows Android's screen-capture consent dialog and passes the answer to the service. */
class CaptureConsentActivity : ComponentActivity() {
    private val launcher = registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
        val intent = Intent(this, OverlayService::class.java)
        if (result.resultCode == Activity.RESULT_OK && result.data != null) {
            intent.action = OverlayService.ACTION_PROJECTION_GRANTED
            intent.putExtra(OverlayService.EXTRA_RESULT_CODE, result.resultCode)
            intent.putExtra(OverlayService.EXTRA_RESULT_DATA, result.data)
        } else {
            intent.action = OverlayService.ACTION_PROJECTION_DENIED
        }
        ContextCompat.startForegroundService(this, intent)
        finish()
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        if (savedInstanceState != null) return // already asked; result will arrive
        val mpm = getSystemService(MediaProjectionManager::class.java)
        val consent = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            // Lets the user choose "A single app" (just the game) or "Entire screen".
            mpm.createScreenCaptureIntent(MediaProjectionConfig.createConfigForUserChoice())
        } else {
            mpm.createScreenCaptureIntent()
        }
        launcher.launch(consent)
    }
}
