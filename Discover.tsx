import React, { useState } from 'react';
import { MovieCard } from '../components/MovieCard';
import { PageToolbar } from '../components/PageToolbar';
import { Movie } from '../hooks/useTMDB';
interface DiscoverProps {
  items: Movie[];
  onMovieClick: (movie: Movie) => void;
  onPlay: (movie: Movie) => void;
  onToggleWatchlist: (movie: Movie) => void;
  onToggleFavorite: (movie: Movie) => void;
  watchlistIds: number[];
  favoriteIds: number[];
}
export function Discover({
  items,
  onMovieClick,
  onPlay,
  onToggleWatchlist,
  onToggleFavorite,
  watchlistIds,
  favoriteIds
}: DiscoverProps) {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Action', 'Comedy', 'Drama', 'Sci-Fi'];
  // Mock filtering based on genre IDs would require knowing the IDs
  // For now, we'll just shuffle or sort to simulate change
  const displayItems = [...items].sort(() => Math.random() - 0.5);
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <PageToolbar
        title="Discover"
        filters={filters}
        activeFilter={filter}
        onFilterChange={setFilter} />


      <div className="pt-40 px-4 md:px-12 pb-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {items.map((item, i) =>
          <div
            key={item.id}
            className="flex justify-center"
            style={{
              animation: `fadeIn 0.5s ease-out forwards ${i * 50}ms`,
              opacity: 0
            }}>

              <MovieCard
              movie={item}
              onClick={onMovieClick}
              onPlay={onPlay}
              onToggleWatchlist={(e) => {
                e.preventDefault();
                onToggleWatchlist(item);
              }}
              onToggleFavorite={(e) => {
                e.preventDefault();
                onToggleFavorite(item);
              }}
              inWatchlist={watchlistIds.includes(item.id)}
              isFavorite={favoriteIds.includes(item.id)} />

            </div>
          )}
        </div>
      </div>
    </div>);

}