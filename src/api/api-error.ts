export class ApiError extends Error {
  override name = 'ApiError';
  readonly status: number;

  constructor(status: number, url: string) {
    super(`Request to ${url} failed with status ${status}`);
    this.status = status;
  }
}

export function isNotFoundError(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404;
}

export function isAbortError(error: unknown): boolean {
  return (
    typeof error === 'object' && error !== null && 'name' in error && error.name === 'AbortError'
  );
}

export function toUserMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return `Server error (${error.status}). Try again later.`;
  }
  return "Couldn't load data. Check your connection.";
}
