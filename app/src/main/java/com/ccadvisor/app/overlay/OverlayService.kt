package com.ccadvisor.app.overlay

import android.animation.ValueAnimator
import android.annotation.SuppressLint
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.media.projection.MediaProjectionManager
import android.os.Build
import android.os.IBinder
import android.provider.Settings
import android.util.Log
import android.util.TypedValue
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
import android.view.WindowManager
import android.view.animation.DecelerateInterpolator
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import androidx.core.app.NotificationCompat
import androidx.core.app.ServiceCompat
import androidx.core.content.IntentCompat
import com.ccadvisor.app.R
import com.ccadvisor.app.capture.CaptureConsentActivity
import com.ccadvisor.app.capture.CaptureStore
import com.ccadvisor.app.capture.ScanPack
import com.ccadvisor.app.capture.ScreenCapturer
import com.ccadvisor.app.core.ClaudeHandoff
import com.ccadvisor.app.ui.ShareUtil
import com.ccadvisor.app.core.CaptureSource
import com.ccadvisor.app.core.Frame
import com.ccadvisor.app.core.ScanStatus
import com.ccadvisor.app.core.Scanner
import kotlinx.coroutines.Job
import java.io.File
import com.ccadvisor.app.ui.MainActivity
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import kotlin.math.abs

/**
 * Foreground service that owns the floating bubble and the screen-capture session.
 *
 * Behaviour:
 *  - Tap the bubble: start a scan (asks for capture consent the first time per session).
 *    Tap again: finish, and send the scan to the Claude app with a ready-made prompt.
 *  - Long-press: menu, including a single "Capture screen".
 *  - Drag: move; on release it snaps to the nearest side edge.
 * The service never touches the game: it only draws its own windows and reads pixels.
 */
class OverlayService : Service() {

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    private lateinit var wm: WindowManager

    private var bubble: TextView? = null
    private lateinit var bubbleParams: WindowManager.LayoutParams
    private var menu: View? = null

    private var capturer: ScreenCapturer? = null
    /** What to do once the user grants screen capture (scan, or a single capture). */
    private var afterGrant: (() -> Unit)? = null

