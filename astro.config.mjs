import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://madamerose.vercel.app',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
