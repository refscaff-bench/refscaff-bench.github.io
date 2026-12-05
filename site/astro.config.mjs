import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  site: 'https://refscaff-bench.github.io',
  outDir: '../dist',
  vite: {
    plugins: [tailwindcss()],
  },
});
