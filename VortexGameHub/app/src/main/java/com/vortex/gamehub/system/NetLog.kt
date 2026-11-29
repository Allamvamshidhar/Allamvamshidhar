package com.vortex.gamehub.system

import android.annotation.SuppressLint
import android.content.Context
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.net.wifi.WifiManager
import android.os.Build
import android.os.SystemClock
import android.telephony.CellSignalStrengthNr
import android.telephony.TelephonyManager
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import org.json.JSONArray
import org.json.JSONObject
import java.net.DatagramPacket
import java.net.DatagramSocket
import java.net.InetAddress
import java.net.SocketTimeoutException

/** One latency measurement. ms = -1 means the probe got no answer (packet loss). */
data class NetSample(val t: Long, val ms: Int, val net: String, val level: Int)

data class NetSummary(
    val count: Int, val avg: Int, val median: Int, val max: Int,
    val spikes: Int, val spikesNearSwitch: Int, val switches: Int, val lossPct: Int,
    val networks: String,
)

/** Latency probes: UDP DNS query (like ICMP ping, tiny, doubles as keep-alive) with TCP fallback. */
object NetProbe {
    private val query: ByteArray = byteArrayOf(
        0x56, 0x78, 0x01, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
        6, 'g'.code.toByte(), 'o'.code.toByte(), 'o'.code.toByte(), 'g'.code.toByte(), 'l'.code.toByte(), 'e'.code.toByte(),
        3, 'c'.code.toByte(), 'o'.code.toByte(), 'm'.code.toByte(), 0,
        0x00, 0x01, 0x00, 0x01
    )

    /** Round-trip time in ms, or -1 on timeout. Blocking. */
    fun ping(host: String): Int {
        val isDns = Net.SERVERS.any { it.ip == host }
        if (isDns) {
            try {
                DatagramSocket().use { s ->
                    s.soTimeout = 1000
                    val addr = InetAddress.getByName(host)
                    val t0 = SystemClock.elapsedRealtimeNanos()
                    s.send(DatagramPacket(query, query.size, addr, 53))
                    val buf = ByteArray(512)
                    s.receive(DatagramPacket(buf, buf.size))
                    return ((SystemClock.elapsedRealtimeNanos() - t0) / 1_000_000).toInt()
                }
            } catch (_: SocketTimeoutException) {
                return -1
            } catch (_: Exception) {
            }
        }
        return DeviceStats.ping(host, 1).ms
    }

    @Suppress("DEPRECATION")
    private fun wifiLevel(ctx: Context): Int {
        val wm = ctx.applicationContext.getSystemService(Context.WIFI_SERVICE) as WifiManager
        val rssi = wm.connectionInfo.rssi
        return if (Build.VERSION.SDK_INT >= 30) wm.calculateSignalLevel(rssi).coerceAtMost(4)
        else WifiManager.calculateSignalLevel(rssi, 5)
    }

    /** "Wi-Fi", "5G", "4G", "3G", "Mobile" or "Offline", plus signal level 0–4 (-1 unknown). */
    @SuppressLint("MissingPermission")
    fun network(ctx: Context): Pair<String, Int> {
        val cm = ctx.getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
        val caps = cm.getNetworkCapabilities(cm.activeNetwork) ?: return "Offline" to -1
        if (caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)) {
            val level = try { wifiLevel(ctx) } catch (_: Exception) { -1 }
            return "Wi-Fi" to level
        }
        if (caps.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR)) {
            val tm = ctx.getSystemService(Context.TELEPHONY_SERVICE) as TelephonyManager
            val strength = if (Build.VERSION.SDK_INT >= 28) runCatching { tm.signalStrength }.getOrNull() else null
            val level = strength?.level ?: -1
            val hasNr = if (Build.VERSION.SDK_INT >= 29)
                strength?.cellSignalStrengths?.any { it is CellSignalStrengthNr } == true else false
            val type = runCatching { tm.dataNetworkType }.getOrDefault(TelephonyManager.NETWORK_TYPE_UNKNOWN)
            val label = when (type) {
                TelephonyManager.NETWORK_TYPE_NR -> "5G"
                TelephonyManager.NETWORK_TYPE_LTE -> if (hasNr) "5G" else "4G"
                TelephonyManager.NETWORK_TYPE_HSPAP, TelephonyManager.NETWORK_TYPE_HSPA,
                TelephonyManager.NETWORK_TYPE_UMTS -> "3G"
                TelephonyManager.NETWORK_TYPE_UNKNOWN -> if (hasNr) "5G" else "Mobile"
                else -> "Mobile"
            }
            return label to level
        }
        return "Other" to -1
    }
}

