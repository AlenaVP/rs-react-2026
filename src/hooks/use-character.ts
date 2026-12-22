import { useEffect, useState } from 'react';
import { isNotFoundError, toUserMessage } from '../api/api-error';
import { getCharacter } from '../api/rick-and-morty';
import type { Character } from '../api/rick-and-morty-contract';
import type { AsyncState } from '../types/async-state';

export type CharacterState = AsyncState<Character> | { status: 'not-found' };

type CharacterResult = {
  id: number;
  state: CharacterState;
};

const LOADING = { status: 'loading' } as const;
const NOT_FOUND = { status: 'not-found' } as const;

/**
 * Loads one character by id. An invalid id (null) is "not found" without a request;
 * a new id aborts the previous request and reports loading until its answer arrives.
 */
export function useCharacter(id: number | null): CharacterState {
  const [result, setResult] = useState<CharacterResult | null>(null);

  useEffect(() => {
    if (id === null) {
      return;
    }
    const controller = new AbortController();

    async function load(characterId: number) {
      try {
        const data = await getCharacter(characterId, controller.signal);
        // An answer that arrives after the request was aborted belongs to an old id.
        if (controller.signal.aborted) {
          return;
        }
        setResult({ id: characterId, state: { status: 'success', data } });
      } catch (error) {
        // Aborting makes fetch fail with AbortError; a late failure of an old request is ignored too.
        if (controller.signal.aborted) {
          return;
        }
        const state: CharacterState = isNotFoundError(error)
          ? NOT_FOUND
          : { status: 'error', error: toUserMessage(error) };
        setResult({ id: characterId, state });
      }
    }

    void load(id);
    return () => {
      controller.abort();
    };
  }, [id]);

  if (id === null) {
    return NOT_FOUND;
  }
  return result?.id === id ? result.state : LOADING;
}
