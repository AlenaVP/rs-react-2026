import styles from './LinkCard.module.css';
import type { LinkCardProps } from './link-card-props';

function toDisplayUrl(href: string): string {
  return href.replace(/^https?:\/\//u, '').replace(/\/$/u, '');
}

export function LinkCard({ label, title, href }: LinkCardProps) {
  return (
    <article className={styles.card}>
      <p className={styles.label}>
        {label} <span aria-hidden="true">↗</span>
      </p>
      <h2 className={styles.title}>
        <a className={styles.link} href={href} target="_blank" rel="noreferrer">
          {title} <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </h2>
      <p className={styles.url}>{toDisplayUrl(href)}</p>
    </article>
  );
}
