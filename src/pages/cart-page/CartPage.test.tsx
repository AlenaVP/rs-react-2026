import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { CartPage } from './CartPage';
import { PATH } from '../../routes/path';

function renderCartPage(path = '/cart') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <CartPage />
    </MemoryRouter>,
  );
}

describe('CartPage', () => {
  it('shows the empty cart with a link to the products', () => {
    renderCartPage();
    expect(screen.getByRole('heading', { level: 1, name: 'Cart' })).toBeInTheDocument();
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse products' })).toHaveAttribute(
      'href',
      PATH.products,
    );
  });
});
