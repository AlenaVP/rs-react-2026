import { render, screen } from '@testing-library/react';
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

describe('SavedLocationItem', () => {
  it('shows the city, its units and the cached weather', () => {
    renderItem(location);
    expect(screen.getByText('Minsk')).toBeInTheDocument();
    expect(screen.getByText('°F')).toBeInTheDocument();
    expect(screen.getByText('30°F')).toBeInTheDocument();
    expect(screen.getByText(/snow/iu)).toBeInTheDocument();
  });

  it('shows a refreshing status while loading', () => {
    renderItem({ ...location, status: 'loading' });
    expect(screen.getByRole('status')).toHaveTextContent(/refreshing/iu);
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
  });

  it('dispatches removed when Remove is pressed', async () => {
    const user = userEvent.setup();
    const dispatch = renderItem(location);

    await user.click(screen.getByRole('button', { name: 'Remove Minsk' }));

    expect(dispatch).toHaveBeenCalledWith({ type: 'removed', id: 625144 });
  });
});
