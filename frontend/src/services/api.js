import { movies } from "../data/movies";

export const getMovies = async () => {
  return movies;
};

export const getMovieById = async (id) => {
  return movies.find((movie) => movie.id === Number(id));
};
