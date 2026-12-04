package com.ccadvisor.app.capture

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Rect
import com.ccadvisor.app.core.ClaudeHandoff
import com.ccadvisor.app.core.Frame
import com.ccadvisor.app.core.FrameAnalysis
import java.io.File

/**
 * Turns a scan into as few images as the Claude app needs: each list's first screenshot stays full,
 * the others are cropped to the table (header row down to the tabs) and stacked two per image.
 * Stacks stay no taller than wide, so Claude scales the text no smaller than in a plain screenshot.
 */
object ScanPack {
    /** Returns the parts to share, each a list of JPEG files in cache/share/claude. Call off the main thread. */
    fun build(context: Context, files: List<File>, listStarts: Set<String>): List<List<File>> {
        val dir = File(context.cacheDir, "share/claude").apply { deleteRecursively(); mkdirs() }
        var n = 0
        return ClaudeHandoff.plan(files.map { it.name in listStarts }).map { part ->
            part.mapNotNull { group ->
                val bitmaps = group.mapNotNull { i ->
                    val bmp = BitmapFactory.decodeFile(files[i].path) ?: return@mapNotNull null
                    if (files[i].name in listStarts) bmp else crop(bmp)
                }
                if (bitmaps.isEmpty()) return@mapNotNull null
                val out = File(dir, "cc_scan_%02d.jpg".format(++n))
                val img = stack(bitmaps)
                out.outputStream().use { img.compress(Bitmap.CompressFormat.JPEG, 90, it) }
                img.recycle()
                bitmaps.forEach { it.recycle() }
                out
            }
        }.filter { it.isNotEmpty() }
    }

    /** Header row (just above the table) down to the bottom, keeping the filter bar and tabs. */
    private fun crop(bmp: Bitmap): Bitmap {
        val px = IntArray(bmp.width * bmp.height)
        bmp.getPixels(px, 0, bmp.width, 0, 0, bmp.width, bmp.height)
        val box = FrameAnalysis.findTable(Frame(bmp.width, bmp.height, px)) ?: return bmp
        // shortcut: the header band is 2-8% tall; 9% above the table always includes it (plus a sliver of the stats lines).
        val top = (box.top - bmp.height * 0.09).toInt().coerceAtLeast(0)
        return Bitmap.createBitmap(bmp, 0, top, bmp.width, bmp.height - top).also { if (it !== bmp) bmp.recycle() }
    }

    private fun stack(parts: List<Bitmap>): Bitmap {
        if (parts.size == 1) return parts[0].copy(Bitmap.Config.ARGB_8888, false)
        val gap = 12
        val w = parts.maxOf { it.width }
        val out = Bitmap.createBitmap(w, parts.sumOf { it.height } + gap * (parts.size - 1), Bitmap.Config.ARGB_8888)
        val c = Canvas(out)
        c.drawColor(Color.BLACK)
        var y = 0
        for (p in parts) {
            c.drawBitmap(p, null, Rect(0, y, p.width, y + p.height), null)
            y += p.height + gap
        }
        return out
    }
}
