package com.ccadvisor.app.core

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class ClaudeHandoffTest {
    @Test fun extractsBlockBetweenMarkers() {
        val reply = "Sure!\n=== CC ADVISOR ===\nOFFER NOW:\n1. R Graham\n=== END ===\nGood luck"
        assertEquals("OFFER NOW:\n1. R Graham", ClaudeHandoff.extractAnswer(reply))
    }

    @Test fun keepsWholeTextWithoutMarkers() {
        assertEquals("just text", ClaudeHandoff.extractAnswer("  just text \n"))
        assertEquals("1. A", ClaudeHandoff.extractAnswer("=== CC ADVISOR ===\n1. A\n"))
    }

    @Test fun promptIsRecognisedAndCarriesPreviousAdvice() {
        val p = ClaudeHandoff.prompt(1, 1, "OFFER NOW: R Graham")
        assertTrue(ClaudeHandoff.isOurPrompt(p))
        assertTrue(p.contains("OFFER NOW: R Graham"))
        assertFalse(ClaudeHandoff.isOurPrompt("=== CC ADVISOR ===\n1. A"))
    }

    @Test fun earlierPartsOnlyAskToWait() {
        val p = ClaudeHandoff.prompt(1, 2, null)
        assertTrue(p.contains("part 1 of 2"))
        assertFalse(p.contains(ClaudeHandoff.ANSWER_START))
        assertTrue(ClaudeHandoff.prompt(2, 2, null).contains(ClaudeHandoff.ANSWER_START))
    }

    @Test fun planKeepsListStartsAloneAndStacksTheRest() {
        val plan = ClaudeHandoff.plan(listOf(true, false, false, false, true, false))
        assertEquals(listOf(listOf(listOf(0), listOf(1, 2), listOf(3), listOf(4), listOf(5))), plan)
    }

    @Test fun planSplitsIntoParts() {
        val plan = ClaudeHandoff.plan(List(45) { it == 0 }, maxImages = 20)
        assertEquals(2, plan.size) // 1 full + 22 stacked = 23 images
        assertEquals(20, plan[0].size)
        assertEquals((0 until 45).toList(), plan.flatten().flatten())
    }
}
