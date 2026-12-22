import { Link } from 'react-router';
import styles from './CharacterCard.module.css';
import type { CharacterCardProps } from './character-card-props';

export function CharacterCard({ character, to, selected }: CharacterCardProps) {
  return (
    <Link
      className={selected ? `${styles.card} ${styles.selected}` : styles.card}
      to={to}
      aria-current={selected ? 'true' : undefined}
    >
      <img
        className={styles.image}
        src={character.image}
        alt=""
        width={56}
        height={56}
        loading="lazy"
      />
      <span className={styles.body}>
        <span className={styles.name}>{character.name}</span>
        <span className={styles.meta}>
          <span className={styles.dot} data-status={character.status} aria-hidden="true" />
          {character.status} · {character.species}
        </span>
      </span>
    </Link>
  );
}
