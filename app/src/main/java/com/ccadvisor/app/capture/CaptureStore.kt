package com.ccadvisor.app.capture

import android.content.Context
import android.graphics.Bitmap
import android.net.Uri
import android.webkit.MimeTypeMap
import com.ccadvisor.app.core.CaptureName
import com.ccadvisor.app.core.CaptureSource
import com.ccadvisor.app.core.FrameCheck
import com.ccadvisor.app.core.Retention
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import java.io.File
import java.time.LocalDateTime

/** Stores screenshots in app-private storage (files/captures). Nothing leaves the phone. */
object CaptureStore {
    private val _version = MutableStateFlow(0)
    /** Bumped whenever the set of captures changes, so the UI can refresh. */
    val version: StateFlow<Int> = _version

    fun dir(context: Context): File = File(context.filesDir, "captures").apply { mkdirs() }

    fun list(context: Context): List<File> =
        dir(context).listFiles()
            ?.filter { CaptureName.parse(it.name) != null }
            ?.sortedByDescending { it.name }
            .orEmpty()

    /** Samples a grid of pixels so a black-frame check costs almost nothing. */
    fun isMostlyBlack(bitmap: Bitmap): Boolean {
        val cols = 64
        val rows = 36
        val px = IntArray(cols * rows)
        for (r in 0 until rows) for (c in 0 until cols) {
            val x = (c + 0.5f) * bitmap.width / cols
            val y = (r + 0.5f) * bitmap.height / rows
            px[r * cols + c] = bitmap.getPixel(x.toInt().coerceIn(0, bitmap.width - 1), y.toInt().coerceIn(0, bitmap.height - 1))
        }
        return FrameCheck.isMostlyBlack(px)
    }

    /** Saves losslessly (PNG) so the text recogniser gets the sharpest possible input. */
    fun saveBitmap(context: Context, bitmap: Bitmap, source: CaptureSource): File {
        val dark = isMostlyBlack(bitmap)
        val file = uniqueFile(context) { CaptureName(it, source, dark, "png") }
        file.outputStream().use { bitmap.compress(Bitmap.CompressFormat.PNG, 100, it) }
        _version.value++
        return file
    }

    /** Copies a shared image into storage unchanged. */
    fun importUri(context: Context, uri: Uri): File? {
        val mime = context.contentResolver.getType(uri) ?: "image/png"
        val ext = MimeTypeMap.getSingleton().getExtensionFromMimeType(mime)?.lowercase()?.takeIf { it.matches(Regex("[a-z0-9]+")) } ?: "png"
        val file = uniqueFile(context) { CaptureName(it, CaptureSource.SHARE, dark = false, extension = ext) }
        return runCatching {
            context.contentResolver.openInputStream(uri)!!.use { input -> file.outputStream().use { input.copyTo(it) } }
            _version.value++
            file
        }.getOrElse {
            file.delete()
            null
        }
    }

    fun delete(file: File) = deleteAll(listOf(file))

    /** Deletes several captures and returns how many were removed. */
    fun deleteAll(files: List<File>): Int {
        val removed = files.count { it.delete() }
        _version.value++
        return removed
    }

    /**
     * Filenames carry a millisecond timestamp. Importing many shared images can land in the same
     * millisecond, so step the timestamp forward until the name is free.
     */
    private fun uniqueFile(context: Context, name: (LocalDateTime) -> CaptureName): File {
        var t = LocalDateTime.now()
        while (true) {
            val f = File(dir(context), name(t).fileName())
            if (!f.exists()) return f
            t = t.plusNanos(1_000_000)
        }
    }

    /** Deletes captures older than [Retention.KEEP_DAYS] days. */
    fun cleanup(context: Context) {
        val now = System.currentTimeMillis()
        var changed = false
        dir(context).listFiles()?.forEach {
            if (Retention.isExpired(it.lastModified(), now)) changed = it.delete() || changed
        }
        if (changed) _version.value++
    }
}
