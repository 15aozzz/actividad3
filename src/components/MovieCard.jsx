import React from 'react';

const MovieCard = ({ movie }) => {
  const imageUrl = movie.Poster && movie.Poster !== 'N/A'
    ? movie.Poster
    : 'https://via.placeholder.com/300x445?text=Sin+Poster';

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={imageUrl} alt={movie.Title} />
        {movie.imdbRating && movie.imdbRating !== 'N/A' && (
          <div className="movie-rating">{parseFloat(movie.imdbRating).toFixed(1)}</div>
        )}
      </div>
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
        {movie.Plot && movie.Plot !== 'N/A' && (
          <p className="movie-overview">
            {movie.Plot.length > 120
              ? `${movie.Plot.substring(0, 120)}...`
              : movie.Plot}
          </p>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
