import Card from '../components/Card.jsx';
import LegacyBadge from '../components/LegacyBadge.jsx';
import withLogger from '../components/withLogger.jsx';
import { profile } from '../data/profile.js';
import profilePicture from '../assets/images/profile.svg';
import styles from './About.module.css';

const About = () => {
  const { bio, interests, education, softSkills, hardSkills } = profile;

  return (
    <Card size="lg" title="About me">
      <div className={styles.top}>
        <img
          src={profilePicture}
          alt={`Portrait of ${profile.nickname} (placeholder)`}
          width="240"
          height="240"
          className={styles.picture}
        />
        <div>
          <h1>Get to Know me!</h1>
          <p>
            <LegacyBadge label={`${profile.program} · ${profile.year} · ${profile.school}`} />
          </p>
          {bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2>My Interests</h2>
          <p>{interests}</p>
        </div>
      </div>

      <div className={styles.bottom}>
        <section className={styles.column}>
          <h2>Education</h2>
          <ul>
            {education.map(({ program, school }) => (
              <li key={program} className={styles.school}>
                <strong>{program}</strong>
                <br />
                {school}
              </li>
            ))}
          </ul>
        </section>
        <section className={styles.column}>
          <h2>Soft Skills</h2>
          <ul className={styles.skills}>
            {softSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <h2>Hard Skills</h2>
          <ul className={styles.skills}>
            {hardSkills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>
      </div>
    </Card>
  );
};

export default withLogger(About, 'About');
