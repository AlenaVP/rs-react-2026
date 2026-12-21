import { useNavigate, useSearchParams } from 'react-router';
import { PATH } from '../routes/path';
import { parsePositiveInt } from '../utils/parse-positive-int';

/**
 * Reads the list state (page and search) from the URL and writes it back.
 * A page change keeps the open details; a new search closes them,
 * because the open character may not be among the new results.
 */
export function useCharactersParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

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

  // A new search starts from page 1 on the list without details; an empty search removes the parameter.
  function setSearch(value: string) {
    const next = new URLSearchParams({ page: '1' });
    if (value) {
      next.set('search', value);
    }
    void navigate({ pathname: PATH.characters, search: `?${next}` });
  }

  return { searchParams, rawPage, page, search, setPage, setSearch };
}