    private var scanJob: Job? = null
    private var scanStatus: ScanStatus? = null
    private val scanFiles = ArrayList<File>()
    /** Scan files that are the first view of a list (sent full-screen to Claude). */
    private val listStarts = HashSet<String>()
    private var nextIsListStart = false
    /** The last scan packed for Claude, one entry per share; [nextPart] is the next to send. */
    private var claudeParts: List<List<File>> = emptyList()
    private var nextPart = 0
    private lateinit var answer: AnswerPanel
    private var capturing = false

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        wm = getSystemService(WindowManager::class.java)
        answer = AnswerPanel(this, wm)
        createChannel()
        CaptureStore.cleanup(this)
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        when (intent?.action) {
            ACTION_STOP -> {
                stopEverything()
                return START_NOT_STICKY
            }
            ACTION_PROJECTION_GRANTED -> {
                startInForeground(withProjection = true)
                showBubble()
                onProjectionGranted(intent)
            }
            ACTION_PROJECTION_DENIED -> {
                startInForeground(withProjection = capturer != null)
                showBubble()
                afterGrant = null
                toast("Screen capture not allowed. Tap the bubble to try again.")
            }
            ACTION_END_SESSION -> {
                startInForeground(withProjection = false)
                endCaptureSession()
            }
            else -> {
                startInForeground(withProjection = capturer != null)
                if (!Settings.canDrawOverlays(this)) {
                    toast("Allow \"Display over other apps\" for CC Advisor first.")
                    stopEverything()
                    return START_NOT_STICKY
                }
                showBubble()
            }
        }
        return START_NOT_STICKY
    }

    override fun onDestroy() {
        removeMenu()
        answer.hide()
        bubble?.let { runCatching { wm.removeView(it) } }
        bubble = null
        scanJob?.cancel()
        capturer?.stop()
        capturer = null
        OverlayState._bubbleRunning.value = false
        OverlayState._captureSessionActive.value = false
        scope.cancel()
        super.onDestroy()
    }

    // ---------------------------------------------------------------- foreground + notification

    private fun startInForeground(withProjection: Boolean) {
        var type = 0
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) type = type or ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE
        if (withProjection) type = type or ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION
        ServiceCompat.startForeground(this, NOTIFICATION_ID, buildNotification(withProjection), type)
    }

    private fun createChannel() {
        val nm = getSystemService(NotificationManager::class.java)
        nm.createNotificationChannel(
            NotificationChannel(CHANNEL_ID, "Floating bubble", NotificationManager.IMPORTANCE_LOW).apply {
                description = "Shown while the CC Advisor bubble is on screen"
            },
        )
    }

    private fun buildNotification(capturing: Boolean, text: String? = null): Notification {
        val open = PendingIntent.getActivity(
            this, 0, Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT,
        )
        val stop = PendingIntent.getService(
            this, 1, Intent(this, OverlayService::class.java).setAction(ACTION_STOP),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT,
        )
        return NotificationCompat.Builder(this, CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_stat_bubble)
            .setContentTitle("CC Advisor bubble is on")
            .setContentText(text ?: if (capturing) "Capture session active. Tap the bubble to scan." else "Tap the bubble to scan the game's contract lists")
            .setOnlyAlertOnce(true)
            .setOngoing(true)
            .setContentIntent(open)
            .addAction(0, "Stop", stop)
            .build()
    }

    // ---------------------------------------------------------------- capture session

    private fun onProjectionGranted(intent: Intent) {
        val code = intent.getIntExtra(EXTRA_RESULT_CODE, 0)
        val data = IntentCompat.getParcelableExtra(intent, EXTRA_RESULT_DATA, Intent::class.java) ?: return
        capturer?.stop()
        val mpm = getSystemService(MediaProjectionManager::class.java)
        val projection = runCatching { mpm.getMediaProjection(code, data) }.getOrNull()
        if (projection == null) {
            toast("Couldn't start screen capture. Try again, or share a screenshot into the app.")
            return
        }
        capturer = runCatching {
            ScreenCapturer(this, projection) { scope.launch { onSessionEnded() } }
        }.onFailure { Log.e(TAG, "capturer init failed", it) }.getOrNull()
        OverlayState._captureSessionActive.value = capturer != null
        updateBubbleStyle()
        val action = afterGrant
        afterGrant = null
        if (action != null && capturer != null) {
            // Give the consent dialog time to disappear before grabbing the screen.
            scope.launch {
                delay(700)
                action()
            }
        }
    }

    private fun onSessionEnded() {
        if (scanJob?.isActive == true) finishScan()
        capturer = null
        OverlayState._captureSessionActive.value = false
        updateBubbleStyle()
        if (OverlayState.bubbleRunning.value) startInForeground(withProjection = false)
    }

    private fun endCaptureSession() {
        capturer?.stop()
        onSessionEnded()
    }

    private fun onBubbleTap() {
        if (scanJob?.isActive == true) finishScan() else withSession { startScan() }
    }

    /** Runs [action] now if a capture session is active, otherwise after the user grants one. */
    private fun withSession(action: () -> Unit) {
        if (capturing) return
        val c = capturer
        if (c == null || !c.isActive) {
            afterGrant = action
            startActivity(
                Intent(this, CaptureConsentActivity::class.java)
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_NO_ANIMATION),
            )
            return
        }
        action()
    }

    // ---------------------------------------------------------------- scan

    private fun startScan() {
        val c = capturer ?: return
        removeMenu()
        snapToEdge() // keep the bubble on the background margin, off the player table
        scanFiles.clear()
        listStarts.clear()
        nextIsListStart = true
        answer.hide()
        setKeepScreenOn(true)
        val scroller = ScrollService.instance
        if (scroller == null) toast("Auto-scroll is off: scroll slowly by hand and I'll save each new view.")
        val scanner = Scanner(
            grab = { grabFrame(c) },
            swipe = scroller?.let { svc -> { box, fw, fh, up -> svc.swipeIn(box, fw, fh, up) } },
            save = { f -> saveFrame(f) },
            report = { st -> onScanStatus(st) },
        )
        scanJob = scope.launch {
            try {
                scanner.run()
            } catch (t: Throwable) {
                if (t is kotlinx.coroutines.CancellationException) throw t
                Log.e(TAG, "scan failed", t)
                onScanStatus(ScanStatus(ScanStatus.Kind.PAUSED, scanFiles.size, "Scan stopped: ${t.message}"))
            }
        }
        updateBubbleStyle()
    }

    /** Stops the scan and sends it to the Claude app (the gallery is still in the menu). */
    private fun finishScan() {
        scanJob?.cancel()
        scanJob = null
        scanStatus = null
        setKeepScreenOn(false)
        updateBubbleStyle()
        if (capturer != null) startInForeground(withProjection = true)
        if (scanFiles.isEmpty()) {
            toast("Scan finished: no screenshots saved.")
            return
        }
        val files = scanFiles.toList()
        val starts = listStarts.toSet()
        scope.launch {
            toast("Preparing ${files.size} screenshots for Claude…")
            claudeParts = withContext(Dispatchers.IO) {
                runCatching { ScanPack.build(this@OverlayService, files, starts) }
                    .onFailure { Log.e(TAG, "pack failed", it) }.getOrDefault(emptyList())
            }
            nextPart = 0
            if (claudeParts.isEmpty()) {
                toast("Couldn't prepare the images. Use Open last scan in the menu to share them.")
                openLastScan()
            } else sendNextPart()
        }
    }

    private fun sendNextPart() {
        val part = claudeParts.getOrNull(nextPart) ?: return
        nextPart++
        val prompt = ClaudeHandoff.prompt(nextPart, claudeParts.size, answer.saved())
        ShareUtil.sendToClaude(this, part, prompt)
        if (nextPart < claudeParts.size) {
            toast("Part $nextPart of ${claudeParts.size} sent. Send it, then long-press the bubble → Send part ${nextPart + 1}.")
        } else {
            toast("Send it in Claude. When it replies: Copy, come back, long-press the bubble → Claude's advice.")
        }
    }

    private fun openLastScan() {
        startActivity(
            Intent(this, MainActivity::class.java)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                .putStringArrayListExtra(MainActivity.EXTRA_SELECT, ArrayList(scanFiles.map { it.name })),
        )
    }

    // The bubble sits on the screen-edge margin during a scan, so frames are grabbed without hiding it.
    private suspend fun grabFrame(c: ScreenCapturer): Frame? {
        val bmp = c.capture(settleMs = 60) {} ?: return null
        val px = IntArray(bmp.width * bmp.height)
        bmp.getPixels(px, 0, bmp.width, 0, 0, bmp.width, bmp.height)
        return Frame(bmp.width, bmp.height, px).also { bmp.recycle() }
    }

    private suspend fun saveFrame(f: Frame) {
        val file = withContext(Dispatchers.IO) {
            val bmp = android.graphics.Bitmap.createBitmap(f.argb, f.width, f.height, android.graphics.Bitmap.Config.ARGB_8888)
            CaptureStore.saveBitmap(this@OverlayService, bmp, CaptureSource.SCAN).also { bmp.recycle() }
        }
        if (nextIsListStart) listStarts += file.name
        nextIsListStart = false
        scanFiles += file
    }

    // No toasts during a scan: they would appear in the screenshots. Status goes to the bubble and notification.
    private fun onScanStatus(st: ScanStatus) {
        scanStatus = st
        if (st.kind == ScanStatus.Kind.REWINDING) nextIsListStart = true
        updateBubbleStyle()
        getSystemService(NotificationManager::class.java)
            .notify(NOTIFICATION_ID, buildNotification(true, "${st.message} Tap the bubble to finish."))
    }

    private fun setKeepScreenOn(on: Boolean) {
        val b = bubble ?: return
        bubbleParams.flags = if (on) bubbleParams.flags or WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
        else bubbleParams.flags and WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON.inv()
        if (b.isAttachedToWindow) wm.updateViewLayout(b, bubbleParams)
    }

    private suspend fun captureNow() {
        val c = capturer ?: return
        if (capturing) return
        capturing = true
        removeMenu()
        try {
            val bitmap = c.capture(hideOverlay = {
                bubble?.visibility = View.INVISIBLE
            })
            bubble?.visibility = View.VISIBLE
            if (bitmap == null) {
                toast("No frame received. Try again, or share a screenshot into the app.")
                return
            }
            val dark = CaptureStore.isMostlyBlack(bitmap)
            val file = withContext(Dispatchers.IO) { CaptureStore.saveBitmap(this@OverlayService, bitmap, CaptureSource.BUBBLE) }
            bitmap.recycle()
            if (dark) {
                toast("Saved, but the image is black. The game may block capture: use the share-sheet fallback.")
            } else {
                flashBubble()
                toast("Captured ${file.nameWithoutExtension.substringAfter("cap_").take(15).replace('_', ' ')}")
            }
        } catch (t: Throwable) {
            Log.e(TAG, "capture failed", t)
            toast("Capture failed: ${t.message}")
        } finally {
            bubble?.visibility = View.VISIBLE
            capturing = false
        }
    }

    // ---------------------------------------------------------------- bubble

    private fun dp(v: Float): Int = TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, resources.displayMetrics).toInt()

    private fun overlayParams(w: Int, h: Int, extraFlags: Int = 0) = WindowManager.LayoutParams(
        w, h,
        WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
        WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or extraFlags,
        PixelFormat.TRANSLUCENT,
    ).apply { gravity = Gravity.TOP or Gravity.START }

    @SuppressLint("ClickableViewAccessibility")
    private fun showBubble() {
        if (bubble != null) return
        val size = dp(52f)
        val view = TextView(this).apply {
            text = "CC"
            setTextColor(Color.WHITE)
            typeface = Typeface.DEFAULT_BOLD
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 16f)
            gravity = Gravity.CENTER
            elevation = dp(6f).toFloat()
            alpha = 0.92f
            contentDescription = "CC Advisor bubble"
        }
        bubbleParams = overlayParams(size, size).apply {
            x = 0
            y = dp(120f)
        }
        val slop = ViewConfiguration.get(this).scaledTouchSlop
        val longPressMs = ViewConfiguration.getLongPressTimeout().toLong()
        var downX = 0f
        var downY = 0f
        var startX = 0
        var startY = 0
        var moved = false
        var longFired = false
        val longPress = Runnable {
            longFired = true
            view.performHapticFeedback(android.view.HapticFeedbackConstants.LONG_PRESS)
            showMenu()
        }
        view.setOnTouchListener { v, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> {
                    downX = e.rawX; downY = e.rawY
                    startX = bubbleParams.x; startY = bubbleParams.y
                    moved = false; longFired = false
                    v.postDelayed(longPress, longPressMs)
                }
                MotionEvent.ACTION_MOVE -> {
                    val dx = e.rawX - downX
                    val dy = e.rawY - downY
                    if (!moved && (abs(dx) > slop || abs(dy) > slop)) {
                        moved = true
                        v.removeCallbacks(longPress)
                        removeMenu()
                    }
                    if (moved) {
                        bubbleParams.x = startX + dx.toInt()
                        bubbleParams.y = startY + dy.toInt()
                        wm.updateViewLayout(v, bubbleParams)
                    }
                }
                MotionEvent.ACTION_UP -> {
                    v.removeCallbacks(longPress)
                    if (moved) snapToEdge() else if (!longFired) {
                        if (menu != null) removeMenu() else onBubbleTap()
                    }
                }
                MotionEvent.ACTION_CANCEL -> v.removeCallbacks(longPress)
            }
            true
        }
        bubble = view
        updateBubbleStyle()
        wm.addView(view, bubbleParams)
        OverlayState._bubbleRunning.value = true
    }

    /**
     * Ring: white = no capture session, green = session ready.
     * While scanning, the bubble shows the screenshot count and the ring shows the scan state:
     * orange = scanning, yellow = list done (switch tab or finish), red = paused (pop-up or not a list).
     */
    private fun updateBubbleStyle() {
        val b = bubble ?: return
        val st = scanStatus
        val scanning = scanJob?.isActive == true
        b.text = if (scanning) (st?.saved ?: 0).toString() else "CC"
        val ring = when {
            scanning && st?.kind == ScanStatus.Kind.PAUSED -> "#FF5252"
            scanning && st?.kind == ScanStatus.Kind.TAB_DONE -> "#FFD54F"
            scanning -> "#FF9800"
            capturer != null -> "#3DDC84"
            else -> "#FFFFFF"
        }
        b.background = GradientDrawable().apply {
            shape = GradientDrawable.OVAL
            setColor(Color.parseColor("#0E4C92"))
            setStroke(dp(4f), Color.parseColor(ring))
        }
    }

    private fun flashBubble() {
        val b = bubble ?: return
        b.animate().scaleX(1.25f).scaleY(1.25f).setDuration(120).withEndAction {
            b.animate().scaleX(1f).scaleY(1f).setDuration(120).start()
        }.start()
    }

    private fun screenBounds(): Pair<Int, Int> {
        val r = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) wm.currentWindowMetrics.bounds else null
        return if (r != null) r.width() to r.height() else resources.displayMetrics.let { it.widthPixels to it.heightPixels }
    }

    private fun snapToEdge() {
        val b = bubble ?: return
        val (sw, sh) = screenBounds()
        val size = bubbleParams.width
        val targetX = if (bubbleParams.x + size / 2 < sw / 2) 0 else sw - size
        bubbleParams.y = bubbleParams.y.coerceIn(0, (sh - size).coerceAtLeast(0))
        ValueAnimator.ofInt(bubbleParams.x, targetX).apply {
            duration = 180
            interpolator = DecelerateInterpolator()
            addUpdateListener {
                bubbleParams.x = it.animatedValue as Int
                if (b.isAttachedToWindow) wm.updateViewLayout(b, bubbleParams)
            }
            start()
        }
    }

    // ---------------------------------------------------------------- long-press menu

    @SuppressLint("ClickableViewAccessibility")
    private fun showMenu() {
        removeMenu()
        val panel = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(4f), dp(4f), dp(4f), dp(4f))
            background = GradientDrawable().apply {
                cornerRadius = dp(12f).toFloat()
                setColor(Color.parseColor("#F01E2228"))
                setStroke(dp(1f), Color.parseColor("#44FFFFFF"))
            }
            elevation = dp(8f).toFloat()
        }
        fun item(label: String, action: () -> Unit) {
            panel.addView(TextView(this).apply {
                text = label
                setTextColor(Color.WHITE)
                setTextSize(TypedValue.COMPLEX_UNIT_SP, 15f)
                setPadding(dp(16f), dp(10f), dp(16f), dp(10f))
                setOnClickListener {
                    removeMenu()
                    action()
                }
            })
        }
        if (scanJob?.isActive == true) {
            item("Finish scan") { finishScan() }
        } else {
            item("Start scan") { withSession { startScan() } }
            if (nextPart in 1 until claudeParts.size) item("Send part ${nextPart + 1} of ${claudeParts.size} to Claude") { sendNextPart() }
            item(if (answer.isShowing) "Hide Claude's advice" else "Claude's advice") {
                if (answer.isShowing) answer.hide() else answer.show()
            }
            item("Capture screen (single)") { withSession { scope.launch { captureNow() } } }
        }
        item("Open captures") {
            startActivity(
                Intent(this, MainActivity::class.java)
                    .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    .putExtra(MainActivity.EXTRA_OPEN_CAPTURES, true),
            )
        }
        if (scanFiles.isNotEmpty() && scanJob?.isActive != true) item("Open last scan (share manually)") { openLastScan() }
        if (capturer != null) item("End capture session") { endCaptureSession() }
        item("Hide bubble") { stopEverything() }
        item("Cancel") {}

        val (sw, _) = screenBounds()
        val onLeft = bubbleParams.x + bubbleParams.width / 2 < sw / 2
        val params = overlayParams(
            WindowManager.LayoutParams.WRAP_CONTENT, WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.FLAG_WATCH_OUTSIDE_TOUCH,
        ).apply {
            gravity = Gravity.TOP or (if (onLeft) Gravity.START else Gravity.END)
            x = if (onLeft) bubbleParams.x + bubbleParams.width + dp(8f) else sw - bubbleParams.x + dp(8f)
            y = bubbleParams.y
        }
        panel.setOnTouchListener { _, e ->
            if (e.actionMasked == MotionEvent.ACTION_OUTSIDE) {
                removeMenu(); true
            } else false
        }
        menu = panel
        wm.addView(panel, params)
    }

    private fun removeMenu() {
        menu?.let { runCatching { wm.removeView(it) } }
        menu = null
    }

    private fun stopEverything() {
        ServiceCompat.stopForeground(this, ServiceCompat.STOP_FOREGROUND_REMOVE)
        stopSelf()
    }

    private fun toast(msg: String) = Toast.makeText(applicationContext, msg, Toast.LENGTH_SHORT).show()

    companion object {
        private const val TAG = "OverlayService"
        private const val CHANNEL_ID = "bubble"
        private const val NOTIFICATION_ID = 1

        const val ACTION_STOP = "com.ccadvisor.app.STOP"
        const val ACTION_END_SESSION = "com.ccadvisor.app.END_SESSION"
        const val ACTION_PROJECTION_GRANTED = "com.ccadvisor.app.PROJECTION_GRANTED"
        const val ACTION_PROJECTION_DENIED = "com.ccadvisor.app.PROJECTION_DENIED"
        const val EXTRA_RESULT_CODE = "resultCode"
        const val EXTRA_RESULT_DATA = "resultData"

        fun start(context: Context) {
            androidx.core.content.ContextCompat.startForegroundService(context, Intent(context, OverlayService::class.java))
        }

        fun stop(context: Context) {
            context.startService(Intent(context, OverlayService::class.java).setAction(ACTION_STOP))
        }
    }
}
