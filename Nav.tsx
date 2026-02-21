import React, {
  useCallback,
  useEffect,
  useState,
  useRef,
  Component } from
'react';
import { Search, Settings, User, Rocket, X } from 'lucide-react';
import { fetchTMDB, IMG_BASE, Movie } from '../hooks/useTMDB';
function DiscordIcon({ className }: {className?: string;}) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.03.056a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
    </svg>);

}
interface NavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onSearchResult: (movie: Movie) => void;
  onSettingsClick: () => void;
  onAuthClick: () => void;
  user: any;
}
export function Nav({
  activeTab,
  onTabChange,
  onSearchResult,
  onSettingsClick,
  onAuthClick,
  user
}: NavProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({
    left: 0,
    width: 0
  });
  const searchRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tabs = [
  {
    id: 'home',
    label: 'Home'
  },
  {
    id: 'movies',
    label: 'Movies'
  },
  {
    id: 'series',
    label: 'Series'
  },
  {
    id: 'discover',
    label: 'Discover'
  },
  {
    id: 'watchlist',
    label: 'Watchlist'
  }];

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);
  // Sliding indicator
  useEffect(() => {
    const activeEl = tabRefs.current[activeTab];
    const container = tabsContainerRef.current;
    if (activeEl && container) {
      const containerRect = container.getBoundingClientRect();
      const elRect = activeEl.getBoundingClientRect();
      setIndicatorStyle({
        left: elRect.left - containerRect.left,
        width: elRect.width
      });
    }
  }, [activeTab, mounted]);
  // Debounced search
  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!value.trim()) {
      setSearchResults([]);
      setDropdownVisible(false);
      return;
    }
    debounceRef.current = setTimeout(async () => {
      setSearchLoading(true);
      try {
        const data = await fetchTMDB(
          `/search/multi?query=${encodeURIComponent(value)}&include_adult=false`
        );
        const filtered = (data.results || []).
        filter(
          (r: any) =>
          (r.media_type === 'movie' || r.media_type === 'tv') && (
          r.poster_path || r.backdrop_path)
        ).
        slice(0, 6);
        setSearchResults(filtered);
        setDropdownVisible(filtered.length > 0);
      } catch {
        setSearchResults([]);
        setDropdownVisible(false);
      } finally {
        setSearchLoading(false);
      }
    }, 400);
  }, []);
  const handleResultClick = (movie: Movie) => {
    onSearchResult(movie);
    setSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
    setDropdownVisible(false);
  };
  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
    setDropdownVisible(false);
  };
  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
      searchContainerRef.current &&
      !searchContainerRef.current.contains(e.target as Node))
      {
        setDropdownVisible(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 pointer-events-none">
      <div
        className="pointer-events-auto flex items-center gap-1 px-2 py-2 rounded-2xl"
        style={{
          background: 'rgba(0,0,0,0.40)',
          backdropFilter: 'blur(48px) saturate(200%)',
          WebkitBackdropFilter: 'blur(48px) saturate(200%)',
          border: '1px solid rgba(255,255,255,0.10)',
          boxShadow:
          '0 8px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.07)',
          transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
        }}>

        {/* Logo — white/glass, no blue */}
        <button
          onClick={() => onTabChange('home')}
          className="flex items-center justify-center w-9 h-9 rounded-xl mr-1"
          style={{
            background:
            'linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.07))',
            border: '1px solid rgba(255,255,255,0.14)',
            transition:
            'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLElement).style.transform = 'scale(1.12)';
            (e.currentTarget as HTMLElement).style.boxShadow =
            '0 0 16px rgba(255,255,255,0.15)';
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLElement).style.transform = 'scale(1)';
            (e.currentTarget as HTMLElement).style.boxShadow = 'none';
          }}
          onMouseDown={(e) =>
          (e.currentTarget as HTMLElement).style.transform = 'scale(0.95)'
          }
          onMouseUp={(e) =>
          (e.currentTarget as HTMLElement).style.transform = 'scale(1.12)'
          }
          aria-label="Home">

          <Rocket className="w-4 h-4 text-white" />
        </button>

        {/* Tabs with sliding indicator */}
        <div
          ref={tabsContainerRef}
          className="hidden md:flex items-center relative">

          <div
            className="absolute top-0 bottom-0 rounded-xl pointer-events-none"
            style={{
              left: indicatorStyle.left,
              width: indicatorStyle.width,
              background: 'rgba(255,255,255,0.10)',
              boxShadow: '0 0 12px rgba(255,255,255,0.06)',
              transition:
              'left 0.4s cubic-bezier(0.22, 1, 0.36, 1), width 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
            }} />

          {tabs.map((tab, i) =>
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[tab.id] = el;
            }}
            onClick={() => onTabChange(tab.id)}
            className="relative px-4 py-2 rounded-xl text-[13px] font-medium tracking-wide"
            style={{
              color:
              activeTab === tab.id ?
              'rgba(255,255,255,1)' :
              'rgba(255,255,255,0.55)',
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(-6px)',
              transition: `color 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${i * 60}ms, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${i * 60}ms`
            }}
            onMouseEnter={(e) => {
              if (activeTab !== tab.id)
              (e.currentTarget as HTMLElement).style.color =
              'rgba(255,255,255,0.9)';
            }}
            onMouseLeave={(e) => {
              if (activeTab !== tab.id)
              (e.currentTarget as HTMLElement).style.color =
              'rgba(255,255,255,0.55)';
            }}
            onMouseDown={(e) =>
            (e.currentTarget as HTMLElement).style.transform =
            'scale(0.97)'
            }
            onMouseUp={(e) =>
            (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
            }>

              {tab.label}
            </button>
          )}
        </div>

        {/* Mobile select */}
        <div className="md:hidden px-2">
          <select
            value={activeTab}
            onChange={(e) => onTabChange(e.target.value)}
            className="bg-transparent text-white text-sm rounded-lg px-2 py-1 outline-none">

            {tabs.map((tab) =>
            <option
              key={tab.id}
              value={tab.id}
              className="bg-black text-white">

                {tab.label}
              </option>
            )}
          </select>
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-white/10 mx-1" />

        {/* Search with dropdown */}
        <div ref={searchContainerRef} className="relative flex items-center">
          {searchOpen ?
          <div className="relative">
              <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border"
              style={{
                background: 'rgba(255,255,255,0.07)',
                borderColor: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(20px)',
                animation:
                'navItemFadeIn 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards'
              }}>

                <Search
                className="w-4 h-4 flex-shrink-0"
                style={{
                  color: searchLoading ?
                  'rgba(255,255,255,0.8)' :
                  'rgba(255,255,255,0.5)'
                }} />

                <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search movies & shows…"
                className="bg-transparent text-white text-sm outline-none w-44 placeholder-white/30"
                onKeyDown={(e) => {
                  if (e.key === 'Escape') closeSearch();
                }} />

                {searchLoading &&
              <div
                className="w-3.5 h-3.5 rounded-full border-2 flex-shrink-0"
                style={{
                  borderColor: 'rgba(255,255,255,0.15)',
                  borderTopColor: 'rgba(255,255,255,0.7)',
                  animation: 'spin 0.7s linear infinite'
                }} />

              }
                <button
                onClick={closeSearch}
                style={{
                  color: 'rgba(255,255,255,0.4)',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) =>
                (e.currentTarget as HTMLElement).style.color = 'white'
                }
                onMouseLeave={(e) =>
                (e.currentTarget as HTMLElement).style.color =
                'rgba(255,255,255,0.4)'
                }>

                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Dropdown results */}
              {dropdownVisible &&
            <div
              className="absolute top-full mt-2 left-0 right-0 rounded-2xl overflow-hidden"
              style={{
                minWidth: '280px',
                background: 'rgba(12,12,14,0.92)',
                backdropFilter: 'blur(48px) saturate(180%)',
                WebkitBackdropFilter: 'blur(48px) saturate(180%)',
                border: '1px solid rgba(255,255,255,0.10)',
                boxShadow: '0 16px 48px rgba(0,0,0,0.7)',
                animation:
                'dropdownIn 0.25s cubic-bezier(0.22, 1, 0.36, 1) forwards'
              }}>

                  {searchResults.map((movie, i) => {
                const title = movie.title || movie.name || 'Untitled';
                const year =
                (movie.release_date || movie.first_air_date)?.substring(
                  0,
                  4
                ) || '';
                const isMovie =
                movie.media_type === 'movie' || !!movie.title;
                return (
                  <button
                    key={movie.id}
                    onClick={() => handleResultClick(movie)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-left"
                    style={{
                      borderBottom:
                      i < searchResults.length - 1 ?
                      '1px solid rgba(255,255,255,0.05)' :
                      'none',
                      transition:
                      'background 0.15s cubic-bezier(0.22, 1, 0.36, 1)',
                      background: 'transparent'
                    }}
                    onMouseEnter={(e) =>
                    (e.currentTarget as HTMLElement).style.background =
                    'rgba(255,255,255,0.06)'
                    }
                    onMouseLeave={(e) =>
                    (e.currentTarget as HTMLElement).style.background =
                    'transparent'
                    }
                    onMouseDown={(e) =>
                    (e.currentTarget as HTMLElement).style.background =
                    'rgba(255,255,255,0.10)'
                    }>

                        {/* Poster thumbnail */}
                        <div
                      className="flex-shrink-0 rounded-lg overflow-hidden"
                      style={{
                        width: '36px',
                        height: '54px',
                        background: 'rgba(255,255,255,0.05)'
                      }}>

                          {movie.poster_path ?
                      <img
                        src={`${IMG_BASE}w92${movie.poster_path}`}
                        alt={title}
                        className="w-full h-full object-cover" /> :


                      <div className="w-full h-full flex items-center justify-center text-[8px] text-white/30">
                              N/A
                            </div>
                      }
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div
                        className="font-medium truncate"
                        style={{
                          fontSize: '13px',
                          color: 'rgba(255,255,255,0.90)'
                        }}>

                            {title}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            {year &&
                        <span
                          style={{
                            fontSize: '11px',
                            color: 'rgba(255,255,255,0.40)'
                          }}>

                                {year}
                              </span>
                        }
                            <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 600,
                            letterSpacing: '0.05em',
                            color: 'rgba(255,255,255,0.50)',
                            background: 'rgba(255,255,255,0.08)',
                            border: '1px solid rgba(255,255,255,0.10)',
                            borderRadius: '4px',
                            padding: '1px 5px'
                          }}>

                              {isMovie ? 'FILM' : 'TV'}
                            </span>
                          </div>
                        </div>
                      </button>);

              })}
                </div>
            }
            </div> :

          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 rounded-xl"
            style={{
              color: 'rgba(255,255,255,0.6)',
              transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.color =
              'rgba(255,255,255,1)';
              (e.currentTarget as HTMLElement).style.background =
              'rgba(255,255,255,0.08)';
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.color =
              'rgba(255,255,255,0.6)';
              (e.currentTarget as HTMLElement).style.background =
              'transparent';
            }}
            onMouseDown={(e) =>
            (e.currentTarget as HTMLElement).style.transform =
            'scale(0.90)'
            }
            onMouseUp={(e) =>
            (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
            }
            aria-label="Search">

              <Search className="w-4 h-4" />
            </button>
          }
        </div>

        {/* Settings */}
        <button
          onClick={onSettingsClick}
          className="p-2 rounded-xl"
          style={{
            color: 'rgba(255,255,255,0.6)',
            transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLElement).style.color =
            'rgba(255,255,255,1)';
            (e.currentTarget as HTMLElement).style.background =
            'rgba(255,255,255,0.08)';
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLElement).style.color =
            'rgba(255,255,255,0.6)';
            (e.currentTarget as HTMLElement).style.background = 'transparent';
          }}
          onMouseDown={(e) =>
          (e.currentTarget as HTMLElement).style.transform = 'scale(0.90)'
          }
          onMouseUp={(e) =>
          (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
          }
          aria-label="Settings">

          <Settings className="w-4 h-4" />
        </button>

        {/* Auth */}
        <button
          onClick={onAuthClick}
          className="p-2 rounded-xl"
          style={{
            color: 'rgba(255,255,255,0.6)',
            transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLElement).style.color =
            'rgba(255,255,255,1)';
            (e.currentTarget as HTMLElement).style.background =
            'rgba(255,255,255,0.08)';
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLElement).style.color =
            'rgba(255,255,255,0.6)';
            (e.currentTarget as HTMLElement).style.background = 'transparent';
          }}
          onMouseDown={(e) =>
          (e.currentTarget as HTMLElement).style.transform = 'scale(0.90)'
          }
          onMouseUp={(e) =>
          (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
          }
          aria-label="Account">

          {user ?
          <div
            className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
            style={{
              background:
              'linear-gradient(135deg, rgba(255,255,255,0.25), rgba(255,255,255,0.10))',
              border: '1px solid rgba(255,255,255,0.20)'
            }}>

              {user.name?.[0]?.toUpperCase() || 'U'}
            </div> :

          <User className="w-4 h-4" />
          }
        </button>

        {/* Discord */}
        <button
          className="p-2 rounded-xl"
          style={{
            color: 'rgba(255,255,255,0.6)',
            transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)'
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLElement).style.color = '#7289da';
            (e.currentTarget as HTMLElement).style.background =
            'rgba(114,137,218,0.12)';
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLElement).style.color =
            'rgba(255,255,255,0.6)';
            (e.currentTarget as HTMLElement).style.background = 'transparent';
          }}
          onMouseDown={(e) =>
          (e.currentTarget as HTMLElement).style.transform = 'scale(0.90)'
          }
          onMouseUp={(e) =>
          (e.currentTarget as HTMLElement).style.transform = 'scale(1)'
          }
          aria-label="Discord">

          <DiscordIcon className="w-4 h-4" />
        </button>
      </div>

      <style>{`
        @keyframes navItemFadeIn {
          from { opacity: 0; transform: scaleX(0.92); }
          to { opacity: 1; transform: scaleX(1); }
        }
        @keyframes dropdownIn {
          from { opacity: 0; transform: translateY(-8px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </nav>);

}