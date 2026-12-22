import { useContext } from "react";
import { BooksContext } from "../contexts/BooksContext";

/** Returns the books context and throws when used outside BooksProvider. */
const useBooks = () => {
  const context = useContext(BooksContext);
  if (!context) {
    throw new Error("useBooks must be used within a BooksProvider");
  }
  return context;
};

export default useBooks;