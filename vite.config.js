import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' lets the built site work on Vercel, GitHub Pages, or any sub-folder.
export default defineConfig({
  base: './',
  plugins: [react()],
});
