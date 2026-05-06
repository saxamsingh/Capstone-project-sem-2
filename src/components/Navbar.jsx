import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { favorites } = useFavorites();

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo}>
        <span className={styles.logoIcon}>⌂</span>
        <span>Nest<span className={styles.accent}>Finder</span></span>
      </Link>

      <ul className={styles.links}>
        <li><NavLink to="/" end className={({ isActive }) => isActive ? styles.active : ''}>Home</NavLink></li>
        <li><NavLink to="/listings" className={({ isActive }) => isActive ? styles.active : ''}>Listings</NavLink></li>
        <li>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? styles.active : ''}>
            Saved
            {favorites.length > 0 && (
              <span className={styles.badge}>{favorites.length}</span>
            )}
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
