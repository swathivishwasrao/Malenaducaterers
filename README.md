# MALENADU CATERERS

Personal catering-business management app for Android. Owner-only (one Google account), bilingual English and ಕನ್ನಡ, data in Firebase Firestore, runs on the free Firebase Spark plan.

**Current status:** Phase 1 (scaffold). See [DEVELOPMENT_PROGRESS.md](DEVELOPMENT_PROGRESS.md) for completed, deferred and untested items.

## Documentation
| File | Contents |
|---|---|
| [DEVELOPMENT_PROGRESS.md](DEVELOPMENT_PROGRESS.md) | Status per phase and per item |
| [COST_AND_LICENSES.md](COST_AND_LICENSES.md) | Every dependency and service, license, pricing, limits |
| [FIREBASE_SETUP.md](FIREBASE_SETUP.md) | Firebase project, Firestore, owner UID, rules |
| [GOOGLE_AUTH_SETUP.md](GOOGLE_AUTH_SETUP.md) | Google sign-in and OAuth consent |
| [TRANSLATION_SETUP.md](TRANSLATION_SETUP.md) | Automatic Kannada translation (deferred) |
| [ANDROID_BUILD_GUIDE.md](ANDROID_BUILD_GUIDE.md) | JDK, Android SDK, env vars, dev build, signing |

## Development commands
```powershell
npm install                 # install dependencies
npx tsc --noEmit            # type check
npx expo lint               # lint
npx expo-doctor             # dependency/config diagnostics
npx expo start              # dev server (after the dev build is installed)
```

Install new packages with `npx expo install <package>` so versions match Expo SDK 58.

## Project layout
- `src/app/` – Expo Router screens (every file is a route).
- `src/features/` – feature modules (dashboard, events, calendar, menus, notifications, printing, authentication).
- `src/services/` – data and side-effect services (events, menus, translation, notifications, pdf).
- `src/firebase/` – Firebase wiring. `src/locales/` – `en.json` and `kn.json`.
- `src/constants/config.ts` – non-secret app constants.

## Setup order
1. Read [FIREBASE_SETUP.md](FIREBASE_SETUP.md) and [GOOGLE_AUTH_SETUP.md](GOOGLE_AUTH_SETUP.md).
2. Copy `.env.example` to `.env` and fill the values.
3. Place `google-services.json` at the project root (never commit it).
4. Follow [ANDROID_BUILD_GUIDE.md](ANDROID_BUILD_GUIDE.md) for the phone build.

## Repository hygiene
Secrets, keystores, `.env` and `google-services.json` are git-ignored. Do not commit them.
