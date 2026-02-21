import React from 'react';
import '../css/Favorites.css';
import { useMovieContext } from '../contents/MovieContext';
import MovieCards from '../components/MovieCards';

function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites && favorites.length > 0) {
    return (
      <div className="favorites">
        <h2>Your Favorite Movies</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCards movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  } else {
    return (
      <div className="favorites-empty">
        <h2>No Favorite Movies yet</h2>
        <p>Start adding your favourite movies and they will appear here!</p>
      </div>
    );
  }
}

export default Favorites;