/** Latency log of the current / last game session. */
object NetLog {
    private val _samples = MutableStateFlow<List<NetSample>>(emptyList())
    val samples: StateFlow<List<NetSample>> = _samples

    fun clear() { _samples.value = emptyList() }
    fun add(s: NetSample) { _samples.value = (_samples.value + s).takeLast(1800) }
    fun latest(): NetSample? = _samples.value.lastOrNull()

    fun save(ctx: Context) {
        val arr = JSONArray()
        _samples.value.forEach { arr.put(JSONObject().put("t", it.t).put("ms", it.ms).put("n", it.net).put("l", it.level)) }
        ctx.getSharedPreferences("netlog", Context.MODE_PRIVATE).edit().putString("last", arr.toString()).apply()
    }

    fun load(ctx: Context) {
        if (_samples.value.isNotEmpty()) return
        val s = ctx.getSharedPreferences("netlog", Context.MODE_PRIVATE).getString("last", null) ?: return
        _samples.value = runCatching {
            val a = JSONArray(s)
            (0 until a.length()).map { i ->
                val o = a.getJSONObject(i)
                NetSample(o.getLong("t"), o.getInt("ms"), o.getString("n"), o.getInt("l"))
            }
        }.getOrDefault(emptyList())
    }

    /** A spike is a reading well above the session's normal ping. */
    fun spikeThreshold(list: List<NetSample>): Int {
        val ok = list.filter { it.ms >= 0 }.map { it.ms }.sorted()
        if (ok.isEmpty()) return 150
        return maxOf(150, ok[ok.size / 2] * 5 / 2)
    }

    fun summarize(list: List<NetSample>): NetSummary? {
        if (list.isEmpty()) return null
        val ok = list.filter { it.ms >= 0 }
        val sorted = ok.map { it.ms }.sorted()
        val threshold = spikeThreshold(list)
        val switchTimes = list.zipWithNext().filter { (a, b) -> a.net != b.net }.map { it.second.t }
        val spikes = ok.filter { it.ms > threshold }
        val nearSwitch = spikes.count { s -> switchTimes.any { kotlin.math.abs(it - s.t) <= 6000 } }
        return NetSummary(
            count = list.size,
            avg = if (ok.isEmpty()) -1 else ok.sumOf { it.ms } / ok.size,
            median = if (sorted.isEmpty()) -1 else sorted[sorted.size / 2],
            max = sorted.lastOrNull() ?: -1,
            spikes = spikes.size,
            spikesNearSwitch = nearSwitch,
            switches = switchTimes.size,
            lossPct = (list.size - ok.size) * 100 / list.size,
            networks = list.map { it.net }.distinct().joinToString(" / "),
        )
    }
}

/** What the in-game Session Monitor shows. */
enum class Metric(val label: String) {
    FPS("FPS"), CPU_USAGE("CPU usage"), CPU_TEMP("CPU temp"), GPU("GPU usage"), RAM("RAM"),
    BATTERY("Battery"), BAT_TEMP("Battery temp"), PING("Ping"), NETWORK("Network"), CLOCK("Clock")
}

object Monitor {
    private fun prefs(ctx: Context) = ctx.getSharedPreferences("monitor", Context.MODE_PRIVATE)
    private val DEFAULT = listOf(Metric.FPS, Metric.CPU_TEMP, Metric.PING)

    fun metrics(ctx: Context): List<Metric> {
        val saved = prefs(ctx).getString("metrics", null) ?: return DEFAULT
        return saved.split(",").mapNotNull { n -> runCatching { Metric.valueOf(n) }.getOrNull() }
    }

    fun toggle(ctx: Context, m: Metric): List<Metric> {
        val cur = metrics(ctx).toMutableList()
        if (m in cur) cur.remove(m) else cur.add(m)
        val ordered = Metric.entries.filter { it in cur }
        prefs(ctx).edit().putString("metrics", ordered.joinToString(",") { it.name }).apply()
        return ordered
    }

    fun ramAvailable(ctx: Context) = prefs(ctx).getBoolean("ram_avail", false)
    fun setRamAvailable(ctx: Context, v: Boolean) = prefs(ctx).edit().putBoolean("ram_avail", v).apply()

    /** Latency Tuner: keep-alive probe every second during sessions (Wi-Fi and mobile data). */
    fun tuner(ctx: Context) = prefs(ctx).getBoolean("tuner", true)
    fun setTuner(ctx: Context, v: Boolean) = prefs(ctx).edit().putBoolean("tuner", v).apply()
}
