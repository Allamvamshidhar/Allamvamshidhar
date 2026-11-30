# Installing and testing CC Advisor

## Install on the phone

1. On the phone, open the repo's **Releases** page on GitHub
   (`github.com/Allamvamshidhar/Allamvamshidhar/releases`).
2. Open the release marked **Latest** (e.g. `CC Advisor 1.0.0`) and tap the `.apk` file under **Assets**.
   Releases named `Test build …` are in-between builds; use them only when asked.
3. When the download finishes, open it. If Android asks, allow your browser to
   **Install unknown apps**, then tap **Install**.
4. Every build is signed with the same key, so newer builds install over older ones and keep your data.

If Google Play Protect warns about an unknown developer, choose **Install anyway**. This happens because the app isn't from the Play Store.

## Phase 1 test checklist (bubble and capture)

1. Open **CC Advisor**. Complete step 1 (notifications) and step 2 (Display over other apps).
2. Tap **Start bubble**. A round **CC** bubble appears, and a "CC Advisor bubble is on" notification shows.
3. Open Cricket Captain 2026 and go to a contracts screen.
4. **Drag** the bubble around. When you let go it should snap to the left or right edge.
5. **Tap** the bubble. Android asks to share your screen. Choose **A single app → Cricket Captain 2026**
   (also try **Entire screen** once). The bubble ring turns green and a "Captured …" message appears.
6. Tap the bubble a few more times on different screens. There should be no new consent prompt within the same session.
7. **Long-press** the bubble → **Open captures**. Check that:
   - the bubble is **not** in the screenshot;
   - the image is landscape, sharp, and not black or letterboxed;
   - pinch-zoom shows the small text clearly.
8. Rotate or switch apps, come back, and capture again.
9. Fallback: take a normal Samsung screenshot, tap **Share → CC Advisor**. It should open in the viewer, marked "shared".
10. Long-press → **End capture session**, then tap again. The consent prompt should return.
11. Stop the bubble from the notification's **Stop** button.

Report anything odd, ideally with the capture shared from the viewer's **Share** button.

## 1.0.0 test checklist (sharing)

1. Open **View captures** and tap **Select**. Round tick boxes appear on the tiles.
2. Tap a few tiles. The bar at the bottom shows the count and size, e.g. "3 screenshots · 4.1 MB".
3. Tap **Select all**, then **Clear**. Long-press a tile outside select mode; it should start select mode with that tile ticked.
4. Select several, then tap **Share**. Send to WhatsApp, Gmail or Drive. All of them should arrive in one go.
5. Tap **Share as ZIP**. You'll see "Preparing ZIP…". Send it to Drive or Gmail. The file should be named
   `cc_captures_YYYYMMDD_HHMM.zip` and open to the same images.
6. Select some, tap **Delete selected**. A confirmation shows the count and size. **Cancel** keeps them; **Delete** removes them.
7. In the Samsung Gallery, select several screenshots → **Share → CC Advisor**.
   You should see "Imported N screenshot(s)" and all of them in the gallery, marked "shared".
8. Press the phone's Back button in select mode. It should leave select mode, not the screen.
