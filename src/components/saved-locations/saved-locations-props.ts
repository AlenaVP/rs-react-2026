import type { Dispatch } from 'react';
import type { SavedLocationsAction } from '../../state/saved-locations-reducer';
import type { SavedLocation } from '../../types/location';

export interface SavedLocationsProps {
  locations: SavedLocation[];
  dispatch: Dispatch<SavedLocationsAction>;
}
