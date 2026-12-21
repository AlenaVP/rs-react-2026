import { useEffect, useState } from 'react';
import { isAbortError, toUserMessage } from '../api/api-error';
import { getCharacters } from '../api/rick-and-morty';
import type { Character, PagedResponse } from '../api/rick-and-morty-contract';
import type { AsyncState } from '../types/async-state';

type CharactersResult = {
  page: number;
  search: string;
  state: AsyncState<PagedResponse<Character>>;
};

const LOADING = { status: 'loading' } as const;

/**
 * Loads one page of characters for the given page and search.
 * A new page or search aborts the previous request; until its answer arrives the hook reports loading.
 */
export function useCharacters(page: number, search: string): AsyncState<PagedResponse<Character>> {
  const [result, setResult] = useState<CharactersResult | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = await getCharacters({ page, search }, controller.signal);
        // An answer that arrives after the request was aborted belongs to an old page or id.
        if (controller.signal.aborted) {
          return;
        }
        setResult({ page, search, state: { status: 'success', data } });
      } catch (error) {
        if (controller.signal.aborted || isAbortError(error)) {
          return;
        }
        setResult({ page, search, state: { status: 'error', error: toUserMessage(error) } });
      }
    }

    void load();
    return () => {
      controller.abort();
    };
  }, [page, search]);

  // A result for another page or search is stale: show loading instead of old data.
  const isCurrent = result !== null && result.page === page && result.search === search;
  return isCurrent ? result.state : LOADING;
}
