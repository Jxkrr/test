import React, { useState } from 'react';
import { MovieCard } from '../components/MovieCard';
import { PageToolbar } from '../components/PageToolbar';
import { Movie } from '../hooks/useTMDB';
interface SeriesProps {
  series: Movie[];
  onMovieClick: (movie: Movie) => void;
  onPlay: (movie: Movie) => void;
  onToggleWatchlist: (movie: Movie) => void;
  onToggleFavorite: (movie: Movie) => void;
  watchlistIds: number[];
  favoriteIds: number[];
}
export function Series({
  series,
  onMovieClick,
  onPlay,
  onToggleWatchlist,
  onToggleFavorite,
  watchlistIds,
  favoriteIds
}: SeriesProps) {
  const [filter, setFilter] = useState('Popular');
  const filters = ['Popular', 'Top Rated', 'On Air', 'Airing Today'];
  const displaySeries = [...series].sort((a, b) => {
    if (filter === 'Top Rated')
    return (b.vote_average || 0) - (a.vote_average || 0);
    if (filter === 'On Air')
    return (
      new Date(b.first_air_date || '').getTime() -
      new Date(a.first_air_date || '').getTime());

    return 0;
  });
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <PageToolbar
        title="TV Series"
        filters={filters}
        activeFilter={filter}
        onFilterChange={setFilter} />


      <div className="pt-40 px-4 md:px-12 pb-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {displaySeries.map((show, i) =>
          <div
            key={show.id}
            className="flex justify-center"
            style={{
              animation: `fadeIn 0.5s ease-out forwards ${i * 50}ms`,
              opacity: 0
            }}>

              <MovieCard
              movie={show}
              onClick={onMovieClick}
              onPlay={onPlay}
              onToggleWatchlist={(e) => {
                e.preventDefault();
                onToggleWatchlist(show);
              }}
              onToggleFavorite={(e) => {
                e.preventDefault();
                onToggleFavorite(show);
              }}
              inWatchlist={watchlistIds.includes(show.id)}
              isFavorite={favoriteIds.includes(show.id)} />

            </div>
          )}
        </div>
      </div>
    </div>);

}