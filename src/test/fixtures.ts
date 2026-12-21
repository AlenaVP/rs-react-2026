import type { Character, PagedResponse } from '../api/rick-and-morty-contract';

export const rickSanchez: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)', url: 'https://rickandmortyapi.com/api/location/1' },
  location: { name: 'Citadel of Ricks', url: 'https://rickandmortyapi.com/api/location/3' },
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  episode: [
    'https://rickandmortyapi.com/api/episode/1',
    'https://rickandmortyapi.com/api/episode/2',
  ],
  url: 'https://rickandmortyapi.com/api/character/1',
  created: '2017-11-04T18:48:46.250Z',
};

export const mortySmith: Character = {
  ...rickSanchez,
  id: 2,
  name: 'Morty Smith',
  origin: { name: 'unknown', url: '' },
  image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
  url: 'https://rickandmortyapi.com/api/character/2',
  created: '2017-11-04T18:50:21.651Z',
};

export function makeCharacter(overrides: Partial<Character>): Character {
  return { ...rickSanchez, ...overrides };
}

export const charactersPage1: PagedResponse<Character> = {
  info: {
    count: 826,
    pages: 42,
    next: 'https://rickandmortyapi.com/api/character?page=2',
    prev: null,
  },
  results: [rickSanchez, mortySmith],
};

export const NOTHING_HERE_BODY = { error: 'There is nothing here' };

export const CHARACTER_NOT_FOUND_BODY = { error: 'Character not found' };

export const summerSmith = makeCharacter({
  id: 21,
  name: 'Summer Smith',
  gender: 'Female',
  url: 'https://rickandmortyapi.com/api/character/21',
});

export const charactersPage2: PagedResponse<Character> = {
  info: {
    count: 826,
    pages: 42,
    next: 'https://rickandmortyapi.com/api/character?page=3',
    prev: 'https://rickandmortyapi.com/api/character?page=1',
  },
  results: [summerSmith],
};
