"use client";

import { useState } from "react";
import { saveBook } from "@/services/BookController/bookService";
import SaveBookForm from "@/components/BookController/SaveBookForm";

export default function BookSaveContainer() {
  const [formData, setFormData] = useState({
    id: 0,
    title: "",
    author: "",
    summary: "",
    pages: 0,
    publishYear: 0,
  });

  const handleSaveBook = async (data) => {
    try {
      const result = await saveBook(data);
      alert("Book saved successfully!");
      console.log("Saved book:", result);
      setFormData({
        
        title: "",
        author: "",
        summary: "",
        pages: 0,
        publishYear: 0,
      });
    } catch (error) {
      alert("Failed to save book. Check console for details.");
    }
  };

  return (
    <SaveBookForm
      onSubmit={handleSaveBook}
      formData={formData}
      setFormData={setFormData}
    />
  );
}
