import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import '@fontsource/fredoka/500.css';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/700.css';
import './styles/theme.scss';
import './styles/global.css';
import { ThemeProvider } from './context/ThemeContext.jsx';
import App from './App.jsx';

// HashRouter keeps the links working on GitHub Pages and Vercel without extra server setup.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </HashRouter>
  </StrictMode>
);
