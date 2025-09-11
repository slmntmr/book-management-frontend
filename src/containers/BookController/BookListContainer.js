"use client";

import { useState } from "react";
import { getAllBooks } from "@/services/BookController/bookService";
import BookList from "@/components/BookController/BookList";
import styles from "@/styles/BookController/BookListContainer.module.css";

export default function BookListContainer() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleGetBooks = async () => {
    setLoading(true);
    try {
      const data = await getAllBooks();
      setBooks(data);
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.mainTitle}>📚 Book Management</h2>

      <button onClick={handleGetBooks} className={styles.button}>
        {loading ? "Loading..." : "Get Books"}
      </button>

      {/* ✅ setBooks prop’u eklendi */}
      <BookList books={books} setBooks={setBooks} />
    </div>
  );
}
