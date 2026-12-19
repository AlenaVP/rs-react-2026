import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { PATH } from '../../routes/path';
import { Header } from './Header';

function renderHeader(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Header />
    </MemoryRouter>,
  );
}

describe('Header', () => {
  it('links to the Characters page', () => {
    renderHeader();
    expect(screen.getByRole('link', { name: /characters/iu })).toHaveAttribute(
      'href',
      '/characters?page=1',
    );
  });

  it('links to the About page', () => {
    renderHeader();
    expect(screen.getByRole('link', { name: /about/iu })).toHaveAttribute('href', '/about');
  });

  it('marks About as the current page on /about', () => {
    renderHeader(PATH.about);
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Characters' })).not.toHaveAttribute('aria-current');
  });
});
