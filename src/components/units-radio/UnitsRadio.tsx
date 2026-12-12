import type { UnitsRadioProps } from './units-radio-props';

export function UnitsRadio({ unit, onChange }: UnitsRadioProps) {
  return (
    <fieldset>
      <legend>Units</legend>
      <label>
        <input
          type="radio"
          name="unit"
          value="metric"
          checked={unit === 'metric'}
          onChange={() => onChange('metric')}
        />
        Metric °C
      </label>
      <label>
        <input
          type="radio"
          name="unit"
          value="imperial"
          checked={unit === 'imperial'}
          onChange={() => onChange('imperial')}
        />
        Imperial °F
      </label>
    </fieldset>
  );
}
