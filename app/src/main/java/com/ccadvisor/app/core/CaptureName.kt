package com.ccadvisor.app.core

import java.time.LocalDateTime
import java.time.format.DateTimeFormatter

/** Where a stored screenshot came from. */
enum class CaptureSource(val tag: String) {
    BUBBLE("bubble"),
    SHARE("share"),
    SCAN("scan");

    companion object {
        fun fromTag(tag: String): CaptureSource? = entries.firstOrNull { it.tag == tag }
    }
}

/** Metadata encoded in a capture's filename, e.g. `cap_20261130_174501_123_bubble_dark.png`. */
data class CaptureName(
    val time: LocalDateTime,
    val source: CaptureSource,
    val dark: Boolean,
    val extension: String,
) {
    fun fileName(): String =
        buildString {
            append("cap_").append(time.format(FORMAT)).append('_').append(source.tag)
            if (dark) append("_dark")
            append('.').append(extension)
        }

    companion object {
        private val FORMAT: DateTimeFormatter = DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss_SSS")
        private val REGEX = Regex("""^cap_(\d{8}_\d{6}_\d{3})_([a-z]+)(_dark)?\.([a-z0-9]+)$""")

        fun parse(fileName: String): CaptureName? {
            val m = REGEX.matchEntire(fileName) ?: return null
            val time = runCatching { LocalDateTime.parse(m.groupValues[1], FORMAT) }.getOrNull() ?: return null
            val source = CaptureSource.fromTag(m.groupValues[2]) ?: return null
            return CaptureName(time, source, m.groupValues[3].isNotEmpty(), m.groupValues[4])
        }
    }
}
