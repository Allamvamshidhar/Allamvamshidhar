package com.vortex.gamehub.system

import android.content.Context
import android.os.Build
import android.os.Process

/** DNS servers offered by the latency tuner. `dot` = hostname for Android's Private DNS (DNS-over-TLS). */
data class DnsServer(val name: String, val ip: String, val dot: String?)

object Net {
    val SERVERS = listOf(
        DnsServer("Cloudflare", "1.1.1.1", "one.one.one.one"),
        DnsServer("Google", "8.8.8.8", "dns.google"),
        DnsServer("Quad9", "9.9.9.9", "dns.quad9.net"),
        DnsServer("AdGuard", "94.140.14.14", "dns.adguard-dns.com"),
        DnsServer("OpenDNS", "208.67.222.222", null),
    )

    private fun prefs(ctx: Context) = ctx.getSharedPreferences("net", Context.MODE_PRIVATE)

    /** Host used for the ping shown on the Boost tab and overlay. */
    fun pingTarget(ctx: Context): String = prefs(ctx).getString("target", "1.1.1.1") ?: "1.1.1.1"
    fun setPingTarget(ctx: Context, host: String) = prefs(ctx).edit().putString("target", host.trim()).apply()

    /** Current Private DNS: "off", "opportunistic" (Automatic) or the hostname in use. */
    fun privateDns(): String? {
        if (!Shell.ready()) return null
        val mode = Shell.get("settings get global private_dns_mode") ?: "opportunistic"
        return if (mode == "hostname") Shell.get("settings get global private_dns_specifier") ?: "hostname" else mode
    }

    /** host = null → back to Automatic. Saves the user's original setting the first time. */
    fun setPrivateDns(ctx: Context, host: String?): String {
        if (!Shell.ready()) return "Shizuku not ready"
        val p = prefs(ctx)
        if (!p.contains("orig_mode")) {
            p.edit()
                .putString("orig_mode", Shell.get("settings get global private_dns_mode") ?: "")
                .putString("orig_spec", Shell.get("settings get global private_dns_specifier") ?: "")
                .apply()
        }
        return if (host == null) {
            Shell.run("settings put global private_dns_mode opportunistic")
            "Private DNS: Automatic"
        } else {
            Shell.run("settings put global private_dns_specifier $host")
            val r = Shell.run("settings put global private_dns_mode hostname")
            if (r.ok) "Private DNS: $host" else "Failed: ${r.text}"
        }
    }

    fun restorePrivateDns(ctx: Context) {
        val p = prefs(ctx)
        if (!p.contains("orig_mode") || !Shell.ready()) return
        val mode = p.getString("orig_mode", "").orEmpty()
        val spec = p.getString("orig_spec", "").orEmpty()
        if (spec.isNotBlank()) Shell.run("settings put global private_dns_specifier $spec")
        if (mode.isBlank()) Shell.run("settings delete global private_dns_mode")
        else Shell.run("settings put global private_dns_mode $mode")
        p.edit().remove("orig_mode").remove("orig_spec").apply()
    }
}

/** Display & touch tools (need Shizuku). */
object Display {
    data class Info(val w: Int, val h: Int, val density: Int, val physW: Int, val physH: Int, val physDensity: Int) {
        val dp get() = if (density > 0) w * 160 / density else 0
        val scalePct get() = if (physW > 0) w * 100 / physW else 100
    }

    fun info(): Info? {
        if (!Shell.ready()) return null
        val size = Shell.run("wm size").out
        val dens = Shell.run("wm density").out
        val sz = Regex("(\\d+)x(\\d+)")
        val phys = Regex("Physical size: (\\d+)x(\\d+)").find(size)
        val over = Regex("Override size: (\\d+)x(\\d+)").find(size)
        val pd = Regex("Physical density: (\\d+)").find(dens)?.groupValues?.get(1)?.toIntOrNull() ?: 0
        val od = Regex("Override density: (\\d+)").find(dens)?.groupValues?.get(1)?.toIntOrNull()
        val p = phys ?: sz.find(size) ?: return null
        val pw = p.groupValues[1].toInt(); val ph = p.groupValues[2].toInt()
        val w = over?.groupValues?.get(1)?.toInt() ?: pw
        val h = over?.groupValues?.get(2)?.toInt() ?: ph
        return Info(w, h, od ?: pd, pw, ph, pd)
    }

