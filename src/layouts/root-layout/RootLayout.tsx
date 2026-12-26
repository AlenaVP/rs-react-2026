import { Outlet, useNavigation } from 'react-router';
import { Header } from '../../components/header/Header';
import { Loader } from '../../components/loader/Loader';
import styles from './RootLayout.module.css';

export function RootLayout() {
  const { state } = useNavigation();

  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        {state === 'loading' ? <Loader label="Loading…" /> : <Outlet />}
      </main>
    </div>
  );
}
