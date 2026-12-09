import { createContext, useEffect, useReducer } from 'react';

export const ThemeContext = createContext({ mode: 'light', dispatch: () => {} });

const STORAGE_KEY = 'isabel-theme';

// useReducer: every theme change is an action
const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE':
      return { mode: state.mode === 'light' ? 'dark' : 'light' };
    case 'SET':
      return { mode: action.mode };
    default:
      return state;
  }
};

// Remembered choice first, then the device preference, then light.
const getInitialState = () => {
  let saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    saved = null;
  }
  if (saved === 'light' || saved === 'dark') return { mode: saved };
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  return { mode: prefersDark ? 'dark' : 'light' };
};

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, undefined, getInitialState);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.mode);
    try {
      localStorage.setItem(STORAGE_KEY, state.mode);
    } catch (error) {
      /* storage may be blocked; the theme still works for this visit */
    }
  }, [state.mode]);

  return <ThemeContext.Provider value={{ mode: state.mode, dispatch }}>{children}</ThemeContext.Provider>;
};
