package com.vortex.gamehub.system

import android.app.ActivityManager
import android.app.NotificationManager
import android.content.Context
import android.content.Intent
import android.os.Build
import android.provider.Settings
import com.vortex.gamehub.data.GameProfile
import com.vortex.gamehub.overlay.OverlayService

/**
 * Starts / ends a boosted game session. Everything changed at start is saved
 * to preferences and put back when the session ends (even after a restart).
 */
object GameSession {

    private fun prefs(ctx: Context) = ctx.getSharedPreferences("session", Context.MODE_PRIVATE)

    fun activePackage(ctx: Context): String? = prefs(ctx).getString("pkg", null)

    private fun markLaunched(ctx: Context, pkg: String) =
        ctx.getSharedPreferences("vortex", Context.MODE_PRIVATE).edit().putLong("launched_$pkg", System.currentTimeMillis()).apply()

    /** Opens the game without any boost. */
    fun launchDirect(ctx: Context, pkg: String) {
        markLaunched(ctx, pkg)
        ctx.packageManager.getLaunchIntentForPackage(pkg)?.let {
            it.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            ctx.startActivity(it)
        }
    }

    /** Blocking. Returns a human readable log of what was applied. */
    fun start(ctx: Context, pkg: String, p: GameProfile): List<String> {
        if (activePackage(ctx) != null) end(ctx)
        val log = mutableListOf<String>()
        markLaunched(ctx, pkg)
        val e = prefs(ctx).edit().putString("pkg", pkg)

        if (p.killBackground) log += killBackground(ctx, pkg)

        if (p.dnd) {
            val nm = ctx.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            if (nm.isNotificationPolicyAccessGranted) {
                e.putInt("prev_filter", nm.currentInterruptionFilter)
                nm.setInterruptionFilter(NotificationManager.INTERRUPTION_FILTER_PRIORITY)
                log += "Do Not Disturb on"
            } else log += "DND skipped – grant DND access in Setup"
        }

        if (p.brightnessLock) {
            if (Settings.System.canWrite(ctx)) {
                val cr = ctx.contentResolver
                e.putInt("prev_bmode", Settings.System.getInt(cr, Settings.System.SCREEN_BRIGHTNESS_MODE, 1))
                e.putInt("prev_b", Settings.System.getInt(cr, Settings.System.SCREEN_BRIGHTNESS, 128))
                Settings.System.putInt(cr, Settings.System.SCREEN_BRIGHTNESS_MODE, Settings.System.SCREEN_BRIGHTNESS_MODE_MANUAL)
                Settings.System.putInt(cr, Settings.System.SCREEN_BRIGHTNESS, p.brightness.coerceIn(1, 255))
                log += "Brightness locked at ${p.brightness * 100 / 255}%"
            } else log += "Brightness lock skipped – allow 'Modify system settings' in Setup"
        }

        if (p.refreshRate > 0) {
            if (Shell.ready()) {
                e.putString("prev_peak", Shell.get("settings get system peak_refresh_rate") ?: "")
                e.putString("prev_min", Shell.get("settings get system min_refresh_rate") ?: "")
                Shell.run("settings put system peak_refresh_rate ${p.refreshRate}.0")
                Shell.run("settings put system min_refresh_rate ${p.refreshRate}.0")
                log += "Refresh rate forced to ${p.refreshRate} Hz"
            } else log += "Refresh rate skipped – Shizuku not ready"
        }

        if (Shell.ready() && Shell.get("settings get global low_power") == "1") {
            e.putBoolean("prev_low_power", true)
            Shell.run("cmd power set-mode 0")
            log += "Battery saver paused for the session"
        }

        e.commit()
        log += Tweaks.applyGraphics(pkg, p)

        // The session service always runs (low-latency Wi-Fi + restore on end); the stats pill is optional.
        val show = p.overlay && Settings.canDrawOverlays(ctx)
        OverlayService.start(ctx, show)
        log += if (show) "Low-latency Wi-Fi on · stats overlay shown" else "Low-latency Wi-Fi on"

        ctx.packageManager.getLaunchIntentForPackage(pkg)?.let {
            it.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            ctx.startActivity(it)
        }
        return log
    }

    fun end(ctx: Context) {
        val sp = prefs(ctx)
        if (sp.getString("pkg", null) == null) return

        if (sp.contains("prev_filter")) {
            val nm = ctx.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            if (nm.isNotificationPolicyAccessGranted) nm.setInterruptionFilter(sp.getInt("prev_filter", NotificationManager.INTERRUPTION_FILTER_ALL))
        }
        if (sp.contains("prev_b") && Settings.System.canWrite(ctx)) {
            val cr = ctx.contentResolver
            Settings.System.putInt(cr, Settings.System.SCREEN_BRIGHTNESS, sp.getInt("prev_b", 128))
            Settings.System.putInt(cr, Settings.System.SCREEN_BRIGHTNESS_MODE, sp.getInt("prev_bmode", 1))
        }
        if (sp.contains("prev_peak") && Shell.ready()) {
            restoreSetting("peak_refresh_rate", sp.getString("prev_peak", ""))
            restoreSetting("min_refresh_rate", sp.getString("prev_min", ""))
        }
        if (sp.getBoolean("prev_low_power", false) && Shell.ready()) Shell.run("cmd power set-mode 1")
        if (Shell.ready()) Shell.run("dumpsys SurfaceFlinger --timestats -disable")
        sp.edit().clear().commit()
        ctx.stopService(Intent(ctx, OverlayService::class.java))
    }

