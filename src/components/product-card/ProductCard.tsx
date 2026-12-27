import { useCartStore } from '../../store/cart-store';
import { formatPrice } from '../../utils/format-price';
import type { ProductCardProps } from './product-card-props';
import styles from './ProductCard.module.css';

export function ProductCard({ product }: ProductCardProps) {
  const { id, title, price, image } = product;
  const addItem = useCartStore((state) => state.addItem);
  const isInCart = useCartStore((state) => state.items.some((item) => item.id === id));

  return (
    <article className={styles.card}>
      <div className={styles.image}>
        <img src={image} alt="" />
        {isInCart && (
          <span className={styles.badge}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3.5 8.5l3 3 6-7" />
            </svg>
            <span className="visually-hidden">In cart</span>
          </span>
        )}
      </div>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.price}>{formatPrice(price)}</p>
      <button
        className={styles.button}
        type="button"
        aria-label="Add to cart"
        onClick={() => addItem(product)}
      >
        Add to cart
      </button>
    </article>
  );
}
