import type { ReactElement } from 'react';
import { WeatherCard } from '../weather-card/WeatherCard';
import type { SearchResultProps } from './search-result-props';
import styles from './SearchResult.module.css';

export function SearchResult(props: SearchResultProps) {
  return (
    <section aria-label="Search result" className={styles.panel}>
      {renderContent(props)}
    </section>
  );
}

function renderContent({ state, savedUnit, onSave }: SearchResultProps): ReactElement {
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
      return (
        <WeatherCard
          result={state.result}
          savedUnit={savedUnit}
          onSave={() => onSave(state.result)}
        />
      );
  }
}
