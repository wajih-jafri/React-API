function SearchBar({ searchTerm, setSearchTerm, searchRef }) {

  return (
    <input
      ref={searchRef}
      type="text"
      placeholder="Search posts..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full border rounded-lg p-3"
    />

  );
}

export default SearchBar;