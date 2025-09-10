import BookListContainer from "@/containers/BookController/BookListContainer";
import BookSaveContainer from "@/containers/BookController/BookSaveContainer";

export default function Page() {
  return (
    <main>
      <h1>Book Management</h1>
      <BookSaveContainer />

      <BookListContainer/>
    </main>
  );
}
