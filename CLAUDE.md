# Build Brief: "CC Contract Advisor" — Android helper for Cricket Captain 2026

> Project brief. Screenshots referenced below are the ground truth for layouts and live in
> `app/src/test/resources/fixtures/`. See **§11 Project log** at the end for current status and decisions.

---

## 0. About me and how we'll work

- I play **Cricket Captain 2026** (Childish Things, version 26.65) on a **Samsung Galaxy S23 FE running Android 16**, not rooted. I manage **Lancashire** in the English county game.
- I'm not an Android developer. **Build and release through GitHub Actions**: every phase should produce a signed debug APK as a GitHub Release or artifact that I can download on my phone. Don't assume I have Android Studio.
- Work in the **phases in §9**. After each phase, stop, tell me exactly what to test on my phone, and wait for my feedback.
- **Ask me before assuming** any game rule or screen detail that isn't in this brief or my screenshots. Ask me for extra screenshots whenever you need them.

---

## 1. What the app does (scope)

The app helps me make **contract decisions only**. Match tactics are **out of scope**.

1. A **floating bubble** stays on top of the game.
2. I start a **scan** during the contracts phase. The app captures the screen while the list scrolls. **In this version the app scrolls automatically**, but I change tabs and filters myself when the app tells me to.
3. All text recognition and analysis run **on the phone, offline, at no cost**. I'll often play with the internet off to avoid ads, so **nothing in the core flow may need the internet**.
4. The app builds a player database, rates every player, checks my squad's gaps, and gives me:
   - a **shortlist**, with a one-line verdict per player;
   - **Renew / Let go** advice for my expired contracts;
   - a **round-by-round offer plan** that respects the budget, offers per round, squad minimum, and overseas limits.

**Hard constraints**
- The app must **never** make a contract decision for me. In this version it may only **swipe inside the player table**. It must not tap buttons, pop-ups, tabs, dropdowns, or "Continue". Clicking "Continue" ends the round, and a pop-up can contain "Renew Contract" or an offer action. A wrong tap could commit money.
- No calls to the Claude API or any other paid API in the core flow. (An optional explanation button comes later; see Phase 6.)
- Don't try to read or decrypt the game's save files. The `.cap` saves in Dropbox are encrypted apart from a short readable header (see §8).

---

## 2. Technical design

| Area | Choice |
|---|---|
| Language/UI | Kotlin, Jetpack Compose, minSdk 29, targetSdk latest. Dark theme. The game runs in **landscape**, so all overlay UI must work in landscape. |
| Overlay | `SYSTEM_ALERT_WINDOW`. A draggable bubble that snaps to the edge, plus an expandable panel that can collapse so the game stays visible. |
| Capture | `MediaProjection` in a foreground service with `foregroundServiceType="mediaProjection"`. Android 14+ asks for consent every session (the user can share just the game window), so handle that gracefully. Capture frames on demand or during a scan, never as a continuous stream outside a scan. Keep the screen awake during scans. |
| Fallback input | The Android share sheet: if capture fails or returns black frames, I can share a normal screenshot into the app and it goes through the same pipeline. |
| Text recognition | **Google ML Kit Text Recognition, on-device (bundled model, not the Play Services download), so it works offline.** |
| Parsing | Layout-aware parsers per screen type. The game's tables have **fixed column positions**, so map OCR text boxes to columns by their x-position relative to the header row. Don't rely on reading order. |
| Auto-scroll | An `AccessibilityService` using `dispatchGesture`, **only swipes, only inside the table rectangle** (detected from the header row and the blue filter bar). Include a step-by-step setup guide for Android 16: App info → ⋮ → "Allow restricted settings", then enable the service. |
| Storage | A Room database. |
| Engine | Pure Kotlin scoring and optimisation modules with unit tests and **no Android dependencies**. |

---

## 3. Screens to recognise

