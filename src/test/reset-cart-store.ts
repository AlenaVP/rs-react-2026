import { useCartStore } from '../store/cart-store';

export function resetCartStore() {
  useCartStore.setState(useCartStore.getInitialState(), true);
}
