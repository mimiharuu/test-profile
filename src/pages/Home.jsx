import { Link } from 'react-router-dom';
import Card from '../components/Card.jsx';
import LegacyBadge from '../components/LegacyBadge.jsx';
import { profile } from '../data/profile.js';
import styles from './Home.module.css';

const links = [
  { to: '/about', label: 'about' },
  { to: '/projects', label: 'projects' },
  { to: '/gallery', label: 'gallery' },
  { to: '/contact', label: 'contact' },
  { to: '/feedback', label: 'feedback' },
];

const Home = () => (
  <Card size="sm" title="Welcome">
    <div className={styles.hello}>
      <h1 className={styles.heading}>hello!</h1>
      <p>
        I’m {profile.fullName}.
      </p>
      <p>
        <LegacyBadge label={`${profile.program} · ${profile.year}`} tone="solid" />
      </p>
      <nav aria-label="Pages">
        <ul className={styles.links}>
          {links.map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className="btn">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </Card>
);

export default Home;
