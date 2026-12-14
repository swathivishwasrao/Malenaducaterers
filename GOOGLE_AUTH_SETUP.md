# Google sign-in setup (Android)

Sign-in uses Firebase Authentication with the native Google account picker (`@react-native-google-signin/google-signin`). Only the owner account is allowed, and Firestore rules enforce that on the server.

## 1. OAuth consent screen (Google Cloud)
Firebase creates the OAuth clients for you. The consent screen is managed in Google Cloud Console for the same project:

1. https://console.cloud.google.com → select the project that Firebase created (same project ID).
2. APIs & Services → **OAuth consent screen**.
3. User type: **External**. App name: MALENADU CATERERS. Support email and developer contact: the owner's Gmail.
4. Publishing status: keep **Testing**. Do not publish to production; this avoids Google verification and keeps the app limited to test users.
5. Test users → add **only the owner's Gmail**. (Testing mode allows up to 100 test users; we use 1.)
6. Scopes: only the default `email`, `profile`, `openid`. Do not add Gmail, Drive or Calendar scopes.

## 2. OAuth clients
- **Web client** (created automatically by Firebase when Google sign-in is enabled): copy its Client ID to `.env` as `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`. This is an identifier, not a secret. The client secret is never used by the app and must never be added to the app or repo.
- **Android client**: created automatically by Firebase from the package name and SHA-1 fingerprints. If Google sign-in shows `DEVELOPER_ERROR`, the SHA-1 is missing or wrong (see ANDROID_BUILD_GUIDE.md §7).

## 3. Environment
Copy `.env.example` to `.env` (git-ignored) and fill:

```
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=<Web client ID from Firebase Authentication → Google>
EXPO_PUBLIC_OWNER_UID=<owner's Firebase UID>
```

## 4. Behaviour (implemented in Phase 2)
- Sign in with Google → Firebase credential → if the UID is not the owner UID, the app signs out immediately and shows "This Google account is not authorized."
- Session persists across launches (Firebase keeps the session on device).
- Logout clears the Google and Firebase session.
- Rules remain the real protection; the client check only improves the experience.

## 5. Testing checklist (physical phone, Phase 2)
- [ ] Owner account signs in and reaches Home.
- [ ] A different Google account is rejected with the message above.
- [ ] Force-close and reopen: still signed in.
- [ ] Logout returns to the sign-in screen; reopening stays signed out.
- [ ] Firestore reads with a non-owner account fail (check with rules emulator/Playground).
