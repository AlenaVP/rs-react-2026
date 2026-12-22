import { useId, useState, type SubmitEvent } from 'react';
import styles from './SearchBar.module.css';
import type { SearchBarProps } from './search-bar-props';

export function SearchBar({ initialValue, onSearch }: SearchBarProps) {
  const inputId = useId();
  const [value, setValue] = useState(initialValue);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(value.trim());
  }

  return (
    <search>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor={inputId}>
          Search by name
        </label>
        <div className={styles.field}>
          <svg
            className={styles.icon}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id={inputId}
            className={styles.input}
            type="search"
            placeholder="Search by name"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
            }}
          />
        </div>
        <button type="submit" className={styles.button}>
          Search
        </button>
      </form>
    </search>
  );
}
