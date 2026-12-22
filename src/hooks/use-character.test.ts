import { act, renderHook, waitFor } from '@testing-library/react';
import { ApiError, toUserMessage } from '../api/api-error';
import { getCharacter } from '../api/rick-and-morty';
import type { Character } from '../api/rick-and-morty-contract';
import { deferred } from '../test/deferred';
import { mortySmith, rickSanchez } from '../test/fixtures';
import { useCharacter } from './use-character';

// The hook is tested on its own: the API module is replaced, fetch is never reached.
vi.mock('../api/rick-and-morty', () => ({ getCharacter: vi.fn() }));
const getCharacterMock = vi.mocked(getCharacter);

beforeEach(() => {
  getCharacterMock.mockReset();
});

describe('useCharacter state', () => {
  it('reports loading, then the character', async () => {
    getCharacterMock.mockResolvedValueOnce(rickSanchez);

    const { result } = renderHook(() => useCharacter(1));

    expect(result.current).toEqual({ status: 'loading' });
    await waitFor(() => {
      expect(result.current).toEqual({ status: 'success', data: rickSanchez });
    });
  });

  it('turns a 404 from the API into not found', async () => {
    getCharacterMock.mockRejectedValueOnce(
      new ApiError(404, 'https://rickandmortyapi.com/api/character/99999'),
    );

    const { result } = renderHook(() => useCharacter(99999));

    await waitFor(() => {
      expect(result.current).toEqual({ status: 'not-found' });
    });
  });

  it('reports other errors with the message for the user', async () => {
    const error = new ApiError(500, 'https://rickandmortyapi.com/api/character/1');
    getCharacterMock.mockRejectedValueOnce(error);

    const { result } = renderHook(() => useCharacter(1));

    await waitFor(() => {
      expect(result.current).toEqual({ status: 'error', error: toUserMessage(error) });
    });
  });

  it('reports not found for an invalid id without a request', () => {
    const { result } = renderHook(() => useCharacter(null));

    expect(result.current).toEqual({ status: 'not-found' });
    expect(getCharacterMock).not.toHaveBeenCalled();
  });
});

describe('useCharacter requests', () => {
  it('aborts the old request and reports loading as soon as the id changes', () => {
    getCharacterMock.mockReturnValue(deferred<Character>().promise);

    const { result, rerender } = renderHook(({ id }) => useCharacter(id), {
      initialProps: { id: 1 },
    });
    rerender({ id: 2 });

    expect(result.current).toEqual({ status: 'loading' });
    expect(getCharacterMock).toHaveBeenLastCalledWith(2, expect.any(AbortSignal));
    expect(getCharacterMock.mock.calls[0]?.[1]?.aborted).toBe(true);
  });
});

describe('useCharacter race', () => {
  it('keeps the new character when the answer for the old one arrives late', async () => {
    const first = deferred<Character>();
    const second = deferred<Character>();
    getCharacterMock.mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);

    const { result, rerender } = renderHook(({ id }) => useCharacter(id), {
      initialProps: { id: 1 },
    });
    rerender({ id: 2 });

    await act(async () => {
      second.resolve(mortySmith);
      await second.promise;
    });
    expect(result.current).toEqual({ status: 'success', data: mortySmith });

    // the race: character 1 answers after character 2 is already shown
    await act(async () => {
      first.resolve(rickSanchez);
      await first.promise;
    });
    expect(result.current).toEqual({ status: 'success', data: mortySmith });
  });

  it('ignores a late error of the old character', async () => {
    const first = deferred<Character>();
    const second = deferred<Character>();
    getCharacterMock.mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);

    const { result, rerender } = renderHook(({ id }) => useCharacter(id), {
      initialProps: { id: 1 },
    });
    rerender({ id: 2 });

    await act(async () => {
      second.resolve(mortySmith);
      await second.promise;
    });
    await act(async () => {
      first.reject(new ApiError(500, 'https://rickandmortyapi.com/api/character/1'));
      await first.promise.catch(() => {});
    });

    expect(result.current).toEqual({ status: 'success', data: mortySmith });
  });
});
