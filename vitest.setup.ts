// Adds custom jest-dom matchers (toBeInTheDocument, toHaveTextContent, ...) to Vitest's expect.
import '@testing-library/jest-dom/vitest';

// Undo vi.spyOn (for example, the fetch mock) after every test, so tests stay independent.
afterEach(() => {
  vi.restoreAllMocks();
});
