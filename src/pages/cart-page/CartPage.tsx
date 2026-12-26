import { Link } from 'react-router';
import { Message } from '../../components/message/Message';
import { PATH } from '../../routes/path';

export function CartPage() {
  return (
    <section>
      <h1>Cart</h1>
      <Message
        title="Your cart is empty"
        action={<Link to={PATH.products}>Browse products</Link>}
      />
    </section>
  );
}
