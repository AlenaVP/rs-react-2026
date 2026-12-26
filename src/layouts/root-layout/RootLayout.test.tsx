import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, Link, RouterProvider } from 'react-router';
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
  render(<RouterProvider router={router} />);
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
});
