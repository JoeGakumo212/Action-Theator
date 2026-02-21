import React from 'react';
import '../css/MovieCard.css';
import { useMovieContext } from '../contents/MovieContext';

function MovieCards({ movie }) {
  const { isFavorite, addToFavorites, removeFromFavorite } = useMovieContext();

  const favorite = isFavorite(movie.id);
  function onFavoriteLike(e) {
    e.preventDefault();
    if (favorite) {
      removeFromFavorite(movie.id);
    } else {
      addToFavorites(movie);
    }
  }
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div className="movie-overlay">
          <button
            className={`favorite-btn ${favorite ? 'active' : ''}`}
            onClick={onFavoriteLike}
          >
            like
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date}</p>

        <p>{movie.overview}</p>
      </div>
    </div>
  );
}

export default MovieCards;
