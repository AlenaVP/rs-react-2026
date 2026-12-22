import { Link, NavLink } from 'react-router';
import { PATH } from '../../routes/path';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} to="/">
          Character <span className={styles.accent}>Catalog</span>
        </Link>
        <nav aria-label="Main">
          <ul className={styles.list}>
            <li>
              <NavLink className={styles.link} to={PATH.charactersStart}>
                Characters
              </NavLink>
            </li>
            <li>
              <NavLink className={styles.link} to={PATH.about}>
                About
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
