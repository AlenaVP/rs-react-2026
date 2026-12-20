import { render, screen } from '@testing-library/react';
import { NotFoundPage } from './NotFoundPage';
import { MemoryRouter } from 'react-router';

describe('NotFoundPage', () => {
  it('links back to the characters', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: /back to characters/iu })).toHaveAttribute(
      'href',
      '/characters?page=1',
    );
  });

  it('shows the requested path', () => {
    render(
      <MemoryRouter initialEntries={['/characterz/abc']}>
        <NotFoundPage />
      </MemoryRouter>,
    );
    expect(screen.getByText('/characterz/abc')).toBeInTheDocument();
  });
});
