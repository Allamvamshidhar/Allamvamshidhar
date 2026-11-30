package com.ccadvisor.app.core

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test
import java.time.LocalDateTime

class CaptureNameTest {
    @Test
    fun roundTrip() {
        val n = CaptureName(LocalDateTime.of(2026, 11, 30, 17, 45, 1, 123_000_000), CaptureSource.BUBBLE, dark = true, extension = "png")
        assertEquals("cap_20261130_174501_123_bubble_dark.png", n.fileName())
        assertEquals(n, CaptureName.parse(n.fileName()))
    }

    @Test
    fun parsesShareWithoutDark() {
        val n = CaptureName.parse("cap_20261130_090000_000_share.jpg")!!
        assertEquals(CaptureSource.SHARE, n.source)
        assertEquals(false, n.dark)
        assertEquals("jpg", n.extension)
    }

    @Test
    fun rejectsForeignNames() {
        assertNull(CaptureName.parse("IMG_1234.jpg"))
        assertNull(CaptureName.parse("cap_20261130_090000_000_unknown.png"))
    }
}
