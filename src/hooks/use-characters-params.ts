import { useSearchParams } from 'react-router';
import { parsePositiveInt } from '../utils/parse-positive-int';

/**
 * Reads the list state (page and search) from the URL and writes it back.
 * Only the query changes, so the open details (the path) stay as they are.
 */
export function useCharactersParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawPage = searchParams.get('page');
  const page = parsePositiveInt(rawPage);
  const search = searchParams.get('search') ?? '';

  function setPage(nextPage: number) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      next.set('page', String(nextPage));
      return next;
    });
  }

  // A new search starts from page 1; an empty search removes the parameter.
  function setSearch(value: string) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      next.set('page', '1');
      if (value) {
        next.set('search', value);
      } else {
        next.delete('search');
      }
      return next;
    });
  }

  return { searchParams, rawPage, page, search, setPage, setSearch };
}
