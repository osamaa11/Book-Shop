function Sidebar({ searchTerm, setSearchTerm, selectedCategory, setSelectedCategory }) {
  const categories = ["All", "Art", "Business", "Kids", "Biography"];

  return (
    <div style={{ width: "200px", marginRight: "20px" }}>
      <h3>Search Books</h3>

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ width: "100%", padding: "5px" }}
      />

      <h3 style={{ marginTop: "20px" }}>Categories</h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {categories.map((cat) => (
          <li
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: "5px",
              cursor: "pointer",
              backgroundColor: selectedCategory === cat ? "#ddd" : "transparent",
            }}
          >
            {cat}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
