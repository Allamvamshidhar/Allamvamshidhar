package com.vortex.gamehub.data

import android.app.usage.UsageStatsManager
import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.content.pm.ApplicationInfo
import android.graphics.drawable.Drawable
import org.json.JSONObject

data class AppEntry(
    val pkg: String,
    val label: String,
    val isGame: Boolean,
    val icon: Drawable?,
)

/** Per-game boost profile, applied when the game is launched from Vortex. */
data class GameProfile(
    val dnd: Boolean = true,
    val killBackground: Boolean = true,
    val overlay: Boolean = false,
    val brightnessLock: Boolean = false,
    val brightness: Int = 200,            // 0..255
    val refreshRate: Int = 0,             // 0 = system default            (Shizuku)
    val gameMode: String = "none",        // none / standard / performance / battery (Shizuku, Android 12+)
    val driver: String = "default",       // default / angle / native     (Shizuku)
    val downscale: Int = 100,             // % resolution, 100 = off      (Shizuku, Android 13+)
    val fpsCap: Int = 0,                  // 0 = off                      (Shizuku, Android 13+)
) {
    fun toJson(): String = JSONObject().apply {
        put("dnd", dnd); put("kill", killBackground); put("overlay", overlay)
        put("bl", brightnessLock); put("b", brightness); put("hz", refreshRate)
        put("mode", gameMode); put("driver", driver); put("ds", downscale); put("fps", fpsCap)
    }.toString()

    companion object {
        fun fromJson(s: String?): GameProfile {
            if (s.isNullOrBlank()) return GameProfile()
            return try {
                val o = JSONObject(s)
                GameProfile(
                    dnd = o.optBoolean("dnd", true),
                    killBackground = o.optBoolean("kill", true),
                    overlay = o.optBoolean("overlay", false),
                    brightnessLock = o.optBoolean("bl", false),
                    brightness = o.optInt("b", 200),
                    refreshRate = o.optInt("hz", 0),
                    gameMode = o.optString("mode", "none"),
                    driver = o.optString("driver", "default"),
                    downscale = o.optInt("ds", 100),
                    fpsCap = o.optInt("fps", 0),
                )
            } catch (_: Exception) {
                GameProfile()
            }
        }
    }
}

/** Launch modes shown in Game Space. CUSTOM keeps whatever the user set by hand. */
enum class GameMode(val title: String, val subtitle: String) {
    BALANCED("Balanced", "Native resolution · system defaults"),
    PERFORMANCE("Performance", "90% resolution · 120 Hz · no FPS cap"),
    BATTERY("Battery", "80% resolution · 60 Hz · 60 FPS cap"),
    CUSTOM("Custom", "Your own Graphics-tab settings");

    fun applyTo(p: GameProfile): GameProfile = when (this) {
        BALANCED -> p.copy(driver = "default", gameMode = "standard", downscale = 100, fpsCap = 0, refreshRate = 0, killBackground = true)
        PERFORMANCE -> p.copy(driver = "default", gameMode = "performance", downscale = 90, fpsCap = 0, refreshRate = 120, killBackground = true)
        BATTERY -> p.copy(driver = "default", gameMode = "battery", downscale = 80, fpsCap = 60, refreshRate = 60, killBackground = true)
        CUSTOM -> p
    }
}

class GameRepository(private val ctx: Context) {

    private val prefs: SharedPreferences = ctx.getSharedPreferences("vortex", Context.MODE_PRIVATE)

    /** Every app that has a launcher icon (except ourselves). */
    fun launchableApps(): List<AppEntry> {
        val pm = ctx.packageManager
        val intent = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
        @Suppress("DEPRECATION")
        return pm.queryIntentActivities(intent, 0)
            .map { it.activityInfo.applicationInfo }
            .distinctBy { it.packageName }
            .filter { it.packageName != ctx.packageName }
            .map { ai ->
                AppEntry(
                    pkg = ai.packageName,
                    label = ai.loadLabel(pm).toString(),
                    isGame = isGame(ai),
                    icon = runCatching { ai.loadIcon(pm) }.getOrNull(),
                )
            }
            .sortedBy { it.label.lowercase() }
    }