### 3.1 Contracts list screen
- **Title:** "Lancashire New Contracts" or "Lancashire Expired Contracts". The team name is variable.
- **Header:**
  - `Squad Size: 23 (min 26)` (hard constraint: must reach the minimum)
  - `Offers Made: 0`
  - `Overseas Players: 0 of 3 (Reserve: 0 of 1) (20 over only: 0 of 3)`
  - `Budget Remaining: 467,500`
  - `Rounds Remaining: 10` (new contracts) or `1` (expired contracts)
- **Bottom tabs:**
  - New contracts phase: `Domestic | Youth | Overseas | Budget… | Your Squad | Offers Made… | Continue`
  - Expired contracts phase: `Expired | Youth | Your Squad | Budget… | Offers Made… | Continue`
  - The **highlighted** (darker) tab is the active one. Detect it by tile shading.
- **First column header** = the action context: `New Contract`, `Renew Contract`, `Terminate`, or `Squad`.
- **Filter bar (three dropdowns at the bottom):** always read all three and attach them to every value captured.
  - **View:** Combined, Batting, Bowling, Fielding, Avgs/type, Avgs/year, Recent, Personal
  - **Match Type:** First Class, One Day, 20 Over, Test Match, One Day Int, 20 Over Int, 2nd XI 3day, 2nd XI OD, 2nd XI 20ovr (list scrolls; may be more)
  - **Time Period:** Career, Current Year, Last Year, Last Year+1, ENG, Last Comp, Last Comp+1, for Team (list scrolls; may be more)
- **Column sets seen so far:**
  - **Personal:** `M, Bat, Agg, Type, W, Bowl, Age, Sal, Avail, O'seas`. **Main scan view.**
  - **Combined:** `M, Runs, Bat, Agg, SR%, CpM, Type, Overs, W, Bowl, Econ`
  - **Batting:** `M, Inns, Runs, NO, HS, Ct/St, CpM, Bat, 100, 50, SR%`
- **Value rules:** `-` means **missing**, not zero. `*` after HS means not out. Numbers may contain thousands commas.
- **Row markers:**
  - **Role icon:** bat = batter, bat + red ball = all-rounder, red ball only = bowler, glove = wicketkeeper.
  - **Red/maroon name text** = overseas player.
  - **O'seas** column shows the country (India, NZ…) for overseas players, or "England" when a home player is on international duty. **Avail %** reflects that.
  - **Small green digit** at the top-right of some icons: **meaning unknown.** Store as `green_badge`; ask the user once what it means.
- **Codes:**
  - **Agg:** V.Def < Def < Avg < Agg < V.Agg.
  - **Type:** RM, RMF, RFM, RF, LM, LMF, LFM, LF = seam/pace. OS, LS, SLA, SLW = spin.
- About 8 rows visible per screen. Lists can run to **100+ players** per tab. **The game can't sort columns.**

### 3.2 Pop-up on a player row
Tapping a row opens `Renew Contract | Player Profile | Cancel`. On new-contracts tabs the first option is probably an offer action. The app must **recognise this pop-up and never interact with it**; it tells the user "close the pop-up to continue the scan".

### 3.3 Player profile screens (opened manually for the shortlist)
- **Shared header:** role icon, `LHB, SLW`, full name, team, `Age 23`.
- **Records:** batting table (`M, Inns, No, Runs, HS, Avg, 100, 50, 0, SR%, 4s%, 6s%`) and bowling table (`Ovrs, M/D%, Runs, Wkts, Avg, SR, Best, 5i, 10m, Econ, Ct/St, CpM`), rows for First Class, One Day, 20 Over, Test Match, One Day Int, plus a period dropdown.
- **Bat Form / Bowl Form:** star rating, `Match form: 84%`, `Coaching effect: 0%`, `Technique coaching: 93 days`, bar chart of last ~15 innings (`164`, `318*`, `DNB`, `0-19`), colour-coded by competition.
- **Personal:** full name, Status, Born, career span per format, batting preferences incl. "Batting order: Opener in 20ovr. FC no. 3, OD no. 3".

### 3.4 Other screens
- **Team Development Budget** pop-up: Coaching / Physio / Youth Team steppers (50,000 each).
- **Offers Made** pop-up: a list, or "No offers made".
- Anything unrecognised → `screen_type = "unknown"`. During a scan, **pause** and tell the user.

