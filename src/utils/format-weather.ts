import type { Unit } from '../types/unit';

export function formatTemperature(tempDeg: number, unit: Unit): string {
  return `${Math.round(tempDeg)}°${unit === 'imperial' ? 'F' : 'C'}`;
}

export function formatTime(timestampMs: number): string {
  return new Date(timestampMs).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
