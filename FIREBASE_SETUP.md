# Firebase setup

Everything here uses the **free Spark plan**. Do not upgrade to Blaze (paid) without approval.

## 1. Create or confirm the project
1. Open https://console.firebase.google.com and select your existing project (or create one).
2. Confirm the plan is **Spark** (bottom-left: "Spark plan"). If it shows Blaze, do not change it.
3. Note the **Project ID** (Project settings → General). It is not secret, but keep it out of public posts.

## 2. Authentication
1. Build → **Authentication** → Get started.
2. Sign-in method → **Google** → Enable. Choose a support email (the owner's Gmail).
3. Save. Copy the **Web client ID** shown under Google's provider settings (used as `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`, see `.env.example`).

## 3. Register the Android app
1. Project settings → General → Your apps → **Add app → Android**.
2. Android package name: `com.malenadu.caterers` (must match app.json exactly).
3. App nickname: MALENADU CATERERS.
4. Add the **debug SHA-1** and the **release SHA-1** (see ANDROID_BUILD_GUIDE.md §7). Google sign-in fails without them.
5. Download **google-services.json** and save it at the project root: `d:\MalenaduCaterers\Code\google-services.json`.
   - It is git-ignored. Do not commit it, do not paste it into chats or documents.
   - Add the `@react-native-firebase` config plugin and `google-services` wiring in Phase 2 (I'll do this when you confirm the file is in place).

## 4. Firestore
1. Build → **Firestore Database** → Create database.
2. Location: pick the region closest to Karnataka (e.g. `asia-south1`, Mumbai). Cannot be changed later.
3. Start in **production mode** (rules are replaced in step 6).
4. Offline persistence is handled by the SDK on the device; no paid features needed.

## 5. Find the owner UID
Only after the first successful sign-in by the owner (Phase 2 app build):
1. Authentication → **Users** tab.
2. Find the row with the owner's Gmail. Copy the **User UID** (a 28-character string).
3. Put it in `.env` as `EXPO_PUBLIC_OWNER_UID` (client-side check) **and** in `firestore.rules` (the real enforcement). The UID is not a secret, but keep it out of public repos anyway.

## 6. Security rules (owner-only)
The rules file is `firestore.rules` (created in Phase 2). Deploy by pasting it into Firestore → **Rules** → Publish, or with the Firebase CLI (free). The intended policy:

- Only `request.auth.uid == '<OWNER_UID>'` can read or write anything under `users/{uid}`, and only where `{uid}` equals that owner UID.
- `menu_versions` documents are create/read only. Update and delete are denied, so history cannot be overwritten.
- Everything else is denied by default.

Test the rules before relying on them: Rules → **Rules Playground** (manual), and the emulator unit tests added in Phase 3 (they need Java; see ANDROID_BUILD_GUIDE.md).

## 7. Indexes
Composite indexes are listed in `firestore.indexes.json` (added in Phase 3) and created by the console prompt the first time a query needs one, or by `firebase deploy --only firestore:indexes`.

## 8. What stays off
- Cloud Functions, Cloud Storage, App Check enforcement, and Blaze billing: not used.
