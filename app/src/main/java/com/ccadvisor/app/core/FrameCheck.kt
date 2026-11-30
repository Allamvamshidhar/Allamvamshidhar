package com.ccadvisor.app.core

/**
 * Detects captures that came back black (protected content, a failed projection, etc.).
 * Works on packed ARGB ints so it can be unit-tested without Android.
 */
object FrameCheck {
    /** A pixel counts as dark if every RGB channel is at or below this value. */
    const val DARK_CHANNEL_MAX = 16

    fun darkFraction(argb: IntArray): Double {
        if (argb.isEmpty()) return 1.0
        var dark = 0
        for (p in argb) {
            val r = (p shr 16) and 0xFF
            val g = (p shr 8) and 0xFF
            val b = p and 0xFF
            if (r <= DARK_CHANNEL_MAX && g <= DARK_CHANNEL_MAX && b <= DARK_CHANNEL_MAX) dark++
        }
        return dark.toDouble() / argb.size
    }

    /** The game UI is mostly light grey and white, so a frame that is ≥97% dark is a failed capture. */
    fun isMostlyBlack(argb: IntArray, threshold: Double = 0.97): Boolean = darkFraction(argb) >= threshold
}