---

## 4. Scan workflow

**Pass 1 — quick scan (≤ 3–4 min, mostly hands-free)**
1. Bubble → **Start scan**. Panel: "Set View = Personal, Match Type = First Class, Time = Career, open the Domestic tab, scroll to the top, then tap Go."
2. Check the filter bar with OCR; if wrong, say which dropdown to change.
3. Auto-scroll: capture → swipe up ~6 rows (overlap) → wait until stable → capture. Stop when two consecutive captures show the same last row.
4. Dedupe rows by name + key stats; prefer the uncut reading of edge rows.
5. Prompt for the next tab (Youth, Overseas, Your Squad, Expired, whichever exist); detect the tab change and continue.
6. Progress in the panel (tab, rows found, **Stop**). Pause on unknown screen, open pop-up, or lost overlay permission.

**Pass 2 — shortlist deep check (manual, ~15 players)**: user opens each player's **Records** (optionally Bat/Bowl Form) and taps the bubble; the app matches by name + team + age and fills all formats. May suggest extra filtered list scans (2nd XI, One Day, 20 Over).

---

## 5. Data model (Room)

- `Player(id, displayName, fullName?, initials, team, age, born?, battingHand?, bowlingType, role, isOverseas, country?, greenBadge?)`
- `StatSnapshot(playerId, matchType, timePeriod, view, field, value, capturedAt, sourceScreenId)` — never overwrite a value from a different context.
- `ContractInfo(playerId, phase[new|expired], tab, salary, availPct, overseasLabel, seasonDate)`
- `Form(playerId, kind[bat|bowl], stars, matchFormPct, recentScores[])`
- `ContractWindow(seasonDate, squadSize, squadMin, budget, roundsRemaining, offersMade, overseasUsed/max, reserveUsed/max, t20OverseasUsed/max, devBudget{coaching,physio,youth})`
- `Screen(id, type, capturedAt, imagePath, ocrJson, parseConfidence)` — images kept 7 days, then deleted.
- Persist between seasons.

---

## 6. Analysis engine (deterministic and explainable)

### 6.1 Format ratings (FC, One Day, 20 Over)
- **Batting:** Bayesian average shrunk toward a role prior by innings (2 matches @75 must not outrank 100 matches @42); strike-rate adjustment in limited overs; small bonus for 50s/100s per innings.
- **Bowling:** average, economy, strike rate per format, shrunk by overs.
- **Keeping:** catches/stumpings per match as a small bonus.
- 0–100 scale **relative to the pool scanned this window**. Always show sample size, e.g. "FC 82 (19 inns)". If only Personal-view data: "FC only — open Records for full picture".

### 6.2 Selection rules
- **Core target:** strong (default top 30%) in **all 3 formats** or **at least 2 of 3**.
- **Specialists** only when filling a squad gap, labelled "specialist".
- **Overall score** = mean of best two format ratings + bonus if third is good. Weights editable.

### 6.3 Youth and new players
1. **Potential score:** age, 2nd XI averages, conversions / 5-fors, match form %, form stars — careful with tiny samples.
2. Rate on the same scale too; show "Now: 48 · Potential: 81".

### 6.4 Value, availability, squad needs
- **Effective value** = overall × Avail%. **Value for money** = effective value ÷ salary; flag bargains/overpriced renewals.
- **Age curve:** <25 upside; ≥33 decline risk.
- **Squad-gap template (editable):** 3 openers, 3–4 batters, 2 all-rounders, 2 keepers, 4–5 seamers, 2 spinners, plus cover for low availability. Openers from profile "Batting order" when available.

### 6.5 Contract plan
- Inputs: shortlist, squad, expired, budget, rounds, offers made, overseas/reserve/T20 limits.
- **Offers per round:** default 3; read the live counter; editable.
- **Optimiser:** greedy/knapsack maximising effective value while filling gaps; must meet squad minimum and budget; reserve buffer (default 10%).
- **Ordering:** contested high-value players early; cheap fillers later.
- **Output:** per-round offers with reasons; Renew/Let go with reason and best replacement cost; Coaching/Physio/Youth split. Always show the numbers; never state an estimate as fact.

