import type { ReactElement } from 'react';
import type { SearchState } from '../../types/search-state';
import { WeatherCard } from '../weather-card/WeatherCard';
import type { SearchResultProps } from './search-result-props';
import styles from './SearchResult.module.css';

export function SearchResult({ state }: SearchResultProps) {
  return (
    <section aria-label="Search result" className={styles.panel}>
      {renderContent(state)}
    </section>
  );
}

function renderContent(state: SearchState): ReactElement {
  switch (state.status) {
    case 'idle':
      return <p className={styles.hint}>Search for a city to see the current weather.</p>;
    case 'loading':
      return <output className={styles.loading}>Loading weather…</output>;
    case 'error':
      return (
        <p role="alert" className={styles.error}>
          {state.error}
        </p>
      );
    case 'success':
      return <WeatherCard result={state.result} />;
  }
}
