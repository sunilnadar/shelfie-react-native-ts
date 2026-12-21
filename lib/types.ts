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

type TypeBook = {
  $id?: string;
  title: string;
  author: string;
  description: string;
  userId?: string;
}

export type { TypeUser, TypeBook };