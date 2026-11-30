package com.ccadvisor.app.core

import java.util.concurrent.TimeUnit

/** Screenshots are kept for debugging for a limited time, then deleted (brief §5). */
object Retention {
    const val KEEP_DAYS = 7L

    fun isExpired(lastModifiedMs: Long, nowMs: Long, keepDays: Long = KEEP_DAYS): Boolean =
        nowMs - lastModifiedMs > TimeUnit.DAYS.toMillis(keepDays)
}
