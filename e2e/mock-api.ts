import type { Page } from '@playwright/test';
import type { Character } from '../src/api/rick-and-morty-contract';

const API_URL = 'https://rickandmortyapi.com/api/character';
const PAGE_SIZE = 20;
const IMAGE =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300"%3E%3Crect width="300" height="300" fill="%23eef3ef"/%3E%3C/svg%3E';

function nameFor(id: number): string {
  if (id === 1) {
    return 'Rick Sanchez';
  }
  if (id === 2) {
    return 'Morty Smith';
  }
  return id % 10 === 0 ? `Rick Variant ${id}` : `Citizen ${id}`;
}

// 45 characters → 3 pages (20, 20, 5); "rick" matches 1, 10, 20, 30, 40.
export const CHARACTERS: Character[] = Array.from({ length: 45 }, (_, index) => {
  const id = index + 1;
  return {
    id,
    name: nameFor(id),
    status: id % 3 === 0 ? 'Dead' : 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: { name: 'Earth (C-137)', url: '' },
    location: { name: 'Citadel of Ricks', url: '' },
    image: IMAGE,
    episode: [`https://rickandmortyapi.com/api/episode/${id}`],
    url: `${API_URL}/${id}`,
    created: '2017-11-04T18:48:46.250Z',
  };
});

function pageUrl(page: number, name: string): string {
  const url = new URL(API_URL);
  url.searchParams.set('page', String(page));
  if (name) {
    url.searchParams.set('name', name);
  }
  return url.toString();
}

// Answers like the real API: lists with info, 404 for nothing found or an unknown id.
export async function mockCharactersApi(page: Page): Promise<void> {
  await page.route(
    (url) => url.href.startsWith(API_URL),
    async (route) => {
      const url = new URL(route.request().url());
      const idMatch = /\/character\/(\d+)$/u.exec(url.pathname);

      if (idMatch) {
        const character = CHARACTERS.find(({ id }) => id === Number(idMatch[1]));
        await (character
          ? route.fulfill({ json: character })
          : route.fulfill({ status: 404, json: { error: 'Character not found' } }));
        return;
      }

      const name = url.searchParams.get('name') ?? '';
      const pageNumber = Number(url.searchParams.get('page') ?? '1');
      const matches = CHARACTERS.filter((character) =>
        character.name.toLowerCase().includes(name.toLowerCase()),
      );
      const pages = Math.ceil(matches.length / PAGE_SIZE);
      const results = matches.slice((pageNumber - 1) * PAGE_SIZE, pageNumber * PAGE_SIZE);

      if (results.length === 0) {
        await route.fulfill({ status: 404, json: { error: 'There is nothing here' } });
        return;
      }
      await route.fulfill({
        json: {
          info: {
            count: matches.length,
            pages,
            next: pageNumber < pages ? pageUrl(pageNumber + 1, name) : null,
            prev: pageNumber > 1 ? pageUrl(pageNumber - 1, name) : null,
          },
          results,
        },
      });
    },
  );
}
