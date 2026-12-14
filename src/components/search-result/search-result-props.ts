import type { SearchState, WeatherResult } from '../../types/search-state';
import type { Unit } from '../../types/unit';

export interface SearchResultProps {
  state: SearchState;
  /** Units of the saved entry for the found city; undefined when it is not saved. */
  savedUnit?: Unit;
  onSave: (result: WeatherResult) => void;
}
