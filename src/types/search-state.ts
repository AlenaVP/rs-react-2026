import type { CityData } from './location';
import type { Unit } from './unit';
import type { Weather } from './weather';

export interface WeatherResult extends CityData {
  unit: Unit;
  weather: Weather;
  country?: string;
  // admin1 from geocoding
  region?: string;
}

export type SearchState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; result: WeatherResult }
  | { status: 'error'; error: string };
