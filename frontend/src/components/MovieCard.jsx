import { Link } from "react-router-dom";
import { formatMoodLabel } from "../utils/format";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img src={movie.poster} alt={movie.title} className="movie-poster" />
      <div className="movie-content">
        <h3>{movie.title}</h3>
        <p className="genre-label">{movie.genre}</p>
        <span className="mood-tag">{formatMoodLabel(movie.mood)}</span>
        <Link to={`/detail/${movie.id}`} className="detail-btn">
          Lihat Detail
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;
