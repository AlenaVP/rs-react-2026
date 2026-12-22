import styles from './Pagination.module.css';
import type { PaginationProps } from './pagination-props';

export function Pagination({ page, pages, onPageChange }: PaginationProps) {
  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <button
        type="button"
        className={styles.button}
        disabled={page <= 1}
        onClick={() => {
          onPageChange(page - 1);
        }}
      >
        <span aria-hidden="true">←</span> Prev
      </button>
      <span className={styles.label}>
        Page {page} / {pages}
      </span>
      <button
        type="button"
        className={styles.button}
        disabled={page >= pages}
        onClick={() => {
          onPageChange(page + 1);
        }}
      >
        Next <span aria-hidden="true">→</span>
      </button>
    </nav>
  );
}
