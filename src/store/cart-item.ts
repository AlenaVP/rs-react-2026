import type { Product } from '../api/products-contract';

export type CartItem = Pick<Product, 'id' | 'title' | 'price' | 'image'> & { quantity: number };
