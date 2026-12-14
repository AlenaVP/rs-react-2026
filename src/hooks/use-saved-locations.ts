import { useReducer } from 'react';
import { savedLocationsReducer } from '../state/saved-locations-reducer';
import { SAVED_LOCATIONS_KEY, loadSavedLocations } from '../state/saved-locations-storage';
import { useLocalStorage } from './use-local-storage';

/**
 * The saved-locations list: reducer state that starts from localStorage
 * and is written back to it after every change.
 */
export function useSavedLocations() {
  const [locations, dispatch] = useReducer(
    savedLocationsReducer,
    SAVED_LOCATIONS_KEY,
    loadSavedLocations,
  );
  useLocalStorage(SAVED_LOCATIONS_KEY, locations);

  return [locations, dispatch] as const;
}
