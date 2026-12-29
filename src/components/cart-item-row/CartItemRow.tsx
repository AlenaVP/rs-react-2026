import { useCartStore } from '../../store/cart-store';
import { formatPrice } from '../../utils/format-price';
import type { CartItemRowProps } from './cart-item-row-props';
import styles from './CartItemRow.module.css';

export function CartItemRow({ item }: CartItemRowProps) {
  const { id, title, price, image, quantity } = item;
  const changeQuantity = useCartStore((state) => state.changeQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <article className={styles.row}>
      <img className={styles.image} src={image} alt="" />
      <div className={styles.info}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.price}>{formatPrice(price)} each</p>
      </div>
      <div className={styles.quantity}>
        <button
          type="button"
          aria-label="Decrease quantity"
          disabled={quantity === 1}
          onClick={() => changeQuantity(id, -1)}
        >
          -
        </button>
        <output aria-label="Quantity">{quantity}</output>
        <button type="button" aria-label="Increase quantity" onClick={() => changeQuantity(id, 1)}>
          +
        </button>
      </div>
      <p className={styles.total}>{formatPrice(price * quantity)}</p>
      <button className={styles.remove} type="button" onClick={() => removeItem(id)}>
        Remove
      </button>
    </article>
  );
}
