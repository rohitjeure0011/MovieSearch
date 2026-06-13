import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

// Create React App environment variable – prefix with REACT_APP_
const OMDB_API_KEY = process.env.REACT_APP_OMDB_API_KEY;
const BASE_API_URL = `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&s=c92f9d82`;

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchMovies = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`${BASE_API_URL}${encodeURIComponent(searchTerm)}`);
      
      if (response.data.Response === "True") {
        setMovies(response.data.Search);
      } else {
        setError(response.data.Error);
        setMovies([]);
      }
    } catch (err) {
      console.error("API fetch error: ", err);
      setError("Failed to fetch movies. Please check your connection.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const getPosterUrl = (poster) => {
    return poster && poster !== 'N/A' 
      ? poster 
      : 'https://placehold.co/300x450?text=No+Poster&font=roboto&bgcolor=1e293b&textcolor=facc15';
  };

  return (
    <div className="App">
      <h1>🎬 Movie Search App</h1>
      <form onSubmit={searchMovies}>
        <input
          type="text"
          placeholder="Search for a movie..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="loading">Loading movies...</p>}
      {error && <p className="error">Error: {error}</p>}

      <div className="movie-list">
        {movies.map((movie) => (
          <div key={movie.imdbID} className="movie-card">
            <img
              src={getPosterUrl(movie.Poster)}
              alt={`${movie.Title} poster`}
              onError={(e) => {
                e.target.src = 'https://placehold.co/300x450?text=No+Image&font=roboto&bgcolor=1e293b&textcolor=facc15';
              }}
            />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;