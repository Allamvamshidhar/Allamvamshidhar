package com.vortex.gamehub.system

import android.content.pm.PackageManager
import rikka.shizuku.Shizuku
import java.lang.reflect.Method

/**
 * Runs shell commands with ADB ("shell" user) privileges through Shizuku.
 * This is what unlocks the "Advanced" features: graphics driver selection,
 * refresh-rate control, killing background apps and accurate FPS readings.
 */
object Shell {

    data class Result(val code: Int, val out: String, val err: String) {
        val ok get() = code == 0
        val text get() = listOf(out, err).filter { it.isNotBlank() }.joinToString("\n")
    }

    enum class State { NOT_RUNNING, NO_PERMISSION, READY }

    const val REQUEST_CODE = 4242

    fun state(): State = try {
        when {
            !Shizuku.pingBinder() -> State.NOT_RUNNING
            Shizuku.checkSelfPermission() != PackageManager.PERMISSION_GRANTED -> State.NO_PERMISSION
            else -> State.READY
        }
    } catch (t: Throwable) {
        State.NOT_RUNNING
    }

    fun ready() = state() == State.READY

    fun requestPermission() {
        try {
            if (Shizuku.pingBinder()) Shizuku.requestPermission(REQUEST_CODE)
        } catch (_: Throwable) {
        }
    }

    /** "shell" (uid 2000) or "root" (uid 0) depending on how Shizuku was started. */
    fun backend(): String = try {
        if (Shizuku.getUid() == 0) "root" else "adb"
    } catch (_: Throwable) {
        "-"
    }

    // Shizuku.newProcess is hidden in API 13 but still the simplest way to run a command.
    private val newProcess: Method by lazy {
        Shizuku::class.java.getDeclaredMethod(
            "newProcess",
            Array<String>::class.java,
            Array<String>::class.java,
            String::class.java
        ).apply { isAccessible = true }
    }

    /** Blocking – always call from a background dispatcher. */
    fun run(cmd: String): Result {
        if (!ready()) return Result(-1, "", "Shizuku is not ready")
        return try {
            val p = newProcess.invoke(null, arrayOf("sh", "-c", cmd), null, null) as Process
            val out = p.inputStream.bufferedReader().readText()
            val err = p.errorStream.bufferedReader().readText()
            val code = p.waitFor()
            Result(code, out.trim(), err.trim())
        } catch (t: Throwable) {
            Result(-1, "", t.cause?.message ?: t.message ?: t.toString())
        }
    }

    fun get(cmd: String): String? = run(cmd).takeIf { it.ok }?.out?.takeIf { it.isNotBlank() && it != "null" }
}
