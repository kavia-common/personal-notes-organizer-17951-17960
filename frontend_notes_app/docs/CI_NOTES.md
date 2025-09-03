# CI Notes for Managed Expo App

This project uses the managed Expo workflow. The native Android (Gradle) and iOS (Xcode) projects are not present until running `expo prebuild` or using EAS Build.

- There is no `./gradlew` in the repo by design.
- For CI, run:
  - `npm ci`
  - `npm run lint`
  - `npm run web` (for web preview if needed)
- Do NOT run Gradle tasks unless you have executed `expo prebuild` which creates the `android/` folder.

If you need native builds in CI:
1. `npx expo prebuild --platform android --non-interactive`
2. Then you can run Gradle within the generated `android/` directory.

Alternatively, use EAS Build:
- `npx expo install expo-dev-client`
- `eas build -p android` (requires EAS configuration and credentials)
