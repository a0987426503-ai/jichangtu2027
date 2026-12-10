import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE_ORIGIN = process.env.SITE_ORIGIN || 'https://jichangtu2027.top';

export default defineConfig({
  site: SITE_ORIGIN,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (pathname.startsWith('/go/')) return false;
        if (pathname === '/search/' || pathname === '/search') return false;
        if (pathname === '/404.html' || pathname === '/404/') return false;
        return true;
      },
      serialize(item) {
        item.lastmod = new Date('2026-12-10T00:00:00.000Z').toISOString();
        return item;
      },
    }),
  ],
});
