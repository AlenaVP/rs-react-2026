import { isNotFoundError } from './api-error';
import { getJson } from './get-json';
import type { Character, PagedResponse } from './rick-and-morty-contract';

export const CHARACTER_API_URL = 'https://rickandmortyapi.com/api/character';

export const EMPTY_PAGE: PagedResponse<Character> = {
  info: { count: 0, pages: 0, next: null, prev: null },
  results: [],
};

export type CharactersQuery = {
  page: number;
  search?: string;
};

export function buildCharactersUrl({ page, search = '' }: CharactersQuery): string {
  const url = new URL(CHARACTER_API_URL);
  url.searchParams.set('page', String(page));
  const name = search.trim();
  if (name) {
    url.searchParams.set('name', name);
  }
  return url.toString();
}

// The API answers 404 when nothing matches or the page is out of range: that is an empty result.
export async function getCharacters(
  query: CharactersQuery,
  signal?: AbortSignal,
): Promise<PagedResponse<Character>> {
  try {
    return await getJson<PagedResponse<Character>>(buildCharactersUrl(query), signal);
  } catch (error) {
    if (isNotFoundError(error)) {
      return EMPTY_PAGE;
    }
    throw error;
  }
}

// A 404 here means "no such character": it stays an ApiError so the UI can show "not found".
export function getCharacter(id: number, signal?: AbortSignal): Promise<Character> {
  return getJson<Character>(`${CHARACTER_API_URL}/${id}`, signal);
}
