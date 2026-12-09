import { useCallback, useState } from 'react';
import GalleryItem from '../components/GalleryItem.jsx';
import Modal from '../components/Modal.jsx';
import withLogger from '../components/withLogger.jsx';
import { pictures } from '../data/gallery.js';
import styles from './Gallery.module.css';

const Gallery = () => {
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <div className={styles.wrapper}>
      <h1 className="sr-only">Picture gallery</h1>
      <div className={styles.grid}>
        {pictures.map((picture) => (
          <GalleryItem key={picture.id} {...picture} onOpen={() => setSelected(picture)} />
        ))}
      </div>
      {selected ? (
        <Modal title={selected.caption} onClose={closeModal}>
          <img src={selected.src} alt={selected.alt} width="600" height="600" className={styles.preview} />
        </Modal>
      ) : null}
    </div>
  );
};

export default withLogger(Gallery, 'Gallery');
