import { ApiError, isAbortError, isNotFoundError, toUserMessage } from './api-error';

describe('ApiError', () => {
  it('keeps the HTTP status and names the failed URL', () => {
    const error = new ApiError(500, 'https://example.com/data');
    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe('ApiError');
    expect(error.status).toBe(500);
    expect(error.message).toContain('https://example.com/data');
  });
});

describe('isNotFoundError', () => {
  it('is true only for an ApiError with status 404', () => {
    expect(isNotFoundError(new ApiError(404, '/x'))).toBe(true);
    expect(isNotFoundError(new ApiError(500, '/x'))).toBe(false);
    expect(isNotFoundError(new Error('404'))).toBe(false);
  });
});

describe('isAbortError', () => {
  it('recognises an aborted request', () => {
    expect(isAbortError(new DOMException('Aborted', 'AbortError'))).toBe(true);
  });

  it('is false for other errors and non-errors', () => {
    expect(isAbortError(new TypeError('Failed to fetch'))).toBe(false);
    expect(isAbortError(null)).toBe(false);
    expect(isAbortError('AbortError')).toBe(false);
  });
});

describe('toUserMessage', () => {
  it('mentions the status for a server error', () => {
    expect(toUserMessage(new ApiError(503, '/x'))).toBe('Server error (503). Try again later.');
  });

  it('suggests checking the connection for a network error', () => {
    expect(toUserMessage(new TypeError('Failed to fetch'))).toBe(
      "Couldn't load data. Check your connection.",
    );
  });
});
