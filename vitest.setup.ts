// Adds custom jest-dom matchers (toBeInTheDocument, toHaveTextContent, ...) to Vitest's expect.
import '@testing-library/jest-dom/vitest';

// Every test starts with empty storage, so saved data never leaks between tests.
afterEach(() => {
  localStorage.clear();
});
