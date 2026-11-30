package com.ccadvisor.app.core

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class FrameCheckTest {
    private val black = 0xFF000000.toInt()
    private val grey = 0xFFE6E6E6.toInt()

    @Test
    fun allBlackIsFlagged() = assertTrue(FrameCheck.isMostlyBlack(IntArray(1000) { black }))

    @Test
    fun gameLikeFrameIsNotFlagged() {
        // Mostly light UI with some dark text.
        val px = IntArray(1000) { if (it % 10 == 0) black else grey }
        assertFalse(FrameCheck.isMostlyBlack(px))
    }

    @Test
    fun emptyIsTreatedAsBlack() = assertTrue(FrameCheck.isMostlyBlack(IntArray(0)))
}
