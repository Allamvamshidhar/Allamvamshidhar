package com.ccadvisor.app.core

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class FrameAnalysisTest {
    // Unit tests compile against android.jar (no javax.imageio) but run on the JVM, so use reflection.
    private fun load(name: String): Frame {
        val url = javaClass.classLoader!!.getResource("fixtures/$name.jpg")
        val img = Class.forName("javax.imageio.ImageIO").getMethod("read", java.net.URL::class.java).invoke(null, url)
        val w = img.javaClass.getMethod("getWidth").invoke(img) as Int
        val h = img.javaClass.getMethod("getHeight").invoke(img) as Int
        val px = IntArray(w * h)
        img.javaClass.getMethod(
            "getRGB", Int::class.java, Int::class.java, Int::class.java, Int::class.java, IntArray::class.java, Int::class.java, Int::class.java,
        ).invoke(img, 0, 0, w, h, px, 0, w)
        return Frame(w, h, px)
    }

    private val lists = listOf(
        "expired_renew_personal_career",
        "expired_yoursquad_terminate_personal_career",
        "expired_yoursquad_terminate_combined_career",
        "expired_yoursquad_terminate_combined_current_year",
        "new_yoursquad_combined_current_year",
        "new_domestic_combined_current_year",
        "new_overseas_batting_firstclass_current_year",
    )
    private val blocked = listOf(
        "expired_renew_row_popup",
        "popup_offers_made_none",
        "popup_team_development_budget",
        "new_youth_dropdown_view_open",
        "new_youth_dropdown_matchtype_open",
        "new_youth_dropdown_timeperiod_open",
    )

    @Test
    fun listsAreScannable() {
        for (n in lists) {
            val f = load(n)
            assertFalse("$n dimmed", FrameAnalysis.isDimmed(f))
            val box = FrameAnalysis.findTable(f)
            assertNotNull("$n table", box)
            box!!
            // Table sits between the header row (~11% down) and the filter bar (~82% down).
            assertTrue("$n top ${box.top}", box.top in (f.height * 0.10).toInt()..(f.height * 0.16).toInt())
            assertTrue("$n bottom ${box.bottom}", box.bottom in (f.height * 0.78).toInt()..(f.height * 0.86).toInt())
            assertTrue("$n width ${box.width}", box.width > f.width * 0.62)
        }
    }

    @Test
    fun popupsAndDropdownsBlockScanning() {
        for (n in blocked) {
            val f = load(n)
            assertTrue("$n should be dimmed", FrameAnalysis.isDimmed(f))
            assertFalse("$n should not be scannable", FrameAnalysis.isScannable(f))
        }
    }

    @Test
    fun sameScreenMatchesDifferentFilterDoesNot() {
        val a = load("expired_yoursquad_terminate_combined_career")
        val b = load("expired_yoursquad_terminate_combined_current_year")
        val sa = FrameAnalysis.signature(a)
        assertEquals(0.0, FrameAnalysis.difference(sa, FrameAnalysis.signature(a)), 0.0)
        // Same players, different numbers: must count as a new list.
        val d = FrameAnalysis.difference(sa, FrameAnalysis.signature(b))
        assertTrue("career vs current year diff $d", d > Scanner.SAME)
    }

    @Test
    fun profileHasNoDimming() = assertFalse(FrameAnalysis.isDimmed(load("profile_records_career")))

    @Test
    fun blankFrameHasNoTable() = assertNull(FrameAnalysis.findTable(Frame(100, 50, IntArray(5000) { 0xFFEEEEEE.toInt() })))
}
