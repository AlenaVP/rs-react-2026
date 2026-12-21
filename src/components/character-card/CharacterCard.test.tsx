import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { rickSanchez } from '../../test/fixtures';
import { CharacterCard } from './CharacterCard';

function renderCard(selected = false) {
  render(
    <MemoryRouter>
      <CharacterCard character={rickSanchez} to="/characters/1?page=1" selected={selected} />
    </MemoryRouter>,
  );
}

describe('CharacterCard', () => {
  it('links to the character details with name, status and species', () => {
    renderCard();
    const link = screen.getByRole('link', { name: /rick sanchez/iu });
    expect(link).toHaveAttribute('href', '/characters/1?page=1');
    expect(link).toHaveTextContent('Alive · Human');
  });

  it('marks the selected card as current', () => {
    renderCard(true);
    expect(screen.getByRole('link', { name: /rick sanchez/iu })).toHaveAttribute(
      'aria-current',
      'true',
    );
  });

  it('does not mark a card that is not selected', () => {
    renderCard(false);
    expect(screen.getByRole('link', { name: /rick sanchez/iu })).not.toHaveAttribute(
      'aria-current',
    );
  });
});
