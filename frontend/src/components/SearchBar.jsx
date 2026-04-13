const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Cari judul film..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-bar"
    />
  );
};

export default SearchBar;
