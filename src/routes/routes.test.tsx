import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from '../test/render-app';
import { PATH } from './path';
import { mockFetchAlways } from '../test/mock-fetch';
import { products } from '../test/fixtures';

beforeEach(() => {
  mockFetchAlways(products);
});

describe('routes', () => {
  it.each([
    [PATH.products, 'Products'],
    [PATH.cart, 'Cart'],
    ['/unknown/page', 'Page not found'],
  ])('%s shows the "%s" page inside the layout', async (path, heading) => {
    renderApp(path);

    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
  });

  it('opens the cart from the header', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(await screen.findByRole('link', { name: 'Cart' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Cart' })).toBeInTheDocument();
  });
});
