import type { WeatherResult } from '../../types/search-state';
import type { Unit } from '../../types/unit';

export interface WeatherCardProps {
  result: WeatherResult;
  /** Units of the saved entry for this city; undefined when the city is not saved yet. */
  savedUnit?: Unit;
  onSave: () => void;
}
