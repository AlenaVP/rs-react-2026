import { render, screen } from '@testing-library/react';
import type { SavedLocation } from '../../types/location';
import { SavedLocations } from './SavedLocations';

const location: SavedLocation = {
  id: 625144,
  name: 'Minsk',
  latitude: 53.9,
  longitude: 27.57,
  unit: 'metric',
  status: 'success',
  weather: { tempDeg: -1, code: 0, fetchedAtMs: Date.now() },
};

describe('SavedLocations', () => {
  it('shows an empty state when nothing is saved', () => {
    render(<SavedLocations locations={[]} dispatch={vi.fn()} />);
    expect(screen.getByText('No saved locations yet')).toBeInTheDocument();
    expect(screen.getByText('0 places')).toBeInTheDocument();
  });

  it('renders one list item per saved location', () => {
    const other = { ...location, id: 3094802, name: 'Kraków' };
    render(<SavedLocations locations={[location, other]} dispatch={vi.fn()} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('2 places')).toBeInTheDocument();
  });

  it('labels the section with its heading', () => {
    render(<SavedLocations locations={[location]} dispatch={vi.fn()} />);
    expect(screen.getByRole('region', { name: 'Saved locations' })).toBeInTheDocument();
    expect(screen.getByText('1 place')).toBeInTheDocument();
  });
});
