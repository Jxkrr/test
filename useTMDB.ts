import { useState, useEffect } from 'react';

const TMDB_KEY = '94ce831cc431f9309c3f46d85b385eff';
const TMDB_BASE = 'https://api.themoviedb.org/3';
export const IMG_BASE = 'https://image.tmdb.org/t/p/';

export interface Movie {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  vote_average: number;
  release_date?: string;
  first_air_date?: string;
  media_type?: 'movie' | 'tv';
  genre_ids?: number[];
}

export interface DetailedMovie extends Movie {
  genres: {id: number;name: string;}[];
  runtime?: number;
  number_of_seasons?: number;
  credits?: {
    cast: {
      id: number;
      name: string;
      character: string;
      profile_path: string | null;
    }[];
  };
  similar?: {
    results: Movie[];
  };
}

export async function fetchTMDB(path: string) {
  const sep = path.includes('?') ? '&' : '?';
  try {
    const res = await fetch(`${TMDB_BASE}${path}${sep}api_key=${TMDB_KEY}`);
    if (!res.ok) throw new Error('Failed to fetch');
    return await res.json();
  } catch (error) {
    console.error('TMDB Error:', error);
    return { results: [] };
  }
}

export function useTMDB(path: string) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    fetchTMDB(path).
    then((res) => {
      if (mounted) {
        setData(res);
        setLoading(false);
      }
    }).
    catch((err) => {
      if (mounted) {
        setError(err.message);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
    };
  }, [path]);

  return { data, loading, error };
}