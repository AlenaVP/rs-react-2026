import { Link } from 'react-router';
import { CartItemRow } from '../../components/cart-item-row/CartItemRow';
import { Message } from '../../components/message/Message';
import { PATH } from '../../routes/path';
import { useCartStore } from '../../store/cart-store';
import styles from './CartPage.module.css';

export function CartPage() {
  const items = useCartStore((state) => state.items);

  return (
    <section>
      <h1>Cart</h1>
      {items.length === 0 ? (
        <Message
          title="Your cart is empty"
          action={<Link to={PATH.products}>Browse products</Link>}
        />
      ) : (
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.id}>
              <CartItemRow item={item} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
