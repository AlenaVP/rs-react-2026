import type { Status } from '../types/status';
import type { Unit } from '../types/unit';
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
  weather?: Weather;
  error?: string;
}
