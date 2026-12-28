import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { ThemeProvider } from '../../context/ThemeProvider';
import { PATH } from '../../routes/path';
import { Header } from './Header';

function renderHeader(path: string = PATH.products) {
  render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <Header />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe('Header', () => {
  it.each([
    ['Mini-shop', PATH.products],
    ['Products', PATH.products],
    ['Cart', PATH.cart],
  ])('links %s to %s', (name, href) => {
    renderHeader();
    expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
  });

  it('marks Products as the current page on /', () => {
    renderHeader(PATH.products);
    expect(screen.getByRole('link', { name: 'Products' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Cart' })).not.toHaveAttribute('aria-current');
  });

  it('marks Cart as the current page on /cart', () => {
    renderHeader(PATH.cart);
    expect(screen.getByRole('link', { name: 'Cart' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Products' })).not.toHaveAttribute('aria-current');
  });
});
