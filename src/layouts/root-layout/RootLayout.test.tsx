import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { RootLayout } from './RootLayout';

function renderRootLayout(path = '/test') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path={path} element={<p>Child page</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe('RootLayout', () => {
  it('renders the top-level header', () => {
    renderRootLayout();
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('renders the child route inside main', () => {
    renderRootLayout();
    expect(within(screen.getByRole('main')).getByText('Child page')).toBeInTheDocument();
  });
});
