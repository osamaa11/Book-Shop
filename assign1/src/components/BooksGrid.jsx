
import BookCard from "./BookCard.jsx";

function BooksGrid({ books }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
        gap: "20px",
        flex: 1,
      }}
    >
      {books.map((item) => (
        <BookCard key={item.id} book={item.volumeInfo} />
      ))}
    </div>
  );
}

export default BooksGrid;
