import { render, screen } from '@testing-library/react';
import { Loader } from './Loader';

describe('Loader', () => {
  it('announces the loading label as a status', () => {
    render(<Loader label="Loading…" />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading…');
  });
});
