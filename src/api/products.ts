import { getJson } from './get-json';
import type { Product } from './products-contract';

const API_URL = 'https://fakestoreapi.com/products';

export function getProducts(signal?: AbortSignal): Promise<Product[]> {
  return getJson<Product[]>(API_URL, signal);
}
