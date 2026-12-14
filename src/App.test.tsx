import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify(body));
}

function mockMinskWeather() {
  return vi
    .spyOn(globalThis, 'fetch')
    .mockResolvedValueOnce(
      jsonResponse({
        results: [{ id: 625144, name: 'Minsk', latitude: 53.9, longitude: 27.57 }],
      }),
    )
    .mockResolvedValueOnce(jsonResponse({ current: { temperature_2m: -1.6, weather_code: 0 } }));
}

async function searchFor(city: string): Promise<void> {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('City'), city);
  await user.click(screen.getByRole('button', { name: /search/iu }));
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('App: search', () => {
  it('renders the heading and the search hint', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
    expect(screen.getByText(/see the current weather/iu)).toBeInTheDocument();
  });

  it('shows the weather for the searched city', async () => {
    mockMinskWeather();
    render(<App />);

    await searchFor('Minsk');

    expect(await screen.findByRole('heading', { name: 'Minsk' })).toBeInTheDocument();
    expect(screen.getByText('-2°C')).toBeInTheDocument();
  });

  it('shows an error when the city is not found', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(jsonResponse({}));
    render(<App />);

    await searchFor('Krakw');

    expect(await screen.findByRole('alert')).toHaveTextContent('City not found');
  });
});

describe('App: saved locations', () => {
  it('saves the found city to the list and removes it again', async () => {
    mockMinskWeather();
    const user = userEvent.setup();
    render(<App />);
    await searchFor('Minsk');

    await user.click(await screen.findByRole('button', { name: 'Save location' }));

    const savedList = screen.getByRole('region', { name: 'Saved locations' });
    expect(within(savedList).getByText('Minsk')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Saved' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Remove Minsk' }));

    expect(within(savedList).getByText('No saved locations yet')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save location' })).toBeEnabled();
  });

  it('refreshes a saved city on its own', async () => {
    mockMinskWeather().mockResolvedValueOnce(
      jsonResponse({ current: { temperature_2m: 3.2, weather_code: 61 } }),
    );
    const user = userEvent.setup();
    render(<App />);
    await searchFor('Minsk');
    await user.click(await screen.findByRole('button', { name: 'Save location' }));

    await user.click(screen.getByRole('button', { name: 'Refresh Minsk' }));

    const savedList = screen.getByRole('region', { name: 'Saved locations' });
    expect(await within(savedList).findByText('3°C')).toBeInTheDocument();
    expect(within(savedList).getByText(/rain/iu)).toBeInTheDocument();
  });
});

describe('App: saving in other units', () => {
  it('overwrites the saved city when it is saved again in other units', async () => {
    mockMinskWeather()
      .mockResolvedValueOnce(
        jsonResponse({
          results: [{ id: 625144, name: 'Minsk', latitude: 53.9, longitude: 27.57 }],
        }),
      )
      .mockResolvedValueOnce(jsonResponse({ current: { temperature_2m: 29.1, weather_code: 0 } }));
    const user = userEvent.setup();
    render(<App />);
    await searchFor('Minsk');
    await user.click(await screen.findByRole('button', { name: 'Save location' }));

    await user.click(screen.getByRole('radio', { name: /imperial/iu }));
    await user.click(screen.getByRole('button', { name: /search/iu }));
    await user.click(await screen.findByRole('button', { name: 'Update to °F' }));

    const savedList = screen.getByRole('region', { name: 'Saved locations' });
    expect(within(savedList).getAllByRole('listitem')).toHaveLength(1);
    expect(within(savedList).getByText('29°F')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Saved' })).toBeDisabled();
  });
});

describe('App: persistence', () => {
  it('keeps saved cities after a reload', async () => {
    mockMinskWeather();
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await searchFor('Minsk');
    await user.click(await screen.findByRole('button', { name: 'Save location' }));
    unmount();

    render(<App />);

    const savedList = screen.getByRole('region', { name: 'Saved locations' });
    expect(within(savedList).getByText('Minsk')).toBeInTheDocument();
    expect(within(savedList).getByText('-2°C')).toBeInTheDocument();
  });
});

describe('App: restoring after a reload', () => {
  it('loads weather for a restored city that has none', async () => {
    localStorage.setItem(
      'weather-dashboard:saved-locations',
      JSON.stringify([
        { id: 625144, name: 'Minsk', latitude: 53.9, longitude: 27.57, unit: 'metric' },
      ]),
    );
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      jsonResponse({ current: { temperature_2m: 4.4, weather_code: 0 } }),
    );

    render(<App />);

    const savedList = screen.getByRole('region', { name: 'Saved locations' });
    expect(within(savedList).getByRole('status')).toHaveTextContent(/refreshing/iu);
    expect(await within(savedList).findByText('4°C')).toBeInTheDocument();
  });
});

describe('App: error boundary', () => {
  it('replaces only the saved-locations area when it crashes', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Throw test error' }));

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
    expect(screen.queryByRole('region', { name: 'Saved locations' })).not.toBeInTheDocument();
    expect(screen.getByLabelText('City')).toBeInTheDocument();
    expect(screen.getByText(/see the current weather/iu)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(screen.getByRole('region', { name: 'Saved locations' })).toBeInTheDocument();
  });
});
