import { render, screen } from '@testing-library/react';
import { AboutPage } from './AboutPage';

describe('AboutPage', () => {
  it('renders the page title as the only h1', () => {
    render(<AboutPage />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole('heading', { level: 1, name: /Character catalog/iu }),
    ).toBeInTheDocument();
  });

  it('shows the author', () => {
    render(<AboutPage />);
    expect(screen.getByRole('heading', { name: 'Alena' })).toBeInTheDocument();
  });

  it('links to the RS School React course', () => {
    render(<AboutPage />);
    expect(screen.getByRole('link', { name: /rs school react course/iu })).toHaveAttribute(
      'href',
      'https://rs.school/courses/reactjs',
    );
  });
});
