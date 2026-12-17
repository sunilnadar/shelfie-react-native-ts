import { Models } from 'react-native-appwrite';
export const copyUserfromAccount = (userAccount: Models.User) => {
  console.info("copyUserfromAccount", userAccount);
  if (userAccount?.email) {
    return {
      id: userAccount["$id"],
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