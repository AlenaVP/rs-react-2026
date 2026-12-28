import { createBrowserRouter, RouterProvider } from 'react-router';
import { ThemeProvider } from './context/ThemeProvider';
import { routes } from './routes/routes';

const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL });

export function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
