import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { marked } from 'marked';

// SITE_URL is the public origin (no trailing slash), used for the canonical
// link and social cards. Set it at build time: SITE_URL=https://… npm run build
const SITE_URL = (process.env.SITE_URL || '').replace(/\/$/, '');

// the privacy policy lives in privacy.md and is rendered into
// privacy/index.html, so the page and the policy can't drift apart.
const policy = () => marked.parse(readFileSync(resolve(__dirname, 'privacy.md'), 'utf8'));

export default defineConfig({
  plugins: [{
    name: 'site-url',
    transformIndexHtml: (html) => {
      if (!SITE_URL) html = html.replace(/\s*<link rel="canonical"[^>]*>/, '');
      return html.replaceAll('%SITE_URL%', SITE_URL).replace('%PRIVACY_POLICY%', policy);
    },
  }],
  build: {
    target: 'es2022', cssMinify: true, assetsInlineLimit: 0,
    rollupOptions: { input: { main: resolve(__dirname, 'index.html'), privacy: resolve(__dirname, 'privacy/index.html') } },
  },
});
