package com.vortex.gamehub.system

import android.app.ActivityManager
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.os.BatteryManager
import android.os.Environment
import android.os.StatFs
import android.os.SystemClock
import java.io.File
import java.net.InetSocketAddress
import java.net.Socket
import kotlin.math.roundToInt

data class Snapshot(
    val batteryPct: Int = -1,
    val batteryTempC: Float = Float.NaN,
    val charging: Boolean = false,
    val cpuTempC: Float = Float.NaN,
    val gpuTempC: Float = Float.NaN,
    val skinTempC: Float = Float.NaN,
    val cpuCurGhz: Float = Float.NaN,
    val cpuMaxGhz: Float = Float.NaN,
    val ramUsedMb: Long = 0,
    val ramTotalMb: Long = 0,
    val storageUsedPct: Int = -1,
    val storageTotalGb: Int = 0,
    val fps: Int = -1,
) {
    val ramPct get() = if (ramTotalMb > 0) (ramUsedMb * 100 / ramTotalMb).toInt() else 0
    val cpuPct get() = if (cpuCurGhz.isNaN() || cpuMaxGhz.isNaN() || cpuMaxGhz <= 0f) -1 else (cpuCurGhz * 100 / cpuMaxGhz).roundToInt()
}

data class PingResult(val ms: Int, val jitter: Int) {
    companion object { val NONE = PingResult(-1, 0) }
}

/** Collects live device stats. All functions block – call them off the main thread. */
class DeviceStats(private val ctx: Context) {

    private val fpsMeter = FpsMeter()
    private var temps = Temps()
    private var tempsAt = 0L
    private var topPkg: String? = null
    private var topAt = 0L

    private data class Temps(val cpu: Float = Float.NaN, val gpu: Float = Float.NaN, val skin: Float = Float.NaN)

    fun snapshot(withFps: Boolean = true, full: Boolean = true): Snapshot {
        val battery = ctx.registerReceiver(null, IntentFilter(Intent.ACTION_BATTERY_CHANGED))
        val level = battery?.getIntExtra(BatteryManager.EXTRA_LEVEL, -1) ?: -1
        val scale = battery?.getIntExtra(BatteryManager.EXTRA_SCALE, 100) ?: 100
        val temp = battery?.getIntExtra(BatteryManager.EXTRA_TEMPERATURE, Int.MIN_VALUE) ?: Int.MIN_VALUE
        val plugged = (battery?.getIntExtra(BatteryManager.EXTRA_PLUGGED, 0) ?: 0) != 0

        val am = ctx.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
        val mi = ActivityManager.MemoryInfo().also { am.getMemoryInfo(it) }

        val now = SystemClock.elapsedRealtime()
        if (now - tempsAt > 6000) { temps = readTemps(); tempsAt = now }
        val (cur, max) = if (full) cpuFreq() else Float.NaN to Float.NaN
        val (stPct, stGb) = if (full) storage() else -1 to 0

        return Snapshot(
            batteryPct = if (level >= 0) level * 100 / scale else -1,
            batteryTempC = if (temp == Int.MIN_VALUE) Float.NaN else temp / 10f,
            charging = plugged,
            cpuTempC = temps.cpu,
            gpuTempC = temps.gpu,
            skinTempC = temps.skin,
            cpuCurGhz = cur,
            cpuMaxGhz = max,
            ramUsedMb = (mi.totalMem - mi.availMem) / 1_048_576,
            ramTotalMb = mi.totalMem / 1_048_576,
            storageUsedPct = stPct,
            storageTotalGb = stGb,
            fps = if (withFps) fpsMeter.sample(foregroundPackage()) else -1,
        )
    }

    /** Package of the app on screen (game in a session first, else top activity via Shizuku). */
    fun foregroundPackage(): String? {
        GameSession.activePackage(ctx)?.let { return it } // no extra dumpsys during a game session
        val now = SystemClock.elapsedRealtime()
        if (now - topAt > 5000) {
            topAt = now
            topPkg = if (Shell.ready()) {
                val out = Shell.run("dumpsys activity activities | grep -E 'topResumedActivity|mResumedActivity'").out
                Regex("u\\d+ ([\\w.]+)/").find(out)?.groupValues?.get(1)
            } else null
        }
        return topPkg
    }

    // ---------------- temperatures ----------------

