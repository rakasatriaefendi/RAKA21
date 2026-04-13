import { useEffect, useState } from "react";
import { getMovies } from "../services/api";

export const useMovies = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    getMovies().then(setMovies);
  }, []);

  return movies;
};
