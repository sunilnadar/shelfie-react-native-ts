# Shelfie

Shelfie is a TypeScript reading-list app built with Expo and React Native. It uses Expo Router for navigation and Appwrite for account authentication.
This is a TypeScript version of https://github.com/iamshaunjp/Complete-React-Native-Tutorial

## Requirements

- Node.js (LTS recommended)
- Yarn
- Expo Go on a phone, or an Android/iOS simulator for native development
- An Appwrite project to use the account screens

## Run the app

1. Clone the repository and change into its directory.
2. Install dependencies:

   ```sh
   yarn install
   ```

3. Configure the Appwrite project:
   - Add an Android or iOS platform in the Appwrite console using the app's package name or bundle identifier. These identifiers are not currently set in `app.json`, so configure them there before building for a device.
   - Provide `APPWRITE_PROJECT_ID` and `APPWRITE_PLATFORM` to the Expo build environment. These are read by `lib/appwrite.ts`; the platform value must match the platform registered with Appwrite.
   - The mobile Appwrite client is configured in `lib/appwrite.ts`. It currently sets the project and platform but does not set an endpoint; add `.setEndpoint(...)` there if needed for your Appwrite deployment.

   The Appwrite project ID and platform identifier are client configuration, not secrets. Never put an Appwrite API key or other server secret in the mobile app.

4. Start Expo:

   ```sh
   yarn start
   ```

   Scan the terminal's QR code with Expo Go, or use the Expo terminal shortcuts to open an Android emulator or iOS simulator. You can also run `yarn android`, `yarn ios`, or `yarn web`.

   The iOS simulator requires macOS and Xcode. Android development requires an Android emulator or connected device.

## Useful commands

```sh
yarn lint
npx tsc --noEmit
```

## Dependencies

- **Expo SDK 58**, **React Native 0.88**, and **React 19** provide the cross-platform app runtime.
- **Expo Router** maps files in `app/` to routes and provides stack and tab navigation.
- **react-native-appwrite** connects the app to Appwrite for account operations; **appwrite** is also listed as a project dependency.
- **@expo/vector-icons** supplies navigation icons. **react-native-safe-area-context** handles device safe areas.
- **TypeScript** provides static typing; **ESLint** and `eslint-config-expo` are used for linting.
- Expo Status Bar provides status-bar integration; Expo Constants and Linking are also installed dependencies.

## Architecture

```text
app/
  _layout.tsx            Root stack, theme, and UserProvider
  index.tsx              Home screen
  (auth)/
    _layout.tsx          Authentication stack
    login.tsx            Login screen
    register.tsx         Registration screen
  (dashboard)/
    _layout.tsx          Bottom tab navigation
    books.tsx            Reading-list screen
    create.tsx           Add-book screen
    profile.tsx          Profile screen
components/              Reusable themed UI components
constants/Colors.ts      Light and dark theme colors
contexts/UserContext.tsx Appwrite-backed account actions and user state
hooks/useUser.tsx        Hook for accessing UserContext
lib/appwrite.ts          Appwrite client, Account, and Avatars setup
lib/types.ts             Shared user type
assets/                  App icons, splash screen, and images
```

The root layout wraps the route tree in `UserProvider` and chooses theme colors from the device color scheme. Expo Router's route groups keep authentication and dashboard navigation separate: authentication uses a stack, while the dashboard uses tabs. Screens use shared themed components to keep styling consistent. The books, create, and profile screens are currently UI scaffolds; book storage and reading-list data operations are not yet implemented.