    /**
     * Thermal HAL via `dumpsys thermalservice` (works on Samsung / Android 16 where the
     * /sys/class/thermal files are blocked). Types: 0 CPU, 1 GPU, 3 SKIN.
     */
    private fun readTemps(): Temps {
        if (Shell.ready()) {
            val out = Shell.run("dumpsys thermalservice").out
            val section = out.substringAfter("Current temperatures from HAL", out)
                .substringBefore("Current cooling devices")
            val rx = Regex("mValue=(-?[\\d.]+),\\s*mType=(-?\\d+)")
            val byType = rx.findAll(section).mapNotNull { m ->
                val v = m.groupValues[1].toFloatOrNull() ?: return@mapNotNull null
                val t = m.groupValues[2].toIntOrNull() ?: return@mapNotNull null
                if (v in 5f..130f) t to v else null
            }.groupBy({ it.first }, { it.second })
            val t = Temps(
                cpu = byType[0]?.maxOrNull() ?: Float.NaN,
                gpu = byType[1]?.maxOrNull() ?: Float.NaN,
                skin = byType[3]?.maxOrNull() ?: Float.NaN,
            )
            if (!t.cpu.isNaN()) return t
            val sys = readZones(viaShell = true)
            return t.copy(cpu = sys)
        }
        return Temps(cpu = readZones(viaShell = false))
    }

    private fun readZones(viaShell: Boolean): Float {
        val lines: List<String> = if (viaShell) {
            Shell.get("for z in /sys/class/thermal/thermal_zone*; do echo \"\$(cat \$z/type) \$(cat \$z/temp)\"; done 2>/dev/null")
                ?.lines() ?: emptyList()
        } else {
            (File("/sys/class/thermal").listFiles()?.filter { it.name.startsWith("thermal_zone") } ?: emptyList())
                .mapNotNull { z ->
                    runCatching { File(z, "type").readText().trim() + " " + File(z, "temp").readText().trim() }.getOrNull()
                }
        }
        return lines.mapNotNull { line ->
            val parts = line.trim().split(" ")
            if (parts.size < 2) return@mapNotNull null
            val type = parts[0].lowercase()
            if (!(type.contains("cpu") || type.contains("soc") || type.contains("tsens") || type.contains("big"))) return@mapNotNull null
            val raw = parts[1].toLongOrNull() ?: return@mapNotNull null
            val c = if (raw > 1000) raw / 1000f else raw.toFloat()
            c.takeIf { it in 5f..130f }
        }.maxOrNull() ?: Float.NaN
    }

    // ---------------- CPU / storage ----------------

    /** Average current core frequency and highest max frequency, in GHz. */
    private fun cpuFreq(): Pair<Float, Float> {
        val cpus = File("/sys/devices/system/cpu").listFiles { f -> f.name.matches(Regex("cpu\\d+")) } ?: emptyArray()
        var cur = cpus.mapNotNull { runCatching { File(it, "cpufreq/scaling_cur_freq").readText().trim().toLong() }.getOrNull() }
        var max = cpus.mapNotNull { runCatching { File(it, "cpufreq/cpuinfo_max_freq").readText().trim().toLong() }.getOrNull() }
        if ((cur.isEmpty() || max.isEmpty()) && Shell.ready()) {
            cur = Shell.get("cat /sys/devices/system/cpu/cpu*/cpufreq/scaling_cur_freq")?.lines()?.mapNotNull { it.trim().toLongOrNull() } ?: emptyList()
            max = Shell.get("cat /sys/devices/system/cpu/cpu*/cpufreq/cpuinfo_max_freq")?.lines()?.mapNotNull { it.trim().toLongOrNull() } ?: emptyList()
        }
        val c = if (cur.isEmpty()) Float.NaN else cur.average().toFloat() / 1_000_000f
        val m = if (max.isEmpty()) Float.NaN else max.max() / 1_000_000f
        return c to m
    }

    private fun storage(): Pair<Int, Int> = try {
        val st = StatFs(Environment.getDataDirectory().path)
        val total = st.totalBytes
        val free = st.availableBytes
        ((total - free) * 100 / total).toInt() to (total / 1_000_000_000L).toInt()
    } catch (_: Exception) {
        -1 to 0
    }

    // ---------------- network ----------------

    companion object {
        /** TCP handshake time (≈ one round trip). Median of [samples] to ignore single Wi-Fi spikes. */
        fun ping(host: String, samples: Int = 3): PingResult {
            val results = (1..samples).mapNotNull { connectOnce(host) }
            if (results.isEmpty()) return PingResult.NONE
            val sorted = results.sorted()
            return PingResult(sorted[sorted.size / 2], sorted.last() - sorted.first())
        }

        private fun connectOnce(host: String): Int? {
            for (port in intArrayOf(443, 53)) {
                try {
                    Socket().use { s ->
                        s.tcpNoDelay = true
                        val t0 = SystemClock.elapsedRealtimeNanos()
                        s.connect(InetSocketAddress(host, port), 1500)
                        return ((SystemClock.elapsedRealtimeNanos() - t0) / 1_000_000).toInt()
                    }
                } catch (_: Exception) {
                }
            }
            return null
        }
    }
}

