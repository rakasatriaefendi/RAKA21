import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import VideoPlayer from "../components/VideoPlayer";
import { getMovieById } from "../services/api";

const Detail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMovieById(id).then((data) => {
      setMovie(data);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="page">
        <Navbar />
        <p className="loading">Loading...</p>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="page">
        <Navbar />
        <div className="not-found">
          <p>Film tidak ditemukan</p>
          <Link to="/" className="back-link">Kembali ke beranda</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Navbar />
      <Link to="/" className="back-link">← Kembali</Link>
      
      <div className="detail-container">
        <div className="detail-poster-wrapper">
          <img src={movie.poster} alt={movie.title} className="detail-poster" />
        </div>

        <div className="detail-info">
          <h1>{movie.title}</h1>
          <div className="detail-meta">
            <p><strong>Genre:</strong> <span className="genre-badge">{movie.genre}</span></p>
            <p><strong>Mood:</strong> <span className="mood-badge">{movie.mood}</span></p>
          </div>
          <div className="detail-description">
            <h3>Sinopsis</h3>
            <p>{movie.description}</p>
          </div>
        </div>
      </div>

      <div className="trailer-section">
        <h3>Trailer</h3>
        <VideoPlayer trailer={movie.trailer} />
      </div>
    </div>
  );
};

export default Detail;
