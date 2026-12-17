import { Client, Account, Avatars } from 'react-native-appwrite'

const APPWRITE_CLIENT = new Client()
  .setProject(process.env.APPWRITE_PROJECT_ID || '')
  .setPlatform(process.env.APPWRITE_PLATFORM || '');

export const APPWRITE_ACCOUNT = new Account(APPWRITE_CLIENT);
export const APPWRITE_AVATARS = new Avatars(APPWRITE_CLIENT);