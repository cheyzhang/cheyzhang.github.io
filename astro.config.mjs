// @ts-check
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://cheyzhang.github.io',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Red Hat Display',
      cssVariable: '--font-redhat',
      weights: [400, 500, 700, 900],
      styles: ['normal', 'italic'],
      fallbacks: ['sans-serif'],
    },
  ],
});
