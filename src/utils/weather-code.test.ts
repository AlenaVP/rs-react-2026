import { getWeatherLabel } from './weather-code';

describe('getWeatherLabel', () => {
  it('returns a label for an exact code', () => {
    expect(getWeatherLabel(0)).toBe('Clear sky');
    expect(getWeatherLabel(3)).toBe('Overcast');
  });

  it('returns a label for a code inside a range', () => {
    expect(getWeatherLabel(63)).toBe('Rain');
    expect(getWeatherLabel(96)).toBe('Thunderstorm');
  });

  it('returns Unknown for an unlisted code', () => {
    expect(getWeatherLabel(42)).toBe('Unknown');
  });
});
