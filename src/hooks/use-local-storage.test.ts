import { renderHook } from '@testing-library/react';
import { readLocalStorage, useLocalStorage } from './use-local-storage';

const KEY = 'test-key';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useLocalStorage', () => {
  it('saves the value and saves it again when it changes', () => {
    const { rerender } = renderHook(({ value }) => useLocalStorage(KEY, value), {
      initialProps: { value: [1, 2] },
    });
    expect(localStorage.getItem(KEY)).toBe('[1,2]');

    rerender({ value: [3] });
    expect(localStorage.getItem(KEY)).toBe('[3]');
  });

  it('does not throw when storage refuses to save', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });
    expect(() => renderHook(() => useLocalStorage(KEY, 'value'))).not.toThrow();
  });
});

describe('readLocalStorage', () => {
  it('returns the parsed value', () => {
    localStorage.setItem(KEY, '{"a":1}');
    expect(readLocalStorage(KEY)).toEqual({ a: 1 });
  });

  it('returns undefined when nothing is saved', () => {
    expect(readLocalStorage(KEY)).toBeUndefined();
  });

  it('returns undefined for broken JSON', () => {
    localStorage.setItem(KEY, '{broken');
    expect(readLocalStorage(KEY)).toBeUndefined();
  });
});
