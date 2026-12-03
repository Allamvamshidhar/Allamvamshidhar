package com.ccadvisor.app.overlay

import android.accessibilityservice.AccessibilityService
import android.accessibilityservice.GestureDescription
import android.content.ComponentName
import android.content.Context
import android.graphics.Path
import android.os.Build
import android.provider.Settings
import android.view.WindowManager
import android.view.accessibility.AccessibilityEvent
import com.ccadvisor.app.core.Box
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlin.coroutines.resume

/**
 * Accessibility service used ONLY to perform swipes inside the game's player table.
 * It reads no screen content (canRetrieveWindowContent=false) and never taps.
 */
class ScrollService : AccessibilityService() {

    override fun onServiceConnected() {
        instance = this
    }

    override fun onUnbind(intent: android.content.Intent?): Boolean {
        instance = null
        return super.onUnbind(intent)
    }

    override fun onDestroy() {
        instance = null
        super.onDestroy()
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) = Unit
    override fun onInterrupt() = Unit

    /**
     * Drags vertically through the middle of [box] (given in frame pixels), from 85% to 15% of its
     * height (up = true) or the reverse, then holds still briefly so the list doesn't fling.
     */
    suspend fun swipeIn(box: Box, frameW: Int, frameH: Int, up: Boolean): Boolean {
        val (sw, sh) = screenSize()
        val sx = sw.toFloat() / frameW
        val sy = sh.toFloat() / frameH
        val x = box.centerX * sx
        val near = (box.top + box.height * 0.15f) * sy
        val far = (box.top + box.height * 0.85f) * sy
        val (from, to) = if (up) far to near else near to far

        val move = GestureDescription.StrokeDescription(Path().apply { moveTo(x, from); lineTo(x, to) }, 0, MOVE_MS, true)
        if (!dispatch(GestureDescription.Builder().addStroke(move).build())) return false
        val hold = move.continueStroke(Path().apply { moveTo(x, to); lineTo(x, to + 1) }, 0, HOLD_MS, false)
        return dispatch(GestureDescription.Builder().addStroke(hold).build())
    }

    private suspend fun dispatch(g: GestureDescription): Boolean = suspendCancellableCoroutine { cont ->
        val ok = dispatchGesture(g, object : GestureResultCallback() {
            override fun onCompleted(d: GestureDescription?) { if (cont.isActive) cont.resume(true) }
            override fun onCancelled(d: GestureDescription?) { if (cont.isActive) cont.resume(false) }
        }, null)
        if (!ok && cont.isActive) cont.resume(false)
    }

    private fun screenSize(): Pair<Int, Int> {
        val wm = getSystemService(WindowManager::class.java)
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            wm.maximumWindowMetrics.bounds.let { it.width() to it.height() }
        } else {
            val m = android.util.DisplayMetrics()
            @Suppress("DEPRECATION") wm.defaultDisplay.getRealMetrics(m)
            m.widthPixels to m.heightPixels
        }
    }

    companion object {
        private const val MOVE_MS = 450L
        private const val HOLD_MS = 250L

        @Volatile
        var instance: ScrollService? = null
            private set

        /** True when the user has switched the service on in Accessibility settings. */
        fun isEnabled(context: Context): Boolean {
            val me = ComponentName(context, ScrollService::class.java).flattenToString()
            val list = Settings.Secure.getString(context.contentResolver, Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES) ?: return false
            return list.split(':').any { it.equals(me, ignoreCase = true) }
        }
    }
}
