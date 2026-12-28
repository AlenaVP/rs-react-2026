import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { ThemeProvider } from '../context/ThemeProvider';
import { PATH } from '../routes/path';
import { routes } from '../routes/routes';

export function renderApp(path: string = PATH.products) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>,
  );
}
