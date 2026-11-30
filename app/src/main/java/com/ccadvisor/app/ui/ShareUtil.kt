package com.ccadvisor.app.ui

import android.content.ClipData
import android.content.Context
import android.content.Intent
import android.net.Uri
import androidx.core.content.FileProvider
import com.ccadvisor.app.core.ShareNaming
import java.io.File
import java.time.LocalDateTime
import java.util.zip.Deflater
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream

/** Sends captures to other apps through the Android share sheet, with read-only URI grants. */
object ShareUtil {
    private fun uriFor(context: Context, file: File): Uri =
        FileProvider.getUriForFile(context, "${context.packageName}.files", file)

    /** Shares the images themselves: ACTION_SEND for one, ACTION_SEND_MULTIPLE for several. */
    fun shareImages(context: Context, files: List<File>) {
        if (files.isEmpty()) return
        val uris = ArrayList(files.map { uriFor(context, it) })
        val intent = if (uris.size == 1) {
            Intent(Intent.ACTION_SEND).putExtra(Intent.EXTRA_STREAM, uris[0])
        } else {
            Intent(Intent.ACTION_SEND_MULTIPLE).putParcelableArrayListExtra(Intent.EXTRA_STREAM, uris)
        }
        intent.type = ShareNaming.mimeFor(files.map { it.extension })
        intent.clipData = clipOf(uris)
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        val title = if (files.size == 1) "Share screenshot" else "Share ${files.size} screenshots"
        context.startActivity(Intent.createChooser(intent, title))
    }

    /**
     * Bundles the files into one ZIP in the app cache. Earlier ZIPs are deleted first so the cache
     * holds at most one. Runs on the calling thread; call it from a background dispatcher.
     */
    fun buildZip(context: Context, files: List<File>): File {
        val dir = File(context.cacheDir, "share").apply { mkdirs() }
        dir.listFiles()?.forEach { it.delete() }
        val zip = File(dir, ShareNaming.zipName(LocalDateTime.now()))
        ZipOutputStream(zip.outputStream().buffered()).use { out ->
            // PNGs are already compressed; fast deflate keeps it quick on large selections.
            out.setLevel(Deflater.BEST_SPEED)
            val used = HashSet<String>()
            for (f in files) {
                var name = f.name
                var n = 1
                while (!used.add(name)) name = "${f.nameWithoutExtension}_${n++}.${f.extension}"
                out.putNextEntry(ZipEntry(name).apply { time = f.lastModified() })
                f.inputStream().use { it.copyTo(out) }
                out.closeEntry()
            }
        }
        return zip
    }

    fun shareZip(context: Context, zip: File) {
        val uri = uriFor(context, zip)
        val intent = Intent(Intent.ACTION_SEND)
            .setType("application/zip")
            .putExtra(Intent.EXTRA_STREAM, uri)
            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        intent.clipData = clipOf(listOf(uri))
        context.startActivity(Intent.createChooser(intent, "Share ${zip.name}"))
    }

    private fun clipOf(uris: List<Uri>): ClipData =
        ClipData.newRawUri("captures", uris.first()).apply { uris.drop(1).forEach { addItem(ClipData.Item(it)) } }
}
