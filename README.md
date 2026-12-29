# Shelfie

- Shelfie is a reading-list app built with Expo and React Native(**TypeScript**). - It uses Expo Router for navigation and Appwrite for account authentication.
- **Note**: This is a TypeScript version of https://github.com/iamshaunjp/Complete-React-Native-Tutorial.

## What differentiates this project
- Primarily written in Typescript (`.tsx` instead of `.jsx`).
- Has orientation(portrait/landscape) handling for the (dashboard) screens.
- Theme settings screen to change from dark to light and vice-versa.


## Current status

The core app flow is implemented: users can register, log in, restore an existing Appwrite session, and log out. Authenticated users can list, create, view, and delete books; Appwrite create/delete row events update the in-memory book list. Dashboard screens support portrait and landscape layouts, with scrolling for content that does not fit on screen.

The app still requires a configured Appwrite project and database. Add the required public client settings and database/table IDs to `.env.local`, and make sure the Appwrite table has the columns and permissions expected by the app. No automated test script is currently defined.

## Theme settings

Open **Settings** from the home screen and choose **Dark** or **Light** to change the app's color palette. The selected option takes effect immediately in the settings screen and in shared themed components, including themed text, views, and cards. The initial choice follows the device color scheme when available, with Light as the fallback.

The selection is held in app memory and is not saved across app restarts. The status bar and navigation chrome also update to reflect the color scheme selected in Settings.

## Requirements

- Node.js (LTS recommended)
- Yarn
- Expo Go on a phone, or an Android/iOS simulator for native development
- Android Studio and the Android SDK for local Android device builds
- macOS and Xcode for local iOS device builds
- An Appwrite project to use the account screens

## Run the app

1. Clone the repository and change into its directory.
2. Install dependencies:

   ```sh
   yarn install
   ```

3. Configure the Appwrite project:
   - Create a `.env.local` file in the repository root using the variable names in `env.example`.
   - Set `EXPO_PUBLIC_APPWRITE_ENDPOINT`, `EXPO_PUBLIC_APPWRITE_PROJECT_ID`, and `EXPO_PUBLIC_APPWRITE_PLATFORM`. The platform value must match a platform registered in the Appwrite console.
   - Set `EXPO_PUBLIC_APPWRITE_DB_ID` and `EXPO_PUBLIC_APPWRITE_DB_TABLE_BOOKS_ID` to the database and table used for books. The table needs `title`, `author`, `description`, and `userId` columns.
   - Add the app's Android package name and/or iOS bundle identifier as a platform in Appwrite. Configure those identifiers in `app.json` before building a standalone app.

   These `EXPO_PUBLIC_` values are bundled into the client and are not secrets. Never put an Appwrite API key or other server secret in the mobile app.

4. Start Expo:

   ```sh
   yarn start
   ```

   Scan the terminal's QR code with Expo Go, or use the Expo terminal shortcuts to open an Android emulator or iOS simulator. You can also run `yarn android`, `yarn ios`, or `yarn web`.

   The iOS simulator requires macOS and Xcode. Android development requires an Android emulator or connected device.

## Build and install on a physical device

These commands create a local **debug build**, install it on a connected device, and start the Expo development server. They are for development and are not signed production builds for app stores.

Before the first build:

- Configure `android.package` and `ios.bundleIdentifier` in `app.json`, then register the matching platform identifiers in Appwrite.
- Make sure `.env.local` contains the Appwrite settings described above.
- The project uses Expo Continuous Native Generation. If `android/` or `ios/` does not exist, Expo generates it during the build; do not edit generated native folders by hand.

### Android

1. Install Android Studio and its Android SDK / platform tools.
2. On the Android phone, enable **Developer options** and **USB debugging**, connect it by USB, and approve the debugging prompt.
3. Confirm the device is authorized with `adb devices`.
4. From the project root, build and install:

   ```sh
   yarn build:android:device
   ```

### iOS

Local iOS builds require **macOS and Xcode**; they cannot be built or installed from Windows.

1. Connect the iPhone to the Mac, unlock it, and trust the computer.
2. Ensure Xcode is installed and configured with signing for the device and app's bundle identifier.
3. From the project root, build and install:

   ```sh
   yarn build:ios:device
   ```

After the first install, `yarn start` starts Metro for JavaScript/TypeScript changes. Rebuild the native app after adding or changing native dependencies or app configuration.

## Useful commands

```sh
yarn lint
npx tsc --noEmit
```

## Dependencies

- **Expo SDK 58**, **React Native 0.88**, and **React 19** provide the cross-platform app runtime.
- **Expo Router** maps files in `app/` to routes and provides stack and tab navigation.
- **react-native-appwrite** connects the app to Appwrite for account and database operations; **appwrite** is also listed as a project dependency.
- **@expo/vector-icons** supplies navigation icons. **react-native-safe-area-context** handles device safe areas.
- **expo-screen-orientation** enables orientation-aware dashboard behavior.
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
    books/[id].tsx       Book details and delete action
components/              Reusable themed UI components
constants/Colors.ts      Light and dark theme colors
contexts/UserContext.tsx Appwrite-backed account actions and user state
contexts/BooksContext.tsx Appwrite book data and realtime updates
helpers/                 Appwrite payload mapping and theme helpers
hooks/                   Context-access hooks
lib/appwrite.ts          Appwrite client, Account, and Avatars setup
lib/types.ts             Shared user and book types
assets/                  App icons, splash screen, and images
```

The root layout wraps the route tree in `UserProvider` and `BooksProvider`. The user context restores the current Appwrite session and exposes authentication actions. The books context loads the signed-in user's books and applies Appwrite row events to its in-memory list. Expo Router's route groups keep authentication and dashboard navigation separate: authentication uses a stack, while the dashboard uses tabs. Shared themed components provide consistent styling and safe-area handling.
