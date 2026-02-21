import React, { useCallback, useEffect, useState } from 'react';
import { Play, Info, Star } from 'lucide-react';
import { Movie, IMG_BASE } from '../hooks/useTMDB';

interface HeroCarouselProps {
  movies: Movie[];
  onPlay: (movie: Movie) => void;
  onInfo: (movie: Movie) => void;
}

export function HeroCarousel({ movies, onPlay, onInfo }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const validMovies = movies.
  filter((m) => m.backdrop_path || m.poster_path).
  slice(0, 5);

  const goTo = useCallback(
    (index: number) => {
      if (transitioning || index === currentIndex) return;
      setTransitioning(true);
      setTimeout(() => {
        setCurrentIndex(index);
        setTransitioning(false);
      }, 500);
    },
    [transitioning, currentIndex]
  );

  useEffect(() => {
    if (validMovies.length === 0) return;
    const interval = setInterval(() => {
      goTo((currentIndex + 1) % validMovies.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [currentIndex, validMovies.length, goTo]);

  if (validMovies.length === 0) return null;

  const movie = validMovies[currentIndex];
  const title = movie.title || movie.name || '';
  const year = (movie.release_date || movie.first_air_date)?.substring(0, 4) || '';
  const rating = movie.vote_average?.toFixed(1) || '—';
  const isTV = !movie.title || movie.media_type === 'tv';

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        height: '100vh',
        background: '#0a0a0c'
      }}>

      {/* Full backdrop */}
      {validMovies.map((m, i) =>
      <div
        key={m.id}
        className="absolute inset-0"
        style={{
          opacity: i === currentIndex ? 1 : 0,
          transition: 'opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
          zIndex: i === currentIndex ? 1 : 0
        }}>

          <img
          src={`${IMG_BASE}original${m.backdrop_path}`}
          alt={m.title || m.name}
          className="w-full h-full object-cover object-center"
          style={{
            filter: 'brightness(0.45) saturate(0.7) sepia(0.15)'
          }} />

        </div>
      )}

      {/* Poster art — right side */}
      {validMovies.map((m, i) =>
      <div
        key={`poster-${m.id}`}
        className="absolute hidden lg:block"
        style={{
          right: '6%',
          top: '50%',
          transform: 'translateY(-50%)',
          width: 'clamp(240px, 22vw, 340px)',
          zIndex: 15,
          opacity: i === currentIndex ? transitioning ? 0 : 1 : 0,
          transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)'
        }}>

          {m.poster_path &&
        <img
          src={`${IMG_BASE}w500${m.poster_path}`}
          alt={m.title || m.name}
          style={{
            width: '100%',
            borderRadius: '16px',
            boxShadow: '0 32px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)',
            filter: 'brightness(0.95) saturate(0.85)'
          }} />

        }
        </div>
      )}

      {/* Gradient layers */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 25%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,8,10,0.98) 0%, rgba(8,8,10,0.7) 25%, rgba(8,8,10,0.2) 55%, transparent 75%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 45%, transparent 65%)' }} />
      </div>

      {/* Content */}
      <div
        className="absolute inset-0 flex flex-col justify-end"
        style={{
          zIndex: 20,
          paddingBottom: '6rem',
          paddingLeft: 'clamp(2rem, 6vw, 5rem)',
          paddingRight: 'clamp(2rem, 6vw, 5rem)'
        }}>

        <div
          className="max-w-2xl"
          style={{
            opacity: transitioning ? 0 : 1,
            transform: transitioning ? 'translateY(20px)' : 'translateY(0)',
            transition: 'opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1), transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
          }}>

          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: 'clamp(3.5rem, 8vw, 7rem)',
              fontWeight: 300,
              letterSpacing: '0.06em',
              lineHeight: 0.92,
              color: 'rgba(255,252,245,0.95)',
              marginBottom: '1.5rem',
              textTransform: 'uppercase'
            }}>

            {title}
          </h1>

          <div className="flex items-center flex-wrap gap-2 mb-5">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'rgba(255,252,240,0.10)', border: '1px solid rgba(255,252,240,0.14)', borderRadius: '100px', padding: '4px 12px', fontSize: '11px', fontWeight: 500, color: 'rgba(255,252,220,0.80)', backdropFilter: 'blur(12px)' }}>
              <Star className="w-3 h-3" style={{ fill: 'rgba(255,220,100,0.8)', color: 'rgba(255,220,100,0.8)' }} />
              {rating}/10
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', background: 'rgba(255,252,240,0.08)', border: '1px solid rgba(255,252,240,0.12)', borderRadius: '100px', padding: '4px 12px', fontSize: '11px', fontWeight: 500, color: 'rgba(255,252,220,0.65)', backdropFilter: 'blur(12px)' }}>
              {year} — {isTV ? 'Series' : 'Film'}
            </span>
          </div>

          <p className="line-clamp-2" style={{ color: 'rgba(255,252,240,0.50)', fontSize: '0.875rem', lineHeight: 1.65, maxWidth: '480px', marginBottom: '2rem' }}>
            {movie.overview}
          </p>

          {/* REFINED BUTTONS SECTION */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onPlay(movie)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(20px) saturate(160%)',
                WebkitBackdropFilter: 'blur(20px) saturate(160%)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                borderRadius: '100px',
                padding: '10px 24px',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.22)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>

              <Play size={14} fill="currentColor" />
              Play
            </button>

            <button
              onClick={() => onInfo(movie)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'transparent',
                color: 'rgba(255, 255, 255, 0.7)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '100px',
                padding: '10px 22px',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)';
              }}>

              <Info size={14} />
              Details
            </button>
          </div>
        </div>
      </div>

      {/* Carousel dots */}
      <div className="absolute flex items-center gap-2" style={{ bottom: '2.25rem', left: '50%', transform: 'translateX(-50%)', zIndex: 30 }}>
        {validMovies.map((_, i) =>
        <button
          key={i}
          onClick={() => goTo(i)}
          style={{
            height: '4px',
            width: i === currentIndex ? '24px' : '6px',
            borderRadius: '100px',
            background: i === currentIndex ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.2)',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
            padding: 0
          }} />

        )}
      </div>
    </div>);

}