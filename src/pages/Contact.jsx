import Card from '../components/Card.jsx';
import withLogger from '../components/withLogger.jsx';
import { profile } from '../data/profile.js';
import styles from './Contact.module.css';

// Inline SVG icons: drawn for this site, so there is nothing external to credit.
const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
    <rect x="2.5" y="5" width="19" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M3 7l9 7 9-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
    <path
      d="M12 2C6.5 2 2 6.5 2 12c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0022 12c0-5.5-4.5-10-10-10z"
      fill="currentColor"
    />
  </svg>
);

const Contact = () => (
  <Card size="md" title="Contact">
    <h1>Contact Me!</h1>
    <p className={styles.email}>
      Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
    </p>
    <ul className={styles.icons}>
      <li>
        <a href={`mailto:${profile.email}`} className={styles.iconLink} aria-label="Send me an email">
          <MailIcon />
        </a>
      </li>
      <li>
        <a href={profile.github} className={styles.iconLink} aria-label="My GitHub profile">
          <GithubIcon />
        </a>
      </li>
    </ul>
  </Card>
);

export default withLogger(Contact, 'Contact');
