import type { Unit } from '../types/unit';

export interface Query {
  searchTerm: string;
  unit: Unit;
}
