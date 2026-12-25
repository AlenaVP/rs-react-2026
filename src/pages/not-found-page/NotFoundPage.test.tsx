import { render, screen } from '@testing-library/react';
import { NotFoundPage } from './NotFoundPage';
import { MemoryRouter } from 'react-router';
import { PATH } from '../../routes/path';

function renderNotFoundPage(path = '/unknown/page') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <NotFoundPage />
    </MemoryRouter>,
  );
}

describe('NotFoundPage', () => {
  it('shows the page heading', () => {
    renderNotFoundPage();
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeInTheDocument();
  });

  it('shows the requested path', () => {
    renderNotFoundPage();
    expect(screen.getByText('There is nothing at /unknown/page')).toBeInTheDocument();
  });

  it('links back to the products', () => {
    renderNotFoundPage();
    expect(screen.getByRole('link', { name: 'Back to products' })).toHaveAttribute(
      'href',
      PATH.products,
    );
  });
});
