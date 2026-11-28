// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://liamkeaton.com',
  // Keep the old Jekyll URLs (e.g. /writing/japan/) working.
  trailingSlash: 'always',
  integrations: [sitemap()],
});
