import axios from "axios";

const API_URL = "http://localhost:8080/books";

// Kitap kaydetme
export const saveBook = async (bookData) => {
  try {
    const response = await axios.post(`${API_URL}/add`, bookData);
    return response.data;
  } catch (error) {
    console.error("Save book failed:", error);
    throw error;
  }
};

// Tüm kitapları getirme
export const getAllBooks = async () => {
  try {
    const response = await axios.get(`${API_URL}/getAll`);
    return response.data;
  } catch (error) {
    console.error("Get all books failed:", error);
    throw error;
  }
};

// ✅ Kitap silme fonksiyonu
export const deleteBook = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/deleteById/${id}`);
    return response.data;
  } catch (error) {
    console.error("Delete book failed:", error);
    throw error;
  }
};