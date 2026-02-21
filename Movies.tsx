import React, { useState } from 'react';
import { MovieCard } from '../components/MovieCard';
import { PageToolbar } from '../components/PageToolbar';
import { Movie } from '../hooks/useTMDB';
interface MoviesProps {
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
  onPlay: (movie: Movie) => void;
  onToggleWatchlist: (movie: Movie) => void;
  onToggleFavorite: (movie: Movie) => void;
  watchlistIds: number[];
  favoriteIds: number[];
}
export function Movies({
  movies,
  onMovieClick,
  onPlay,
  onToggleWatchlist,
  onToggleFavorite,
  watchlistIds,
  favoriteIds
}: MoviesProps) {
  const [filter, setFilter] = useState('Popular');
  const filters = ['Popular', 'Top Rated', 'Upcoming', 'Now Playing'];
  // Mock filtering/sorting since we only have one list passed in
  // In a real app, this would trigger a new fetch or filter the list
  const displayMovies = [...movies].sort((a, b) => {
    if (filter === 'Top Rated')
    return (b.vote_average || 0) - (a.vote_average || 0);
    if (filter === 'Upcoming')
    return (
      new Date(b.release_date || '').getTime() -
      new Date(a.release_date || '').getTime());

    return 0; // Default order
  });
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <PageToolbar
        title="Movies"
        filters={filters}
        activeFilter={filter}
        onFilterChange={setFilter} />


      <div className="pt-40 px-4 md:px-12 pb-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {displayMovies.map((movie, i) =>
          <div
            key={movie.id}
            className="flex justify-center"
            style={{
              animation: `fadeIn 0.5s ease-out forwards ${i * 50}ms`,
              opacity: 0
            }}>

              <MovieCard
              movie={movie}
              onClick={onMovieClick}
              onPlay={onPlay}
              onToggleWatchlist={(e) => {
                e.preventDefault();
                onToggleWatchlist(movie);
              }}
              onToggleFavorite={(e) => {
                e.preventDefault();
                onToggleFavorite(movie);
              }}
              inWatchlist={watchlistIds.includes(movie.id)}
              isFavorite={favoriteIds.includes(movie.id)} />

            </div>
          )}
        </div>
      </div>
    </div>);

}