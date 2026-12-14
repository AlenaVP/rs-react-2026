import { render, screen } from '@testing-library/react';
import type { WeatherResult } from '../../types/search-state';
import { SearchResult } from './SearchResult';

const result: WeatherResult = {
  id: 3094802,
  name: 'Kraków',
  latitude: 50.06,
  longitude: 19.94,
  country: 'Poland',
  region: 'Lesser Poland',
  unit: 'metric',
  weather: { tempDeg: 2.7, code: 3, fetchedAtMs: Date.now() },
};

describe('SearchResult', () => {
  it('shows a hint before the first search', () => {
    render(<SearchResult state={{ status: 'idle' }} />);
    expect(screen.getByText(/search for a city/iu)).toBeInTheDocument();
  });

  it('shows a loading status', () => {
    render(<SearchResult state={{ status: 'loading' }} />);
    expect(screen.getByRole('status')).toHaveTextContent(/loading/iu);
  });

  it('shows the error message as an alert', () => {
    render(<SearchResult state={{ status: 'error', error: 'City not found' }} />);
    expect(screen.getByRole('alert')).toHaveTextContent('City not found');
  });

  it('shows the weather card on success', () => {
    render(<SearchResult state={{ status: 'success', result }} />);
    expect(screen.getByRole('heading', { name: 'Kraków' })).toBeInTheDocument();
    expect(screen.getByText('Lesser Poland, Poland')).toBeInTheDocument();
    expect(screen.getByText('3°C')).toBeInTheDocument();
    expect(screen.getByText(/overcast/iu)).toBeInTheDocument();
  });
});
