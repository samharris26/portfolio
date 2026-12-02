// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://samharris.xyz',
  integrations: [sitemap({ filter: (p) => !p.includes('/404') && !p.includes('/cv-print') })],
  build: { inlineStylesheets: 'auto' },
});
