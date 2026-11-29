import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { NOINDEX_PATHS } from './src/data/noindex.js';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.startupyeti.com',
  trailingSlash: 'never',
  build: {
    format: 'file'
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/debug') &&
        // noindexed utility pages (Summit design)
        !/\/(search|404)$/.test(new URL(page).pathname) &&
        !page.includes('/admin') &&
        !page.includes('/sales/') &&
        !page.includes('/trends/') &&
        !page.includes('/content-marketing/') &&
        !page.includes('/customer-experience/') &&
        !page.includes('/employment/') &&
        !page.includes('/leadership/') &&
        !page.includes('/wellbeing/') &&
        // noindexed pages must not appear in the sitemap
        !NOINDEX_PATHS.has(new URL(page).pathname.replace(/\/$/, '')),
      changefreq: 'weekly',
      priority: 0.7,
    })
  ],
});