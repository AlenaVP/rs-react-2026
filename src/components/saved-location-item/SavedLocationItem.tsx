import type { ReactElement } from 'react';
import { useLocationRefresh } from '../../hooks/use-location-refresh';
import type { SavedLocation } from '../../types/location';
import { formatTemperature, formatTime, unitSign } from '../../utils/format-weather';
import { getWeatherLabel } from '../../utils/weather-code';
import { RefreshIcon, TrashIcon } from '../icons/Icons';
import type { SavedLocationItemProps } from './saved-location-item-props';
import styles from './SavedLocationItem.module.css';

export function SavedLocationItem({ location, dispatch }: SavedLocationItemProps) {
  const { id, name, country, unit, status, weather } = location;
  const label = country ? `${name}, ${country}` : name;
  const showTemp = status !== 'error' && weather;
  useLocationRefresh(location, dispatch);

  return (
    <li className={styles.item}>
      <div className={styles.info}>
        <p className={styles.name}>
          {name}
          {country && <span className={styles.country}>{country}</span>}
          <span className={styles.badge}>{unitSign(unit)}</span>
        </p>
        {renderStatus(location)}
      </div>
      <p className={styles.temp}>{showTemp ? formatTemperature(weather.tempDeg, unit) : '—'}</p>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.iconButton}
          aria-label={`Refresh ${label}`}
          disabled={status === 'loading'}
          onClick={() => dispatch({ type: 'refreshRequested', id })}
        >
          <RefreshIcon />
        </button>
        <button
          type="button"
          className={styles.iconButton}
          aria-label={`Remove ${label}`}
          onClick={() => dispatch({ type: 'removed', id })}
        >
          <TrashIcon />
        </button>
      </div>
    </li>
  );
}

function renderStatus({ status, weather, error }: SavedLocation): ReactElement | null {
  if (status === 'loading') {
    return <output className={styles.loading}>Refreshing…</output>;
  }
  if (status === 'error') {
    return (
      <p role="alert" className={styles.error}>
        {error}
      </p>
    );
  }
  if (!weather) {
    return null;
  }
  return (
    <p className={styles.meta}>
      {getWeatherLabel(weather.code)} · updated {formatTime(weather.fetchedAtMs)}
    </p>
  );
}
