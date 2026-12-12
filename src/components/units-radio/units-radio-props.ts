import type { Unit } from '../../types/unit';

export interface UnitsRadioProps {
  unit: Unit;
  onChange: (unit: Unit) => void;
}
