import { createContext, useEffect, useState, ReactNode } from "react";
import { TypeBook } from '../lib/types';
import { APPWRITE_CLIENT, APPWRITE_DB_ID, APPWRITE_DB_TABLE_BOOKS_ID, APPWRITE_TABLE } from "../lib/appwrite";
import { ID, Permission, Role, Query } from "react-native-appwrite";
import useUser from "../hooks/useUser";
import { copyBookfromPayload } from "../helpers/dtHelper";

/** Book data and Appwrite operations shared by dashboard screens. */
interface BooksContextType {
  books: TypeBook[] | [];
  setBooks: (books: [TypeBook]) => void;
  /** Loads rows belonging to the current user. */
  fetchBooks: () => Promise<void>;
  /** Looks up a single book row by its Appwrite row/Book ID. */
  fetchBookById: (id: string) => Promise<TypeBook | null>;
  /** Creates a row owned by the current user. */
  createBook: (bookData: TypeBook) => Promise<void>;
  /** Deletes a row by its Appwrite row ID. */
  deleteBook: (id: string) => Promise<void>;
}

/** Undefined until the component is rendered beneath BooksProvider. */
export const BooksContext = createContext<BooksContextType | undefined>(undefined);

/** Loads and shares book data for the signed-in user. */
export const BooksProvider = ({ children }: { children: ReactNode }) => {
  const [books, setBooks] = useState<TypeBook[] | []>([]);
  const { user } = useUser();

  const fetchBooks = async () => {
    try {
      const dbParams = {
        databaseId: APPWRITE_DB_ID,
        tableId: APPWRITE_DB_TABLE_BOOKS_ID,
        queries: [
          Query.equal('userId', user?.$id || '')
        ]
      };
      const response = await APPWRITE_TABLE.listRows(dbParams);
      setBooks(response.rows.map((row) => {
        return {
          $id: row.$id,
          title: row.title,
          author: row.author,
          description: row.description,
          userId: row.userId
        };
      }));
      console.info(`> contexts > BooksContext > BooksProvider > fetchBooks >${JSON.stringify(response.rows, null, 2)}`);
    } catch (error) {
      console.error(error);
    }
  };
  
  const fetchBookById = async (id: string) => {
    const dbParams = {
      databaseId: APPWRITE_DB_ID,
      tableId: APPWRITE_DB_TABLE_BOOKS_ID,
      queries: [
        Query.equal('$id', id)
      ]
    };
    try {
      const bookData = await APPWRITE_TABLE.listRows(dbParams);

      console.info(`> contexts > BooksContext > BooksProvider > fetchBookById >${JSON.stringify(bookData, null, 2)}`);

      return copyBookfromPayload(bookData.rows[0]);

    } catch (error) {
      console.error(error);
    }
    return null;
  };

  const createBook = async (bookData: TypeBook) => {
    const userId = user?.$id || '';
    const dbParams = {
      databaseId: APPWRITE_DB_ID,
      tableId: APPWRITE_DB_TABLE_BOOKS_ID,
      rowId: ID.unique(),
      data: {
        ...bookData,
        userId: userId,
      },
      permissions: [
        Permission.read(Role.user(userId || '')),
        Permission.update(Role.user(userId || '')),
        Permission.delete(Role.user(userId || '')),
      ],
    };
    await APPWRITE_TABLE.createRow(dbParams).then((newBook) => {
      console.info(`> contexts > BooksContext > BooksProvider > createBook >${JSON.stringify(newBook, null, 2)}`);
    });
  };

  const deleteBook = async (id: string) => {
    const dbParams = {
      databaseId: APPWRITE_DB_ID,
      tableId: APPWRITE_DB_TABLE_BOOKS_ID,
      rowId: id
    };
    const delRes = await APPWRITE_TABLE.deleteRow(dbParams);
    console.warn(`> contexts > BooksContext > BooksProvider > deleteBook >${JSON.stringify(delRes, null, 2)}`);

  };

  const getAllBooks = async () => {
    await fetchBooks();
  };

  const removeAllBooks = () => {
    setBooks([]);
  };

  // Load the user's books and reflect incoming Appwrite create/delete events locally.
  useEffect(() => {
    let unsubscribe;
    const channel = `databases.${APPWRITE_DB_ID}.tables.${APPWRITE_DB_TABLE_BOOKS_ID}.rows`;
    const loadBooks = async() => {
      await getAllBooks();
    };
    const unloadBooks = async() => {
      await removeAllBooks();
    };
    if (user?.$id) {
      loadBooks();
      unsubscribe = APPWRITE_CLIENT.subscribe(channel, (response) => {
        const {payload, events} = response;
        //console.info('Subscription> Payload', payload);

        const bookData = copyBookfromPayload(payload);

        if (events[0]?.includes("create")) {
          console.info(`> contexts > BooksContext > useEffect > events > create`);
          setBooks((prevBooks) => {
            if (!bookData) return prevBooks;

            const existingIndex = prevBooks.findIndex((book) => book.$id === bookData.$id);
            if (existingIndex === -1) return [...prevBooks, bookData];

            return prevBooks.map((book, index) =>
              index === existingIndex ? bookData : book
            );
          });
        } else if (events[0]?.includes("delete")) {
          console.warn(`> contexts > BooksContext > useEffect > events > delete`);
          const payloadId = (payload as { $id?: string }).$id;
          if (payloadId) {
            setBooks((prevBooks) => prevBooks.filter(book => book.$id !== payloadId));
          }
        }
      }); //@returns {() => void} Unsubscribes from events.
      //loadBooks();
    } else {
      if (unsubscribe){
        //unsubscribe();
        // Error: This expression is not callable.
        //   Type 'never' has no call signatures.
      }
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