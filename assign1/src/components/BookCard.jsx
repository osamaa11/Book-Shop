function BookCard({ book }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "5px",
      }}
    >
      <img
        src={book.imageLinks?.thumbnail || ""}
        alt={book.title}
        style={{ width: "100%", height: "200px", objectFit: "cover" }}
      />

      <h4 style={{ marginTop: "10px" }}>{book.title}</h4>
      <p style={{ fontSize: "14px", color: "#555" }}>
        {book.authors ? book.authors.join(", ") : "Unknown Author"}
      </p>
    </div>
  );
}

export default BookCard;
