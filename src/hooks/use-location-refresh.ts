import { useEffect, type Dispatch } from 'react';
import { fetchCurrentWeather } from '../api/open-meteo';
import { isAbortError, toUserMessage } from '../api/weather-api-error';
import type { SavedLocationsAction } from '../state/saved-locations-reducer';
import type { SavedLocation } from '../types/location';

/**
 * Fetches fresh weather for one saved location while its status is 'loading'
 * and reports the outcome through dispatch. Aborts the request on cleanup.
 */
export function useLocationRefresh(
  location: SavedLocation,
  dispatch: Dispatch<SavedLocationsAction>,
): void {
  const { id, latitude, longitude, unit, status } = location;

  useEffect(() => {
    if (status !== 'loading') {
      return;
    }
    const controller = new AbortController();

    async function refresh() {
      try {
        const weather = await fetchCurrentWeather(latitude, longitude, unit, controller.signal);
        dispatch({ type: 'refreshSucceeded', id, weather });
      } catch (error) {
        if (isAbortError(error)) {
          return;
        }
        dispatch({ type: 'refreshFailed', id, error: toUserMessage(error) });
      }
    }

    refresh();
    return () => {
      controller.abort();
    };
  }, [status, id, latitude, longitude, unit, dispatch]);
}
