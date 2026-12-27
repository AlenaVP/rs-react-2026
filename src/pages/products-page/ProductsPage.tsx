import { useLoaderData } from 'react-router';
import { ProductCard } from '../../components/product-card/ProductCard';
import type { productsLoader } from './products-loader';
import styles from './ProductsPage.module.css';

export function ProductsPage() {
  const { products } = useLoaderData<typeof productsLoader>();

  return (
    <>
      <h1>Products</h1>
      <ul className={styles.list}>
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </>
  );
}
