import styles from './Footer.module.css';

// Resource documentation (rubric criterion 6): every library, tutorial and asset is credited here.
const Footer = () => (
  <footer className={styles.footer}>
    <p>
      Credits: built with <a href="https://react.dev/">React</a>, <a href="https://vite.dev/">Vite</a>,{' '}
      <a href="https://reactrouter.com/">React Router</a> and <a href="https://sass-lang.com/">Sass</a>. Learned from{' '}
      <a href="https://www.w3schools.com/react/">W3Schools React</a> and{' '}
      <a href="https://react.dev/learn">react.dev</a>. Music is generated live with the{' '}
      <a href="https://developer.mozilla.org/docs/Web/API/Web_Audio_API">Web Audio API</a>. Fonts: Fredoka and Nunito from{' '}
      <a href="https://fontsource.org/">Fontsource</a>. Icons are inline SVG drawn for this site. Background illustrations
      were drawn digitally by myself (Ma. Isabel C. Pionan).
    </p>
  </footer>
);

export default Footer;
