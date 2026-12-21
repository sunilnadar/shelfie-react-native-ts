import { Models } from 'react-native-appwrite';

export const copyUserfromAccount = (userAccount: Models.User) => {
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
  if (payload?.$id) {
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