### 6.6 Verdicts
**Excellent / Good / Squad depth / Avoid** + tags `2-of-3 formats`, `all formats`, `specialist`, `high potential`, `low availability`, `bargain`, `overpriced`.

---

## 7. UI
- **Bubble:** tap = analyse current screen; long-press = menu (Start scan, Shortlist, My squad, Plan, Settings, Stop).
- **Panel:** one-line summary ("Squad 23/26 · Budget 467,500 · 10 rounds · 0 offers made"), up to 3 actions, collapsible "Why".
- **Shortlist:** sort by overall, value, potential, salary; filters for role, format, overseas, youth; "plan to offer" ticks.
- **Next-step hints**, e.g. "Missing salary data for 12 players: switch View → Personal and rescan Overseas."
- **Settings:** offers/round, budget buffer, squad template, format weights, "strong" threshold, green badge meaning.
- **Export:** CSV.

---

## 8. Optional Dropbox extras (Phase 6 only)
- `Dropbox/Childish Things/Cricket Captain 2026/` (`saves/`, `editor/`, `fields/`).
- **Save header:** readable header, then `0xFFFFFFFF` marker and a 4-byte LE length; body encrypted — **do not decrypt**. Header: version (`26.65`), save name, team, ground, game date.
- **`editor/editnames.txt`:** CSV `[FIRST NAME], [LAST NAME], [INITIALS], [DOB], [NEW FIRST NAME], [NEW LAST NAME], [NEW INITIALS]`.

---

## 9. Phases (APK after each; wait for the user's test report)

| # | Deliverable | Done when |
|---|---|---|
| 1 | GitHub repo + Actions build; bubble overlay; MediaProjection capture; share-sheet fallback; permission onboarding | Tapping the bubble saves a clean game screenshot, viewable in the app |
| 2 | On-device OCR + parsers for the contracts list (header, active tab, filters, rows, role icon, overseas colour) and Records. Fixture tests | ≥ 95% of rows parsed correctly on fixtures; failures listed |
| 3 | Room DB, merging, dedupe, Shortlist and My Squad screens | Manually scrolling one tab gives the full list, no duplicates |
| 4 | Accessibility auto-scroll + §4 scan workflow + safety stops | Hands-free scan of every opened tab |
| 5 | Ratings, selection, youth potential, gaps, round plan, Renew/Let-go, verdicts | Sensible plan for the current Lancashire window |
| 6 (later) | Step B auto-opening profiles (safety design approved first); optional Claude "Explain" (online only, user key in EncryptedSharedPreferences); Dropbox extras; export polish | Only when the user says so |

**Testing:** unit tests for every parser (fixtures in `app/src/test/resources/`), ratings, dedupe, optimiser. A **debug overlay mode** drawing OCR boxes and parsed columns over a capture.

---

## 10. Fixtures (`app/src/test/resources/fixtures/`)

| File | Screen |
|---|---|
| `expired_renew_personal_career.jpg` | Expired tab, Renew Contract, Personal / FC / Career |
| `expired_renew_row_popup.jpg` | Row pop-up (Renew Contract / Player Profile / Cancel) |
| `expired_yoursquad_terminate_personal_career.jpg` | Expired phase, Your Squad (Terminate), Personal / FC / Career |
| `expired_yoursquad_terminate_combined_career.jpg` | Same, Combined / FC / Career |
| `expired_yoursquad_terminate_combined_current_year.jpg` | Same, Combined / FC / Current Year |
| `new_yoursquad_combined_current_year.jpg` | New phase, Your Squad (Squad), Combined / FC / Current Year |
| `new_domestic_combined_current_year.jpg` | New phase, Domestic, Combined / FC / Current Year |
| `new_overseas_batting_firstclass_current_year.jpg` | New phase, Overseas, Batting / FC / Current Year |
| `new_youth_dropdown_view_open.jpg` | Youth, View dropdown open (2nd XI 3day) |
| `new_youth_dropdown_matchtype_open.jpg` | Youth, Match Type dropdown open |
| `new_youth_dropdown_timeperiod_open.jpg` | Youth, Time Period dropdown open (Android nav bar visible on the right) |
| `popup_offers_made_none.jpg` | Offers Made pop-up, "No offers made" |
| `popup_team_development_budget.jpg` | Team Development Budget pop-up |
| `profile_records_career.jpg` | R Graham — Records |
| `profile_bat_form.jpg` | R Graham — Bat Form |
| `profile_bowl_form.jpg` | R Graham — Bowl Form |
| `profile_personal.jpg` | R Graham — Personal |

