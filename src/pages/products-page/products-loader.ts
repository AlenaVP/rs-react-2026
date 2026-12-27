import type { LoaderFunctionArgs } from 'react-router';
import { getProducts } from '../../api/products';

export async function productsLoader({ request }: LoaderFunctionArgs) {
  return { products: await getProducts(request.signal) };
}
