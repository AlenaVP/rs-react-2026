import {
  CHARACTER_NOT_FOUND_BODY,
  charactersPage1,
  NOTHING_HERE_BODY,
  rickSanchez,
} from '../test/fixtures';
import { jsonResponse, mockFetch } from '../test/mock-fetch';
import { ApiError } from './api-error';
import { buildCharactersUrl, EMPTY_PAGE, getCharacter, getCharacters } from './rick-and-morty';

describe('buildCharactersUrl', () => {
  it('puts the page into the query', () => {
    expect(buildCharactersUrl({ page: 2 })).toBe(
      'https://rickandmortyapi.com/api/character?page=2',
    );
  });

  it('adds the search as the name parameter', () => {
    expect(buildCharactersUrl({ page: 1, search: 'rick' })).toBe(
      'https://rickandmortyapi.com/api/character?page=1&name=rick',
    );
  });

  it('encodes special characters in the search', () => {
    expect(buildCharactersUrl({ page: 1, search: 'rick & morty' })).toContain(
      'name=rick+%26+morty',
    );
  });

  it('leaves out an empty or blank search', () => {
    expect(buildCharactersUrl({ page: 1, search: '   ' })).not.toContain('name=');
  });
});

describe('getCharacters', () => {
  it('requests the page and returns the whole response with page info', async () => {
    const fetchSpy = mockFetch(jsonResponse(charactersPage1));

    const data = await getCharacters({ page: 1 });

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=1',
      expect.anything(),
    );
    expect(data.info.pages).toBe(42);
    expect(data.results).toHaveLength(2);
  });

  it('returns an empty page when the API answers 404', async () => {
    mockFetch(jsonResponse(NOTHING_HERE_BODY, 404));
    await expect(getCharacters({ page: 1, search: 'zzz' })).resolves.toEqual(EMPTY_PAGE);
  });

  it('throws an ApiError for a server error', async () => {
    mockFetch(jsonResponse({ error: 'boom' }, 500));
    await expect(getCharacters({ page: 1 })).rejects.toMatchObject({ status: 500 });
  });
});

describe('getCharacter', () => {
  it('requests the character by id', async () => {
    const fetchSpy = mockFetch(jsonResponse(rickSanchez));

    await expect(getCharacter(1)).resolves.toEqual(rickSanchez);
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character/1',
      expect.anything(),
    );
  });

  it('throws a 404 ApiError for an unknown id', async () => {
    mockFetch(jsonResponse(CHARACTER_NOT_FOUND_BODY, 404));
    const request = getCharacter(99999);

    await expect(request).rejects.toBeInstanceOf(ApiError);
    await expect(request).rejects.toMatchObject({ status: 404 });
  });
});
