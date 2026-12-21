import { renderHook, waitFor } from '@testing-library/react';
import { EMPTY_PAGE } from '../api/rick-and-morty';
import { charactersPage1, NOTHING_HERE_BODY } from '../test/fixtures';
import { jsonResponse, mockFetch } from '../test/mock-fetch';
import { useCharacters } from './use-characters';

describe('useCharacters state', () => {
  it('reports loading, then the loaded page', async () => {
    mockFetch(jsonResponse(charactersPage1));

    const { result } = renderHook(() => useCharacters(1, ''));

    expect(result.current).toEqual({ status: 'loading' });
    await waitFor(() => {
      expect(result.current).toEqual({ status: 'success', data: charactersPage1 });
    });
  });

  it('treats a 404 as an empty page', async () => {
    mockFetch(jsonResponse(NOTHING_HERE_BODY, 404));

    const { result } = renderHook(() => useCharacters(1, 'zzz'));

    await waitFor(() => {
      expect(result.current).toEqual({ status: 'success', data: EMPTY_PAGE });
    });
  });

  it('reports an error with a message for the user', async () => {
    mockFetch(jsonResponse({ error: 'boom' }, 500));

    const { result } = renderHook(() => useCharacters(1, ''));

    await waitFor(() => {
      expect(result.current).toEqual({
        status: 'error',
        error: 'Server error (500). Try again later.',
      });
    });
  });
});

describe('useCharacters requests', () => {
  it('requests the given page and search', async () => {
    const fetchSpy = mockFetch(jsonResponse(charactersPage1));

    const { result } = renderHook(() => useCharacters(2, 'rick'));

    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=2&name=rick',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });

  it('aborts the old request and shows loading when the page changes', async () => {
    const fetchSpy = mockFetch(jsonResponse(charactersPage1), jsonResponse(charactersPage1));

    const { result, rerender } = renderHook(({ page }) => useCharacters(page, ''), {
      initialProps: { page: 1 },
    });
    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });

    rerender({ page: 2 });

    expect(result.current).toEqual({ status: 'loading' });
    const firstSignal = fetchSpy.mock.calls[0]?.[1]?.signal;
    expect(firstSignal?.aborted).toBe(true);
    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });
  });
});
