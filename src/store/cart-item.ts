import type { Product } from '../api/products-contract';

export type CartItem = Pick<Product, 'id' | 'title' | 'price' | 'image'> & { quantity: number };

export function isCartItem(value: unknown): value is CartItem {
  return (
    !!value &&
    typeof value === 'object' &&
    'id' in value &&
    typeof value.id === 'number' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'price' in value &&
    typeof value.price === 'number' &&
    'image' in value &&
    typeof value.image === 'string' &&
    'quantity' in value &&
    typeof value.quantity === 'number' &&
    Number.isInteger(value.quantity) &&
    value.quantity >= 1
  );
}
