package com.ccadvisor.app.core

import kotlin.math.abs

/** A captured screen as packed ARGB pixels. */
class Frame(val width: Int, val height: Int, val argb: IntArray)

/** A pixel rectangle; right/bottom are exclusive. */
data class Box(val left: Int, val top: Int, val right: Int, val bottom: Int) {
    val width get() = right - left
    val height get() = bottom - top
    val centerX get() = (left + right) / 2
}

/**
 * Pixel-only checks on game screens (no text recognition yet).
 * Thresholds were tuned on the fixture screenshots; see FrameAnalysisTest.
 */
object FrameAnalysis {
    private fun r(p: Int) = (p shr 16) and 0xFF
    private fun g(p: Int) = (p shr 8) and 0xFF
    private fun b(p: Int) = p and 0xFF
    private fun lum(p: Int) = (299 * r(p) + 587 * g(p) + 114 * b(p)) / 1000

    /** The game's bright header blue, about (16, 90, 165). Dimmed blue (16, 32, 66) does not count. */
    private fun isBlue(p: Int) = b(p) >= 110 && b(p) - r(p) >= 60 && b(p) - g(p) >= 20

    /**
     * A pop-up or open dropdown darkens the whole game. The title strip at the top centre is
     * about 228 normally and about 66 when darkened.
     */
    fun isDimmed(f: Frame): Boolean {
        var sum = 0L
        var n = 0
        for (y in (f.height * 0.01).toInt() until (f.height * 0.07).toInt() step 2) {
            for (x in (f.width * 0.38).toInt() until (f.width * 0.62).toInt() step 4) {
                sum += lum(f.argb[y * f.width + x]); n++
            }
        }
        return n == 0 || sum / n < 150
    }

    /**
     * The player table: between the blue header row near the top and the blue filter bar near the
     * bottom. Returns null on any other layout. Pop-ups have similar blue bars but are narrower,
     * so the header must span at least 62% of the screen width.
     */
    fun findTable(f: Frame): Box? {
        val samples = 60
        val x0 = (f.width * 0.15).toInt()
        val x1 = (f.width * 0.85).toInt()
        val bands = ArrayList<IntArray>() // [startY, endY)
        var start = -1
        for (y in 0 until f.height) {
            var blue = 0
            for (i in 0 until samples) if (isBlue(f.argb[y * f.width + x0 + (x1 - x0) * i / samples])) blue++
            val isBand = blue >= samples * 0.35
            if (isBand && start < 0) start = y
            if (!isBand && start >= 0) { bands += intArrayOf(start, y); start = -1 }
        }
        if (start >= 0) bands += intArrayOf(start, f.height)
        val header = bands.firstOrNull { it[0] < f.height * 0.25 && it[1] - it[0] in (f.height * 0.02).toInt()..(f.height * 0.08).toInt() }
            ?: return null
        val filter = bands.lastOrNull { it[0] > f.height * 0.6 } ?: return null
        val midRow = (header[0] + header[1]) / 2 * f.width
        var left = -1
        var right = -1
        for (x in 0 until f.width) if (isBlue(f.argb[midRow + x])) { if (left < 0) left = x; right = x }
        if (left < 0 || right - left < f.width * 0.62) return null
        return Box(left, header[1], right + 1, filter[0]).takeIf { it.height > f.height * 0.3 }
    }

    /** A contracts-style list that is safe to swipe: recognised table and no pop-up open. */
    fun isScannable(f: Frame): Boolean = !isDimmed(f) && findTable(f) != null

    /** Grey block averages of [box] (or the whole frame): a cheap fingerprint for comparing screens. */
    fun signature(f: Frame, box: Box? = findTable(f), cols: Int = 96, rows: Int = 48): IntArray {
        val b = box ?: Box(0, 0, f.width, f.height)
        val out = IntArray(cols * rows)
        for (j in 0 until rows) for (i in 0 until cols) {
            val bx0 = b.left + b.width * i / cols
            val bx1 = b.left + b.width * (i + 1) / cols
            val by0 = b.top + b.height * j / rows
            val by1 = b.top + b.height * (j + 1) / rows
            var sum = 0L
            var n = 0
            var y = by0
            while (y < by1) {
                var x = bx0
                while (x < bx1) { sum += lum(f.argb[y * f.width + x]); n++; x += 2 }
                y += 2
            }
            out[j * cols + i] = if (n == 0) 0 else (sum / n).toInt()
        }
        return out
    }

    /** Mean absolute difference between two signatures (0 = identical, 255 = opposite). */
    fun difference(a: IntArray, b: IntArray): Double {
        require(a.size == b.size)
        var d = 0L
        for (i in a.indices) d += abs(a[i] - b[i])
        return d.toDouble() / a.size
    }
}
