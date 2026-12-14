# Android build guide (local builds)

**Status: waiting for your approval.** Nothing in this guide has been installed yet. The steps below are what I will run, or you can run, once you approve the system-wide installs.

## 1. Prerequisites (requires approval)

| Tool | Version | Why |
|---|---|---|
| JDK | 17 (Eclipse Temurin 17) | Gradle/Android build |
| Android Studio | current stable | Provides SDK manager and emulator |
| Android SDK Platform | the API level Expo SDK 58 requests (check `android/build.gradle` after `expo prebuild`) | Compile target |
| Build-Tools, Platform-Tools (adb), NDK | as requested by Gradle | Build and device install |

### Install (after approval)
1. Install **Temurin JDK 17** from adoptium.net (Windows x64 MSI). Tick "Set JAVA_HOME".
2. Install **Android Studio** from developer.android.com. In the setup wizard, keep the default SDK location.
3. In Android Studio: **More Actions → SDK Manager**. Install the SDK Platform for the API level in use, Build-Tools, Platform-Tools, and NDK if Gradle asks for it.

## 2. Environment variables (Windows, user scope)

| Variable | Example value | Notes |
|---|---|---|
| `JAVA_HOME` | `C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot` | Must be JDK 17 |
| `ANDROID_HOME` | `%LOCALAPPDATA%\Android\Sdk` (expands to `C:\Users\<you>\AppData\Local\Android\Sdk`) | SDK root |
| `ANDROID_SDK_ROOT` | same as `ANDROID_HOME` | Legacy alias, set for tools that still read it |
| `PATH` (append) | `%JAVA_HOME%\bin`, `%ANDROID_HOME%\platform-tools` | `java`, `adb` |

Open a **new** terminal after setting them, then verify:

```powershell
java -version        # should show 17.x
adb version          # should show Android Debug Bridge
echo $env:ANDROID_HOME
```

## 3. Phone setup (USB debugging)
1. Settings → About phone → tap **Build number** 7 times.
2. Settings → Developer options → enable **USB debugging**.
3. Connect the phone by USB, accept the "Allow USB debugging" prompt.
4. Run `adb devices`. The phone must show as `device`, not `unauthorized`.

Wireless debugging is optional (Developer options → Wireless debugging → Pair device).

## 4. Generate the native project and run the dev build
```powershell
cd d:\MalenaduCaterers\Code
npx expo prebuild --platform android   # creates android/ (git-ignored)
npx expo run:android                    # builds the dev client and installs it on the connected phone
npx expo start --dev-client             # later: start Metro for live reload
```

## 5. Release signing (outside the repository)

Create a release keystore **once** and store it outside the project, for example in `%USERPROFILE%\.malenadu-keys\`:

```powershell
keytool -genkeypair -v -storetype PKCS12 -keystore "$env:USERPROFILE\.malenadu-keys\malenadu-release.keystore" -alias malenadu -keyalg RSA -keysize 2048 -validity 10000
```

Then add the signing settings to the **user** Gradle file `%USERPROFILE%\.gradle\gradle.properties` (never in the repo):

```properties
MALENADU_UPLOAD_STORE_FILE=C:/Users/<you>/.malenadu-keys/malenadu-release.keystore
MALENADU_UPLOAD_KEY_ALIAS=malenadu
MALENADU_UPLOAD_STORE_PASSWORD=<your store password>
MALENADU_UPLOAD_KEY_PASSWORD=<your key password>
```

`android/app/build.gradle` (generated in step 4) must read these into a `release` signingConfig. This wiring is added in Phase 17.

**Back up the keystore and its passwords somewhere safe.** If it is lost, existing installs cannot be updated.

## 6. Output builds (Phase 17)
```powershell
cd android
.\gradlew.bat assembleRelease    # APK: android\app\build\outputs\apk\release\
.\gradlew.bat bundleRelease      # AAB: android\app\build\outputs\bundle\release\
```

## 7. Google sign-in fingerprints
Add the SHA-1 of both the debug keystore and the release keystore to the Firebase Android app (see GOOGLE_AUTH_SETUP.md).

Debug SHA-1:
```powershell
keytool -list -v -keystore "$env:USERPROFILE\.android\debug.keystore" -alias androiddebugkey -storepass android -keypass android
```

Release SHA-1:
```powershell
keytool -list -v -keystore "$env:USERPROFILE\.malenadu-keys\malenadu-release.keystore" -alias malenadu
```

## Verification status
- Local build: **not yet run** (waiting for JDK/SDK approval).
- Install to a physical phone: **not yet run**.
