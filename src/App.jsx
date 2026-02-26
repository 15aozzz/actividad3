import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MovieCard from './components/MovieCard';
import LoadingSkeleton from './components/LoadingSkeleton';
import { getPopularMovies } from './services/tmdb';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const data = await getPopularMovies();
      setMovies(data);
      setError(null);
    } catch (err) {
      setError('No se pudieron cargar las peliculas. Por favor, intenta de nuevo mas tarde.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Header />

      <main className="content">
        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <LoadingSkeleton />
        ) : (
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
