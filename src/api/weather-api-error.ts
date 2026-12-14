export class WeatherApiError extends Error {
  name = 'WeatherApiError';
}

export function toUserMessage(error: unknown): string {
  return error instanceof WeatherApiError
    ? error.message
    : "Couldn't load the weather. Check your connection.";
}

/**
 * True when a request was cancelled through its AbortController.
 * Checks the name only: an abort is a DOMException, and `instanceof Error`
 * is not reliable for it in every environment (e.g. jsdom in tests).
 */
export function isAbortError(error: unknown): boolean {
  return (
    typeof error === 'object' && error !== null && 'name' in error && error.name === 'AbortError'
  );
}
