"use client";

import styles from "@/styles/BookController/BookList.module.css";

export default function BookList({ books }) {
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
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
