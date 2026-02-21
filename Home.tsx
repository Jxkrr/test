import React from 'react';
import { HeroCarousel } from '../components/HeroCarousel';
import { HorizontalRow } from '../components/HorizontalRow';
import { Movie } from '../hooks/useTMDB';
interface HomeProps {
  trendingMovies: Movie[];
  trendingTV: Movie[];
  topRated: Movie[];
  actionMovies: Movie[];
  onPlay: (movie: Movie) => void;
  onInfo: (movie: Movie) => void;
  onToggleWatchlist: (movie: Movie) => void;
  onToggleFavorite: (movie: Movie) => void;
  watchlistIds: number[];
  favoriteIds: number[];
}
export function Home({
  trendingMovies,
  trendingTV,
  topRated,
  actionMovies,
  onPlay,
  onInfo,
  onToggleWatchlist,
  onToggleFavorite,
  watchlistIds,
  favoriteIds
}: HomeProps) {
  return (
    <div className="pb-20">
      <HeroCarousel movies={trendingMovies} onPlay={onPlay} onInfo={onInfo} />

      <div className="-mt-32 relative z-20 space-y-4">
        <HorizontalRow
          title="Trending Movies This Week"
          movies={trendingMovies}
          onMovieClick={onInfo}
          onPlay={onPlay}
          onToggleWatchlist={onToggleWatchlist}
          onToggleFavorite={onToggleFavorite}
          watchlistIds={watchlistIds}
          favoriteIds={favoriteIds} />


        <HorizontalRow
          title="Popular TV Shows"
          movies={trendingTV}
          onMovieClick={onInfo}
          onPlay={onPlay}
          onToggleWatchlist={onToggleWatchlist}
          onToggleFavorite={onToggleFavorite}
          watchlistIds={watchlistIds}
          favoriteIds={favoriteIds} />


        <HorizontalRow
          title="Top Rated Classics"
          movies={topRated}
          onMovieClick={onInfo}
          onPlay={onPlay}
          onToggleWatchlist={onToggleWatchlist}
          onToggleFavorite={onToggleFavorite}
          watchlistIds={watchlistIds}
          favoriteIds={favoriteIds} />


        <HorizontalRow
          title="Action & Adventure"
          movies={actionMovies}
          onMovieClick={onInfo}
          onPlay={onPlay}
          onToggleWatchlist={onToggleWatchlist}
          onToggleFavorite={onToggleFavorite}
          watchlistIds={watchlistIds}
          favoriteIds={favoriteIds} />

      </div>
    </div>);

}