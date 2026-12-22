import { CharacterCard } from '../character-card/CharacterCard';
import styles from './CharacterList.module.css';
import type { CharacterListProps } from './character-list-props';

export function CharacterList({ characters, selectedId, getLink }: CharacterListProps) {
  return (
    <ul className={styles.grid}>
      {characters.map((character) => (
        <li key={character.id}>
          <CharacterCard
            character={character}
            to={getLink(character.id)}
            selected={character.id === selectedId}
          />
        </li>
      ))}
    </ul>
  );
}
