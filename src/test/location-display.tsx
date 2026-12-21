import { useLocation } from 'react-router';

// Test helper: prints the current URL so tests can check it (MemoryRouter has no address bar).
export function LocationDisplay() {
  const { pathname, search } = useLocation();
  return (
    <div data-testid="location">
      {pathname}
      {search}
    </div>
  );
}
