package com.ccadvisor.app.core

import kotlinx.coroutines.delay

/** What the scan is doing, for the bubble and notification. */
data class ScanStatus(val kind: Kind, val saved: Int, val message: String) {
    enum class Kind { WAITING, PAUSED, REWINDING, SCANNING, TAB_DONE, BURST }
}

/**
 * The one-button scan. Runs until cancelled.
 *
 * Auto mode ([swipe] not null): when a contracts list is on screen, it swipes back to the top, then
 * pages down the list saving a screenshot each time the list stops moving, until a swipe changes
 * nothing (the end). Then it waits; when the user switches tab or filter, it scans the new list.
 *
 * Burst mode ([swipe] null, scroller not enabled): the user scrolls by hand and every new stable
 * view is saved.
 *
 * Safety: it only ever swipes inside the detected table, and only right after a check that the
 * screen is an undimmed list. A pop-up or open dropdown darkens the screen, so the scan pauses.
 */
class Scanner(
    private val grab: suspend () -> Frame?,
    /** Drags inside [Box] (frame pixels). up = finger moves up = list moves to later rows. */
    private val swipe: (suspend (box: Box, frameW: Int, frameH: Int, up: Boolean) -> Boolean)?,
    private val save: suspend (Frame) -> Unit,
    private val report: (ScanStatus) -> Unit,
    private val pause: suspend (Long) -> Unit = { delay(it) },
) {
    private val savedSignatures = ArrayList<IntArray>()
    private var lastFinished: IntArray? = null
    val savedCount get() = savedSignatures.size

    suspend fun run() {
        report(ScanStatus(ScanStatus.Kind.WAITING, 0, "Looking for a contracts list…"))
        while (true) {
            val f = awaitStable() ?: run { pause(IDLE_MS); null } ?: continue
            if (!checkScannable(f)) { pause(IDLE_MS); continue }
            if (swipe == null) {
                if (saveIfNew(f)) report(ScanStatus(ScanStatus.Kind.BURST, savedCount, "Saved $savedCount. Keep scrolling slowly."))
                pause(BURST_MS)
                continue
            }
            val sig = FrameAnalysis.signature(f)
            val done = lastFinished
            if (done != null && FrameAnalysis.difference(sig, done) < SAME) {
                pause(IDLE_MS) // still showing the list we just finished
                continue
            }
            scanList(f)
        }
    }

    /** Rewinds to the top, then pages to the end. Returns false if it had to pause. */
    internal suspend fun scanList(first: Frame): Boolean {
        val doSwipe = swipe ?: return false
        report(ScanStatus(ScanStatus.Kind.REWINDING, savedCount, "Going to the top of the list…"))
        var prev = first
        var box = FrameAnalysis.findTable(prev) ?: return false
        for (i in 0 until MAX_SWIPES) {
            if (!doSwipe(box, prev.width, prev.height, false)) return false
            val f = awaitStable() ?: return false
            if (!checkScannable(f)) return false
            if (sameTable(f, prev)) break
            prev = f
            box = FrameAnalysis.findTable(f) ?: return false
        }
        saveIfNew(prev)
        for (i in 0 until MAX_SWIPES) {
            report(ScanStatus(ScanStatus.Kind.SCANNING, savedCount, "Scanning… $savedCount screenshots"))
            if (!doSwipe(box, prev.width, prev.height, true)) return false
            val f = awaitStable() ?: return false
            if (!checkScannable(f)) return false
            if (sameTable(f, prev)) break
            saveIfNew(f)
            prev = f
            box = FrameAnalysis.findTable(f) ?: return false
        }
        lastFinished = FrameAnalysis.signature(prev)
        report(
            ScanStatus(
                ScanStatus.Kind.TAB_DONE, savedCount,
                "List done ($savedCount total). Switch tab or filter to scan more, or tap the bubble to finish.",
            ),
        )
        return true
    }

    private fun checkScannable(f: Frame): Boolean {
        val msg = when {
            FrameAnalysis.isDimmed(f) -> "Paused: a pop-up or menu is open. Close it and the scan continues."
            FrameAnalysis.findTable(f) == null -> "Paused: open a contracts list and the scan continues."
            else -> return true
        }
        report(ScanStatus(ScanStatus.Kind.PAUSED, savedCount, msg))
        return false
    }

    /** Grabs until two frames in a row match, i.e. the list has stopped moving. */
    private suspend fun awaitStable(): Frame? {
        var prev = grab() ?: return null
        var prevSig = FrameAnalysis.signature(prev)
        repeat(STABLE_TRIES) {
            pause(STABLE_GAP_MS)
            val cur = grab() ?: return null
            val sig = FrameAnalysis.signature(cur)
            if (FrameAnalysis.difference(prevSig, sig) < STABLE) return cur
            prev = cur
            prevSig = sig
        }
        return prev
    }

    private fun sameTable(a: Frame, b: Frame) =
        FrameAnalysis.difference(FrameAnalysis.signature(a), FrameAnalysis.signature(b)) < SAME

    private suspend fun saveIfNew(f: Frame): Boolean {
        val sig = FrameAnalysis.signature(f)
        if (savedSignatures.any { FrameAnalysis.difference(it, sig) < SAME }) return false
        savedSignatures += sig
        save(f)
        return true
    }

    companion object {
        /** Identical renders differ by ~0; changing a few numbers in the table is well above this. */
        const val SAME = 0.8
        const val STABLE = 0.5
        const val MAX_SWIPES = 60
        const val STABLE_TRIES = 15
        const val STABLE_GAP_MS = 200L
        const val IDLE_MS = 800L
        const val BURST_MS = 300L
    }
}
