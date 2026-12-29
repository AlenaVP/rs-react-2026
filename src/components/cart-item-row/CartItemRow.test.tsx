import { render, screen } from '@testing-library/react';
import { backpack } from '../../test/fixtures';
import { resetCartStore } from '../../test/reset-cart-store';
import type { CartItem } from '../../store/cart-item';
import { CartItemRow } from './CartItemRow';

beforeEach(resetCartStore);

describe('CartItemRow', () => {
  it('disables decreasing button when the quantity is equal to 1', () => {
    const item: CartItem = { ...backpack, quantity: 1 };
    render(<CartItemRow item={item} />);
    expect(screen.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled();
  });

  it('shows the price and the quantity of the item', () => {
    const item: CartItem = { ...backpack, quantity: 2 };
    render(<CartItemRow item={item} />);
    expect(screen.getByText('$109.95 each')).toBeInTheDocument();
    expect(screen.getByText('$219.90')).toBeInTheDocument();
  });
});
