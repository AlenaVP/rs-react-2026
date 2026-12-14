import type { Unit } from '../../types/unit';
import { formatTemperature, formatTime, unitSign } from '../../utils/format-weather';
import { getWeatherLabel } from '../../utils/weather-code';
import type { WeatherCardProps } from './weather-card-props';
import styles from './WeatherCard.module.css';

export function WeatherCard({ result, savedUnit, onSave }: WeatherCardProps) {
  const { name, region, country, unit, weather } = result;
  const place = [region, country].filter(Boolean).join(', ');

  return (
    <article className={styles.card}>
      <div className={styles.summary}>
        <div>
          <h2 className={styles.city}>{name}</h2>
          {place && <p className={styles.place}>{place}</p>}
        </div>
        <div className={styles.reading}>
          <p className={styles.temp}>{formatTemperature(weather.tempDeg, unit)}</p>
          <p className={styles.meta}>
            {getWeatherLabel(weather.code)} · updated {formatTime(weather.fetchedAtMs)}
          </p>
        </div>
      </div>
      <div className={styles.footer}>
        <button
          type="button"
          className={styles.save}
          disabled={savedUnit === unit}
          onClick={onSave}
        >
          {getSaveLabel(savedUnit, unit)}
        </button>
      </div>
    </article>
  );
}

function getSaveLabel(savedUnit: Unit | undefined, unit: Unit): string {
  if (savedUnit === undefined) {
    return 'Save location';
  }
  return savedUnit === unit ? 'Saved' : `Update to ${unitSign(unit)}`;
}
