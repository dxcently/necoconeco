// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://necoconeco.net',
  output: 'static',
  integrations: [svelte()],
  vite: { plugins: [tailwindcss()] },
});
