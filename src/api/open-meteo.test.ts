import type { Query } from '../types/query';
import { fetchWeatherForCity } from './open-meteo';

const geocoding = {
  results: [
    {
      id: 625144,
      name: 'Minsk',
      latitude: 53.9,
      longitude: 27.57,
      country: 'Belarus',
      admin1: 'Minsk City',
    },
  ],
};
const forecast = { current: { temperature_2m: 30.2, weather_code: 3 } };
const query: Query = { searchTerm: 'Minsk', unit: 'imperial' };
const { signal } = new AbortController();

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify(body));
}

describe('fetchWeatherForCity', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns the city with its current weather in the chosen units', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(jsonResponse(geocoding))
      .mockResolvedValueOnce(jsonResponse(forecast));

    const result = await fetchWeatherForCity(query, signal);

    expect(result).toEqual({
      id: 625144,
      name: 'Minsk',
      latitude: 53.9,
      longitude: 27.57,
      country: 'Belarus',
      region: 'Minsk City',
      unit: 'imperial',
      weather: { tempDeg: 30.2, code: 3, fetchedAtMs: expect.any(Number) },
    });
    expect(fetchMock).toHaveBeenLastCalledWith(
      expect.stringContaining('temperature_unit=fahrenheit'),
      { signal },
    );
  });

  it('throws "City not found" when geocoding has no results', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(jsonResponse({}));

    await expect(fetchWeatherForCity(query, signal)).rejects.toThrow('City not found');
  });

  it('throws a readable error when the API answers with an HTTP error', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response('', { status: 500 }));

    await expect(fetchWeatherForCity(query, signal)).rejects.toThrow("Couldn't load the city data");
  });
});
