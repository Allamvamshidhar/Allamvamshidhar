package com.ccadvisor.app.overlay

import android.annotation.SuppressLint
import android.content.ClipboardManager
import android.content.Context
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.util.TypedValue
import android.view.Gravity
import android.view.KeyEvent
import android.view.View
import android.view.WindowManager
import android.widget.EditText
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import androidx.core.widget.doAfterTextChanged
import com.ccadvisor.app.core.ClaudeHandoff
import java.io.File

/**
 * Claude's advice, pinned over the game. The user copies Claude's reply in the Claude app and taps
 * Paste here (or long-presses the text box). The advice is kept on disk until Clear, so it survives
 * closing the panel or the app, and is sent back to Claude with the next scan.
 */
class AnswerPanel(private val ctx: Context, private val wm: WindowManager) {
    private var root: View? = null
    /** Last clipboard text taken automatically, so Clear isn't undone by the same reply. */
    private var lastAuto: String? = null
    private val file get() = File(ctx.filesDir, "claude_answer.txt")

    val isShowing get() = root != null

    fun saved(): String? = file.takeIf { it.exists() }?.readText()?.takeIf { it.isNotBlank() }

    private fun dp(v: Float) = TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, ctx.resources.displayMetrics).toInt()

    @SuppressLint("SetTextI18n")
    fun show() {
        if (root != null) return
        val panel = LinearLayout(ctx).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(8f), dp(6f), dp(8f), dp(8f))
            background = GradientDrawable().apply {
                cornerRadius = dp(12f).toFloat()
                setColor(Color.parseColor("#F21E2228"))
                setStroke(dp(1f), Color.parseColor("#55FFFFFF"))
            }
        }
        val box = EditText(ctx).apply {
            setTextColor(Color.WHITE)
            setHintTextColor(Color.parseColor("#99FFFFFF"))
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 13f)
            gravity = Gravity.TOP or Gravity.START
            hint = "No advice yet.\n\n1. In the Claude app, wait for the reply and tap Copy under it.\n" +
                "2. Come back to the game and tap Paste above (or long-press here → Paste)."
            showSoftInputOnFocus = false // select/paste only, no keyboard over the game
            background = null
            setText(saved().orEmpty())
            doAfterTextChanged { file.writeText(it?.toString().orEmpty()) }
            setOnKeyListener { _, code, e ->
                if (code == KeyEvent.KEYCODE_BACK && e.action == KeyEvent.ACTION_UP) { hide(); true } else false
            }
        }
        fun button(label: String, action: () -> Unit) = TextView(ctx).apply {
            text = label
            setTextColor(Color.parseColor("#8AB4F8"))
            setTextSize(TypedValue.COMPLEX_UNIT_SP, 14f)
            setPadding(dp(10f), dp(6f), dp(10f), dp(6f))
            setOnClickListener { action() }
        }
        val bar = LinearLayout(ctx).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            addView(TextView(ctx).apply {
                text = "Claude's advice"
                setTextColor(Color.WHITE)
                setTextSize(TypedValue.COMPLEX_UNIT_SP, 15f)
            }, LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f))
            addView(button("Paste") { pasteFromClipboard(box, quiet = false) })
            addView(button("Clear") { box.setText("") })
            addView(button("Hide") { hide() })
        }
        panel.addView(bar)
        panel.addView(box, LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f))

        val bounds = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) wm.currentWindowMetrics.bounds
        else null
        val sw = bounds?.width() ?: ctx.resources.displayMetrics.widthPixels
        val sh = bounds?.height() ?: ctx.resources.displayMetrics.heightPixels
        val params = WindowManager.LayoutParams(
            (sw * 0.42).toInt(), (sh * 0.86).toInt(),
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
            // Focusable (so the clipboard can be read) but touches outside still reach the game.
            WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL,
            PixelFormat.TRANSLUCENT,
        ).apply {
            gravity = Gravity.TOP or Gravity.END
            x = dp(8f)
            y = (sh * 0.07).toInt()
        }
        // Android only lets the focused app read the clipboard: try once the panel has focus.
        panel.viewTreeObserver.addOnWindowFocusChangeListener { focused ->
            if (focused) pasteFromClipboard(box, quiet = true)
        }
        root = panel
        wm.addView(panel, params)
    }

    /** Loads Claude's reply from the clipboard. Quiet mode only takes a reply in the advice layout. */
    private fun pasteFromClipboard(box: EditText, quiet: Boolean): Boolean {
        val text = runCatching {
            ctx.getSystemService(ClipboardManager::class.java).primaryClip
                ?.takeIf { it.itemCount > 0 }?.getItemAt(0)?.coerceToText(ctx)?.toString()
        }.getOrNull()
        val ok = !text.isNullOrBlank() && !ClaudeHandoff.isOurPrompt(text) &&
            (!quiet || (text.contains(ClaudeHandoff.ANSWER_START) && text != lastAuto))
        if (!ok) {
            if (!quiet) Toast.makeText(ctx, "Nothing to paste: in the Claude app tap Copy under its reply first.", Toast.LENGTH_LONG).show()
            return false
        }
        if (quiet) lastAuto = text
        val answer = ClaudeHandoff.extractAnswer(text!!)
        if (answer != box.text.toString()) box.setText(answer)
        return true
    }

    fun hide() {
        root?.let { runCatching { wm.removeView(it) } }
        root = null
    }
}
