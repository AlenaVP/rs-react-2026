import styles from './PageHeader.module.css';
import type { PageHeaderProps } from './page-header-props';

export function PageHeader({ eyebrow, title, visual, children }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      {visual}
      <h1 className={styles.title}>{title}</h1>
      {children}
    </header>
  );
}
