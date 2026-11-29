package com.vortex.gamehub.overlay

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
import android.net.wifi.WifiManager
import android.os.Build
import android.os.IBinder
import android.provider.Settings
import android.text.TextUtils
import android.util.TypedValue
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.widget.LinearLayout
import android.widget.TextView
import androidx.core.app.NotificationCompat
import androidx.core.app.ServiceCompat
import androidx.core.content.ContextCompat
import com.vortex.gamehub.MainActivity
import com.vortex.gamehub.R
import com.vortex.gamehub.system.DeviceStats
import com.vortex.gamehub.system.GameSession
import com.vortex.gamehub.system.Metric
import com.vortex.gamehub.system.Monitor
import com.vortex.gamehub.system.Net
import com.vortex.gamehub.system.NetLog
import com.vortex.gamehub.system.NetProbe
import com.vortex.gamehub.system.NetSample
import android.os.SystemClock
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import kotlin.math.abs

/**
 * Runs for the whole game session: holds low-latency Wi-Fi and (optionally) shows a small
 * draggable stats pill. ✕ only hides the pill – the session keeps running until it is
 * ended from the notification or the Boost tab.
 */
class OverlayService : Service() {

    companion object {
        const val ACTION_SHOW = "show"
        const val ACTION_HIDE = "hide"
        const val ACTION_END = "end"

        fun start(ctx: Context, show: Boolean) {
            val i = Intent(ctx, OverlayService::class.java).setAction(if (show) ACTION_SHOW else ACTION_HIDE)
            ContextCompat.startForegroundService(ctx, i)
        }
    }

