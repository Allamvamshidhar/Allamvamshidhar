package com.ccadvisor.app.core

import org.junit.Assert.assertEquals
import org.junit.Test
import java.time.LocalDateTime

class ShareNamingTest {
    @Test
    fun zipName() = assertEquals("cc_captures_20261130_0905.zip", ShareNaming.zipName(LocalDateTime.of(2026, 11, 30, 9, 5, 59)))

    @Test
    fun sizes() {
        assertEquals("512 B", ShareNaming.humanSize(512))
        assertEquals("850 KB", ShareNaming.humanSize(850L * 1024))
        assertEquals("3.4 MB", ShareNaming.humanSize((3.4 * 1024 * 1024).toLong()))
        assertEquals("31 MB", ShareNaming.humanSize(31L * 1024 * 1024 + 300_000))
    }

    @Test
    fun summary() {
        assertEquals("24 screenshots · 31 MB", ShareNaming.summary(24, 31L * 1024 * 1024))
        assertEquals("1 screenshot · 2.0 MB", ShareNaming.summary(1, 2L * 1024 * 1024))
        assertEquals("Nothing selected", ShareNaming.summary(0, 0))
    }

    @Test
    fun mime() {
        assertEquals("image/png", ShareNaming.mimeFor(listOf("png", "PNG")))
        assertEquals("image/jpeg", ShareNaming.mimeFor(listOf("jpg", "jpeg")))
        assertEquals("image/*", ShareNaming.mimeFor(listOf("png", "jpg")))
    }
}
