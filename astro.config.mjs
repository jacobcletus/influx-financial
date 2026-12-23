// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.influxfinancial.com.au',
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        // Keep thank-you / utility pages out of the sitemap
        !page.includes('/thank-you'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    // Emit about.html, not about/index.html. Cloudflare Pages serves
    // about.html at /about with no redirect; the folder form answers
    // /about with a redirect to /about/, which made every canonical,
    // sitemap URL and internal link point at a redirect.
    format: 'file',
    inlineStylesheets: 'auto',
  },
});
