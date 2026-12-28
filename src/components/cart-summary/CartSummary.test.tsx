import { MemoryRouter } from 'react-router';
import { act, render, screen } from '@testing-library/react';
import { PATH } from '../../routes/path';
import { useCartStore } from '../../store/cart-store';
import { backpack, tShirt } from '../../test/fixtures';
import { resetCartStore } from '../../test/reset-cart-store';
import { CartSummary } from './CartSummary';

type AppPath = (typeof PATH)[keyof typeof PATH];

function renderSummary(path: AppPath = PATH.products) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <CartSummary />
    </MemoryRouter>,
  );
}

beforeEach(resetCartStore);

describe('CartSummary', () => {
  it('shows the count and the total, and follows the cart', () => {
    const { addItem } = useCartStore.getState();
    addItem(backpack);
    renderSummary();

    expect(screen.getByText('1 item')).toBeInTheDocument();
    expect(screen.getByText('$109.95')).toBeInTheDocument();

    act(() => {
      addItem(backpack);
      addItem(tShirt);
    });

    expect(screen.getByText('3 items')).toBeInTheDocument();
    expect(screen.getByText('$242.20')).toBeInTheDocument();
  });

  it('shows the empty cart without a link to the cart on the CartPage', () => {
    renderSummary(PATH.cart);

    expect(screen.getByText('0 items')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'View cart' })).not.toBeInTheDocument();
  });
});
