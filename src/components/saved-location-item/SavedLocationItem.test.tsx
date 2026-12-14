import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { SavedLocation } from '../../types/location';
import { SavedLocationItem } from './SavedLocationItem';

const location: SavedLocation = {
  id: 625144,
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.57,
  unit: 'imperial',
  status: 'success',
  weather: { tempDeg: 30.2, code: 71, fetchedAtMs: Date.now() },
};

function renderItem(item: SavedLocation, dispatch = vi.fn()) {
  render(
    <ul>
      <SavedLocationItem location={item} dispatch={dispatch} />
    </ul>,
  );
  return dispatch;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('SavedLocationItem: view', () => {
  it('shows the city, its units and the cached weather', () => {
    renderItem(location);
    expect(screen.getByText('Minsk')).toBeInTheDocument();
    expect(screen.getByText('°F')).toBeInTheDocument();
    expect(screen.getByText('30°F')).toBeInTheDocument();
    expect(screen.getByText(/snow/iu)).toBeInTheDocument();
  });

  it('shows a refreshing status and disables Refresh while loading', () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(new Promise(() => {}));
    renderItem({ ...location, status: 'loading' });
    expect(screen.getByRole('status')).toHaveTextContent(/refreshing/iu);
    expect(screen.getByRole('button', { name: 'Refresh Minsk' })).toBeDisabled();
  });

  it('shows the error and hides the temperature on error', () => {
    renderItem({ ...location, status: 'error', error: "Couldn't load the weather" });
    expect(screen.getByRole('alert')).toHaveTextContent("Couldn't load the weather");
    expect(screen.getByText('—')).toBeInTheDocument();
  });

  it('shows the country and names the buttons with it', () => {
    renderItem({ ...location, country: 'Belarus' });
    expect(screen.getByText('Belarus')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Remove Minsk, Belarus' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Refresh Minsk, Belarus' })).toBeInTheDocument();
  });
});

describe('SavedLocationItem: actions', () => {
  it('dispatches removed and refreshRequested', async () => {
    const user = userEvent.setup();
    const dispatch = renderItem(location);

    await user.click(screen.getByRole('button', { name: 'Remove Minsk' }));
    await user.click(screen.getByRole('button', { name: 'Refresh Minsk' }));

    expect(dispatch).toHaveBeenCalledWith({ type: 'removed', id: 625144 });
    expect(dispatch).toHaveBeenCalledWith({ type: 'refreshRequested', id: 625144 });
  });

  it('fetches fresh weather in the saved units while loading', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ current: { temperature_2m: 28.4, weather_code: 0 } })),
      );
    const dispatch = renderItem({ ...location, status: 'loading' });

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith({
        type: 'refreshSucceeded',
        id: 625144,
        weather: { tempDeg: 28.4, code: 0, fetchedAtMs: expect.any(Number) },
      });
    });
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('temperature_unit=fahrenheit'),
      expect.anything(),
    );
  });

  it('reports a failed refresh', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response('', { status: 500 }));
    const dispatch = renderItem({ ...location, status: 'loading' });

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledWith({
        type: 'refreshFailed',
        id: 625144,
        error: "Couldn't load the weather",
      });
    });
  });
});
