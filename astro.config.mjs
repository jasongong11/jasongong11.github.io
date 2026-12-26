import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.xuanjungong.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Addresses used by the previous version of the site.
  redirects: {
    '/repositories/': '/publications/',
    '/news/': '/',
    '/news/announcement_1/': '/research/brain/',
    '/news/announcement_2/': '/research/diffusion/',
    '/news/announcement_3/': '/research/choice/',
    '/news/announcement_4/': '/research/choice/',
    '/news/announcement_5/': '/',
  },
});
