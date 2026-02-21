import React, { useRef } from 'react';
import { ChevronRight, ChevronLeft, ChevronDown } from 'lucide-react';
import { Movie } from '../hooks/useTMDB';
import { MovieCard } from './MovieCard';
interface HorizontalRowProps {
  title: string;
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
  onPlay?: (movie: Movie) => void;
  onToggleWatchlist?: (movie: Movie) => void;
  onToggleFavorite?: (movie: Movie) => void;
  watchlistIds?: number[];
  favoriteIds?: number[];
}
export function HorizontalRow({
  title,
  movies,
  onMovieClick,
  onPlay,
  onToggleWatchlist,
  onToggleFavorite,
  watchlistIds = [],
  favoriteIds = []
}: HorizontalRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo =
      direction === 'left' ?
      scrollLeft - clientWidth * 0.7 :
      scrollLeft + clientWidth * 0.7;
      rowRef.current.scrollTo({
        left: scrollTo,
        behavior: 'smooth'
      });
    }
  };
  if (!movies.length) return null;
  return (
    <div className="py-6 relative group/row">
      {/* Header */}
      <div className="flex items-center justify-between px-6 md:px-12 mb-5">
        <div className="flex items-center gap-2 cursor-pointer group">
          <h2
            className="text-xl md:text-2xl font-bold text-white transition-colors duration-200"
            style={{
              fontFamily: "'Instrument Sans', sans-serif",
              letterSpacing: '-0.01em'
            }}>

            {title}
          </h2>
          <ChevronDown className="w-4 h-4 text-white/40 transition-colors" />
        </div>
        <button className="flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-white/40 hover:text-white transition-colors duration-200">
          View All <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Left fade + scroll button */}
      <button
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-16 h-3/4 opacity-0 group-hover/row:opacity-100 transition-opacity duration-200 flex items-center justify-start pl-3"
        style={{
          background: 'linear-gradient(to right, rgba(0,0,0,0.8), transparent)'
        }}>

        <ChevronLeft className="w-7 h-7 text-white drop-shadow-lg hover:scale-125 transition-transform" />
      </button>

      {/* Right fade + scroll button */}
      <button
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-16 h-3/4 opacity-0 group-hover/row:opacity-100 transition-opacity duration-200 flex items-center justify-end pr-3"
        style={{
          background: 'linear-gradient(to left, rgba(0,0,0,0.8), transparent)'
        }}>

        <ChevronRight className="w-7 h-7 text-white drop-shadow-lg hover:scale-125 transition-transform" />
      </button>

      {/* Scrollable row */}
      <div
        ref={rowRef}
        className="flex gap-3 overflow-x-auto px-6 md:px-12 pb-3 no-scrollbar scroll-smooth">

        {movies.map((movie) =>
        <MovieCard
          key={movie.id}
          movie={movie}
          onClick={onMovieClick}
          onPlay={onPlay}
          onToggleWatchlist={
          onToggleWatchlist ?
          (e) => {
            e.preventDefault();
            onToggleWatchlist(movie);
          } :
          undefined
          }
          onToggleFavorite={
          onToggleFavorite ?
          (e) => {
            e.preventDefault();
            onToggleFavorite(movie);
          } :
          undefined
          }
          inWatchlist={watchlistIds.includes(movie.id)}
          isFavorite={favoriteIds.includes(movie.id)} />

        )}
      </div>
    </div>);

}