import { useEffect, useState } from "react";

import BooksGrid from "./BooksGrid";
import Sidebar from "./SideBar";
import BookCard from "./BookCard";

function ShopPage() {
  const [searchTerm, setSearchTerm] = useState("harry potter");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [books, setBooks] = useState([]);

  // Fetch books whenever search term or category changes
  useEffect(() => {
    let query = searchTerm;

    if (selectedCategory !== "All") {
      query += `+subject:${selectedCategory}`;
    }

    fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}`)
      .then((res) => res.json())
      .then((data) => {
        setBooks(data.items || []);
      });
  }, [searchTerm, selectedCategory]);

  return (
    <div style={{ display: "flex", padding: "20px" }}>
      <Sidebar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <BooksGrid books={books} />
    </div>
  );
}

export default ShopPage;
