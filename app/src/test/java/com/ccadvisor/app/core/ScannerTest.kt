package com.ccadvisor.app.core

import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/** Simulates a 30-player list that shows 8 rows at a time and scrolls 5 rows per swipe. */
class ScannerTest {
    private val w = 400
    private val h = 200
    private val rowH = 17
    private val visible = 8
    private val total = 30
    private var offset = 12 // the user starts mid-list
    private var dimmed = false

    private fun frame(): Frame {
        val grey = 0xFFE4E4E4.toInt()
        val white = 0xFFFFFFFF.toInt()
        val blue = 0xFF105AA5.toInt()
        val dark = 0xFF202020.toInt()
        val px = IntArray(w * h) { grey }
        fun fill(x0: Int, y0: Int, x1: Int, y1: Int, c: Int) { for (y in y0 until y1) for (x in x0 until x1) px[y * w + x] = c }
        fill(20, 18, 380, 26, blue) // header row
        fill(20, 26, 380, 26 + visible * rowH, white)
        for (r in 0 until visible) { // each row: a "name" bar whose length depends on the player
            val k = offset + r
            fill(30, 30 + r * rowH, 40 + java.util.Random(k.toLong()).nextInt(300), 38 + r * rowH, dark)
        }
        fill(20, 165, 380, 180, blue) // filter bar
        if (dimmed) for (i in px.indices) px[i] = (px[i] and 0xFF000000.toInt()) or ((px[i] and 0xFEFEFE) shr 2)
        return Frame(w, h, px)
    }

    @Test
    fun scansWholeListFromMiddleAndStopsAtEnd() = runBlocking {
        val savedOffsets = ArrayList<Int>()
        var last: ScanStatus? = null
        val scanner = Scanner(
            grab = { frame() },
            swipe = { _, _, _, up ->
                offset = (offset + if (up) 5 else -5).coerceIn(0, total - visible); true
            },
            save = { savedOffsets += offset },
            report = { last = it },
            pause = {},
        )
        assertTrue(scanner.scanList(frame()))
        assertEquals(0, savedOffsets.first()) // rewound to the top first
        assertEquals(total - visible, savedOffsets.last()) // reached the end
        val seen = savedOffsets.flatMap { it until it + visible }.toSet()
        assertEquals((0 until total).toSet(), seen) // every player was on some screenshot
        assertEquals(ScanStatus.Kind.TAB_DONE, last!!.kind)
    }

    @Test
    fun pausesWhenPopupOpens() = runBlocking {
        var swipes = 0
        var last: ScanStatus? = null
        val scanner = Scanner(
            grab = { frame() },
            swipe = { _, _, _, _ -> if (++swipes == 2) dimmed = true; true },
            save = {},
            report = { last = it },
            pause = {},
        )
        assertEquals(false, scanner.scanList(frame()))
        assertEquals(ScanStatus.Kind.PAUSED, last!!.kind)
        assertEquals(2, swipes) // no swipe after the pop-up appeared
    }
}
