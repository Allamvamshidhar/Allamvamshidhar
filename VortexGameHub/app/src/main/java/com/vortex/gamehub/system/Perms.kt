package com.vortex.gamehub.system

import android.Manifest
import android.app.AppOpsManager
import android.app.NotificationManager
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Process
import android.provider.Settings
import androidx.core.content.ContextCompat

object Perms {
    const val SHIZUKU_PKG = "moe.shizuku.privileged.api"

    fun overlay(ctx: Context) = Settings.canDrawOverlays(ctx)

    fun writeSettings(ctx: Context) = Settings.System.canWrite(ctx)

    fun dnd(ctx: Context) =
        (ctx.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager).isNotificationPolicyAccessGranted

    fun notifications(ctx: Context) = Build.VERSION.SDK_INT < 33 ||
            ContextCompat.checkSelfPermission(ctx, Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED

    fun usage(ctx: Context): Boolean {
        val ops = ctx.getSystemService(Context.APP_OPS_SERVICE) as AppOpsManager
        val mode = if (Build.VERSION.SDK_INT >= 29) {
            ops.unsafeCheckOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS, Process.myUid(), ctx.packageName)
        } else {
            @Suppress("DEPRECATION")
            ops.checkOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS, Process.myUid(), ctx.packageName)
        }
        return mode == AppOpsManager.MODE_ALLOWED
    }

    fun shizukuInstalled(ctx: Context) = try {
        ctx.packageManager.getPackageInfo(SHIZUKU_PKG, 0); true
    } catch (_: Exception) {
        false
    }

    private fun pkgUri(ctx: Context) = Uri.parse("package:${ctx.packageName}")

    fun overlayIntent(ctx: Context) = Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, pkgUri(ctx))
    fun writeSettingsIntent(ctx: Context) = Intent(Settings.ACTION_MANAGE_WRITE_SETTINGS, pkgUri(ctx))
    fun dndIntent() = Intent(Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS)
    fun usageIntent() = Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS)
    fun shizukuStoreIntent() =
        Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=$SHIZUKU_PKG"))
    fun shizukuOpenIntent(ctx: Context) = ctx.packageManager.getLaunchIntentForPackage(SHIZUKU_PKG)

    /**
     * Grants the "special" permissions in one go via Shizuku (appops / settings),
     * so the user doesn't have to dig through system settings.
     */
    fun grantAllWithShizuku(ctx: Context): String {
        if (!Shell.ready()) return "Shizuku not ready"
        val p = ctx.packageName
        val cmds = listOf(
            "appops set $p SYSTEM_ALERT_WINDOW allow",
            "appops set $p GET_USAGE_STATS allow",
            "appops set $p WRITE_SETTINGS allow",
            "cmd notification allow_dnd $p",
            "pm grant $p android.permission.READ_PHONE_STATE",
        ) + if (Build.VERSION.SDK_INT >= 33) listOf("pm grant $p android.permission.POST_NOTIFICATIONS") else emptyList()
        val failed = cmds.filterNot { Shell.run(it).ok }
        return if (failed.isEmpty()) "All permissions granted" else "Some failed: ${failed.joinToString()}"
    }
}
