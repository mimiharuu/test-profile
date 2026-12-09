# Isabel Pionan: React Personal Profile (MOBPROG)

Built with React + Vite, React Router (HashRouter), Sass, CSS Modules and plain CSS.

## Run it

```bash
npm install
npm run dev      # development
npm run build    # production build in /dist
```

Deploy: push to a **public** GitHub repo, then import it on Vercel (build command `npm run build`, output `dist`)
or publish `dist` on GitHub Pages. Links use `#/` routes, so refreshing never gives a 404.

## Things to edit before submitting (marked TODO)

- `src/data/profile.js`: email, GitHub and LinkedIn links, senior high school entry, bio, skills.
- `src/assets/images/pic1-6.svg`: replace with your own photos (same file names, or update `src/data/gallery.js`).
- `src/assets/images/profile.svg`: replace with your own picture.
- `src/data/projects.js`: check the project descriptions and statuses.

## Checklist: where each requirement lives

| Requirement | File |
| --- | --- |
| let / const, arrow functions, modules, destructuring, JSX expressions | all `.jsx` files |
| Class component | `components/LegacyBadge.jsx` (used in `Home`, `About`, `ProjectCard`) |
| `.map()` lists | `App.jsx` (project cards, filters), `pages/Gallery.jsx`, `pages/Home.jsx` |
| Ternary operator | `ProjectCard.jsx`, `App.jsx`, `Header.jsx` |
| Spread operator | `withLogger.jsx`, `ContactForm.jsx`, `pages/Gallery.jsx` |
| JSX if statement | `ProjectCard.jsx` (before `return`) |
| Props and `props.children` | `ThemeContext.jsx`, `Card.jsx`, `ProjectCard.jsx` |
| Events and conditional rendering | `App.jsx` (filters, modal), `ContactForm.jsx` (reply email field) |
| Picture gallery (#13) | `pages/Gallery.jsx` + `components/GalleryItem.jsx` |
| Guestbook form (#14) | `components/ContactForm.jsx`: text, textarea, select, radio, checkbox, `onSubmit` alert |
| React Portals | `components/Modal.jsx` (`createPortal`) |
| Suspense and `React.lazy` | `App.jsx` |
| React Router | `App.jsx`, `Header.jsx`, `main.jsx` |
| `useTransition` | `App.jsx` (project filter) |
| `forwardRef` | `ContactForm.jsx` (`TextField`, `TextAreaField`) |
| Higher-Order Component | `components/withLogger.jsx` |
| Standard CSS and media queries | `styles/global.css`, `*.module.css` |
| Sass variables and nesting (APC Blue `#003366`, Gold `#F2A900`) | `styles/variables.scss`, `styles/theme.scss` |
| CSS Modules | `components/Header.module.css` and the other `*.module.css` files |
| CSS-in-JS | `ProjectCard.jsx`, `LegacyBadge.jsx`, `App.jsx` |
| useState | `ContactForm.jsx`, `App.jsx`, `pages/Gallery.jsx` |
| useEffect | `App.jsx` (tab title), `withLogger.jsx` (lifecycle log) |
| useContext | `App.jsx`, `Header.jsx` |
| useRef | `ContactForm.jsx` (focus Name field and invalid fields) |
| useReducer | `context/ThemeContext.jsx` |
| useCallback | `App.jsx` |
| useMemo | `App.jsx` (filtered projects) |

## Personal research features (Criterion 11)

1. **Remembered theme**: `localStorage` plus the device's `prefers-color-scheme`, with the sun/moon backgrounds cross-fading (`ThemeContext.jsx`, `global.css`).
2. **Generated music**: lo-fi background music made live with the Web Audio API, no audio files; bright by day and slower at night (`hooks/useAmbientMusic.js`).

## Resource documentation (Criterion 6)

React (react.dev), Vite, React Router, Sass, W3Schools React tutorials, MDN Web Audio API,
Fontsource (Fredoka and Nunito, SIL Open Font License). Icons are inline SVG drawn for this site.
Background illustrations were supplied with the project brief. The same list is in the site footer.

## Still yours to do

- Paste your repo and live URLs and the two public AI chat links into the spreadsheet.
- Run the official W3C validators on the live URL and screenshot the results.
