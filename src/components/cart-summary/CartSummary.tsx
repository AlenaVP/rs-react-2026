import { Link, useLocation } from 'react-router';
import { selectCount, selectTotal, useCartStore } from '../../store/cart-store';
import styles from './CartSummary.module.css';
import { formatPrice } from '../../utils/format-price';
import { PATH } from '../../routes/path';

export function CartSummary() {
  const count = useCartStore(selectCount);
  const total = useCartStore(selectTotal);
  const { pathname } = useLocation();

  return (
    <div className={styles.sticky}>
      <aside className={styles.summary} aria-label="Cart summary">
        <p className={styles.count} aria-live="polite">
          {count === 1 ? '1 item' : `${count} items`}
        </p>
        <p className={styles.total}>{formatPrice(total)}</p>
        {pathname !== PATH.cart && (
          <Link className={styles.link} to={PATH.cart}>
            View cart
          </Link>
        )}
      </aside>
    </div>
  );
}
