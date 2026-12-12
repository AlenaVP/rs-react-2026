import { useState } from 'react';
import { SearchBar } from './components/search-bar/SearchBar';
import type { Query } from './interfaces/query';
import { SearchResult } from './components/search-result/SearchResult';
import styles from './App.module.css';

/**
 * Placeholder starting point.
 *
 * This is a starter, not a finished app.
 */
export function App() {
  const [, setQuery] = useState<Query | null>(null);
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Weather Dashboard</h1>
      <SearchBar onSearch={setQuery} />
      <SearchResult />
    </main>
  );
}
