import type { Query } from '../types/query';
import type { WeatherResult } from '../types/search-state';
import type { Unit } from '../types/unit';
import type { Weather } from '../types/weather';
import { getJson } from './get-json';
import type { ForecastResponse, GeocodingResponse, GeoResult } from './open-meteo-contract';
import { WeatherApiError } from './weather-api-error';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export async function fetchWeatherForCity(
  query: Query,
  signal: AbortSignal,
): Promise<WeatherResult> {
  const { searchTerm, unit } = query;
  const geoResult: GeoResult = await geocodeCity(searchTerm, signal);
  const { id, name, latitude, longitude, country, admin1 } = geoResult;
  const weather: Weather = await fetchCurrentWeather(latitude, longitude, unit, signal);
  return {
    id,
    name,
    latitude,
    longitude,
    unit,
    weather,
    country,
    region: admin1,
  };
}

async function geocodeCity(name: string, signal: AbortSignal): Promise<GeoResult> {
  const params = new URLSearchParams({ name, count: '1' });
  const url = `${GEOCODING_URL}?${params}`;
  const data = await getJson<GeocodingResponse>(url, signal, "Couldn't load the city data");
  const result = data.results?.[0];

  if (!result) {
    throw new WeatherApiError('City not found');
  }

  return result;
}

export async function fetchCurrentWeather(
  latitude: number,
  longitude: number,
  unit: Unit,
  signal: AbortSignal,
): Promise<Weather> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code',
    temperature_unit: unit === 'imperial' ? 'fahrenheit' : 'celsius',
  });
  const url = `${FORECAST_URL}?${params}`;
  const data = await getJson<ForecastResponse>(url, signal, "Couldn't load the weather");

  return {
    tempDeg: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAtMs: Date.now(),
  };
}
