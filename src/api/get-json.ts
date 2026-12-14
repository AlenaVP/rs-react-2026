import { WeatherApiError } from './weather-api-error';

export async function getJson<T>(
  url: string,
  signal: AbortSignal,
  errorMessage: string,
): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new WeatherApiError(errorMessage);
  }
  return (await response.json()) as T;
}
