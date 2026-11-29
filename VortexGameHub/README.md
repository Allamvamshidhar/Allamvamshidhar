# Vortex Game Hub

An Android game launcher and booster: a single hub for your games, per-game boost
profiles, a floating performance overlay, and ADB-level graphics tweaks through
[Shizuku](https://shizuku.rikka.app/), with no root needed.

## Features

| | Basic (no setup) | Advanced (Shizuku) |
|---|---|---|
| Game library | Auto-detects games, add any app, weekly play time | |
| Boost on launch | Do Not Disturb, brightness lock, partial RAM clearing | Kill all background apps, force refresh rate (60–144 Hz) |
| Overlay | Battery %, battery temp, RAM, ping | Real FPS (SurfaceFlinger), CPU temperature |
| Graphics tab | | Per-game ANGLE / native GL driver, Android Game Mode, render-resolution downscale, FPS cap |

Everything a session changes (DND, brightness, refresh rate) is restored when you end
it with the ✕ on the overlay or **End session** on the Boost tab.

## Install

1. Open the repository's **Releases** page → *Vortex Game Hub – latest build* → download `Vortex.apk` on your phone.
2. Allow "Install unknown apps" for your browser/file manager when Android asks.
3. Open Vortex → **Setup** tab and grant the permissions.

### Advanced mode
1. Install **Shizuku** from the Play Store.
2. Enable Developer options (tap *Build number* 7×) → turn on **Wireless debugging**.
3. In Shizuku: *Start via Wireless debugging* → pair → *Start*.
4. In Vortex → Setup → **Allow Vortex in Shizuku**, then **Grant all permissions automatically**.

## Build locally

```
cd VortexGameHub
./gradlew assembleRelease
```
Requires JDK 17 and the Android SDK (platform 35). Every push builds an APK through
GitHub Actions (`.github/workflows/vortex-apk.yml`).

The `keystore/debug.keystore` is a public debug key (password `android`), so each
build installs over the previous one. Use your own key before publishing to the
Play Store.
