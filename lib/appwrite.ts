import { Client, Account, Avatars, Databases, TablesDB } from 'react-native-appwrite';

console.warn("++++process.env++++", process.env);
console.info(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID);
console.info(process.env.EXPO_PUBLIC_APPWRITE_PLATFORM);
export const APPWRITE_CLIENT = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID)
  .setPlatform(process.env.EXPO_PUBLIC_APPWRITE_PLATFORM);

export const APPWRITE_ACCOUNT = new Account(APPWRITE_CLIENT);
export const APPWRITE_AVATARS = new Avatars(APPWRITE_CLIENT);
//export const APPWRITE_DBS = new Databases(APPWRITE_CLIENT);
export const APPWRITE_TABLE = new TablesDB(APPWRITE_CLIENT);

export const APPWRITE_DB_ID = process.env.EXPO_PUBLIC_APPWRITE_DB_ID;
export const APPWRITE_DB_TABLE_BOOKS_ID = process.env.EXPO_PUBLIC_APPWRITE_DB_TABLE_BOOKS_ID;