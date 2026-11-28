import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.config.ts';

// In CI, actions/configure-pages supplies the real origin and base path, so the same code
// works at <owner>.github.io/<repo>/ now and at the custom domain later with no edits.
// Markdown links like [contact](/contact) need the base path prefixed on GitHub Pages project sites.
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const rehypeBaseLinks = () => (tree) => {
  const walk = (n) => {
    if (n.type === 'element' && n.tagName === 'a' && typeof n.properties?.href === 'string' && /^\/(?!\/)/.test(n.properties.href)) n.properties.href = base + n.properties.href;
    n.children?.forEach(walk);
  };
  walk(tree);
};

export default defineConfig({
  markdown: { rehypePlugins: [rehypeBaseLinks] },
  site: process.env.SITE_URL || site.url,
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap()],
});
