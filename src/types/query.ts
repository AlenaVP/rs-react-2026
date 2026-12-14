import type { Unit } from './unit';

export interface Query {
  searchTerm: string;
  unit: Unit;
}
