import React, { useState, lazy } from 'react';
import { Play, Plus, Check, Heart } from 'lucide-react';
import { Movie, IMG_BASE } from '../hooks/useTMDB';
interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
  onPlay?: (movie: Movie) => void;
  onToggleWatchlist?: (e: React.MouseEvent) => void;
  onToggleFavorite?: (e: React.MouseEvent) => void;
  inWatchlist?: boolean;
  isFavorite?: boolean;
}
export function MovieCard({
  movie,
  onClick,
  onPlay,
  onToggleWatchlist,
  onToggleFavorite,
  inWatchlist,
  isFavorite
}: MovieCardProps) {
  const title = movie.title || movie.name || 'Untitled';
  const date = movie.release_date || movie.first_air_date;
  const year = date ? new Date(date).getFullYear() : '';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'NR';
  const isMovie = movie.media_type === 'movie' || !!movie.title;
  return (
    <div
      className="relative flex-shrink-0 w-[160px] md:w-[200px] cursor-pointer group transition-all duration-300 ease-out hover:scale-105 hover:z-10"
      onClick={() => onClick(movie)}>

      {/* Poster Container */}
      <div
        className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-300"
        style={{
          background: 'var(--s2)',
          border: '1px solid rgba(255,255,255,0.08)'
        }}>

        {movie.poster_path ?
        <img
          src={`${IMG_BASE}w500${movie.poster_path}`}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-110"
          loading="lazy" /> :


        <div className="w-full h-full flex items-center justify-center text-[var(--t3)] text-xs uppercase tracking-widest">
            No Image
          </div>
        }

        {/* Badge */}
        <div
          className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider"
          style={{
            background: 'rgba(0,0,0,0.55)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.10)',
            color: 'rgba(255,255,255,0.75)'
          }}>

          {isMovie ? 'Film' : 'TV'}
        </div>

        {/* Hover Overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3"
          style={{
            background: 'rgba(0,0,0,0.45)',
            backdropFilter: 'blur(2px)'
          }}>

          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onPlay) onPlay(movie);else
              onClick(movie);
            }}
            className="w-12 h-12 rounded-full flex items-center justify-center text-white transition-all duration-200"
            style={{
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.22)'
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.background =
              'rgba(255,255,255,0.22)';
              (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.background =
              'rgba(255,255,255,0.12)';
              (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
            }}>

            <Play className="w-5 h-5 fill-current ml-0.5" />
          </button>

          <div className="flex gap-2">
            {onToggleWatchlist &&
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleWatchlist(e);
              }}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
              style={{
                background: inWatchlist ?
                'rgba(255,255,255,0.85)' :
                'rgba(0,0,0,0.4)',
                border: '1px solid rgba(255,255,255,0.20)',
                color: inWatchlist ? '#000' : 'white',
                backdropFilter: 'blur(8px)'
              }}>

                {inWatchlist ?
              <Check className="w-4 h-4" /> :

              <Plus className="w-4 h-4" />
              }
              </button>
            }

            {onToggleFavorite &&
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(e);
              }}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
              style={{
                background: isFavorite ?
                'rgba(255,255,255,0.85)' :
                'rgba(0,0,0,0.4)',
                border: '1px solid rgba(255,255,255,0.20)',
                color: isFavorite ? '#000' : 'white',
                backdropFilter: 'blur(8px)'
              }}>

                <Heart
                className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />

              </button>
            }
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="mt-3 opacity-80 group-hover:opacity-100 transition-opacity px-1">
        <h3
          className="text-sm font-semibold text-white truncate transition-colors"
          style={{
            fontFamily: "'Instrument Sans', sans-serif"
          }}>

          {title}
        </h3>
        <div className="flex items-center justify-between mt-1 text-[11px] text-[var(--t2)] font-medium">
          <span>{year}</span>
          <div className="flex items-center gap-1">
            <span
              style={{
                color: '#f5c518'
              }}>

              ★
            </span>
            <span>{rating}</span>
          </div>
        </div>
      </div>
    </div>);

}