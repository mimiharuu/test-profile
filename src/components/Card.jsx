import styles from './Card.module.css';

// A "window" card from the design: a coloured bar on top, content below.
// props.children is the content; size picks the maximum width.
const Card = ({ children, size = 'md', title = '' }) => (
  <section className={`${styles.card} ${styles[size]}`}>
    <div className={styles.bar}>{title ? <span className={styles.title}>{title}</span> : null}</div>
    <div className={styles.body}>{children}</div>
  </section>
);

export default Card;
