import { readLocalStorage } from '../hooks/use-local-storage';
import type { SavedLocation } from '../types/location';
import type { Weather } from '../types/weather';

export const SAVED_LOCATIONS_KEY = 'weather-dashboard:saved-locations';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isWeather(value: unknown): value is Weather {
  return (
    isRecord(value) &&
    typeof value.tempDeg === 'number' &&
    typeof value.code === 'number' &&
    typeof value.fetchedAtMs === 'number'
  );
}

function isSavedLocation(value: unknown): value is SavedLocation {
  return (
    isRecord(value) &&
    typeof value.id === 'number' &&
    typeof value.name === 'string' &&
    typeof value.latitude === 'number' &&
    typeof value.longitude === 'number' &&
    (value.unit === 'metric' || value.unit === 'imperial')
  );
}

/**
 * Turns whatever was saved into a valid list: skips broken items and ignores
 * the saved status and error, because they belonged to requests of the
 * previous page. The status is derived from the data instead: an item with weather
 * starts as 'success', an item without weather starts as 'loading', so it fetches
 * right away.
 */
export function restoreSavedLocations(saved: unknown): SavedLocation[] {
  if (!Array.isArray(saved)) {
    return [];
  }
  return saved
    .filter((item) => isSavedLocation(item))
    .map((item): SavedLocation => {
      const weather = isWeather(item.weather) ? item.weather : undefined;
      return {
        id: item.id,
        name: item.name,
        latitude: item.latitude,
        longitude: item.longitude,
        country: typeof item.country === 'string' ? item.country : undefined,
        unit: item.unit,
        weather,
        status: weather ? 'success' : 'loading',
      };
    });
}

/** Initial state for useReducer: the saved list from localStorage, restored. */
export function loadSavedLocations(key: string): SavedLocation[] {
  return restoreSavedLocations(readLocalStorage(key));
}
