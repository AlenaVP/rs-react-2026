import type { SavedLocation } from '../types/location';
import { loadSavedLocations, restoreSavedLocations } from './saved-locations-storage';

const weather = { tempDeg: 3, code: 3, fetchedAtMs: 1 };
const saved: SavedLocation = {
  id: 3094802,
  name: 'Kraków',
  latitude: 50.06,
  longitude: 19.94,
  country: 'Poland',
  unit: 'metric',
  weather,
  status: 'success',
};

describe('restoreSavedLocations', () => {
  it('returns an empty list when nothing valid was saved', () => {
    expect(restoreSavedLocations(null)).toEqual([]);
    expect(restoreSavedLocations({ id: 1 })).toEqual([]);
  });

  it('keeps valid items and skips broken ones', () => {
    expect(restoreSavedLocations([saved, { name: 'No id' }, null])).toEqual([saved]);
  });

  it('turns a saved loading or error item back into a resting one', () => {
    const restored = restoreSavedLocations([
      { ...saved, status: 'loading' },
      { ...saved, id: 1, weather: undefined, status: 'error', error: 'Oops' },
    ]);
    expect(restored).toEqual([
      { ...saved, status: 'success' },
      { ...saved, id: 1, weather: undefined, status: 'idle' },
    ]);
    expect(restored[1]).not.toHaveProperty('error');
  });

  it('drops weather with a wrong shape', () => {
    const [item] = restoreSavedLocations([{ ...saved, weather: { tempDeg: 'hot' } }]);
    expect(item).toMatchObject({ weather: undefined, status: 'idle' });
  });
});

describe('loadSavedLocations', () => {
  it('reads and restores the list from localStorage', () => {
    localStorage.setItem('key', JSON.stringify([{ ...saved, status: 'loading' }]));
    expect(loadSavedLocations('key')).toEqual([saved]);
  });
});
