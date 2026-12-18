import { createContext, useCallback, useEffect, useState, ReactNode } from "react";
import { TypeBook } from '../lib/types';
import { APPWRITE_DB_ID, APPWRITE_DB_TABLE_BOOKS_ID, APPWRITE_TABLE } from "../lib/appwrite";
import { ID, Permission, Role, Query } from "react-native-appwrite";
import useUser from "../hooks/useUser";

const databaseId = APPWRITE_DB_ID;
const tableId = APPWRITE_DB_TABLE_BOOKS_ID;

interface BooksContextType {
  books: TypeBook[] | [];
  setBooks: (books: [TypeBook]) => void;
  fetchBooks: () => Promise<void>;
  fetchBookById: (id: string) => Promise<void>;
  createBook: (bookData: TypeBook) => Promise<void>;
  deleteBook: (id: string) => Promise<void>;
}

export const BooksContext = createContext<BooksContextType | undefined>(undefined);

export const BooksProvider = ({ children }: { children: ReactNode }) => {
  const [books, setBooks] = useState<TypeBook[] | []>([]);
  const { user } = useUser();

  const fetchBooks = async () => {
    try {
      const dbParams = {
        databaseId: APPWRITE_DB_ID,
        tableId: APPWRITE_DB_TABLE_BOOKS_ID,
        queries: [
          Query.equal('userId', user?.id || '')
        ]
      };
      const response = await APPWRITE_TABLE.listRows(dbParams);
      setBooks(response.rows.map((row) => {
        return {
          id: row.$id,
          title: row.title,
          author: row.author,
          description: row.description,
          userId: row.userId
        };
      }));
      console.info(`Fetched Books: ${JSON.stringify(books)}`);
    } catch (error) {
      console.error(error);
    }
  };
  
  
  const fetchBookById = async (id: string) => {
    try {

    } catch (error) {
      console.error(error);
    }
  };

  const createBook = async (bookData: TypeBook) => {
    console.log('databaseId', databaseId, "tableId", tableId);
    const dbParams = {
      databaseId: APPWRITE_DB_ID,
      tableId: APPWRITE_DB_TABLE_BOOKS_ID,
      rowId: ID.unique(),
      data: {
        ...bookData,
        userId: user?.id,
      },
      permissions: [
        Permission.read(Role.user(user?.id || '')),
        Permission.update(Role.user(user?.id || '')),
        Permission.delete(Role.user(user?.id || '')),
      ],
    };
    await APPWRITE_TABLE.createRow(dbParams).then((newBook) => {
      console.info(`New Book Added: ${newBook}`);
    });
  };

  const deleteBook = async (id: string) => {

  };

  const getAllBooks = async () => {
    await fetchBooks();
  };

  const removeAllBooks = () => {
    setBooks([]);
  };

  useEffect(() => {
    const loadBooks = async() => {
      await getAllBooks();
    };
    const unloadBooks = async() => {
      await removeAllBooks();
    };
    if (user?.id) {
      loadBooks();
    } else {
      unloadBooks();
    }
  }, [user]);
  
  

  const contextProperties = {
    books: books,
    setBooks,
    fetchBooks,
    fetchBookById,
    createBook,
    deleteBook,
  };

  return (
    <BooksContext.Provider value={contextProperties}>
      {children}
    </BooksContext.Provider>
  );
};