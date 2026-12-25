import { Link, NavLink } from 'react-router';
import { PATH } from '../../routes/path';
import styles from './Header.module.css';

export function Header() {
  return (
    <header>
      <div className={styles.inner}>
        <Link className={styles.logo} to={PATH.products}>
          <img className={styles.logoImg} src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" />
          Mini-shop
        </Link>
        <nav aria-label="Main">
          <ul className={styles.list}>
            <li>
              <NavLink className={styles.link} to={PATH.products}>
                Products
              </NavLink>
            </li>
            <li>
              <NavLink className={styles.link} to={PATH.cart}>
                Cart
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
