package com.ccadvisor.app.core

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class RetentionTest {
    private val day = 24L * 60 * 60 * 1000

    @Test
    fun keepsRecent() = assertFalse(Retention.isExpired(lastModifiedMs = 0, nowMs = 6 * day))

    @Test
    fun deletesOld() = assertTrue(Retention.isExpired(lastModifiedMs = 0, nowMs = 8 * day))
}
