import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { mortySmith, rickSanchez } from '../../test/fixtures';
import { CharacterList } from './CharacterList';

describe('CharacterList', () => {
  it('renders a card per character with the link from getLink', () => {
    render(
      <MemoryRouter>
        <CharacterList
          characters={[rickSanchez, mortySmith]}
          selectedId={2}
          getLink={(id) => `/characters/${id}?page=3`}
        />
      </MemoryRouter>,
    );

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('link', { name: /rick sanchez/iu })).toHaveAttribute(
      'href',
      '/characters/1?page=3',
    );
    expect(screen.getByRole('link', { name: /morty smith/iu })).toHaveAttribute(
      'aria-current',
      'true',
    );
  });
});
