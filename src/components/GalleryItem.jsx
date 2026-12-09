import styles from './GalleryItem.module.css';

// One picture "window" in the gallery. The whole picture is a button that opens the preview.
const GalleryItem = ({ src, alt, caption, onOpen }) => (
  <figure className={styles.item}>
    <div className={styles.bar} />
    <button type="button" className={styles.button} onClick={onOpen} aria-label={`Open ${caption}`}>
      <img src={src} alt={alt} width="600" height="600" loading="lazy" className={styles.image} />
    </button>
    <figcaption className={styles.caption}>{caption}</figcaption>
  </figure>
);

export default GalleryItem;
