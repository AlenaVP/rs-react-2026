import { render, screen } from '@testing-library/react';
import { CharactersPage } from './CharactersPage';

describe('CharactersPage', () => {
  it('renders the page title as the h1', () => {
    render(<CharactersPage />);
    expect(screen.getByRole('heading', { level: 1, name: 'Characters' })).toBeInTheDocument();
  });
});
