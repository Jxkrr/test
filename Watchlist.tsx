import React, { useState } from 'react';
import { MovieCard } from '../components/MovieCard';
import { PageToolbar } from '../components/PageToolbar';
import { Movie } from '../hooks/useTMDB';
import { PlusCircle } from 'lucide-react';
interface WatchlistProps {
  items: Movie[];
  onMovieClick: (movie: Movie) => void;
  onPlay: (movie: Movie) => void;
  onToggleWatchlist: (movie: Movie) => void;
  onToggleFavorite: (movie: Movie) => void;
  watchlistIds: number[];
  favoriteIds: number[];
}
export function Watchlist({
  items,
  onMovieClick,
  onPlay,
  onToggleWatchlist,
  onToggleFavorite,
  watchlistIds,
  favoriteIds
}: WatchlistProps) {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Movies', 'TV Series'];
  const displayItems = items.filter((item) => {
    if (filter === 'All') return true;
    if (filter === 'Movies') return item.media_type === 'movie' || !!item.title;
    if (filter === 'TV Series') return item.media_type === 'tv' || !!item.name;
    return true;
  });
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--bg)] flex flex-col items-center justify-center">
        <PageToolbar
          title="Watchlist"
          filters={filters}
          activeFilter={filter}
          onFilterChange={setFilter} />


        <div
          className="p-12 rounded-3xl text-center max-w-md mx-4"
          style={{
            background: 'rgba(0,0,0,0.40)',
            backdropFilter: 'blur(48px) saturate(200%)',
            WebkitBackdropFilter: 'blur(48px) saturate(200%)',
            border: '1px solid rgba(255,255,255,0.10)',
            boxShadow:
            '0 8px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.07)'
          }}>

          <div className="w-20 h-20 rounded-full bg-[var(--s2)] flex items-center justify-center mb-6 mx-auto">
            <PlusCircle className="w-10 h-10 text-[var(--t3)]" />
          </div>
          <h1
            className="text-2xl font-bold text-white mb-3"
            style={{
              fontFamily: "'Instrument Sans', sans-serif"
            }}>

            Your Watchlist is Empty
          </h1>
          <p className="text-[var(--t2)] text-sm leading-relaxed">
            Add movies and TV shows to your watchlist to keep track of what you
            want to watch next.
          </p>
        </div>
      </div>);

  }
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <PageToolbar
        title="Watchlist"
        filters={filters}
        activeFilter={filter}
        onFilterChange={setFilter} />


      <div className="pt-40 px-4 md:px-12 pb-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {displayItems.map((item, i) =>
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