import { WeatherApiError, isAbortError, toUserMessage } from './weather-api-error';

describe('toUserMessage', () => {
  it('returns the message of a WeatherApiError', () => {
    expect(toUserMessage(new WeatherApiError('City not found'))).toBe('City not found');
  });

  it('hides any other error behind a generic message', () => {
    expect(toUserMessage(new TypeError('Failed to fetch'))).toBe(
      "Couldn't load the weather. Check your connection.",
    );
  });
});

describe('isAbortError', () => {
  it('recognises a cancelled request', () => {
    expect(isAbortError(new DOMException('Aborted', 'AbortError'))).toBe(true);
  });

  it('ignores other errors', () => {
    expect(isAbortError(new WeatherApiError('City not found'))).toBe(false);
    expect(isAbortError('AbortError')).toBe(false);
  });
});