    private fun restoreSetting(key: String, value: String?) {
        if (value.isNullOrBlank()) Shell.run("settings delete system $key")
        else Shell.run("settings put system $key $value")
    }

    /** Frees memory before playing. Shizuku kills every cached process; without it we do what Android allows. */
    fun killBackground(ctx: Context, keep: String? = null): String {
        if (Shell.ready()) {
            Shell.run("am kill-all")
            return "Background apps cleared"
        }
        val am = ctx.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager
        val pm = ctx.packageManager
        var n = 0
        @Suppress("DEPRECATION")
        pm.getInstalledApplications(0).forEach { ai ->
            if (ai.packageName != ctx.packageName && ai.packageName != keep &&
                (ai.flags and android.content.pm.ApplicationInfo.FLAG_SYSTEM) == 0
            ) {
                am.killBackgroundProcesses(ai.packageName); n++
            }
        }
        return "Asked $n apps to close (limited without Shizuku)"
    }
}

/** Per-game graphics tweaks. All of these need Shizuku. */
object Tweaks {

    fun angleSystemDriver(): String? = Shell.get("getprop ro.gfx.angle.supported")
        ?: Shell.get("getprop persist.graphics.egl")

    fun applyGraphics(pkg: String, p: GameProfile): List<String> {
        if (!Shell.ready()) {
            return if (p.driver != "default" || p.gameMode != "none" || p.downscale != 100 || p.fpsCap != 0)
                listOf("Graphics tweaks skipped – Shizuku not ready") else emptyList()
        }
        val log = mutableListOf<String>()
        log += setDriver(pkg, p.driver)

        // Start from a clean slate so old interventions (e.g. an earlier 60 FPS cap) don't linger.
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) Shell.run("cmd game reset $pkg")

        val available = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S)
            Shell.run("cmd game list-modes $pkg").out.substringAfter("available game modes:", "").lowercase() else ""
        val hasCustom = available.contains("custom")
        val wantsInterventions = p.downscale != 100 || p.fpsCap != 0

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S && p.gameMode != "none" && !(wantsInterventions && hasCustom)) {
            if (available.contains(p.gameMode)) {
                val r = Shell.run("cmd game mode ${p.gameMode} $pkg")
                log += "Game mode ${p.gameMode}: " + (r.text.ifBlank { if (r.ok) "ok" else "failed" })
            } else {
                log += "Game mode ${p.gameMode} isn't offered by this game – kept current mode"
            }
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU && wantsInterventions) {
            // Android 14+ stores interventions in the "custom" game mode, which then has to be active.
            // `--mode` takes a number: 1 standard, 2 performance, 3 battery, 4 custom
            val mode = when { hasCustom -> 4; p.gameMode == "battery" -> 3; else -> 2 }
            val args = buildString {
                append("cmd game set --mode $mode")
                if (p.downscale != 100) append(" --downscale ${p.downscale / 100f}")
                if (p.fpsCap != 0) append(" --fps ${p.fpsCap}")
                append(" $pkg")
            }
            val r = Shell.run(args)
            log += "Resolution ${p.downscale}% / FPS cap ${if (p.fpsCap == 0) "off" else p.fpsCap}: " +
                    (r.text.ifBlank { if (r.ok) "ok" else "failed" })
            if (hasCustom) {
                val m = Shell.run("cmd game mode custom $pkg")
                log += "Custom game mode activated: " + (m.text.ifBlank { if (m.ok) "ok" else "failed" })
            }
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            log += "Now: " + Shell.run("cmd game list-modes $pkg").text.substringAfter(pkg).trim()
            Shell.get("cmd game list-configs $pkg")?.let { log += "Config: " + it.substringAfter(pkg).trim() }
        }
        return log
    }

    /** Per-app OpenGL driver via Android's ANGLE settings: "angle", "native" or "default". */
    fun setDriver(pkg: String, value: String): String {
        val p = Shell.get("settings get global angle_gl_driver_selection_pkgs")
            ?.split(",")?.filter { it.isNotBlank() }?.toMutableList() ?: mutableListOf()
        val v = Shell.get("settings get global angle_gl_driver_selection_values")
            ?.split(",")?.filter { it.isNotBlank() }?.toMutableList() ?: mutableListOf()
        // Keep lists aligned
        while (v.size < p.size) v.add("default")
        while (v.size > p.size) v.removeAt(v.lastIndex)

        val i = p.indexOf(pkg)
        if (i >= 0) { p.removeAt(i); v.removeAt(i) }
        if (value != "default") { p.add(pkg); v.add(value) }

        if (p.isEmpty()) {
            Shell.run("settings delete global angle_gl_driver_selection_pkgs")
            Shell.run("settings delete global angle_gl_driver_selection_values")
        } else {
            Shell.run("settings put global angle_gl_driver_selection_pkgs ${p.joinToString(",")}")
            Shell.run("settings put global angle_gl_driver_selection_values ${v.joinToString(",")}")
        }
        return "Graphics driver: $value"
    }

    fun currentDriver(pkg: String): String {
        val p = Shell.get("settings get global angle_gl_driver_selection_pkgs")?.split(",") ?: return "default"
        val v = Shell.get("settings get global angle_gl_driver_selection_values")?.split(",") ?: return "default"
        val i = p.indexOf(pkg)
        return if (i >= 0 && i < v.size) v[i] else "default"
    }
}
