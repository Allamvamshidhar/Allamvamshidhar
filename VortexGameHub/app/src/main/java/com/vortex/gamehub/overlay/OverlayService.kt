package com.vortex.gamehub.overlay

import android.annotation.SuppressLint
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Intent
import android.content.pm.ServiceInfo
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.IBinder
import android.provider.Settings
import android.util.TypedValue
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.widget.LinearLayout
import android.widget.TextView
import androidx.core.app.NotificationCompat
import androidx.core.app.ServiceCompat
import com.vortex.gamehub.MainActivity
import com.vortex.gamehub.R
import android.net.wifi.WifiManager
import com.vortex.gamehub.system.DeviceStats
import com.vortex.gamehub.system.Net
import com.vortex.gamehub.system.GameSession
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/** Small draggable pill shown on top of the game: FPS · CPU temp · battery · RAM · ping. */
class OverlayService : Service() {

    private lateinit var wm: WindowManager
    private var root: View? = null
    private var statsView: TextView? = null
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    private var wifiLocks: List<WifiManager.WifiLock> = emptyList()

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        startAsForeground()
        wm = getSystemService(WINDOW_SERVICE) as WindowManager
        holdLowLatencyWifi()
        if (Settings.canDrawOverlays(this)) addOverlay() else stopSelf()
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

    private fun startAsForeground() {
        val nm = getSystemService(NOTIFICATION_SERVICE) as NotificationManager
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            nm.createNotificationChannel(
                NotificationChannel("session", "Game session", NotificationManager.IMPORTANCE_LOW)
            )
        }
        val open = PendingIntent.getActivity(
            this, 0, Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        val notif: Notification = NotificationCompat.Builder(this, "session")
            .setSmallIcon(R.drawable.ic_stat)
            .setContentTitle("Vortex game session")
            .setContentText("Boost active – tap ✕ on the overlay to end")
            .setContentIntent(open)
            .setOngoing(true)
            .build()
        val type = if (Build.VERSION.SDK_INT >= 34) ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE else 0
        ServiceCompat.startForeground(this, 7, notif, type)
    }

    private fun dp(v: Int) = TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v.toFloat(), resources.displayMetrics).toInt()

    @SuppressLint("ClickableViewAccessibility", "SetTextI18n")
    private fun addOverlay() {
        val bar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(10), dp(4), dp(4), dp(4))
            background = GradientDrawable().apply {
                cornerRadius = dp(20).toFloat()
                setColor(Color.argb(190, 11, 11, 20))
                setStroke(dp(1), Color.argb(200, 139, 92, 246))
            }
        }
        val stats = TextView(this).apply {
            setTextColor(Color.WHITE)
            textSize = 11f
            typeface = Typeface.MONOSPACE
            text = "Vortex…"
        }
        val close = TextView(this).apply {
            text = "  ✕  "
            setTextColor(Color.rgb(34, 211, 238))
            textSize = 13f
            setOnClickListener {
                scope.launch {
                    withContext(Dispatchers.IO) { GameSession.end(this@OverlayService) }
                    stopSelf()
                }
            }
        }
        bar.addView(stats)
        bar.addView(close)

        val lp = WindowManager.LayoutParams(
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
            PixelFormat.TRANSLUCENT
        ).apply {
            gravity = Gravity.TOP or Gravity.START
            x = dp(12); y = dp(36)
        }

        // Drag to move
        var sx = 0; var sy = 0; var tx = 0f; var ty = 0f
        stats.setOnTouchListener { _, ev ->
            when (ev.action) {
                MotionEvent.ACTION_DOWN -> { sx = lp.x; sy = lp.y; tx = ev.rawX; ty = ev.rawY; true }
                MotionEvent.ACTION_MOVE -> {
                    lp.x = sx + (ev.rawX - tx).toInt(); lp.y = sy + (ev.rawY - ty).toInt()
                    wm.updateViewLayout(bar, lp); true
                }
                else -> false
            }
        }

        wm.addView(bar, lp)
        root = bar
        statsView = stats
        startUpdates()
    }

    @SuppressLint("SetTextI18n")
    private fun startUpdates() {
        val collector = DeviceStats(this)
        scope.launch {
            var tick = 0
            var ping = -1
            while (isActive) {
                val s = withContext(Dispatchers.IO) {
                    // A ping every 2 s doubles as a keep-alive so the radio never dozes off.
                    if (tick % 2 == 0) ping = DeviceStats.ping(Net.pingTarget(this@OverlayService), 3).ms
                    collector.snapshot(withFps = true)
                }
                tick++
                val parts = mutableListOf<String>()
                parts += if (s.fps >= 0) "${s.fps} FPS" else "-- FPS"
                if (!s.cpuTempC.isNaN()) parts += "CPU ${s.cpuTempC.toInt()}°"
                if (!s.batteryTempC.isNaN()) parts += "BAT ${s.batteryTempC.toInt()}°"
                if (s.batteryPct >= 0) parts += "${s.batteryPct}%${if (s.charging) "⚡" else ""}"
                parts += "RAM ${s.ramPct}%"
                if (ping >= 0) parts += "${ping}ms"
                statsView?.text = parts.joinToString(" · ")
                delay(1000)
            }
        }
    }

    override fun onDestroy() {
        scope.cancel()
        wifiLocks.forEach { runCatching { if (it.isHeld) it.release() } }
        root?.let { runCatching { wm.removeView(it) } }
        root = null
        super.onDestroy()
    }
}
