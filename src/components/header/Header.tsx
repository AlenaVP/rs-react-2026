import { Link, NavLink } from 'react-router';
import { useTheme } from '../../context/theme-context';
import { PATH } from '../../routes/path';
import styles from './Header.module.css';

const MOON = 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z';
const SUN =
  'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1.4 1.4 M17.6 17.6L19 19 M5 19l1.4-1.4 M17.6 6.4L19 5';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === 'light' ? 'dark' : 'light';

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
        <button
          className={styles.themeButton}
          type="button"
          aria-label={`Switch to ${nextTheme} theme`}
          onClick={toggleTheme}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={theme === 'light' ? MOON : SUN} />
          </svg>
        </button>
      </div>
    </header>
  );
}
