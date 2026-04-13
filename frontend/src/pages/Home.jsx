import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import SignatureSection from "../components/SignatureSection";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import MovieCard from "../components/MovieCard";
import { useMovies } from "../hooks/useMovies";

const Home = () => {
  const movies = useMovies();
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [mood, setMood] = useState("");

  // Extract unique genres and moods from movies data
  const { genres, moods } = useMemo(() => {
    const genreSet = new Set();
    const moodSet = new Set();

    movies.forEach((movie) => {
      // Split genre by comma and trim whitespace
      movie.genre.split(",").forEach((g) => genreSet.add(g.trim()));
      // Split mood by comma and trim whitespace
      movie.mood.split(",").forEach((m) => moodSet.add(m.trim()));
    });

    return {
      genres: Array.from(genreSet).sort(),
      moods: Array.from(moodSet).sort(),
    };
  }, [movies]);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchSearch = movie.title
        .toLowerCase()
        .includes(search.toLowerCase());

      // Check if selected genre is in movie's genre list
      const matchGenre = genre
        ? movie.genre.split(",").map((g) => g.trim()).includes(genre)
        : true;

      // Check if selected mood is in movie's mood list
      const matchMood = mood
        ? movie.mood.split(",").map((m) => m.trim()).includes(mood)
        : true;

      return matchSearch && matchGenre && matchMood;
    });
  }, [movies, search, genre, mood]);

  return (
    <div className="page">
      <Navbar />
      <SignatureSection />
      
      <div className="search-filter-container">
        <SearchBar search={search} setSearch={setSearch} />
        <FilterBar
          genres={genres}
          moods={moods}
          genre={genre}
          setGenre={setGenre}
          mood={mood}
          setMood={setMood}
        />
      </div>

      {filteredMovies.length > 0 ? (
        <div className="movie-grid">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>Tidak ada film yang ditemukan</p>
          <small>Coba ubah pencarian atau filter Anda</small>
        </div>
      )}
    </div>
  );
};

export default Home;
