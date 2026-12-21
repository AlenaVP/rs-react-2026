import type { Character } from '../../api/rick-and-morty-contract';

export type CharacterListProps = {
  characters: Character[];
  selectedId: number | null;
  getLink: (id: number) => string;
};
