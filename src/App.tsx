import { ErrorBoundary } from './components/error-boundary/ErrorBoundary';
import { ErrorTrigger } from './components/error-trigger/ErrorTrigger';
import { SavedLocations } from './components/saved-locations/SavedLocations';
import { SearchBar } from './components/search-bar/SearchBar';
import { SearchResult } from './components/search-result/SearchResult';
import { useSavedLocations } from './hooks/use-saved-locations';
import { useWeatherSearch } from './hooks/use-weather-search';
import type { SavedLocation } from './types/location';
import type { SearchState } from './types/search-state';
import type { Unit } from './types/unit';
import styles from './App.module.css';

export function App() {
  const [search, startSearch] = useWeatherSearch();
  const [locations, dispatch] = useSavedLocations();
  const savedUnit = findSavedUnit(search, locations);

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Weather Dashboard</h1>
      <SearchBar onSearch={startSearch} />
      <ErrorBoundary>
        <SearchResult
          state={search}
          savedUnit={savedUnit}
          onSave={(result) => dispatch({ type: 'added', result })}
        />
      </ErrorBoundary>
      <ErrorBoundary>
        <SavedLocations locations={locations} dispatch={dispatch} />
        <ErrorTrigger />
      </ErrorBoundary>
    </main>
  );
}

/** Units of the saved entry for the found city, or undefined when it is not saved. */
function findSavedUnit(search: SearchState, locations: SavedLocation[]): Unit | undefined {
  return search.status === 'success'
    ? locations.find(({ id }) => id === search.result.id)?.unit
    : undefined;
}
