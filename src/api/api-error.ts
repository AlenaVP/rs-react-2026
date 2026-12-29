export class ApiError extends Error {
  override name = 'ApiError';
  readonly status: number;

  constructor(status: number, url: string) {
    super(`Request to ${url} failed with status ${status}`);
    this.status = status;
  }
}

export function toUserMessage(error: unknown) {
  if (error instanceof ApiError) {
    return `Server error (${error.status}). Try again later.`;
  }
  return "Couldn't load data. Check your connection.";
}
