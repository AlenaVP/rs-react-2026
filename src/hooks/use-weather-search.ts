import { useEffect, useState } from 'react';
import { fetchWeatherForCity } from '../api/open-meteo';
import { isAbortError, toUserMessage } from '../api/weather-api-error';
import type { Query } from '../types/query';
import type { SearchState } from '../types/search-state';

/**
 * Search state plus the function that starts a search.
 * The request runs in useEffect when the query changes and is aborted on cleanup.
 */
export function useWeatherSearch() {
  const [query, setQuery] = useState<Query | null>(null);
  const [search, setSearch] = useState<SearchState>({ status: 'idle' });

  function startSearch(q: Query) {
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
        if (isAbortError(error)) {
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

  return [search, startSearch] as const;
}
