import { useLocation, Link } from 'react-router';
import { PageHeader } from '../../components/page-header/PageHeader';
import { PATH } from '../../routes/path';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <article className={styles.page}>
      <PageHeader
        eyebrow="Error 404"
        title="This page drifted into another dimension"
        visual={
          <p className={styles.code} aria-hidden="true">
            404
          </p>
        }
      >
        <p className={styles.lead}>
          Nothing lives at <code className={styles.path}>{pathname}</code>. Check the address or go
          back to the list.
        </p>
      </PageHeader>

      <div className={styles.actions}>
        <Link className={`${styles.action} ${styles.actionPrimary}`} to={PATH.charactersStart}>
          Back to characters →
        </Link>
        <Link className={`${styles.action} ${styles.actionSecondary}`} to={PATH.about}>
          About
        </Link>
      </div>
    </article>
  );
}
