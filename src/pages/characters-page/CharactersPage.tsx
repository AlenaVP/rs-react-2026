import { Link, Navigate, Outlet, useLocation, useParams, useSearchParams } from 'react-router';
import type { Character, PagedResponse, PageInfo } from '../../api/rick-and-morty-contract';
import { CharacterList } from '../../components/character-list/CharacterList';
import { Loader } from '../../components/loader/Loader';
import { Message } from '../../components/message/Message';
import { Pagination } from '../../components/pagination/Pagination';
import { useCharacters } from '../../hooks/use-characters';
import { PATH } from '../../routes/path';
import type { AsyncState } from '../../types/async-state';
import { parsePositiveInt } from '../../utils/parse-positive-int';
import styles from './CharactersPage.module.css';

type CharactersResultProps = {
  state: AsyncState<PagedResponse<Character>>;
  page: number;
  search: string;
  selectedId: number | null;
  getLink: (id: number) => string;
  onPageChange: (page: number) => void;
};

// The API answers 404 both when nothing matches and when the page is past the last one.
// Page 1 is empty only if nothing matches; a later empty page simply does not exist.
function EmptyResult({ page, search }: { page: number; search: string }) {
  if (page > 1) {
    const firstPage = new URLSearchParams({ page: '1' });
    if (search) {
      firstPage.set('search', search);
    }
    return (
      <Message
        title={`Page ${page} doesn’t exist`}
        text={search ? `There are fewer pages of results for “${search}”.` : undefined}
        action={<Link to={`${PATH.characters}?${firstPage}`}>Go to page 1</Link>}
      />
    );
  }
  return (
    <Message
      title={search ? `No characters match “${search}”` : 'No characters found'}
      text={search ? 'Check the spelling or try a shorter name.' : undefined}
      action={search ? <Link to={PATH.charactersStart}>Clear search</Link> : undefined}
    />
  );
}

function CharactersResult({
  state,
  page,
  search,
  selectedId,
  getLink,
  onPageChange,
}: CharactersResultProps) {
  if (state.status === 'loading') {
    return <Loader label="Loading characters…" />;
  }
  if (state.status === 'error') {
    return <Message tone="error" title="Couldn’t load characters" text={state.error} />;
  }
  if (state.data.results.length === 0) {
    return <EmptyResult page={page} search={search} />;
  }
  return (
    <>
      <CharacterList characters={state.data.results} selectedId={selectedId} getLink={getLink} />
      <Pagination page={page} pages={state.data.info.pages} onPageChange={onPageChange} />
    </>
  );
}

type CharactersToolbarProps = {
  page: number;
  info: PageInfo | null;
};

function CharactersToolbar({ page, info }: CharactersToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.heading}>
        <h1 className={styles.title}>Characters</h1>
        {info && info.count > 0 && (
          <p className={styles.meta}>
            {info.count} characters · page {page} of {info.pages}
          </p>
        )}
      </div>
    </div>
  );
}

export function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { pathname } = useLocation();
  const { characterId } = useParams();

  const rawPage = searchParams.get('page');
  const page = parsePositiveInt(rawPage);
  const search = searchParams.get('search') ?? '';
  const state = useCharacters(page ?? 1, search);

  // The URL is the source of truth, so it must be canonical: ?page=abc → 1, ?page=007 → 7.
  if (page === null || String(page) !== rawPage) {
    const canonical = new URLSearchParams(searchParams);
    canonical.set('page', String(page ?? 1));
    return <Navigate to={{ pathname, search: `?${canonical}` }} replace />;
  }

  const query = searchParams.toString();

  // Only the query changes, so open details stay open; each page is a history entry.
  function handlePageChange(nextPage: number) {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      next.set('page', String(nextPage));
      return next;
    });
  }
  const info = state.status === 'success' ? state.data.info : null;

  return (
    <article className={styles.page}>
      <CharactersToolbar page={page} info={info} />

      <div className={styles.content}>
        <section className={styles.list} aria-label="Characters">
          <CharactersResult
            state={state}
            page={page}
            search={search}
            selectedId={parsePositiveInt(characterId)}
            getLink={(id) => `${PATH.characters}/${id}?${query}`}
            onPageChange={handlePageChange}
          />
        </section>
        <Outlet />
      </div>
    </article>
  );
}
