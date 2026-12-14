import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify(body));
}

async function searchFor(city: string): Promise<void> {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('City'), city);
  await user.click(screen.getByRole('button', { name: /search/iu }));
}

describe('App', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the heading and the search hint', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
    expect(screen.getByText(/search for a city/iu)).toBeInTheDocument();
  });

  it('shows the weather for the searched city', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        jsonResponse({
          results: [{ id: 625144, name: 'Minsk', latitude: 53.9, longitude: 27.57 }],
        }),
      )
      .mockResolvedValueOnce(jsonResponse({ current: { temperature_2m: -1.6, weather_code: 0 } }));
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