/**
 * FPS of the app on screen. Counts frames that SurfaceFlinger presented for the app's
 * layer since the previous sample (`dumpsys SurfaceFlinger --latency`), so it does not
 * depend on comparing clocks. Fallback: the global page-flip counter. Needs Shizuku.
 */
class FpsMeter {
    private var layerPkg: String? = null
    private var layer: String? = null
    private var lastTs = 0L            // newest frame timestamp seen on `layer`
    private var lastAt = 0L            // when we sampled it
    private var idleSamples = 0
    private var lastCount = -1L
    private var lastTime = 0L
    private val flipRx = Regex("Parcel\\(\\s*([0-9a-fA-F]+)")

    fun sample(pkg: String?): Int {
        if (!Shell.ready()) return -1
        if (pkg != null) layerFps(pkg)?.let { return it }
        return flipFps()
    }

    private fun layerFps(pkg: String): Int? {
        if (pkg != layerPkg || layer == null || idleSamples >= 3) {
            layerPkg = pkg
            layer = pickLayer(pkg) ?: return null
            lastTs = frames(layer!!).maxOrNull() ?: 0L
            lastAt = SystemClock.elapsedRealtime()
            idleSamples = 0
            return null // need two samples
        }
        val ts = frames(layer!!)
        if (ts.isEmpty()) { idleSamples = 3; return null }
        val now = SystemClock.elapsedRealtime()
        val newFrames = ts.count { it > lastTs }
        val dt = (now - lastAt).coerceAtLeast(1)
        lastTs = maxOf(lastTs, ts.max())
        lastAt = now
        if (newFrames == 0) idleSamples++ else idleSamples = 0
        // The buffer only keeps ~127 frames, so cap the window it can represent.
        return (newFrames * 1000L / dt).toInt().coerceIn(0, 240)
    }

    /**
     * Layer names for [pkg] that can hold frames. Android 15/16 prints
     * `RequestedLayerState{<name>#<id> parentId=… }`, older versions print the bare name.
     */
    fun candidates(pkg: String): List<String> {
        val nameRx = Regex("^(.*?#\\d+)(?=[ }]|$)")
        val names = Shell.run("dumpsys SurfaceFlinger --list").out.lines().mapNotNull { raw ->
            val l = raw.trim()
            val name = if (l.startsWith("RequestedLayerState{")) {
                nameRx.find(l.removePrefix("RequestedLayerState{"))?.groupValues?.get(1)
            } else l
            name?.takeIf {
                it.contains(pkg) && !it.contains("InputSink") && !it.contains("Background") &&
                        !it.contains("Bounds") && !it.startsWith("ActivityRecord{")
            }
        }
        val sv = names.filter { it.contains("SurfaceView") }
        return (sv.filter { it.contains("BLAST") } + sv + names.filter { it.contains("BLAST") } + names).distinct().take(6)
    }

    /** Candidate layer that is actually receiving frames right now. */
    private fun pickLayer(pkg: String): String? {
        val cands = candidates(pkg)
        if (cands.isEmpty()) return null
        val first = cands.associateWith { frames(it).maxOrNull() ?: 0L }
        Thread.sleep(120)
        val best = cands.maxByOrNull { c ->
            val f = frames(c)
            val before = first[c] ?: 0L
            f.count { it > before } * 10 + if (f.isNotEmpty()) 1 else 0
        }
        return best?.takeIf { frames(it).isNotEmpty() }
    }

    fun lastLayer(): String? = layer

    fun frames(layer: String): List<Long> {
        val quoted = "'" + layer.replace("'", "'\\''") + "'"
        val rows = Shell.run("dumpsys SurfaceFlinger --latency $quoted").out.lines().drop(1)
            .map { it.trim().split(Regex("\\s+")) }
            .filter { it.size >= 3 }
        fun col(i: Int) = rows.mapNotNull { r -> r[i].toLongOrNull()?.takeIf { it > 0 && it != Long.MAX_VALUE } }
        return col(1).ifEmpty { col(0) }
    }

    private var flipBlocked = false

    private fun flipFps(): Int {
        if (flipBlocked) return -1
        val out = Shell.run("service call SurfaceFlinger 1013").out
        if (out.contains("not permitted", ignoreCase = true)) { flipBlocked = true; return -1 }
        val count = flipRx.find(out)?.groupValues?.get(1)?.toLongOrNull(16) ?: return -1
        val now = SystemClock.elapsedRealtime()
        val fps = if (lastCount >= 0 && now > lastTime) {
            ((count - lastCount) * 1000 / (now - lastTime)).toInt().coerceIn(0, 240)
        } else -1
        lastCount = count
        lastTime = now
        return fps
    }
}
