import { formatTemperature, formatTime } from './format-weather';

describe('formatTemperature', () => {
  it('rounds the value and adds the unit sign', () => {
    expect(formatTemperature(-1.6, 'metric')).toBe('-2°C');
    expect(formatTemperature(30.2, 'imperial')).toBe('30°F');
  });
});

describe('formatTime', () => {
  it('formats a timestamp as HH:MM', () => {
    const timestamp = new Date(2026, 11, 14, 9, 5).getTime();
    expect(formatTime(timestamp)).toBe('09:05');
  });
});
