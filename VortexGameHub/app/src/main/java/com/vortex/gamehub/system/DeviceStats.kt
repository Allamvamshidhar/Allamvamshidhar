package com.vortex.gamehub.system

import android.app.ActivityManager
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.BatteryManager
import android.os.SystemClock
import java.io.File
import java.net.InetSocketAddress
import java.net.Socket

data class Snapshot(
    val batteryPct: Int = -1,
    val batteryTempC: Float = Float.NaN,
    val charging: Boolean = false,
    val cpuTempC: Float = Float.NaN,
    val ramUsedMb: Long = 0,
    val ramTotalMb: Long = 0,
    val fps: Int = -1,
    val pingMs: Int = -1,
)

/** Collects live device stats. All functions block – call them off the main thread. */
class DeviceStats(private val ctx: Context) {

    private val fpsMeter = FpsMeter()
    private var thermalZones: List<File>? = null

    fun snapshot(withFps: Boolean = true, withPing: Boolean = false): Snapshot {
        val battery = ctx.registerReceiver(null, IntentFilter(Intent.ACTION_BATTERY_CHANGED))
        val level = battery?.getIntExtra(BatteryManager.EXTRA_LEVEL, -1) ?: -1
        val scale = battery?.getIntExtra(BatteryManager.EXTRA_SCALE, 100) ?: 100
        val temp = battery?.getIntExtra(BatteryManager.EXTRA_TEMPERATURE, Int.MIN_VALUE) ?: Int.MIN_VALUE
        val plugged = (battery?.getIntExtra(BatteryManager.EXTRA_PLUGGED, 0) ?: 0) != 0

        val am = ctx.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
        val mi = ActivityManager.MemoryInfo().also { am.getMemoryInfo(it) }

        return Snapshot(
            batteryPct = if (level >= 0) level * 100 / scale else -1,
            batteryTempC = if (temp == Int.MIN_VALUE) Float.NaN else temp / 10f,
            charging = plugged,
            cpuTempC = cpuTemp(),
            ramUsedMb = (mi.totalMem - mi.availMem) / 1_048_576,
            ramTotalMb = mi.totalMem / 1_048_576,
            fps = if (withFps) fpsMeter.sample() else -1,
            pingMs = if (withPing) ping() else -1,
        )
    }

    /** Hottest CPU-ish thermal zone. Direct read first, Shizuku as fallback (SELinux often blocks apps). */
    private fun cpuTemp(): Float {
        val direct = readZonesDirect()
        if (!direct.isNaN()) return direct
        if (!Shell.ready()) return Float.NaN
        val out = Shell.get(
            "for z in /sys/class/thermal/thermal_zone*; do echo \"\$(cat \$z/type) \$(cat \$z/temp)\"; done 2>/dev/null"
        ) ?: return Float.NaN
        return out.lines().mapNotNull { line ->
            val parts = line.trim().split(" ")
            if (parts.size < 2 || !isCpuZone(parts[0])) null else normalize(parts[1].toLongOrNull())
        }.maxOrNull() ?: Float.NaN
    }

    private fun readZonesDirect(): Float {
        val zones = thermalZones ?: (File("/sys/class/thermal").listFiles()
            ?.filter { it.name.startsWith("thermal_zone") } ?: emptyList()).also { thermalZones = it }
        return zones.mapNotNull { z ->
            try {
                val type = File(z, "type").readText().trim()
                if (!isCpuZone(type)) null else normalize(File(z, "temp").readText().trim().toLongOrNull())
            } catch (_: Exception) {
                null
            }
        }.maxOrNull() ?: Float.NaN
    }

    private fun isCpuZone(type: String): Boolean {
        val t = type.lowercase()
        return t.contains("cpu") || t.contains("soc") || t.contains("tsens") || t.contains("big") || t.contains("mtktscpu")
    }

    private fun normalize(raw: Long?): Float? {
        raw ?: return null
        val c = if (raw > 1000) raw / 1000f else raw.toFloat()
        return c.takeIf { it in 5f..130f }
    }

    /** Real network latency: TCP connect time to Cloudflare DNS. */
    fun ping(): Int = try {
        Socket().use { s ->
            val t0 = SystemClock.elapsedRealtimeNanos()
            s.connect(InetSocketAddress("1.1.1.1", 443), 1500)
            ((SystemClock.elapsedRealtimeNanos() - t0) / 1_000_000).toInt()
        }
    } catch (_: Exception) {
        -1
    }
}

/**
 * Whole-screen FPS using SurfaceFlinger's page-flip counter (transaction 1013).
 * Needs Shizuku. Returns -1 when unavailable.
 */
class FpsMeter {
    private var lastCount = -1L
    private var lastTime = 0L
    private val regex = Regex("Parcel\\(\\s*([0-9a-fA-F]+)")

    fun sample(): Int {
        if (!Shell.ready()) return -1
        val out = Shell.run("service call SurfaceFlinger 1013").out
        val count = regex.find(out)?.groupValues?.get(1)?.toLongOrNull(16) ?: return -1
        val now = SystemClock.elapsedRealtime()
        val fps = if (lastCount >= 0 && now > lastTime) {
            ((count - lastCount) * 1000 / (now - lastTime)).toInt().coerceIn(0, 240)
        } else -1
        lastCount = count
        lastTime = now
        return fps
    }
}
