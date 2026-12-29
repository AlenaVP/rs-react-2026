import userEvent from '@testing-library/user-event';
import { resetCartStore } from '../../test/reset-cart-store';
import { ProductCard } from './ProductCard';
import { backpack } from '../../test/fixtures';
import { render, screen } from '@testing-library/react';
import { useCartStore } from '../../store/cart-store';

beforeEach(resetCartStore);

describe('ProductCard', () => {
  it('adds the product to the cart and marks the card', async () => {
    const user = userEvent.setup();
    render(<ProductCard product={backpack} />);
    expect(screen.queryByText('In cart')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Add to cart' }));

    expect(screen.queryByText('In cart')).toBeInTheDocument();
    expect(useCartStore.getState().items).toHaveLength(1);
  });

  it('renders the heading and the price', () => {
    render(<ProductCard product={backpack} />);
    expect(screen.getByRole('heading', { level: 2, name: 'Backpack' })).toBeInTheDocument();
    expect(screen.queryByText('$109.95')).toBeInTheDocument();
  });
});
