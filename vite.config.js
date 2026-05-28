import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite uses this React plugin for JSX support and a better development experience.
export default defineConfig({
  plugins: [react()],
});
