import { Outlet } from 'react-router';
import { Header } from '../../components/header/Header';
import styles from './RootLayout.module.css';

export function RootLayout() {
  return (
    <div className={styles.layout}>
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
