import { useId } from 'react';
import { SavedLocationItem } from '../saved-location-item/SavedLocationItem';
import type { SavedLocationsProps } from './saved-locations-props';
import styles from './SavedLocations.module.css';

export function SavedLocations({ locations, dispatch }: SavedLocationsProps) {
  const titleId = useId();
  const count = locations.length;

  return (
    <section aria-labelledby={titleId}>
      <div className={styles.header}>
        <h2 id={titleId} className={styles.title}>
          Saved locations
        </h2>
        <span className={styles.count}>
          {count} {count === 1 ? 'place' : 'places'}
        </span>
      </div>
      {count === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyTitle}>No saved locations yet</p>
          <p className={styles.emptyText}>Search for a city and press Save location.</p>
        </div>
      ) : (
        <ul className={styles.list}>
          {locations.map((location) => (
            <SavedLocationItem key={location.id} location={location} dispatch={dispatch} />
          ))}
        </ul>
      )}
    </section>
  );
}
