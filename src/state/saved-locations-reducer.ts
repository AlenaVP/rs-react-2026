import type { SavedLocation } from '../types/location';
import type { WeatherResult } from '../types/search-state';
import type { Weather } from '../types/weather';

export type SavedLocationsAction =
  | { type: 'added'; result: WeatherResult }
  | { type: 'removed'; id: number }
  | { type: 'refreshRequested'; id: number }
  | { type: 'refreshSucceeded'; id: number; weather: Weather }
  | { type: 'refreshFailed'; id: number; error: string };

function updateById(
  locations: SavedLocation[],
  id: number,
  changes: Partial<SavedLocation>,
): SavedLocation[] {
  return locations.map((location) => (location.id === id ? { ...location, ...changes } : location));
}

export function savedLocationsReducer(
  locations: SavedLocation[],
  action: SavedLocationsAction,
): SavedLocation[] {
  switch (action.type) {
    case 'added': {
      const { id, name, latitude, longitude, unit, country, weather } = action.result;
      const saved: SavedLocation = {
        id,
        name,
        latitude,
        longitude,
        unit,
        country,
        weather,
        status: 'success',
      };
      // Saving a city that is already in the list overwrites it in place (e.g. with new units).
      return locations.some((location) => location.id === id)
        ? locations.map((location) => (location.id === id ? saved : location))
        : [...locations, saved];
    }
    case 'removed':
      return locations.filter((location) => location.id !== action.id);
    case 'refreshRequested':
      return updateById(locations, action.id, { status: 'loading', error: undefined });
    case 'refreshSucceeded':
      return updateById(locations, action.id, { status: 'success', weather: action.weather });
    case 'refreshFailed':
      return updateById(locations, action.id, { status: 'error', error: action.error });
  }
}
