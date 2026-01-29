
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Stellt sicher, dass process.env.API_KEY in der App funktioniert
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY)
  }
});
