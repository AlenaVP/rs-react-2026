import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { SearchState, WeatherResult } from '../../types/search-state';
import type { Unit } from '../../types/unit';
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

function renderResult(state: SearchState, savedUnit?: Unit, onSave = vi.fn()) {
  render(<SearchResult state={state} savedUnit={savedUnit} onSave={onSave} />);
  return onSave;
}

describe('SearchResult', () => {
  it('shows a hint before the first search', () => {
    renderResult({ status: 'idle' });
    expect(screen.getByText(/search for a city/iu)).toBeInTheDocument();
  });

  it('shows a loading status', () => {
    renderResult({ status: 'loading' });
    expect(screen.getByRole('status')).toHaveTextContent(/loading/iu);
  });

  it('shows the error message as an alert', () => {
    renderResult({ status: 'error', error: 'City not found' });
    expect(screen.getByRole('alert')).toHaveTextContent('City not found');
  });

  it('shows the weather card on success', () => {
    renderResult({ status: 'success', result });
    expect(screen.getByRole('heading', { name: 'Kraków' })).toBeInTheDocument();
    expect(screen.getByText('Lesser Poland, Poland')).toBeInTheDocument();
    expect(screen.getByText('3°C')).toBeInTheDocument();
    expect(screen.getByText(/overcast/iu)).toBeInTheDocument();
  });

  it('passes the result to onSave when Save is pressed', async () => {
    const user = userEvent.setup();
    const onSave = renderResult({ status: 'success', result });

    await user.click(screen.getByRole('button', { name: 'Save location' }));

    expect(onSave).toHaveBeenCalledWith(result);
  });

  it('disables Save when the city is saved in the same units', () => {
    renderResult({ status: 'success', result }, 'metric');
    expect(screen.getByRole('button', { name: 'Saved' })).toBeDisabled();
  });

  it('offers to update a city saved in other units', async () => {
    const user = userEvent.setup();
    const onSave = renderResult({ status: 'success', result }, 'imperial');

    await user.click(screen.getByRole('button', { name: 'Update to °C' }));

    expect(onSave).toHaveBeenCalledWith(result);
  });
});
