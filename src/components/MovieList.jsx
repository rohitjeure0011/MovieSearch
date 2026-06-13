import React from 'react';
import MovieCard from './MovieCard.jsx';

const MovieList = ({ movies }) => {
  if (!movies || movies.length === 0) {
    return <p className="info">✨ Search for a movie to see results!</p>;
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;