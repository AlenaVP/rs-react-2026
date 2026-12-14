const EXACT_LABELS: Record<number, string> = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Fog',
};

const RANGE_LABELS = [
  { from: 51, to: 57, label: 'Drizzle' },
  { from: 61, to: 67, label: 'Rain' },
  { from: 71, to: 77, label: 'Snow' },
  { from: 80, to: 82, label: 'Rain showers' },
  { from: 85, to: 86, label: 'Snow showers' },
  { from: 95, to: 99, label: 'Thunderstorm' },
];

/** Turns a WMO weather code from Open-Meteo into a short label. */
export function getWeatherLabel(code: number): string {
  return (
    EXACT_LABELS[code] ??
    RANGE_LABELS.find(({ from, to }) => code >= from && code <= to)?.label ??
    'Unknown'
  );
}
