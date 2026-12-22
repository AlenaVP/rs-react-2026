import { act, renderHook, waitFor } from '@testing-library/react';
import { ApiError, toUserMessage } from '../api/api-error';
import { getCharacters } from '../api/rick-and-morty';
import type { Character, PagedResponse } from '../api/rick-and-morty-contract';
import { deferred } from '../test/deferred';
import { charactersPage1, charactersPage2 } from '../test/fixtures';
import { useCharacters } from './use-characters';

// The hook is tested on its own: the API module is replaced, fetch is never reached.
vi.mock('../api/rick-and-morty', () => ({ getCharacters: vi.fn() }));
const getCharactersMock = vi.mocked(getCharacters);

beforeEach(() => {
  getCharactersMock.mockReset();
});

describe('useCharacters state', () => {
  it('reports loading, then the data from the API', async () => {
    getCharactersMock.mockResolvedValueOnce(charactersPage1);

    const { result } = renderHook(() => useCharacters(1, ''));

    expect(result.current).toEqual({ status: 'loading' });
    await waitFor(() => {
      expect(result.current).toEqual({ status: 'success', data: charactersPage1 });
    });
  });

  it('reports an error with the message for the user', async () => {
    const error = new ApiError(500, 'https://rickandmortyapi.com/api/character?page=1');
    getCharactersMock.mockRejectedValueOnce(error);

    const { result } = renderHook(() => useCharacters(1, ''));

    await waitFor(() => {
      expect(result.current).toEqual({ status: 'error', error: toUserMessage(error) });
    });
  });
});

describe('useCharacters requests', () => {
  it('asks the API for the page and the search with an abort signal', async () => {
    getCharactersMock.mockResolvedValueOnce(charactersPage1);

    const { result } = renderHook(() => useCharacters(2, 'rick'));

    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });
    expect(getCharactersMock).toHaveBeenCalledWith(
      { page: 2, search: 'rick' },
      expect.any(AbortSignal),
    );
  });

  it('aborts the old request and asks again when the search changes', () => {
    getCharactersMock.mockReturnValue(deferred<PagedResponse<Character>>().promise);

    const { result, rerender } = renderHook(({ search }) => useCharacters(1, search), {
      initialProps: { search: '' },
    });
    rerender({ search: 'rick' });

    expect(result.current).toEqual({ status: 'loading' });
    expect(getCharactersMock).toHaveBeenLastCalledWith(
      { page: 1, search: 'rick' },
      expect.any(AbortSignal),
    );
    expect(getCharactersMock.mock.calls[0]?.[1]?.aborted).toBe(true);
  });

  it('aborts the old request and reports loading as soon as the page changes', () => {
    getCharactersMock.mockReturnValue(deferred<PagedResponse<Character>>().promise);

    const { result, rerender } = renderHook(({ page }) => useCharacters(page, ''), {
      initialProps: { page: 1 },
    });
    rerender({ page: 2 });

    expect(result.current).toEqual({ status: 'loading' });
    expect(getCharactersMock.mock.calls[0]?.[1]?.aborted).toBe(true);
    expect(getCharactersMock.mock.calls[1]?.[1]?.aborted).toBe(false);
  });
});

describe('useCharacters race', () => {
  it('keeps the new page when the answer for the old page arrives late', async () => {
    const page1 = deferred<PagedResponse<Character>>();
    const page2 = deferred<PagedResponse<Character>>();
    getCharactersMock.mockReturnValueOnce(page1.promise).mockReturnValueOnce(page2.promise);

    const { result, rerender } = renderHook(({ page }) => useCharacters(page, ''), {
      initialProps: { page: 1 },
    });
    rerender({ page: 2 });

    await act(async () => {
      page2.resolve(charactersPage2);
      await page2.promise;
    });
    expect(result.current).toEqual({ status: 'success', data: charactersPage2 });

    // the race: page 1 answers after page 2 is already shown
    await act(async () => {
      page1.resolve(charactersPage1);
      await page1.promise;
    });
    expect(result.current).toEqual({ status: 'success', data: charactersPage2 });
  });

  it('ignores a late error of the old page', async () => {
    const page1 = deferred<PagedResponse<Character>>();
    const page2 = deferred<PagedResponse<Character>>();
    getCharactersMock.mockReturnValueOnce(page1.promise).mockReturnValueOnce(page2.promise);

    const { result, rerender } = renderHook(({ page }) => useCharacters(page, ''), {
      initialProps: { page: 1 },
    });
    rerender({ page: 2 });

    await act(async () => {
      page2.resolve(charactersPage2);
      await page2.promise;
    });
    await act(async () => {
      page1.reject(new ApiError(500, 'https://rickandmortyapi.com/api/character?page=1'));
      await page1.promise.catch(() => {});
    });

    expect(result.current).toEqual({ status: 'success', data: charactersPage2 });
  });
});
