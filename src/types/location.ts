import type { Status } from './status';
import type { Unit } from './unit';
import type { Weather } from './weather';

export interface CityData {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
}

export interface SavedLocation extends CityData {
  unit: Unit;
  status: Status;
  country?: string;
  weather?: Weather;
  error?: string;
}
