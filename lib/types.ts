type InterfaceStyle = 'dark' | 'light';

/** User fields consumed by authentication and profile screens. */
type TypeUser = {
  $id?: string;
  email: string;
  password?: string;
  name?: string;
  createdAt?: string;
  updatedAt?: string;
  accessedAt?: string;
  phone?: string;
};

/** Book fields stored for each Appwrite books-table row. */
type TypeBook = {
  $id?: string;
  title: string;
  author: string;
  description: string;
  userId?: string;
}

export type { InterfaceStyle, TypeUser, TypeBook };