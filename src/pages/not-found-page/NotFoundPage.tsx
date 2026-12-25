import { Link, useLocation } from 'react-router';
import styles from './NotFoundPage.module.css';
import { Message } from '../../components/message/Message';
import { PATH } from '../../routes/path';

export function NotFoundPage() {
  const { pathname } = useLocation();
  return (
    <section className={styles.page}>
      <h1>Page not found</h1>
      <Message
        title={`There is nothing at ${pathname}`}
        text="Check the address for typos."
        action={<Link to={PATH.products}>Back to products</Link>}
      />
    </section>
  );
}