    @Suppress("DEPRECATION")
    private fun isGame(ai: ApplicationInfo): Boolean =
        ai.category == ApplicationInfo.CATEGORY_GAME || (ai.flags and ApplicationInfo.FLAG_IS_GAME) != 0

    private fun added(): Set<String> = prefs.getStringSet("added", emptySet()) ?: emptySet()
    private fun removed(): Set<String> = prefs.getStringSet("removed", emptySet()) ?: emptySet()

    /** Auto-detected games + manually added apps − manually removed ones, most recently played first. */
    fun library(all: List<AppEntry>, recency: Map<String, Long> = emptyMap()): List<AppEntry> {
        val add = added()
        val rem = removed()
        return all.filter { (it.isGame || it.pkg in add) && it.pkg !in rem }
            .sortedWith(compareByDescending<AppEntry> { maxOf(recency[it.pkg] ?: 0L, lastLaunched(it.pkg)) }
                .thenBy { it.label.lowercase() })
    }

    fun markLaunched(pkg: String) = prefs.edit().putLong("launched_$pkg", System.currentTimeMillis()).apply()
    private fun lastLaunched(pkg: String) = prefs.getLong("launched_$pkg", 0L)

    /** Last time each app was in the foreground (last 30 days). Empty without usage access. */
    fun lastUsed(): Map<String, Long> = try {
        val usm = ctx.getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager
        val end = System.currentTimeMillis()
        usm.queryAndAggregateUsageStats(end - 30L * 24 * 60 * 60 * 1000, end).mapValues { it.value.lastTimeUsed }
    } catch (_: Exception) {
        emptyMap()
    }

    fun mode(pkg: String): GameMode = runCatching { GameMode.valueOf(prefs.getString("mode_$pkg", "")!!) }.getOrDefault(GameMode.CUSTOM)

    /** Selecting a mode rewrites the game's profile (graphics part) so every screen stays in sync. */
    fun setMode(pkg: String, mode: GameMode) {
        prefs.edit().putString("mode_$pkg", mode.name).apply()
        if (mode != GameMode.CUSTOM) saveProfile(pkg, mode.applyTo(profile(pkg)))
    }

    fun setInLibrary(entry: AppEntry, inLibrary: Boolean) {
        val add = added().toMutableSet()
        val rem = removed().toMutableSet()
        if (inLibrary) {
            rem.remove(entry.pkg)
            if (!entry.isGame) add.add(entry.pkg)
        } else {
            add.remove(entry.pkg)
            if (entry.isGame) rem.add(entry.pkg)
        }
        prefs.edit().putStringSet("added", add).putStringSet("removed", rem).apply()
    }

    fun profile(pkg: String): GameProfile = GameProfile.fromJson(prefs.getString("profile_$pkg", null))

    fun saveProfile(pkg: String, p: GameProfile) {
        prefs.edit().putString("profile_$pkg", p.toJson()).apply()
    }

    /** Foreground time over the last 7 days, in ms. Empty when usage access isn't granted. */
    fun weeklyPlayTime(): Map<String, Long> = try {
        val usm = ctx.getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager
        val end = System.currentTimeMillis()
        val start = end - 7L * 24 * 60 * 60 * 1000
        usm.queryAndAggregateUsageStats(start, end).mapValues { it.value.totalTimeInForeground }
    } catch (_: Exception) {
        emptyMap()
    }
}

fun formatDuration(ms: Long): String {
    val m = ms / 60_000
    return when {
        m <= 0 -> ""
        m < 60 -> "${m}m"
        else -> "${m / 60}h ${m % 60}m"
    }
}
