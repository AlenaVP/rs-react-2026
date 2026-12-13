export class WeatherApiError extends Error {
  name = 'WeatherApiError';
}

export function toUserMessage(error: unknown): string {
  return error instanceof WeatherApiError
    ? error.message
    : "Couldn't load the weather. Check your connection.";
}
