import { render, screen } from '@testing-library/react';
import { makeCharacter, rickSanchez } from '../../test/fixtures';
import { CharacterDetails } from './CharacterDetails';

describe('CharacterDetails', () => {
  it('shows the name, the image and the status', () => {
    render(<CharacterDetails character={rickSanchez} />);

    expect(screen.getByRole('heading', { level: 2, name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Rick Sanchez' })).toHaveAttribute(
      'src',
      rickSanchez.image,
    );
    expect(screen.getByText('Alive')).toBeInTheDocument();
  });

  it('lists the facts with the number of episodes', () => {
    render(<CharacterDetails character={rickSanchez} />);

    expect(screen.getByText('Species').nextSibling).toHaveTextContent('Human');
    expect(screen.getByText('Origin').nextSibling).toHaveTextContent('Earth (C-137)');
    expect(screen.getByText('Location').nextSibling).toHaveTextContent('Citadel of Ricks');
    expect(screen.getByText('Episodes').nextSibling).toHaveTextContent('2');
  });

  it('shows a dash for an empty type', () => {
    render(<CharacterDetails character={makeCharacter({ type: '' })} />);
    expect(screen.getByText('Type').nextSibling).toHaveTextContent('—');
  });
});