Not yet received: game Options and Load Game screens; Domestic and Youth tabs in Personal view; the make-offer pop-up.

---

## 11. Project log

### Status
- **Phase 1: released as v1.0.0** and approved by the user. This includes the multi-select share feature: Select all / Clear, Share (ACTION_SEND_MULTIPLE), Share as ZIP, count and size summary, Delete selected, and multi-image share-in.
- **Phase 4 preview released as v1.1.0, at the user's request, ahead of Phases 2 and 3.** It is a one-button scan:
  - Tap the bubble → auto-scroll and capture every list → tap again → the gallery opens with the scan pre-selected for sharing.
  - The user wants one button. For now the analysis is done by sharing the screenshots with Claude in chat. This is manual and user-initiated, not an API call from the app, so the no-paid-API rule still holds.
- **v1.2.0: free "Send to Claude" loop.** The user doesn't want any paid API, so there is no API call and no key. It works as follows:
  - Finishing a scan shares it into the Claude Android app (`com.anthropic.claude`, with a chooser fallback). The prompt goes in EXTRA_TEXT and is also copied to the clipboard.
  - `capture/ScanPack` keeps each list's first view full-screen. The other views are cropped from 9% above the table down to the bottom of the screen (so the filters and tabs stay in) and stacked 2 per JPEG, at most 20 images per share; a larger scan is split into parts.
  - `overlay/AnswerPanel` is a focusable overlay (FLAG_NOT_TOUCH_MODAL), because Android lets only the focused app read the clipboard. It auto-pastes a reply that contains the `=== CC ADVISOR ===` markers, and keeps the advice in `files/claude_answer.txt`. That saved advice is sent back with the next scan as session memory.
  - The app still has no INTERNET permission.
- **Phase 2 is ON HOLD. Do not start it until the user explicitly says so.** Phases 3 and 5 are not started either.

### Build and release
- Gradle 8.14.3 wrapper, AGP 8.13.2, Kotlin 2.2.21, Compose BOM 2025.06.01, compileSdk/targetSdk 36, minSdk 29, Java 17 bytecode.
- The version lives in `app/version.properties` (currently `versionName=1.2.0`).
- `.github/workflows/android.yml` runs on every push: `assembleDebug testDebugUnitTest`, then uploads the APK as an artifact.
  - **Official release:** if `docs/releases/v<version>.md` exists and GitHub has no release `v<version>` yet, CI sets `RELEASE_BUILD=true` (versionName exactly `<version>`) and publishes release `v<version>`, using that file as the notes and attaching `cc-contract-advisor-<version>.apk`.
  - **Test build:** otherwise it publishes pre-release `build-<run>`, with versionName `<version>-build.<run>`.
  - To cut the next release, bump `app/version.properties` and add `docs/releases/v<new>.md`.
- The first test build was published as pre-release `v0.1.1` (versionName 0.1.1, versionCode 1). It predates this scheme.
- `app/debug.keystore` (password `android`) is committed on purpose so every CI build has the same signature and installs as an update. It is a debug key only; never use it for a Play Store release.
- versionCode = `GITHUB_RUN_NUMBER`, so it always increases and every build installs as an update.
- The app declares **no INTERNET permission** (verified on the built APK with `aapt2 dump permissions`). Keep it that way for the core flow. When ML Kit is added in Phase 2, re-check the merged manifest and remove any INTERNET it pulls in with `tools:node="remove"`.

