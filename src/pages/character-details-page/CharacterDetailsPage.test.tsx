import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../../routes/AppRoutes';
import { CHARACTER_NOT_FOUND_BODY, charactersPage1, rickSanchez } from '../../test/fixtures';
import { LocationDisplay } from '../../test/location-display';
import { jsonResponse } from '../../test/mock-fetch';

type DetailsAnswer = { body: unknown; status?: number } | 'pending';

// The list always loads; the answer for /character/:id is chosen per test.
function mockApi(details: DetailsAnswer) {
  return vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
    const isDetailsRequest = /\/character\/\d+$/u.test(String(input));
    if (!isDetailsRequest) {
      return Promise.resolve(jsonResponse(charactersPage1));
    }
    if (details === 'pending') {
      return new Promise<Response>(() => {});
    }
    return Promise.resolve(jsonResponse(details.body, details.status));
  });
}

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
      <LocationDisplay />
    </MemoryRouter>,
  );
}

const panel = () => screen.queryByRole('complementary', { name: 'Character details' });

describe('CharacterDetailsPage opening and closing', () => {
  it('opens the details of a clicked card next to the list', async () => {
    const user = userEvent.setup();
    mockApi({ body: rickSanchez });
    renderAt('/characters?page=2&search=rick');

    await user.click(await screen.findByRole('link', { name: /rick sanchez/iu }));

    expect(screen.getByTestId('location')).toHaveTextContent('/characters/1?page=2&search=rick');
    expect(
      await screen.findByRole('heading', { level: 2, name: 'Rick Sanchez' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /rick sanchez/iu })).toHaveAttribute(
      'aria-current',
      'true',
    );
  });

  it('shows a loader while the details load', async () => {
    mockApi('pending');
    renderAt('/characters/1?page=1');

    await screen.findByRole('link', { name: /rick sanchez/iu });
    expect(panel()).toHaveTextContent('Loading details…');
  });

  it('closes the details and keeps page and search', async () => {
    const user = userEvent.setup();
    mockApi({ body: rickSanchez });
    renderAt('/characters/1?page=2&search=rick');

    await screen.findByRole('heading', { level: 2, name: 'Rick Sanchez' });
    await user.click(screen.getByRole('link', { name: 'Close details' }));

    expect(screen.getByTestId('location')).toHaveTextContent(/^\/characters\?page=2&search=rick$/u);
    expect(panel()).not.toBeInTheDocument();
  });
});

describe('CharacterDetailsPage with pagination', () => {
  it('keeps the details open when the page changes', async () => {
    const user = userEvent.setup();
    mockApi({ body: rickSanchez });
    renderAt('/characters/1?page=1');

    await screen.findByRole('heading', { level: 2, name: 'Rick Sanchez' });
    await user.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByTestId('location')).toHaveTextContent('/characters/1?page=2');
    await screen.findByText('826 characters · page 2 of 42');
    expect(panel()).toBeInTheDocument();
  });
});

describe('CharacterDetailsPage not found and errors', () => {
  it('says the character is not found for an unknown id', async () => {
    mockApi({ body: CHARACTER_NOT_FOUND_BODY, status: 404 });
    renderAt('/characters/99999?page=1');

    expect(await screen.findByText('Character not found')).toBeInTheDocument();
  });

  it('says not found for an invalid id without requesting it', async () => {
    const fetchSpy = mockApi({ body: rickSanchez });
    renderAt('/characters/abc?page=1');

    await screen.findByRole('link', { name: /rick sanchez/iu });
    expect(panel()).toHaveTextContent('Character not found');
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('shows an error when the details request fails', async () => {
    mockApi({ body: { error: 'boom' }, status: 500 });
    renderAt('/characters/1?page=1');

    expect(await screen.findByRole('alert')).toHaveTextContent('Couldn’t load the character');
  });
});
