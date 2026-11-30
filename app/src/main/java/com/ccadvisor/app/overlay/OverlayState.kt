package com.ccadvisor.app.overlay

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow

/** Live state of the overlay service, observed by the app UI. */
object OverlayState {
    internal val _bubbleRunning = MutableStateFlow(false)
    internal val _captureSessionActive = MutableStateFlow(false)
    val bubbleRunning: StateFlow<Boolean> = _bubbleRunning
    val captureSessionActive: StateFlow<Boolean> = _captureSessionActive
}
