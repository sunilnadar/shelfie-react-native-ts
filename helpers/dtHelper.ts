import { Models } from 'react-native-appwrite';
import { TypeBook } from '../lib/types';
export const copyUserfromAccount = (userAccount: Models.User) => {
  console.info("copyUserfromAccount", userAccount);
  if (userAccount?.email) {
    return {
      $id: userAccount["$id"],
      email: userAccount.email,
      name: userAccount.name,
      createdAt: userAccount["$createdAt"],
      updatedAt: userAccount["$updatedAt"],
      accessedAt: userAccount["accessedAt"],
      phone: userAccount.phone
    };
  }
  return null;
};

export const copyBookfromPayload = (payload: any) => {
  //console.info("copyBookfromPayload", payload);
  if (payload.$id) {
    return {
      $id: payload.$id || '',
      title: payload.title || '',
      author: payload.author || '',
      description: payload.description || '',
      userId: payload.userId || '',
    };
  }
  return null;
};