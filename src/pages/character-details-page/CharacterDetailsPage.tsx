import { Link, useParams, useSearchParams } from 'react-router';
import { CharacterDetails } from '../../components/character-details/CharacterDetails';
import { Loader } from '../../components/loader/Loader';
import { Message } from '../../components/message/Message';
import { useCharacter, type CharacterState } from '../../hooks/use-character';
import { PATH } from '../../routes/path';
import { parsePositiveInt } from '../../utils/parse-positive-int';
import styles from './CharacterDetailsPage.module.css';

function DetailsContent({ state }: { state: CharacterState }) {
  switch (state.status) {
    case 'loading': {
      return <Loader label="Loading details…" />;
    }
    case 'not-found': {
      return <Message title="Character not found" text="There is no character with this id." />;
    }
    case 'error': {
      return <Message tone="error" title="Couldn’t load the character" text={state.error} />;
    }
    default: {
      return <CharacterDetails character={state.data} />;
    }
  }
}

export function CharacterDetailsPage() {
  const { characterId } = useParams();
  const [searchParams] = useSearchParams();
  const state = useCharacter(parsePositiveInt(characterId));

  return (
    <aside className={styles.panel} aria-label="Character details">
      <div className={styles.header}>
        <span className={styles.label}>Character #{characterId}</span>
        {/* closing keeps page and search: only the id leaves the URL */}
        <Link
          className={styles.close}
          to={`${PATH.characters}?${searchParams}`}
          aria-label="Close details"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </Link>
      </div>
      <DetailsContent state={state} />
    </aside>
  );
}
