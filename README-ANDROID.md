# Pay with Pi — Android APK build

This project is prepared to build an Android APK using GitHub Actions. The Android project is generated during the workflow, so you do not need Android Studio on your phone.

## Build the APK

1. Upload/extract this project into a GitHub repository.
2. Open the repository's **Actions** tab.
3. Select **Build Pay with Pi Android APK**.
4. Tap **Run workflow** and wait for the run to finish successfully.
5. Open the completed run and download the **pay-with-pi-debug-apk** artifact. Extract the downloaded ZIP to get `app-debug.apk`.
6. Open the APK on Android and allow installation from that source if prompted.

The workflow creates a debug APK for direct installation and testing. It is not a Play Store release-signed build.

## App details
- App name: Pay with Pi
- Android application ID: `com.paywithpi.gateway`
- Gateway URL used by the current source: `https://paywithpi.site`

The app currently embeds the live gateway website inside its portal interface. The website must remain online, and the website must permit embedding in an iframe for the embedded view to work. If the website blocks embedding, the app's existing **Open in Browser Window** action can open it externally.
