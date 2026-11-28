import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.config.ts';

// In CI, actions/configure-pages supplies the real origin and base path, so the same code
// works at <owner>.github.io/<repo>/ now and at the custom domain later with no edits.
export default defineConfig({
  site: process.env.SITE_URL || site.url,
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap()],
});
