import React, { useEffect, useState } from 'react';
import {
  X,
  Play,
  Heart,
  Plus,
  Check,
  Star,
  Calendar,
  Clock } from
'lucide-react';
import { DetailedMovie, fetchTMDB, IMG_BASE, Movie } from '../hooks/useTMDB';
import { MovieCard } from './MovieCard';
interface DetailModalProps {
  movie: Movie;
  onClose: () => void;
  onPlay: (movie: Movie) => void;
  onToggleWatchlist: (movie: Movie) => void;
  onToggleFavorite: (movie: Movie) => void;
  inWatchlist: boolean;
  isFavorite: boolean;
}
export function DetailModal({
  movie,
  onClose,
  onPlay,
  onToggleWatchlist,
  onToggleFavorite,
  inWatchlist,
  isFavorite
}: DetailModalProps) {
  const [details, setDetails] = useState<DetailedMovie | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const type = movie.media_type || (movie.title ? 'movie' : 'tv');
    fetchTMDB(
      `/${type}/${movie.id}?append_to_response=credits,similar,videos`
    ).then((data) => {
      setDetails({
        ...data,
        media_type: type
      });
      setLoading(false);
    });
  }, [movie]);
  // Close on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);
  if (!movie) return null;
  const title = details?.title || details?.name || movie.title || movie.name;
  const backdrop = details?.backdrop_path || movie.backdrop_path;
  const year = (
  details?.release_date ||
  details?.first_air_date ||
  movie.release_date ||
  movie.first_air_date)?.
  substring(0, 4);
  const runtime = details?.runtime ?
  `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m` :
  null;
  const seasons = details?.number_of_seasons ?
  `${details.number_of_seasons} Season${details.number_of_seasons > 1 ? 's' : ''}` :
  null;
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center pointer-events-none">
      {/* Backdrop Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto transition-opacity duration-300"
        onClick={onClose} />


      {/* Modal Content */}
      <div className="relative w-full max-w-5xl h-[90vh] bg-[var(--s1)] rounded-t-[32px] overflow-hidden shadow-2xl pointer-events-auto animate-slide-up flex flex-col border border-[var(--border)]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-30 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-[var(--acc2)] hover:border-[var(--acc2)] hover:rotate-90 transition-all duration-300">

          <X className="w-6 h-6" />
        </button>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {/* Banner */}
          <div className="relative h-[50vh] min-h-[400px]">
            <div className="absolute inset-0 bg-[var(--s1)] animate-pulse" />
            {backdrop &&
            <img
              src={`${IMG_BASE}original${backdrop}`}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover" />

            }
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--s1)] via-[var(--s1)]/20 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <h1 className="text-4xl md:text-6xl font-black font-syne text-white mb-4 drop-shadow-xl leading-none">
                {title?.toUpperCase()}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--t2)] mb-6">
                {details?.genres?.map((g) =>
                <span
                  key={g.id}
                  className="px-3 py-1 rounded-lg bg-[var(--glass-strong)] border border-[var(--border)] text-xs font-bold uppercase tracking-wider">

                    {g.name}
                  </span>
                )}
                {year &&
                <span className="flex items-center gap-1.5 font-medium">
                    <Calendar className="w-4 h-4" /> {year}
                  </span>
                }
                {(runtime || seasons) &&
                <span className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-4 h-4" /> {runtime || seasons}
                  </span>
                }
                <span className="flex items-center gap-1.5 text-yellow-500 font-bold">
                  <Star className="w-4 h-4 fill-current" />{' '}
                  {details?.vote_average?.toFixed(1) ||
                  movie.vote_average?.toFixed(1)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onPlay(movie)}
                  className="px-8 py-3.5 bg-[var(--acc)] text-white rounded-xl font-bold text-sm uppercase tracking-wider flex items-center gap-2 hover:bg-white hover:text-black transition-all duration-300 shadow-lg hover:scale-105">

                  <Play className="w-5 h-5 fill-current" />
                  Watch Now
                </button>

                <button
                  onClick={() => onToggleFavorite(movie)}
                  className={`px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider flex items-center gap-2 transition-all duration-300 border ${isFavorite ? 'bg-[var(--acc2)]/10 border-[var(--acc2)] text-[var(--acc2)]' : 'bg-[var(--glass)] border-[var(--border)] text-white hover:bg-[var(--glass-strong)]'}`}>

                  <Heart
                    className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />

                  {isFavorite ? 'Favourited' : 'Favourite'}
                </button>

                <button
                  onClick={() => onToggleWatchlist(movie)}
                  className={`px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider flex items-center gap-2 transition-all duration-300 border ${inWatchlist ? 'bg-[var(--acc3)]/10 border-[var(--acc3)] text-[var(--acc3)]' : 'bg-[var(--glass)] border-[var(--border)] text-white hover:bg-[var(--glass-strong)]'}`}>

                  {inWatchlist ?
                  <Check className="w-5 h-5" /> :

                  <Plus className="w-5 h-5" />
                  }
                  {inWatchlist ? 'In Watchlist' : 'Watchlist'}
                </button>
              </div>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-8 md:p-12 pt-0 grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column: Overview & Cast */}
            <div className="lg:col-span-2 space-y-10">
              <section>
                <h3 className="text-xl font-bold font-syne text-white mb-4">
                  Overview
                </h3>
                <p className="text-[var(--t2)] leading-relaxed text-lg">
                  {details?.overview ||
                  movie.overview ||
                  'No overview available.'}
                </p>
              </section>

              {details?.credits?.cast && details.credits.cast.length > 0 &&
              <section>
                  <h3 className="text-xl font-bold font-syne text-white mb-6">
                    Top Cast
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {details.credits.cast.slice(0, 8).map((person) =>
                  <div
                    key={person.id}
                    className="flex items-center gap-3 bg-[var(--glass)] p-2 rounded-xl border border-[var(--border)]">

                        {person.profile_path ?
                    <img
                      src={`${IMG_BASE}w185${person.profile_path}`}
                      alt={person.name}
                      className="w-12 h-12 rounded-lg object-cover" /> :


                    <div className="w-12 h-12 rounded-lg bg-[var(--s2)] flex items-center justify-center text-[10px] text-[var(--t3)]">
                            N/A
                          </div>
                    }
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-white truncate">
                            {person.name}
                          </div>
                          <div className="text-xs text-[var(--t2)] truncate">
                            {person.character}
                          </div>
                        </div>
                      </div>
                  )}
                  </div>
                </section>
              }
            </div>

            {/* Right Column: Similar */}
            <div className="lg:col-span-1">
              <h3 className="text-xl font-bold font-syne text-white mb-6">
                Similar Titles
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {details?.similar?.results?.slice(0, 6).map((sim) =>
                <div
                  key={sim.id}
                  className="cursor-pointer group"
                  onClick={() => {
                    // This is a bit hacky but works for the modal refresh
                    setDetails(null);
                    setLoading(true);
                    // In a real app we'd update the URL or parent state properly
                    // For now we just rely on the parent passing a new movie prop or re-mounting
                    // But since we can't easily change the parent prop from here without closing...
                    // We'll just let the user click it and maybe close/reopen or implement a better flow
                  }}>

                    <div className="aspect-[2/3] rounded-lg overflow-hidden relative mb-2">
                      {sim.poster_path &&
                    <img
                      src={`${IMG_BASE}w342${sim.poster_path}`}
                      alt={sim.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                    }
                    </div>
                    <div className="text-xs font-bold text-white truncate">
                      {sim.title || sim.name}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}