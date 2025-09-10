import styles from "@/styles/BookController/saveBookForm.module.css";


export default function SaveBookForm({ onSubmit, formData, setFormData }) {
  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(formData);
      }}
    >
      <div className={styles.field}>
        <label>Title</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) =>
            setFormData({ ...formData, title: e.target.value })
          }
          required
        />
      </div>

      <div className={styles.field}>
        <label>Author</label>
        <input
          type="text"
          value={formData.author}
          onChange={(e) =>
            setFormData({ ...formData, author: e.target.value })
          }
          required
        />
      </div>

      <div className={styles.field}>
        <label>Summary</label>
        <textarea
          value={formData.summary}
          onChange={(e) =>
            setFormData({ ...formData, summary: e.target.value })
          }
          required
        />
      </div>

      <div className={styles.field}>
        <label>Pages</label>
        <input
          type="number"
          value={formData.pages || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              pages: e.target.value === "" ? 0 : parseInt(e.target.value),
            })
          }
          required
        />
      </div>

      <div className={styles.field}>
        <label>Publish Year</label>
        <input
          type="number"
          value={formData.publishYear || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              publishYear:
                e.target.value === "" ? 0 : parseInt(e.target.value),
            })
          }
          required
        />
      </div>

      <button type="submit" className={styles.submitBtn}>
        Save Book
      </button>
    </form>
  );
}
