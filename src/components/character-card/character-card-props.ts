import type { Character } from '../../api/rick-and-morty-contract';

export type CharacterCardProps = {
  character: Character;
  to: string;
  selected: boolean;
};
