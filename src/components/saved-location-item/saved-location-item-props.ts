import type { Dispatch } from 'react';
import type { SavedLocationsAction } from '../../state/saved-locations-reducer';
import type { SavedLocation } from '../../types/location';

export interface SavedLocationItemProps {
  location: SavedLocation;
  dispatch: Dispatch<SavedLocationsAction>;
}
