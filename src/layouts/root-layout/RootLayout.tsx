import { Outlet, useLocation, useNavigation } from 'react-router';
import { Header } from '../../components/header/Header';
import { Loader } from '../../components/loader/Loader';
import styles from './RootLayout.module.css';
import { CartSummary } from '../../components/cart-summary/CartSummary';

export function RootLayout() {
  const { pathname } = useLocation();
  const navigation = useNavigation();
  const isLeavingPage = navigation.state === 'loading' && navigation.location.pathname !== pathname;

  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        {isLeavingPage ? <Loader label="Loading…" /> : <Outlet />}
      </main>
      <CartSummary />
    </div>
  );
}
