# Shelfie

- Shelfie is a TypeScript reading-list app built with Expo and React Native. - It uses Expo Router for navigation and Appwrite for account authentication.
- This is a TypeScript version of https://github.com/iamshaunjp/Complete-React-Native-Tutorial.
- This version also has orientation(portrait/landscape) handling for the (dashboard) screens.

## Current status

The core app flow is implemented: users can register, log in, restore an existing Appwrite session, and log out. Authenticated users can list, create, view, and delete books; Appwrite create/delete row events update the in-memory book list. Dashboard screens support portrait and landscape layouts, with scrolling for content that does not fit on screen.

The app still requires a configured Appwrite project and database. Add the required public client settings and database/table IDs to `.env.local`, and make sure the Appwrite table has the columns and permissions expected by the app. No automated test script is currently defined.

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
