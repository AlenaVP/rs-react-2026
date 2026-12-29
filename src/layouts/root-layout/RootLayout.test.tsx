import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, Link, RouterProvider } from 'react-router';
import { ThemeProvider } from '../../context/ThemeProvider';
import { RootLayout } from './RootLayout';

function renderRootLayout() {
  const router = createMemoryRouter([
    {
      element: <RootLayout />,
      children: [
        { index: true, element: <Link to="/slow">Open slow page</Link> },
        { path: '/slow', loader: () => new Promise(() => {}), element: <p>Slow page</p> },
      ],
    },
  ]);
  render(
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>,
  );
}

describe('RootLayout', () => {
  it('renders the top-level header', () => {
    renderRootLayout();
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('renders the child route inside main', () => {
    renderRootLayout();
    const main = within(screen.getByRole('main'));
    expect(main.getByRole('link', { name: 'Open slow page' })).toBeInTheDocument();
  });

  it('shows the loader while the next page is loading', async () => {
    const user = userEvent.setup();
    renderRootLayout();

    await user.click(screen.getByRole('link', { name: 'Open slow page' }));

    expect(await screen.findByRole('status')).toHaveTextContent('Loading…');
    expect(screen.queryByRole('link', { name: 'Open slow page' })).not.toBeInTheDocument();
  });

  it('keeps the page while the same address is loading again', async () => {
    const user = userEvent.setup();
    let calls = 0;
    const router = createMemoryRouter([
      {
        Component: RootLayout,
        children: [
          {
            index: true,
            loader: () => (++calls === 1 ? null : new Promise(() => {})),
            element: <Link to="/">Reload</Link>,
            hydrateFallbackElement: <p>First load</p>,
          },
        ],
      },
    ]);
    render(
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>,
    );

    await user.click(await screen.findByRole('link', { name: 'Reload' }));

    expect(screen.getByRole('link', { name: 'Reload' })).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
