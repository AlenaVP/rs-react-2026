import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { products } from '../../test/fixtures';
import { mockFetch, jsonResponse } from '../../test/mock-fetch';
import { renderApp } from '../../test/render-app';

describe('ProductsPage', () => {
  it('shows an error and loads the products after "Try again"', async () => {
    const user = userEvent.setup();
    // React Router logs an error to the console
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mockFetch(jsonResponse(null, 500), jsonResponse(products));
    renderApp();

    expect(await screen.findByRole('alert')).toHaveTextContent('Server error (500)');
    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByRole('heading', { name: 'Backpack' })).toBeInTheDocument();
  });

  it('shows the loader and then the products', async () => {
    mockFetch(jsonResponse(products));
    renderApp();

    expect(screen.getByText('Loading products…')).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Backpack' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'T-shirt' })).toBeInTheDocument();
  });
});
