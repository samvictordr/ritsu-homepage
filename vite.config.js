import { defineConfig } from 'vite';

// SITE_URL is the public origin (no trailing slash), used for the canonical
// link and social cards. Set it at build time: SITE_URL=https://… npm run build
const SITE_URL = (process.env.SITE_URL || '').replace(/\/$/, '');

export default defineConfig({
  plugins: [{
    name: 'site-url',
    transformIndexHtml: (html) => {
      if (!SITE_URL) html = html.replace(/\s*<link rel="canonical"[^>]*>/, '');
      return html.replaceAll('%SITE_URL%', SITE_URL);
    },
  }],
  build: { target: 'es2022', cssMinify: true, assetsInlineLimit: 0 },
});