    /** Scales resolution AND density together so the layout stays the same, just rendered with fewer pixels. */
    fun applyScale(pct: Int): String {
        val i = info() ?: return "Shizuku not ready"
        if (pct >= 100) return reset()
        val w = i.physW * pct / 100 / 2 * 2
        val h = i.physH * pct / 100 / 2 * 2
        val d = i.physDensity * pct / 100
        Shell.run("wm size ${w}x$h")
        Shell.run("wm density $d")
        return "Resolution ${w}x$h · density $d"
    }

    fun reset(): String {
        Shell.run("wm size reset")
        Shell.run("wm density reset")
        return "Resolution restored"
    }

    fun setSize(w: Int, h: Int) = Shell.run("wm size ${w}x$h")
    fun setDensity(d: Int) = Shell.run("wm density $d")

    /** Puts size and density back exactly as they were in [prev]. */
    fun restore(prev: Info) {
        if (prev.w == prev.physW && prev.h == prev.physH) Shell.run("wm size reset") else setSize(prev.w, prev.h)
        if (prev.density == prev.physDensity) Shell.run("wm density reset") else setDensity(prev.density)
    }

    // ---- navigation mode (AOSP overlays; Samsung also uses its own gesture flag) ----
    const val NAV_PREFIX = "com.android.internal.systemui.navbar."
    val NAV_MODES = listOf("threebutton" to "3-Button", "twobutton" to "2-Button", "gestural" to "Gestural")

    /** Available modes → enabled. */
    fun navModes(): Map<String, Boolean> {
        val out = Shell.run("cmd overlay list android").out + "\n" + Shell.run("cmd overlay list").out
        val res = linkedMapOf<String, Boolean>()
        Regex("\\[([ x])\\]\\s+" + Regex.escape(NAV_PREFIX) + "(\\w+)").findAll(out).forEach { m ->
            val key = m.groupValues[2]
            if (NAV_MODES.any { it.first == key }) res[key] = (res[key] ?: false) || m.groupValues[1] == "x"
        }
        return res
    }

    fun setNav(mode: String): String {
        val r = Shell.run("cmd overlay enable-exclusive --category $NAV_PREFIX$mode")
        if (Build.MANUFACTURER.equals("samsung", ignoreCase = true)) {
            Shell.run("settings put global navigation_bar_gesture_while_hidden ${if (mode == "gestural") 1 else 0}")
        }
        return if (r.ok) "Navigation: $mode" else "Failed: ${r.text}"
    }

    fun showTaps(): Boolean = Shell.get("settings get system show_touches") == "1"
    fun setShowTaps(on: Boolean) = Shell.run("settings put system show_touches ${if (on) 1 else 0}")
    fun pointerLocation(): Boolean = Shell.get("settings get system pointer_location") == "1"
    fun setPointerLocation(on: Boolean) = Shell.run("settings put system pointer_location ${if (on) 1 else 0}")
}

/** Info about the privileged (Shizuku) service and the device. */
object SystemInfo {
    fun device() = "${Build.MODEL} · Android ${Build.VERSION.RELEASE} · ${Build.SUPPORTED_ABIS.firstOrNull() ?: "?"}"

    fun privilege(): String {
        if (!Shell.ready()) return "Not connected"
        val uid = try { rikka.shizuku.Shizuku.getUid() } catch (_: Throwable) { -1 }
        val ver = try { rikka.shizuku.Shizuku.getVersion() } catch (_: Throwable) { -1 }
        val who = if (uid == 0) "root" else if (uid == 2000) "ADB shell" else "uid $uid"
        return "$who · UID $uid · API v$ver · app pid ${Process.myPid()}"
    }
}

