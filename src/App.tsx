import { useEffect, useReducer, useState } from 'react';
import { fetchWeatherForCity } from './api/open-meteo';
import { toUserMessage } from './api/weather-api-error';
import { SavedLocations } from './components/saved-locations/SavedLocations';
import { SearchBar } from './components/search-bar/SearchBar';
import { SearchResult } from './components/search-result/SearchResult';
import { savedLocationsReducer } from './state/saved-locations-reducer';
import type { SavedLocation } from './types/location';
import type { Query } from './types/query';
import type { SearchState } from './types/search-state';
import type { Unit } from './types/unit';
import styles from './App.module.css';

export function App() {
  const [query, setQuery] = useState<Query | null>(null);
  const [search, setSearch] = useState<SearchState>({ status: 'idle' });
  const [locations, dispatch] = useReducer(savedLocationsReducer, []);
  const savedUnit = findSavedUnit(search, locations);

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
      <SearchResult
        state={search}
        savedUnit={savedUnit}
        onSave={(result) => dispatch({ type: 'added', result })}
      />
      <SavedLocations locations={locations} dispatch={dispatch} />
    </main>
  );
}

/** Units of the saved entry for the found city, or undefined when it is not saved. */
function findSavedUnit(search: SearchState, locations: SavedLocation[]): Unit | undefined {
  return search.status === 'success'
    ? locations.find(({ id }) => id === search.result.id)?.unit
    : undefined;
}
