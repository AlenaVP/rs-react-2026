import type { UnitsRadioProps } from './units-radio-props';
import styles from './UnitsRadio.module.css';

export function UnitsRadio({ unit, onChange }: UnitsRadioProps) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>Units</legend>
      <div className={styles.segments}>
        <label className={styles.option}>
          <input
            className={styles.radio}
            type="radio"
            name="unit"
            value="metric"
            checked={unit === 'metric'}
            onChange={() => onChange('metric')}
          />
          Metric °C
        </label>
        <label className={styles.option}>
          <input
            className={styles.radio}
            type="radio"
            name="unit"
            value="imperial"
            checked={unit === 'imperial'}
            onChange={() => onChange('imperial')}
          />
          Imperial °F
        </label>
      </div>
    </fieldset>
  );
}