### Code layout
- `core/` — pure Kotlin, no Android imports, unit-tested (`CaptureName`, `FrameCheck`, `Retention`, `ShareNaming`, `FrameAnalysis`, `Scanner`, `ClaudeHandoff`). Fixture images load in tests through reflection on `javax.imageio`, because unit tests compile against android.jar.
- `capture/` — `ScreenCapturer` (one MediaProjection session), `CaptureStore` (files/captures, 7-day retention), `CaptureConsentActivity` (transparent consent prompt).
- `overlay/` — `OverlayService` (foreground service: `specialUse` while only the bubble shows, plus `mediaProjection` once consent is given; bubble tap = start/finish scan), `OverlayState`, `ScrollService` (swipe-only accessibility service).
- `ui/` — Compose: onboarding/home (`App.kt`), captures gallery with select mode (`CapturesScreen.kt`), zoomable viewer with Share/Delete, share-sheet import (`MainActivity`), and `ShareUtil` (multi-share and ZIP built in `cache/share/`; only the latest ZIP is kept).

### Phase 1 decisions
- The virtual display has **no surface while idle**. A capture attaches the ImageReader, hides the bubble, waits 250 ms, grabs the latest frame, and detaches. Nothing streams between captures.
- Android 14+ allows one virtual display per consent, so rotation is handled with `VirtualDisplay.resize`, not by recreating the display.
- Black frames (≥97% dark pixels) are saved but flagged `_dark`, and the user is pointed to the share-sheet fallback.
- Overlay views are plain Android Views (not Compose) for robustness inside a Service.
- Capture filenames carry a millisecond timestamp. `CaptureStore.uniqueFile` steps it forward on a collision, so bulk imports never overwrite each other.
- Incoming shares read `EXTRA_STREAM`, falling back to `ClipData` for apps that only fill that.

### Phase 4 preview decisions (v1.1.0)
- There is no OCR yet, so all scan decisions are **pixel-based** (`core/FrameAnalysis`, tuned and tested on the fixtures):
  - **Table:** the band between the blue header row (top 25%, 2–8% tall, ≥62% of the screen wide) and the blue filter bar (below 60%). Pop-ups have narrower blue bars, so they fail the width check.
  - **Dimmed (pop-up or dropdown open):** mean luminance of the title strip (y 1–7%, x 38–62%) < 150. It is about 228 normally and about 66 dimmed.
  - **Same / stable:** 96×48 grey block-average signature of the table; mean abs difference < 0.8 means the same screen, < 0.5 means it has stopped moving. Career vs Current Year on the same squad differs by more than 0.8.
- `core/Scanner` runs as follows:
  1. Wait for a stable, undimmed list.
  2. Rewind: swipe down until nothing changes.
  3. Page: swipe up, saving each new stable frame, until nothing changes. Saves are deduped against everything already saved this scan.
  4. Wait for a different list (tab or filter change), then repeat.
  - With the scroller off, it runs in burst mode: no swipes, and it saves every new stable view.
  - It pauses (no swipes) whenever the screen is dimmed or isn't a list.
- `overlay/ScrollService` is an AccessibilityService with `canPerformGestures` only and `canRetrieveWindowContent=false`. Each swipe drags through the table centre from 85% to 15% of its height in 450 ms, then holds still for 250 ms so the list doesn't fling.
- During a scan, the bubble is snapped to the screen-edge margin and is not hidden for grabs (no flicker). There are no toasts during a scan; status goes to the bubble (count + ring colour) and the notification. FLAG_KEEP_SCREEN_ON is set on the bubble window while scanning.
- Not verified on device yet:
  - whether the game accepts injected swipes;
  - whether a 70% table-height drag pages about 5–6 rows (enough overlap);
  - whether a tab switch keeps the scroll position. Rewinding to the top handles either case.

### Open questions for the user
- What does the small green digit on some role icons mean? (store as `greenBadge`)
