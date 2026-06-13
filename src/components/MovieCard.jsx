import React, { useState } from 'react';

const MovieCard = ({ movie }) => {
  const [imgError, setImgError] = useState(false);
  
  const posterUrl = (movie.Poster && movie.Poster !== 'N/A' && !imgError)
    ? movie.Poster
    : 'https://placehold.co/300x450?text=No+Poster&font=roboto&bgcolor=1e293b&textcolor=facc15';

  return (
    <div className="movie-card">
      <img
        src={posterUrl}
        alt={movie.Title}
        onError={() => setImgError(true)}
      />
      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
    </div>
  );
};

export default MovieCard;