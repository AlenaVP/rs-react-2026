import { useEffect } from 'react';

/**
 * Reads a JSON value saved under `key`.
 * Returns `undefined` when nothing is saved, the JSON is broken or storage is unavailable.
 * The result is `unknown` on purpose: storage is outside input, so the caller must check it.
 */
export function readLocalStorage(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? undefined : JSON.parse(raw);
  } catch {
    return undefined;
  }
}

/**
 * Keeps `value` saved in localStorage under `key`: writes it after every change.
 * Works with any state (useState or useReducer) as long as it can be turned into JSON.
 */
export function useLocalStorage<T>(key: string, value: T): void {
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage is full or disabled (e.g. private mode): the app keeps working without persistence.
    }
  }, [key, value]);
}
