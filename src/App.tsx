import { useEffect, useState } from 'react';
import { fetchWeatherForCity } from './api/open-meteo';
import { toUserMessage } from './api/weather-api-error';
import { SearchBar } from './components/search-bar/SearchBar';
import { SearchResult } from './components/search-result/SearchResult';
import type { Query } from './types/query';
import type { SearchState } from './types/search-state';
import styles from './App.module.css';

export function App() {
  const [query, setQuery] = useState<Query | null>(null);
  const [search, setSearch] = useState<SearchState>({ status: 'idle' });

  function handleSearch(q: Query) {
    setQuery(q);
    setSearch({ status: 'loading' });
  }

  useEffect(() => {
    if (!query) {
      return;
    }
    const controller = new AbortController();

    async function load(q: Query) {
      try {
        const result = await fetchWeatherForCity(q, controller.signal);
        setSearch({ status: 'success', result });
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return;
        }
        setSearch({ status: 'error', error: toUserMessage(error) });
      }
    }

    load(query);
    return () => {
      controller.abort();
    };
  }, [query]);

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />
      <SearchResult state={search} />
    </main>
  );
}
