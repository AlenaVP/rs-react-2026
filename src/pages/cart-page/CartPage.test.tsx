import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { resetCartStore } from '../../test/reset-cart-store';
import { PATH } from '../../routes/path';
import { useCartStore } from '../../store/cart-store';
import { backpack } from '../../test/fixtures';
import { CartPage } from './CartPage';

function renderCartPage() {
  render(
    <MemoryRouter>
      <CartPage />
    </MemoryRouter>,
  );
}

beforeEach(resetCartStore);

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

  it('changes the quantity and removes the item', async () => {
    const user = userEvent.setup();
    useCartStore.getState().addItem(backpack);
    renderCartPage();

    await user.click(screen.getByRole('button', { name: 'Increase quantity' }));
    expect(screen.getByLabelText('Quantity')).toHaveTextContent('2');
    expect(screen.getByText('$219.90')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Remove' }));
    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });
});
