import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { charactersPage1 } from '../test/fixtures';
import { LocationDisplay } from '../test/location-display';
import { mockFetchAlways } from '../test/mock-fetch';
import { AppRoutes } from './AppRoutes';
import { PATH } from './path';

function renderAppRoutes(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
      <LocationDisplay />
    </MemoryRouter>,
  );
}

describe('AppRoutes', () => {
  beforeEach(() => {
    mockFetchAlways(charactersPage1);
  });

  it('redirects / to the first page of characters', async () => {
    renderAppRoutes('/');

    expect(await screen.findByRole('link', { name: /rick sanchez/iu })).toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent('/characters?page=1');
    expect(screen.getByRole('heading', { level: 1, name: 'Characters' })).toBeInTheDocument();
  });

  it('renders the About page on /about', () => {
    renderAppRoutes(PATH.about);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Character catalog' }),
    ).toBeInTheDocument();
  });

  it('renders the 404 page for an unknown path', () => {
    renderAppRoutes('/characterz/abc');
    expect(
      screen.getByRole('heading', { level: 1, name: /another dimension/iu }),
    ).toBeInTheDocument();
  });

  it.each(['/characterz/abc', PATH.about])('keeps the header on every page (%s)', (route) => {
    renderAppRoutes(route);
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
  });

  it('keeps the header on the characters page', async () => {
    renderAppRoutes(PATH.charactersStart);

    await screen.findByRole('link', { name: /rick sanchez/iu });
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
  });
});
