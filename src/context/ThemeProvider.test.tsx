import userEvent from '@testing-library/user-event';
import { render, screen } from '@testing-library/react';
import { useTheme } from './theme-context';
import { ThemeProvider } from './ThemeProvider';

function ThemeButton() {
  const { theme, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}>{theme}</button>;
}

beforeEach(() => {
  localStorage.clear();
});

describe('ThemeProvider', () => {
  it('switches the theme of the whole document and saves it', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeButton />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'light' }));

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('mini-shop:theme')).toBe('dark');
  });
});
