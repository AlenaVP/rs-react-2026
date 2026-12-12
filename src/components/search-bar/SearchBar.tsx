import { useState, type SubmitEvent } from 'react';
import type { Unit } from '../../types/unit';
import type { SearchBarProps } from './search-bar-props';
import { UnitsRadio } from '../units-radio/UnitsRadio';
import styles from './SearchBar.module.css';

export function SearchBar({ onSearch }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [unit, setUnit] = useState<Unit>('metric');

  function handleSubmit(e: SubmitEvent<HTMLFormElement>): void {
    e.preventDefault();
    const term = searchTerm.trim();
    if (term) {
      onSearch({ searchTerm: term, unit });
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        <span className={styles.label}>City</span>
        <input
          className={styles.input}
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </label>
      <UnitsRadio unit={unit} onChange={setUnit} />
      <button className={styles.button} type="submit">
        Search
      </button>
    </form>
  );
}
