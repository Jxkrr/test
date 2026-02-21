import React, { useEffect, useState } from 'react';
import { useTMDB, Movie } from './hooks/useTMDB';
import { Nav } from './components/Nav';
import { LoadingScreen } from './components/LoadingScreen';
import { DetailModal } from './components/DetailModal';
import { AuthModal } from './components/AuthModal';
import { SettingsModal } from './components/SettingsModal';
import { VideoPlayer } from './components/VideoPlayer';
import { Toast } from './components/Toast';
import { Home } from './pages/Home';
import { Movies } from './pages/Movies';
import { Series } from './pages/Series';
import { Discover } from './pages/Discover';
import { Watchlist } from './pages/Watchlist';
export function App() {
  // State
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState<any>(null);
  const [watchlist, setWatchlist] = useState<Movie[]>([]);
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [detailItem, setDetailItem] = useState<Movie | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [playerSrc, setPlayerSrc] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  // Data Fetching
  const trendingMovies = useTMDB('/trending/movie/week');
  const trendingTV = useTMDB('/trending/tv/week');
  const topRated = useTMDB('/movie/top_rated');
  const actionMovies = useTMDB('/discover/movie?with_genres=28');
  const popularMovies = useTMDB('/movie/popular');
  const popularTV = useTMDB('/tv/popular');
  const discoverMixed = useTMDB('/trending/all/day');
  // Load persisted state
  useEffect(() => {
    const savedUser = localStorage.getItem('cs_user');
    const savedWL = localStorage.getItem('cs_watchlist');
    const savedFavs = localStorage.getItem('cs_favorites');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedWL) setWatchlist(JSON.parse(savedWL));
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
  }, []);
  // Handlers
  const handleLogin = (userData: any) => {
    setUser(userData);
    localStorage.setItem('cs_user', JSON.stringify(userData));
    showToast(`Welcome back, ${userData.name}!`);
  };
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('cs_user');
    showToast('Signed out successfully');
  };
  const toggleWatchlist = (movie: Movie) => {
    if (!user) {
      setShowAuth(true);
      return;
    }
    const exists = watchlist.some((m) => m.id === movie.id);
    let newWL;
    if (exists) {
      newWL = watchlist.filter((m) => m.id !== movie.id);
      showToast('Removed from Watchlist');
    } else {
      newWL = [...watchlist, movie];
      showToast('Added to Watchlist');
    }
    setWatchlist(newWL);
    localStorage.setItem('cs_watchlist', JSON.stringify(newWL));
  };
  const toggleFavorite = (movie: Movie) => {
    if (!user) {
      setShowAuth(true);
      return;
    }
    const exists = favorites.some((m) => m.id === movie.id);
    let newFavs;
    if (exists) {
      newFavs = favorites.filter((m) => m.id !== movie.id);
      showToast('Removed from Favorites');
    } else {
      newFavs = [...favorites, movie];
      showToast('Added to Favorites');
    }
    setFavorites(newFavs);
    localStorage.setItem('cs_favorites', JSON.stringify(newFavs));
  };
  const playMovie = (movie: Movie) => {
    const type = movie.media_type || (movie.title ? 'movie' : 'tv');
    const src =
    type === 'movie' ?
    `https://cinesrc.st/embed/movie/${movie.id}?color=%230a84ff` :
    `https://cinesrc.st/embed/tv/${movie.id}?s=1&e=1&color=%230a84ff`;
    setPlayerSrc(src);
    setDetailItem(null); // Close modal if open
  };
  const showToast = (msg: string) => {
    setToastMsg(msg);
  };
  // Derived state for IDs
  const watchlistIds = watchlist.map((m) => m.id);
  const favoriteIds = favorites.map((m) => m.id);
  return (
    <div className="min-h-screen bg-[var(--bg)] text-white font-sans selection:bg-[var(--acc)] selection:text-white">
      <LoadingScreen onFinished={() => setLoading(false)} />

      <Nav
        activeTab={currentPage}
        onTabChange={setCurrentPage}
        onSearchResult={setDetailItem}
        onSettingsClick={() => setShowSettings(true)}
        onAuthClick={() => user ? handleLogout() : setShowAuth(true)}
        user={user} />


      <main>
        {currentPage === 'home' &&
        <Home
          trendingMovies={trendingMovies.data?.results || []}
          trendingTV={trendingTV.data?.results || []}
          topRated={topRated.data?.results || []}
          actionMovies={actionMovies.data?.results || []}
          onPlay={playMovie}
          onInfo={setDetailItem}
          onToggleWatchlist={toggleWatchlist}
          onToggleFavorite={toggleFavorite}
          watchlistIds={watchlistIds}
          favoriteIds={favoriteIds} />

        }

        {currentPage === 'movies' &&
        <Movies
          movies={popularMovies.data?.results || []}
          onMovieClick={setDetailItem}
          onPlay={playMovie}
          onToggleWatchlist={toggleWatchlist}
          onToggleFavorite={toggleFavorite}
          watchlistIds={watchlistIds}
          favoriteIds={favoriteIds} />

        }

        {currentPage === 'series' &&
        <Series
          series={popularTV.data?.results || []}
          onMovieClick={setDetailItem}
          onPlay={playMovie}
          onToggleWatchlist={toggleWatchlist}
          onToggleFavorite={toggleFavorite}
          watchlistIds={watchlistIds}
          favoriteIds={favoriteIds} />

        }

        {currentPage === 'discover' &&
        <Discover
          items={discoverMixed.data?.results || []}
          onMovieClick={setDetailItem}
          onPlay={playMovie}
          onToggleWatchlist={toggleWatchlist}
          onToggleFavorite={toggleFavorite}
          watchlistIds={watchlistIds}
          favoriteIds={favoriteIds} />

        }

        {currentPage === 'watchlist' &&
        <Watchlist
          items={watchlist}
          onMovieClick={setDetailItem}
          onPlay={playMovie}
          onToggleWatchlist={toggleWatchlist}
          onToggleFavorite={toggleFavorite}
          watchlistIds={watchlistIds}
          favoriteIds={favoriteIds} />

        }
      </main>

      {/* Modals & Overlays */}
      {detailItem &&
      <DetailModal
        movie={detailItem}
        onClose={() => setDetailItem(null)}
        onPlay={playMovie}
        onToggleWatchlist={toggleWatchlist}
        onToggleFavorite={toggleFavorite}
        inWatchlist={watchlistIds.includes(detailItem.id)}
        isFavorite={favoriteIds.includes(detailItem.id)} />

      }

      {showAuth &&
      <AuthModal onClose={() => setShowAuth(false)} onLogin={handleLogin} />
      }

      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}

      {playerSrc &&
      <VideoPlayer
        src={playerSrc}
        title="Now Playing"
        onClose={() => setPlayerSrc(null)} />

      }

      {toastMsg &&
      <Toast message={toastMsg} onClose={() => setToastMsg(null)} />
      }
    </div>);

}