/** Puts every system change Vortex can make back to default. */
object StopAll {
    fun run(ctx: Context, libraryPkgs: List<String>): List<String> {
        val log = mutableListOf<String>()
        GameSession.end(ctx); log += "Game session ended"
        if (Shell.ready()) {
            Display.reset(); log += "Resolution & density reset"
            Display.setShowTaps(false); Display.setPointerLocation(false); log += "Show taps / coordinates off"
            Net.restorePrivateDns(ctx); log += "Private DNS restored"
            libraryPkgs.forEach { pkg ->
                Tweaks.setDriver(pkg, "default")
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) Shell.run("cmd game reset $pkg")
            }
            log += "Graphics driver & game mode reset for ${libraryPkgs.size} games"
        } else log += "Shizuku not ready – only session settings were restored"
        return log
    }
}

/** Raw readings for troubleshooting on a specific phone. Blocking. */
object Diagnostics {
    fun run(ctx: Context, pkg: String?): String = buildString {
        appendLine(SystemInfo.device())
        appendLine("Shizuku: ${Shell.state()} · ${SystemInfo.privilege()}")
        if (!Shell.ready()) return@buildString
        val top = Shell.run("dumpsys activity activities | grep -E 'topResumedActivity|mResumedActivity'").out
        appendLine("Top: " + top.lines().firstOrNull()?.trim().orEmpty().take(160))
        if (pkg != null) {
            val m = FpsMeter()
            val cands = m.candidates(pkg)
            appendLine("Frame layers for $pkg (${cands.size}):")
            cands.forEach { c ->
                val f = m.frames(c)
                appendLine("  [${f.size} frames, newest ${f.maxOrNull() ?: 0}] " + c.take(110))
            }
            appendLine("now(nanoTime)=${System.nanoTime()}")
            if (!top.contains(pkg)) appendLine("  (game was not on screen – open it within the 10 s)")
            repeat(5) {
                val fps = m.sample(pkg)
                appendLine("FPS $fps  (latency ${m.lastLatencyFps}, timestats ${m.lastStatsFps})  layer=${m.lastLayer?.take(60)}")
                Thread.sleep(1000)
            }
            m.stop()
            val render = Shell.run(
                "dumpsys SurfaceFlinger | grep -A14 'SurfaceView.*$pkg' | grep -iE 'buffer|bufferSize|activeBuffer|crop|size=' | head -6"
            ).out
            appendLine("render buffers (90% ≈ 972x2106 on 1080x2340):")
            render.lines().filter { it.isNotBlank() }.forEach { appendLine("  " + it.trim().take(140)) }
            appendLine("game modes: " + Shell.run("cmd game list-modes $pkg").text.take(160))
            appendLine("game config: " + Shell.run("cmd game list-configs $pkg").text.take(200))
        }
        appendLine("flip: " + Shell.run("service call SurfaceFlinger 1013").text.take(120))
        val th = Shell.run("dumpsys thermalservice").out
        val temps = Regex("mValue=(-?[\\d.]+),\\s*mType=(-?\\d+),\\s*mName=([^,]+)")
            .findAll(th.substringAfter("Current temperatures from HAL", th)).take(10)
            .joinToString { "${it.groupValues[3]}=${it.groupValues[1]}(t${it.groupValues[2]})" }
        appendLine("thermal: $temps")
        appendLine("cpu0 freq: " + (Shell.get("cat /sys/devices/system/cpu/cpu0/cpufreq/scaling_cur_freq") ?: "n/a"))
        appendLine(
            "refresh: peak=${Shell.get("settings get system peak_refresh_rate")} " +
                    "min=${Shell.get("settings get system min_refresh_rate")} " +
                    "samsung=${Shell.get("settings get secure refresh_rate_mode")}"
        )
        appendLine("angle: " + Shell.get("settings get global angle_gl_driver_selection_pkgs") +
                " = " + Shell.get("settings get global angle_gl_driver_selection_values"))
    }
}