    private lateinit var wm: WindowManager
    private var root: View? = null
    private var statsView: TextView? = null
    private var full = false
    private var pollJob: Job? = null
    private var netJob: Job? = null
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    private var wifiLocks: List<WifiManager.WifiLock> = emptyList()

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        wm = getSystemService(WINDOW_SERVICE) as WindowManager
        startAsForeground(false)
        holdLowLatencyWifi()
        startNetLoop()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        when (intent?.action) {
            ACTION_HIDE -> hideOverlay()
            ACTION_END -> {
                scope.launch {
                    withContext(Dispatchers.IO) { GameSession.end(this@OverlayService) }
                    stopSelf()
                }
            }
            else -> showOverlay()
        }
        return START_NOT_STICKY
    }

    /** Stops Wi-Fi power-save while gaming – the main cause of random ping spikes. */
    private fun holdLowLatencyWifi() {
        try {
            val wifi = applicationContext.getSystemService(WIFI_SERVICE) as WifiManager
            val locks = mutableListOf<WifiManager.WifiLock>()
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                locks += wifi.createWifiLock(WifiManager.WIFI_MODE_FULL_LOW_LATENCY, "vortex:lowlatency")
            }
            @Suppress("DEPRECATION")
            locks += wifi.createWifiLock(WifiManager.WIFI_MODE_FULL_HIGH_PERF, "vortex:highperf")
            locks.forEach { it.setReferenceCounted(false); it.acquire() }
            wifiLocks = locks
        } catch (_: Exception) {
        }
    }

    private fun action(action: String, code: Int) = PendingIntent.getService(
        this, code, Intent(this, OverlayService::class.java).setAction(action),
        PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
    )

    private fun startAsForeground(overlayVisible: Boolean) {
        val nm = getSystemService(NOTIFICATION_SERVICE) as NotificationManager
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            nm.createNotificationChannel(NotificationChannel("session", "Game session", NotificationManager.IMPORTANCE_LOW))
        }
        val open = PendingIntent.getActivity(
            this, 0, Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        val notif: Notification = NotificationCompat.Builder(this, "session")
            .setSmallIcon(R.drawable.ic_stat)
            .setContentTitle("Vortex game session")
            .setContentText("Low-latency Wi-Fi on")
            .setContentIntent(open)
            .setOngoing(true)
            .addAction(0, if (overlayVisible) "Hide stats" else "Show stats",
                if (overlayVisible) action(ACTION_HIDE, 1) else action(ACTION_SHOW, 2))
            .addAction(0, "End session", action(ACTION_END, 3))
            .build()
        val type = if (Build.VERSION.SDK_INT >= 34) ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE else 0
        ServiceCompat.startForeground(this, 7, notif, type)
    }

    private fun dp(v: Int) = TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v.toFloat(), resources.displayMetrics).toInt()

    @SuppressLint("ClickableViewAccessibility", "SetTextI18n")
    private fun showOverlay() {
        if (root != null || !Settings.canDrawOverlays(this)) return
        val bar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(2), dp(2), dp(10), dp(2))
            background = GradientDrawable().apply {
                cornerRadius = dp(14).toFloat()
                setColor(Color.argb(170, 11, 11, 20))
                setStroke(dp(1), Color.argb(160, 139, 92, 246))
            }
        }
        val close = TextView(this).apply {
            text = "✕"
            setTextColor(Color.rgb(34, 211, 238))
            textSize = 12f
            gravity = Gravity.CENTER
            setPadding(dp(8), dp(4), dp(6), dp(4))
            setOnClickListener { hideOverlay() }
        }
        val stats = TextView(this).apply {
            setTextColor(Color.WHITE)
            textSize = 10f
            typeface = Typeface.MONOSPACE
            isSingleLine = true
            maxLines = 1
            ellipsize = TextUtils.TruncateAt.END
            text = "Vortex"
        }
        bar.addView(close)
        bar.addView(stats)

        val lp = WindowManager.LayoutParams(
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
            PixelFormat.TRANSLUCENT
        ).apply {
            gravity = Gravity.TOP or Gravity.START
            x = dp(8); y = dp(8)
        }

        // Drag to move, tap to switch between mini and full stats.
        var sx = 0; var sy = 0; var tx = 0f; var ty = 0f; var moved = false
        stats.setOnTouchListener { _, ev ->
            when (ev.action) {
                MotionEvent.ACTION_DOWN -> { sx = lp.x; sy = lp.y; tx = ev.rawX; ty = ev.rawY; moved = false; true }
                MotionEvent.ACTION_MOVE -> {
                    val dx = ev.rawX - tx; val dy = ev.rawY - ty
                    if (abs(dx) > dp(6) || abs(dy) > dp(6)) moved = true
                    if (moved) { lp.x = sx + dx.toInt(); lp.y = sy + dy.toInt(); wm.updateViewLayout(bar, lp) }
                    true
                }
                MotionEvent.ACTION_UP -> { if (!moved) full = !full; true }
                else -> false
            }
        }

        wm.addView(bar, lp)
        root = bar
        statsView = stats
        startAsForeground(true)
        startPolling()
    }

    private fun hideOverlay() {
        pollJob?.cancel(); pollJob = null
        root?.let { runCatching { wm.removeView(it) } }
        root = null; statsView = null
        if (GameSession.activePackage(this) == null) stopSelf() else startAsForeground(false)
    }

    /**
     * Latency log + Latency Tuner: one tiny UDP probe every 1 s (tuner on) or 2 s, for the whole
     * session, on Wi-Fi and mobile data. Keeps the radio awake and records spikes with network type.
     */
    private fun startNetLoop() {
        NetLog.clear()
        netJob = scope.launch {
            while (isActive) {
                val t0 = SystemClock.elapsedRealtime()
                val sample = withContext(Dispatchers.IO) {
                    val (net, level) = NetProbe.network(this@OverlayService)
                    val ms = if (net == "Offline") -1 else NetProbe.ping(Net.pingTarget(this@OverlayService))
                    NetSample(System.currentTimeMillis(), ms, net, level)
                }
                NetLog.add(sample)
                val interval = if (Monitor.tuner(this@OverlayService)) 1000L else 2000L
                delay((interval - (SystemClock.elapsedRealtime() - t0)).coerceAtLeast(200))
            }
        }
    }

    @SuppressLint("SetTextI18n")
    private fun startPolling() {
        val collector = DeviceStats(this)
        val clock = SimpleDateFormat("HH:mm", Locale.getDefault())
        pollJob?.cancel()
        pollJob = scope.launch {
            while (isActive) {
                val metrics = Monitor.metrics(this@OverlayService)
                val ramAvail = Monitor.ramAvailable(this@OverlayService)
                val parts = withContext(Dispatchers.IO) {
                    val s = collector.snapshot(withFps = Metric.FPS in metrics, full = false)
                    val net = NetLog.latest()
                    metrics.mapNotNull { m ->
                        when (m) {
                            Metric.FPS -> if (s.fps >= 0) "${s.fps} FPS" else "-- FPS"
                            Metric.CPU_USAGE -> collector.cpuUsage().takeIf { it >= 0 }?.let { "CPU $it%" }
                            Metric.CPU_TEMP -> s.cpuTempC.takeIf { !it.isNaN() }?.let { "${it.toInt()}°" }
                            Metric.GPU -> collector.gpuUsage().takeIf { it >= 0 }?.let { "GPU $it%" }
                            Metric.RAM -> if (ramAvail) "RAM %.1fG free".format((s.ramTotalMb - s.ramUsedMb) / 1024f) else "RAM ${s.ramPct}%"
                            Metric.BATTERY -> s.batteryPct.takeIf { it >= 0 }?.let { "$it%${if (s.charging) "⚡" else ""}" }
                            Metric.BAT_TEMP -> s.batteryTempC.takeIf { !it.isNaN() }?.let { "BAT ${it.toInt()}°" }
                            Metric.PING -> net?.let { if (it.ms >= 0) "${it.ms}ms" else "loss" }
                            Metric.NETWORK -> net?.let { n -> n.net + if (n.level >= 0) " " + "▂▄▆█".take(n.level.coerceIn(1, 4)) else "" }
                            Metric.CLOCK -> clock.format(Date())
                        }
                    }
                }
                val shown = if (full) parts else parts.take(3)
                statsView?.text = shown.ifEmpty { listOf("Vortex") }.joinToString(" · ")
                delay(2000)
            }
        }
    }

    override fun onDestroy() {
        NetLog.save(this)
        scope.cancel()
        root?.let { runCatching { wm.removeView(it) } }
        root = null
        wifiLocks.forEach { runCatching { if (it.isHeld) it.release() } }
        super.onDestroy()
    }
}
