package com.ccadvisor.app.core

/**
 * Free hand-off to the Claude phone app: the scan is shared into Claude with a ready-made prompt,
 * and Claude's reply is pasted back into the overlay. No API, no key, nothing paid.
 */
object ClaudeHandoff {
    /** First line of every prompt, so the overlay can tell "still our prompt" from "Claude's reply" on the clipboard. */
    const val PROMPT_MARK = "[CC Advisor request]"
    const val ANSWER_START = "=== CC ADVISOR ==="
    const val ANSWER_END = "=== END ==="

    fun prompt(part: Int, parts: Int, previousAdvice: String?): String = buildString {
        appendLine(PROMPT_MARK)
        if (parts > 1 && part < parts) {
            appendLine("This is part $part of $parts of one scan. Reply only \"OK, send part ${part + 1}\" and wait; analyse after the last part.")
            return@buildString
        }
        if (parts > 1) appendLine("This is the last part ($part of $parts). Now analyse every image from all parts together.")
        appendLine(
            """
            I play Cricket Captain 2026 (English county game) as Lancashire, contracts phase. These are screenshots of the in-game contract lists, captured while scrolling, so rows repeat across images: count each player once.
            Full-screen images show the header (Squad Size and minimum, Budget Remaining, Rounds Remaining, Offers Made, Overseas limits), the active tab (darker tile) and the View / Match Type / Time Period filters. The other images are cropped lists from the same tab, two stacked per image.
            Rules: "-" means missing, not zero. Red/maroon names are overseas. Agg: V.Def < Def < Avg < Agg < V.Agg. Seam types RM RMF RFM RF LM LMF LFM LF; spin OS LS SLA SLW. Avail % lowers real value. Don't trust tiny samples (2 matches at 75 is not better than 100 matches at 42). Default 3 offers per round; must reach the squad minimum within budget and overseas limits; keep about 10% of the budget spare.
            Never state a guess as fact; if a number is unreadable say so.
            Reply in plain text, short, in exactly this layout (I paste it into an overlay on a phone):
            $ANSWER_START
            WINDOW: squad x/min · budget · rounds left · offers made
            OFFER NOW (best first, max 3 this round):
            1. Name (team, age, role) - Excellent/Good/Squad depth - salary - one-line reason
            NEXT ROUNDS:
            - Name - verdict - salary - reason
            RENEW / LET GO:
            - Name - Renew or Let go - reason
            AVOID:
            - Name - reason
            NEED MORE INFO (what I should scan next, e.g. "View > Bowling, scan Overseas" or "open Records for X"):
            - ...
            $ANSWER_END
            """.trimIndent(),
        )
        if (!previousAdvice.isNullOrBlank()) {
            appendLine()
            appendLine("Your advice from my previous scan this window (update it with the new screenshots; players already offered or signed may have changed):")
            appendLine(previousAdvice.trim())
        }
    }.trim()

    /** Keeps only the answer block if Claude wrapped it in the markers; otherwise the whole text. */
    fun extractAnswer(text: String): String {
        val s = text.indexOf(ANSWER_START)
        if (s < 0) return text.trim()
        val from = s + ANSWER_START.length
        val e = text.indexOf(ANSWER_END, from)
        return (if (e < 0) text.substring(from) else text.substring(from, e)).trim()
    }

    fun isOurPrompt(text: String) = text.trimStart().startsWith(PROMPT_MARK)

    /**
     * Groups scan frames into images, and images into parts (one share each).
     * A list's first frame goes alone as a full screenshot (header, tab, filters); the rest are
     * cropped and stacked [perImage] per image. At most [maxImages] images per share, the Claude
     * app's per-message attachment limit.
     */
    fun plan(isListStart: List<Boolean>, perImage: Int = 2, maxImages: Int = 20): List<List<List<Int>>> {
        val images = ArrayList<List<Int>>()
        var cur = ArrayList<Int>()
        fun flush() { if (cur.isNotEmpty()) { images += cur; cur = ArrayList() } }
        isListStart.forEachIndexed { i, start ->
            if (start) { flush(); images += listOf(i) } else { cur += i; if (cur.size == perImage) flush() }
        }
        flush()
        return images.chunked(maxImages)
    }
}
