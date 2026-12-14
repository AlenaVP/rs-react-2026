import type { SavedLocation } from '../types/location';
import type { WeatherResult } from '../types/search-state';
import { savedLocationsReducer } from './saved-locations-reducer';

const weather = { tempDeg: 3, code: 3, fetchedAtMs: 1 };
const result: WeatherResult = {
  id: 3094802,
  name: 'Kraków',
  latitude: 50.06,
  longitude: 19.94,
  country: 'Poland',
  region: 'Lesser Poland',
  unit: 'metric',
  weather,
};
const saved: SavedLocation = {
  id: 3094802,
  name: 'Kraków',
  latitude: 50.06,
  longitude: 19.94,
  unit: 'metric',
  country: 'Poland',
  weather,
  status: 'success',
};

describe('savedLocationsReducer: list changes', () => {
  it('adds a search result as a saved location', () => {
    expect(savedLocationsReducer([], { type: 'added', result })).toEqual([saved]);
  });

  it('overwrites a saved city in place when it is saved again', () => {
    const other = { ...saved, id: 625144, name: 'Minsk' };
    const fresh = { tempDeg: 37, code: 0, fetchedAtMs: 2 };
    const next = savedLocationsReducer([{ ...saved, status: 'error', error: 'Oops' }, other], {
      type: 'added',
      result: { ...result, unit: 'imperial', weather: fresh },
    });
    expect(next).toEqual([{ ...saved, unit: 'imperial', weather: fresh }, other]);
  });

  it('removes a location by id', () => {
    expect(savedLocationsReducer([saved], { type: 'removed', id: saved.id })).toEqual([]);
  });
});

describe('savedLocationsReducer: refresh lifecycle', () => {
  it('marks a location as loading when a refresh starts', () => {
    const [location] = savedLocationsReducer([{ ...saved, status: 'error', error: 'Oops' }], {
      type: 'refreshRequested',
      id: saved.id,
    });
    expect(location).toMatchObject({ status: 'loading', error: undefined });
  });

  it('stores fresh weather when a refresh succeeds', () => {
    const fresh = { tempDeg: -1, code: 71, fetchedAtMs: 2 };
    const [location] = savedLocationsReducer([{ ...saved, status: 'loading' }], {
      type: 'refreshSucceeded',
      id: saved.id,
      weather: fresh,
    });
    expect(location).toMatchObject({ status: 'success', weather: fresh });
  });

  it('stores the error when a refresh fails', () => {
    const [location] = savedLocationsReducer([{ ...saved, status: 'loading' }], {
      type: 'refreshFailed',
      id: saved.id,
      error: "Couldn't load the weather",
    });
    expect(location).toMatchObject({ status: 'error', error: "Couldn't load the weather" });
  });

  it('leaves other locations unchanged', () => {
    const other = { ...saved, id: 625144, name: 'Minsk' };
    const next = savedLocationsReducer([saved, other], { type: 'refreshRequested', id: saved.id });
    expect(next[1]).toBe(other);
  });
});
