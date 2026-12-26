import { jsonResponse, mockFetch } from '../test/mock-fetch';
import { ApiError } from './api-error';
import { getJson } from './get-json';

describe('getJson', () => {
  it('returns the parsed JSON of a successful response', async () => {
    mockFetch(jsonResponse({ answer: 42 }));
    await expect(getJson('https://example.com/data')).resolves.toEqual({ answer: 42 });
  });

  it('passes the abort signal to fetch', async () => {
    const fetchSpy = mockFetch(jsonResponse({}));
    const controller = new AbortController();

    await getJson('https://example.com/data', controller.signal);

    expect(fetchSpy).toHaveBeenCalledWith('https://example.com/data', {
      signal: controller.signal,
    });
  });

  it('throws an ApiError with the status of a failed response', async () => {
    mockFetch(jsonResponse({ error: 'boom' }, 500));
    const request = getJson('https://example.com/data');

    await expect(request).rejects.toBeInstanceOf(ApiError);
    await expect(request).rejects.toMatchObject({ status: 500 });
  });

  it('lets a network error through unchanged', async () => {
    const networkError = new TypeError('Failed to fetch');
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(networkError);

    await expect(getJson('https://example.com/data')).rejects.toBe(networkError);
  });
});
