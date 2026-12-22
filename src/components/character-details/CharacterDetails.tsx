import styles from './CharacterDetails.module.css';
import type { CharacterDetailsProps } from './character-details-props';

export function CharacterDetails({ character }: CharacterDetailsProps) {
  const facts = [
    ['Species', character.species],
    ['Type', character.type || '—'],
    ['Gender', character.gender],
    ['Origin', character.origin.name],
    ['Location', character.location.name],
    ['Episodes', String(character.episode.length)],
  ] as const;

  return (
    <div className={styles.details}>
      <img
        className={styles.image}
        src={character.image}
        alt={character.name}
        width={300}
        height={300}
      />
      <div className={styles.heading}>
        <h2 className={styles.name}>{character.name}</h2>
        <span className={styles.status}>
          <span className={styles.dot} data-status={character.status} aria-hidden="true" />
          {character.status}
        </span>
      </div>
      <dl className={styles.facts}>
        {facts.map(([label, value]) => (
          <div key={label} className={styles.fact}>
            <dt className={styles.label}>{label}</dt>
            <dd className={styles.value}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
