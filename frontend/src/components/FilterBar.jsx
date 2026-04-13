const FilterBar = ({ genres, moods, genre, setGenre, mood, setMood }) => {
  return (
    <div className="filter-bar">
      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option value="">Semua Genre</option>
        {genres.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <select value={mood} onChange={(e) => setMood(e.target.value)}>
        <option value="">Semua Mood</option>
        {moods.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterBar;
