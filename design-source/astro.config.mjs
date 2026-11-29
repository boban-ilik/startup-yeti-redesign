// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// URLs match the live site: /startup, /startup/rule-of-40, /calculator (no trailing slash).
export default defineConfig({
  site: 'https://www.startupyeti.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [mdx(), sitemap()],
});
