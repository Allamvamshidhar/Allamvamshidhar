package com.ccadvisor.app.capture

import android.content.Context
import android.graphics.Bitmap
import android.graphics.PixelFormat
import android.hardware.display.DisplayManager
import android.hardware.display.VirtualDisplay
import android.media.Image
import android.media.ImageReader
import android.media.projection.MediaProjection
import android.os.Build
import android.os.Handler
import android.os.HandlerThread
import android.util.Log
import android.view.WindowManager
import kotlinx.coroutines.delay
import kotlinx.coroutines.withTimeoutOrNull

/**
 * Wraps one MediaProjection session.
 *
 * The virtual display has no surface while idle, so no frames are produced between captures.
 * A capture attaches the ImageReader, grabs one frame and detaches it again.
 * Android 14+ allows only one virtual display per consent, so the display is resized rather
 * than recreated when the phone rotates.
 */
class ScreenCapturer(
    private val context: Context,
    private val projection: MediaProjection,
    private val onStopped: () -> Unit,
) {
    private val thread = HandlerThread("cc-capture").apply { start() }
    private val handler = Handler(thread.looper)
    private var reader: ImageReader
    private val display: VirtualDisplay
    private var width: Int
    private var height: Int

    @Volatile
    var isActive = true
        private set

    init {
        projection.registerCallback(object : MediaProjection.Callback() {
            override fun onStop() {
                Log.i(TAG, "projection stopped")
                if (isActive) {
                    isActive = false
                    releaseResources()
                    onStopped()
                }
            }
        }, handler)
        val (w, h, dpi) = screenSize()
        width = w
        height = h
        reader = ImageReader.newInstance(w, h, PixelFormat.RGBA_8888, 2)
        display = projection.createVirtualDisplay(
            "cc-advisor", w, h, dpi,
            DisplayManager.VIRTUAL_DISPLAY_FLAG_AUTO_MIRROR,
            null, null, handler,
        ) ?: error("createVirtualDisplay returned null")
    }

    /**
     * Captures one frame. [hideOverlay] runs after the reader is attached; it should hide the
     * bubble, and the resulting screen change guarantees a fresh frame is composed.
     */
    suspend fun capture(settleMs: Long = SETTLE_MS, hideOverlay: suspend () -> Unit): Bitmap? {
        if (!isActive) return null
        ensureSize()
        drain()
        display.surface = reader.surface
        try {
            hideOverlay()
            delay(settleMs)
            val image = withTimeoutOrNull(FRAME_TIMEOUT_MS) {
                var img: Image? = reader.acquireLatestImage()
                while (img == null) {
                    delay(40)
                    img = reader.acquireLatestImage()
                }
                img
            } ?: return null
            return image.use { toBitmap(it) }
        } finally {
            if (isActive) display.surface = null
            drain()
        }
    }

    fun stop() {
        if (!isActive) return
        isActive = false
        releaseResources()
        runCatching { projection.stop() }
    }

    private fun drain() {
        runCatching { while (true) reader.acquireLatestImage()?.close() ?: break }
    }

    private fun ensureSize() {
        val (w, h, dpi) = screenSize()
        if (w == width && h == height) return
        Log.i(TAG, "resize ${width}x$height -> ${w}x$h")
        reader.close()
        reader = ImageReader.newInstance(w, h, PixelFormat.RGBA_8888, 2)
        display.resize(w, h, dpi)
        width = w
        height = h
    }

    private fun toBitmap(image: Image): Bitmap {
        val plane = image.planes[0]
        val pixelStride = plane.pixelStride
        val rowPadding = plane.rowStride - pixelStride * image.width
        val padded = Bitmap.createBitmap(image.width + rowPadding / pixelStride, image.height, Bitmap.Config.ARGB_8888)
        padded.copyPixelsFromBuffer(plane.buffer)
        if (rowPadding == 0) return padded
        return Bitmap.createBitmap(padded, 0, 0, image.width, image.height).also { padded.recycle() }
    }

    private fun screenSize(): Triple<Int, Int, Int> {
        val wm = context.getSystemService(WindowManager::class.java)
        val dpi = context.resources.displayMetrics.densityDpi
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            val b = wm.maximumWindowMetrics.bounds
            Triple(b.width(), b.height(), dpi)
        } else {
            val m = android.util.DisplayMetrics()
            @Suppress("DEPRECATION")
            wm.defaultDisplay.getRealMetrics(m)
            Triple(m.widthPixels, m.heightPixels, dpi)
        }
    }

    private fun releaseResources() {
        runCatching { display.release() }
        runCatching { reader.close() }
        thread.quitSafely()
    }

    companion object {
        private const val TAG = "ScreenCapturer"
        private const val SETTLE_MS = 250L
        private const val FRAME_TIMEOUT_MS = 1500L
    }
}
