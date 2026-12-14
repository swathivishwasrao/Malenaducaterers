# Development progress – MALENADU CATERERS

Status rules: an item moves to **Completed** only when it is implemented **and** verified. Anything not run on a real device is listed under *Needs physical-device testing*, never Completed.

Last updated: Phase 1 (scaffold) – in progress, paused for approval.

## Completed (implemented and verified on this PC)
- Phase 1 scaffold: Expo SDK 58 (`expo` 58.1.3, react-native 0.88.2, React 19.3, TypeScript 6), Expo Router, `src/app` routes.
- Template demo code and unused template packages removed (`@expo/ui`, `expo-glass-effect`, `expo-symbols`, `expo-image`, `expo-web-browser`, `react-native-web`).
- App identity: name `MALENADU CATERERS`, Android package `com.malenadu.caterers`, scheme `malenadu`, forest-green splash/icon background.
- Planned folder structure created (`src/features/*`, `src/firebase`, `src/services/*`, `src/locales`, `src/store`, `src/hooks`, `src/types`, `src/utils`, `src/theme`, `src/components`, `assets/*`).
- `src/constants/config.ts`: app name, `Asia/Kolkata` timezone, default reminder times (09:00 / 09:00), palette.
- `.gitignore`: secrets and signing files excluded (`.env*`, `google-services.json`, `GoogleService-Info.plist`, keystores, service-account JSON).
- Verified: `npx tsc --noEmit` passes; `npx expo-doctor` 20/20 checks pass; `npx expo lint` runs clean.
- Documentation skeleton: README.md, DEVELOPMENT_PROGRESS.md, COST_AND_LICENSES.md, FIREBASE_SETUP.md, GOOGLE_AUTH_SETUP.md, TRANSLATION_SETUP.md, ANDROID_BUILD_GUIDE.md, `.env.example`.

## In progress
- Phase 1 hand-off: waiting for your approval to install JDK 17 and Android SDK (see ANDROID_BUILD_GUIDE.md). Nothing system-wide has been installed.
- Phase 2 (Firebase, Google sign-in, owner-only rules) – not started; blocked on owner configuration below.

## Deferred
- **Automatic English → Kannada translation.** Not implemented. The service interface is planned (`src/services/translation/`), the Kannada menu will be entered and edited manually, and the English original is preserved. Candidate engines are under evaluation in TRANSLATION_SETUP.md. Nothing is claimed as a working translator.

## Waiting for owner configuration
- Approval to install JDK 17 and Android Studio/SDK on this PC (ANDROID_BUILD_GUIDE.md).
- Firebase project: you say one exists. Needed: `google-services.json` placed in the project root (not committed), the Firebase project ID, and Authentication → Google provider enabled.
- Owner Google account: the Gmail address that will be the only allowed user, plus its Firebase UID (obtained after first sign-in). Needed to write the owner-only Firestore rules.
- SHA-1 fingerprints (debug and release) added to the Firebase Android app.
- Google OAuth consent screen set to Testing with the owner account as the test user (GOOGLE_AUTH_SETUP.md).

## Needs physical-device testing
- Nothing has run on a phone yet. Every item below is unverified:
  - Google sign-in, unauthorized account rejection, persistent login, logout.
  - Firestore owner-only access (emulator tests planned in Phase 2/3).
  - Kannada PDF glyphs, word spacing, multi-page layout, printing.
  - WhatsApp share (English/Kannada, text/PDF) through the Android share sheet.
  - Notification timing, permission denial, reminder reconciliation after restart.
  - Offline edits and sync.
  - Responsive layouts at 320/360/393/412/600/768 dp, English and Kannada, large font scale.

## Known issues
- `npm audit`: 3 moderate advisories in `minimatch` through `@expo/fingerprint` (a transitive build tool). The only offered fix is `npm audit fix --force`, which downgrades Expo to 52, so it is **not applied**. Revisit when Expo publishes a patched SDK 58 release.
- Git: the workspace already contained a commit `0dbc9f8 Initial commit` created by the `create-expo` template tool, authored with the git identity configured on this machine (not the owner). It was not created or amended by the development work. Review the author identity before pushing; commits are made only on request.
- Node 24.19 is used. `expo-doctor` passes with it, but if Gradle/Expo tooling misbehaves we may need Node 20/22 LTS (needs approval).
- The Expo template's `reactCompiler` experiment is enabled in app.json; it should be re-tested at Phase 16 for any behaviour issues.
