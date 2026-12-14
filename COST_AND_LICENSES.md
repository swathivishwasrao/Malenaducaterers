# Cost and licenses

Target: ₹0 per month. Every dependency and service below must stay free and permissively licensed. A new dependency needs this table updated and, if paid or restricted, your approval first.

## Runtime and tooling dependencies (verified from installed package.json, Phase 1)

| Package | Version | Purpose | License | Pricing |
|---|---|---|---|---|
| expo | 58.1.3 | Build/runtime platform | MIT | Free |
| expo-router | 58.1.0 | File-based navigation | MIT | Free |
| expo-linking | 58.0.17 | Deep links (required peer of expo-router) | MIT | Free |
| expo-constants | 58.0.16 | App config access | MIT | Free |
| expo-device | 58.0.5 | Device info (diagnostics) | MIT | Free |
| expo-font | 58.0.12 | Loads Noto Sans Kannada | MIT | Free |
| expo-splash-screen | 58.0.15 | Splash screen | MIT | Free |
| expo-status-bar | 58.0.6 | Status bar | MIT | Free |
| expo-system-ui | 58.0.7 | System UI colours | MIT | Free |
| react | 19.3.0 | UI library | MIT | Free |
| react-native | 0.88.2 | Native UI runtime | MIT | Free |
| react-native-gesture-handler | 3.3.0 | Gestures | MIT | Free |
| react-native-reanimated | 4.7.1 | Animations | MIT | Free |
| react-native-worklets | 0.13.0 | Reanimated runtime | MIT | Free |
| react-native-safe-area-context | 5.11.1 | Safe areas | MIT | Free |
| react-native-screens | 4.31.0 | Native screens | MIT | Free |
| typescript (dev) | 6.0.3 | Type checking | Apache-2.0 | Free |
| eslint, eslint-config-expo (dev) | 9.39.5 / 58.0.4 | Linting | MIT | Free |
| @types/react (dev) | 19.3.3 | Type definitions | MIT | Free |

## Planned dependencies (not yet installed; verify license when added)

| Package | Purpose | Expected license | Notes |
|---|---|---|---|
| @react-native-firebase/app, auth, firestore | Firebase client | Apache-2.0 | Firebase Spark plan |
| @react-native-google-signin/google-signin | Google sign-in | MIT | Needs OAuth config |
| expo-dev-client | Custom dev build | MIT | Needed for native Firebase/Google |
| react-native-paper | UI components | MIT | |
| lucide-react-native + react-native-svg | Icons | ISC / MIT | |
| zustand | State | MIT | |
| i18next, react-i18next | Translations of the UI | MIT | |
| @react-native-async-storage/async-storage | Local persistence | MIT | |
| expo-notifications | Local reminders | MIT | Local only, no push service |
| expo-print | HTML to PDF, printing | MIT | On-device |
| expo-sharing | Share PDF files | MIT | Android share sheet |
| @firebase/rules-unit-testing (dev) | Firestore rules tests | Apache-2.0 | Needs Java for emulator |

## Services

| Service | Use | Free-tier limits (Spark plan, verify at signup) | API keys / secrets |
|---|---|---|---|
| Firebase Authentication | Google sign-in | Free for Google sign-in | Client config in google-services.json (not secret-critical, still not committed) |
| Cloud Firestore | Data | Spark: limited daily reads/writes/storage; no paid billing enabled | No admin keys in app |
| Google Cloud OAuth (via Firebase) | Android Google sign-in | Free | Web client ID used by the app; no client secret in app |
| Expo / EAS | Not used for builds (local build chosen) | — | — |

## Explicitly not used
- No paid PDF APIs, no push-notification providers, no paid translation APIs, no Firebase Blaze plan, no Firebase Admin SDK in the app.
- Translation: deferred (see TRANSLATION_SETUP.md); no cloud translation endpoint is used.

## Operational restrictions
- Keep Firebase on Spark. Enabling Blaze or any paid API needs your explicit approval.
- Google sign-in OAuth consent screen stays in *Testing* mode with only the owner account.
- Keystores, `google-services.json`, `.env` files are never committed.
