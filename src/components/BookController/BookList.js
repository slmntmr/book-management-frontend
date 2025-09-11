"use client";



import styles from "@/styles/BookController/BookList.module.css";
import { deleteBook } from "@/services/BookController/bookService";

export default function BookList({ books, setBooks }) {
  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this book?")) {
      await deleteBook(id);
      setBooks(books.filter((book) => book.id !== id));
    }
  };

  return (
    <div className={styles.container}>
      {books.length === 0 ? (
        <p className={styles.empty}>No books available. Click "Get Books".</p>
      ) : (
        <ul className={styles.list}>
          {books.map((book) => (
            <li key={book.id} className={styles.item}>
              <h3 className={styles.bookTitle}>{book.title}</h3>
              <p><span className={styles.label}>Author:</span> {book.author}</p>
              <p><span className={styles.label}>Summary:</span> {book.summary}</p>
              <p><span className={styles.label}>Pages:</span> {book.pages}</p>
              <p><span className={styles.label}>Year:</span> {book.publishYear}</p>
              <button
                className={styles.deleteButton}
                onClick={() => handleDelete(book.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
