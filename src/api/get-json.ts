import { ApiError } from './api-error';

export async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new ApiError(response.status, url);
  }
  return (await response.json()) as T;
}
