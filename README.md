# Tetrattack — Android v1.0.0

Original tactical card game by Nicholas Fields. This Android edition packages all
31 operators, 25 campaign missions, portraits, collectible art, both original
music tracks, fonts and game logic. No account, online service, or Internet
permission is required for play.

## Build

Use JDK 17, Gradle 8.9 and Android SDK platform 35 / build-tools 35.0.0.
Run `node tests/run.cjs` before `gradle :app:assembleRelease`.
The Android application ID is `com.akanfields.tetrattack`. Bump versionCode for
updates. Release APKs must be signed with the same private signing key to preserve
existing installs and saves. Do not commit a keystore or signing passwords.

If art is stored in segmented packs, run `python3 tools/unpack_assets.py`
once before the tests and build.

## Progress

The browser's cloud save is not accessed by the APK. To migrate existing
progress, tap the backup icon in the browser game, copy its recovery text,
then open the same screen in the APK, paste the text and tap Restore.
The app stores its own profile in an atomic, revision-checked private file.
Copy/export a recovery backup before uninstalling or clearing app storage.

## Performance pass

- Removed unreferenced original image PNGs and superseded recruitment atlases.
- Reused the individual portraits already supplied for every operator, including
  the exact crops of the original starter atlas; removed the redundant atlases.
- No network cache worker, whole-roster image warming, or periodic cloud polling.
- Board/hand rendering reuses unchanged content and skips invisible screens.
- Eliminated persistent background particles and idle portrait breathing on
  Android. Tap reactions, skill animations, capture effects and lightning remain.
- Single native music player, retained independent volume controls, paused when
  leaving the foreground. No real-time music synthesis.
- Dedicated fullscreen portrait shell and approved adaptive launcher artwork.

The gameplay rules, reward probabilities, bond thresholds and operator IDs match
the final browser version. Native release QA still requires a real device for
thermal performance and WebView-specific behavior.
