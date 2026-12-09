import { useContext } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext.jsx';
import useAmbientMusic from '../hooks/useAmbientMusic.js';
import styles from './Header.module.css';

const navItems = [
  { to: '/', label: 'home' },
  { to: '/about', label: 'about' },
  { to: '/projects', label: 'projects' },
  { to: '/gallery', label: 'gallery' },
  { to: '/contact', label: 'contact' },
  { to: '/feedback', label: 'feedback' },
];

// Top controls from the design: dark/light toggle and music, plus page links on inner pages.
const Header = () => {
  const { mode, dispatch } = useContext(ThemeContext);
  const { playing, toggle } = useAmbientMusic(mode);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <header className={styles.header}>
      <div className={styles.controls}>
        <button
          type="button"
          className="btn"
          onClick={() => dispatch({ type: 'TOGGLE' })}
          aria-label={mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {mode === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
        <button type="button" className="btn" onClick={toggle} aria-pressed={playing}>
          {playing ? 'Music: on' : 'Music: off'}
        </button>
      </div>
      {isHome ? null : (
        <nav aria-label="Main" className={styles.nav}>
          <ul>
            {navItems.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} end className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
