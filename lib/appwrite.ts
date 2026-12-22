import { Client, Account, Avatars, TablesDB } from 'react-native-appwrite';

console.warn("> lib > appwrite > ENV", JSON.stringify(process.env,  null, 2));
/** Appwrite client configured with public Expo environment variables. */
export const APPWRITE_CLIENT = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID)
  .setPlatform(process.env.EXPO_PUBLIC_APPWRITE_PLATFORM);

export const APPWRITE_ACCOUNT = new Account(APPWRITE_CLIENT);
export const APPWRITE_AVATARS = new Avatars(APPWRITE_CLIENT);
//export const APPWRITE_DBS = new Databases(APPWRITE_CLIENT); //Not used
export const APPWRITE_TABLE = new TablesDB(APPWRITE_CLIENT);

/** IDs for the Appwrite database and books table used by BooksContext. */
export const APPWRITE_DB_ID = process.env.EXPO_PUBLIC_APPWRITE_DB_ID;
export const APPWRITE_DB_TABLE_BOOKS_ID = process.env.EXPO_PUBLIC_APPWRITE_DB_TABLE_BOOKS_ID;