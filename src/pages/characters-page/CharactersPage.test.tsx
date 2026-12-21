import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../../routes/AppRoutes';
import { charactersPage1, NOTHING_HERE_BODY } from '../../test/fixtures';
import { LocationDisplay } from '../../test/location-display';
import { mockFetchAlways } from '../../test/mock-fetch';

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
      <LocationDisplay />
    </MemoryRouter>,
  );
}

describe('CharactersPage list', () => {
  it('shows a loader, then the cards and the page info', async () => {
    mockFetchAlways(charactersPage1);
    renderAt('/characters?page=1');

    expect(screen.getByRole('status')).toHaveTextContent('Loading characters…');
    expect(await screen.findByRole('link', { name: /rick sanchez/iu })).toBeInTheDocument();
    expect(screen.getByText('826 characters · page 1 of 42')).toBeInTheDocument();
  });

  it('requests the page and the search from the URL', async () => {
    const fetchSpy = mockFetchAlways(charactersPage1);
    renderAt('/characters?page=3&search=rick');

    await screen.findByRole('link', { name: /rick sanchez/iu });
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=3&name=rick',
      expect.anything(),
    );
  });

  it('links each card to its details, keeping page and search', async () => {
    mockFetchAlways(charactersPage1);
    renderAt('/characters?page=2&search=rick');

    expect(await screen.findByRole('link', { name: /rick sanchez/iu })).toHaveAttribute(
      'href',
      '/characters/1?page=2&search=rick',
    );
  });
});

describe('CharactersPage pagination', () => {
  it('goes to the next page and keeps the search', async () => {
    const user = userEvent.setup();
    const fetchSpy = mockFetchAlways(charactersPage1);
    renderAt('/characters?page=1&search=rick');

    await screen.findByRole('link', { name: /rick sanchez/iu });
    await user.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByTestId('location')).toHaveTextContent('/characters?page=2&search=rick');
    await screen.findByText('826 characters · page 2 of 42');
    expect(fetchSpy).toHaveBeenLastCalledWith(
      'https://rickandmortyapi.com/api/character?page=2&name=rick',
      expect.anything(),
    );
  });
});

describe('CharactersPage search', () => {
  it('searches from page 1 and puts the search into the URL', async () => {
    const user = userEvent.setup();
    const fetchSpy = mockFetchAlways(charactersPage1);
    renderAt('/characters?page=3');

    await screen.findByRole('link', { name: /rick sanchez/iu });
    await user.type(screen.getByRole('searchbox', { name: 'Search by name' }), 'rick{Enter}');

    expect(screen.getByTestId('location')).toHaveTextContent('/characters?page=1&search=rick');
    await screen.findByText('826 characters · page 1 of 42');
    expect(fetchSpy).toHaveBeenLastCalledWith(
      'https://rickandmortyapi.com/api/character?page=1&name=rick',
      expect.anything(),
    );
  });

  it('removes the search from the URL when it is cleared', async () => {
    const user = userEvent.setup();
    mockFetchAlways(charactersPage1);
    renderAt('/characters?page=2&search=rick');

    await screen.findByRole('link', { name: /rick sanchez/iu });
    await user.clear(screen.getByRole('searchbox', { name: 'Search by name' }));
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(screen.getByTestId('location')).toHaveTextContent(/^\/characters\?page=1$/u);
    await screen.findByText('826 characters · page 1 of 42');
  });

  it('shows the search from the URL in the field', async () => {
    mockFetchAlways(charactersPage1);
    renderAt('/characters?page=1&search=rick');

    await screen.findByRole('link', { name: /rick sanchez/iu });
    expect(screen.getByRole('searchbox', { name: 'Search by name' })).toHaveValue('rick');
  });
});

describe('CharactersPage page normalization', () => {
  it.each([
    ['/characters', '/characters?page=1'],
    ['/characters?page=abc', '/characters?page=1'],
    ['/characters?page=0', '/characters?page=1'],
    ['/characters?page=007&search=rick', '/characters?page=7&search=rick'],
  ])('replaces %s with %s', async (from, to) => {
    mockFetchAlways(charactersPage1);
    renderAt(from);

    await screen.findByRole('link', { name: /rick sanchez/iu });
    expect(screen.getByTestId('location')).toHaveTextContent(to);
  });
});

describe('CharactersPage empty and error states', () => {
  it('offers to clear a search that matches nothing', async () => {
    mockFetchAlways(NOTHING_HERE_BODY, 404);
    renderAt('/characters?page=1&search=zzz');

    expect(await screen.findByText('No characters match “zzz”')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Clear search' })).toHaveAttribute(
      'href',
      '/characters?page=1',
    );
  });

  it('says when the page is out of range', async () => {
    mockFetchAlways(NOTHING_HERE_BODY, 404);
    renderAt('/characters?page=99');

    expect(await screen.findByText('Page 99 doesn’t exist')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to page 1' })).toHaveAttribute(
      'href',
      '/characters?page=1',
    );
  });

  it('says the page does not exist for a search with fewer pages, keeping the search', async () => {
    mockFetchAlways(NOTHING_HERE_BODY, 404);
    renderAt('/characters?page=99&search=rick');

    expect(await screen.findByText('Page 99 doesn’t exist')).toBeInTheDocument();
    expect(screen.queryByText(/no characters match/iu)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to page 1' })).toHaveAttribute(
      'href',
      '/characters?page=1&search=rick',
    );
  });

  it('says nothing is found when the first page without a search is empty', async () => {
    mockFetchAlways(NOTHING_HERE_BODY, 404);
    renderAt('/characters?page=1');

    expect(await screen.findByText('No characters found')).toBeInTheDocument();
  });

  it('shows an error when the request fails', async () => {
    mockFetchAlways({ error: 'boom' }, 500);
    renderAt('/characters?page=1');

    expect(await screen.findByRole('alert')).toHaveTextContent('Couldn’t load characters');
  });
});
