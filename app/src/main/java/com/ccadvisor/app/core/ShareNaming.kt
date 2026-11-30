package com.ccadvisor.app.core

import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.util.Locale

/** Names, sizes and MIME types for sharing captures. Pure Kotlin so it can be unit-tested. */
object ShareNaming {
    private val ZIP_TIME: DateTimeFormatter = DateTimeFormatter.ofPattern("yyyyMMdd_HHmm")

    /** e.g. `cc_captures_20261130_1745.zip` */
    fun zipName(time: LocalDateTime): String = "cc_captures_${time.format(ZIP_TIME)}.zip"

    /** Human-readable size using 1024-based units: "850 KB", "3.4 MB", "31 MB". */
    fun humanSize(bytes: Long): String {
        val kb = bytes / 1024.0
        val mb = kb / 1024.0
        return when {
            bytes < 1024 -> "$bytes B"
            mb < 1 -> "${kb.toInt().coerceAtLeast(1)} KB"
            mb < 10 -> String.format(Locale.US, "%.1f MB", mb)
            else -> "${Math.round(mb)} MB"
        }
    }

    /** e.g. "24 screenshots · 31 MB". */
    fun summary(count: Int, bytes: Long): String =
        if (count == 0) "Nothing selected" else "$count screenshot${if (count == 1) "" else "s"} · ${humanSize(bytes)}"

    /** A specific image type when all files share one, otherwise the generic image wildcard. */
    fun mimeFor(extensions: List<String>): String {
        val kinds = extensions.map {
            when (it.lowercase()) {
                "png" -> "image/png"
                "jpg", "jpeg" -> "image/jpeg"
                "webp" -> "image/webp"
                else -> "image/*"
            }
        }.toSet()
        return kinds.singleOrNull() ?: "image/*"
    }
}
