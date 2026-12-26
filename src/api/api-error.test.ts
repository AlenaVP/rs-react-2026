import { ApiError, toUserMessage } from './api-error';

describe('ApiError', () => {
  it('keeps the HTTP status and names the failed URL', () => {
    const error = new ApiError(500, 'https://example.com/data');
    expect(error).toBeInstanceOf(ApiError);
    expect(error.name).toBe('ApiError');
    expect(error.status).toBe(500);
    expect(error.message).toContain('https://example.com/data');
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
