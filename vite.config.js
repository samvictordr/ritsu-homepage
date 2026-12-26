import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { marked } from 'marked';

// SITE_URL is the public origin (no trailing slash), used for the canonical
// link and social cards. Set it at build time: SITE_URL=https://… npm run build
const SITE_URL = (process.env.SITE_URL || '').replace(/\/$/, '');

// the privacy policy lives in privacy.md and is rendered into
// privacy/index.html, so the page and the policy can't drift apart.
const policy = () => marked.parse(readFileSync(resolve(__dirname, 'privacy.md'), 'utf8'));

// images and fonts in public/ keep their names between releases and are
// cached for hours, so every link to one gets ?v=<content hash>: a changed
// file gets a new URL and browsers fetch it straight away.
const ASSET = /\/(?:img|fonts)\/[\w.@-]+\.(?:webp|png|woff2)(?=["')\s,])/g;
const bust = (code) => code.replace(ASSET, (url) => {
  const file = resolve(__dirname, 'public' + url);
  if (!existsSync(file)) return url;
  return `${url}?v=${createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 8)}`;
});

export default defineConfig({
  plugins: [{
    name: 'site-url',
    transformIndexHtml: (html) => {
      if (!SITE_URL) html = html.replace(/\s*<link rel="canonical"[^>]*>/, '');
      return html.replaceAll('%SITE_URL%', SITE_URL).replace('%PRIVACY_POLICY%', policy);
    },
  }, {
    name: 'asset-versions',
    enforce: 'pre',
    transform: (code, id) => (/\.(css|js)$/.test(id) && !id.includes('node_modules') ? bust(code) : null),
    // the HTML is done last, on the written files: Vite rewrites srcset
    // lists late in its own build and would drop the versions.
    writeBundle(opts, bundle) {
      for (const name of Object.keys(bundle).filter((n) => n.endsWith('.html'))) {
        const file = resolve(opts.dir, name);
        writeFileSync(file, bust(readFileSync(file, 'utf8')));
      }
    },
  }],
  build: {
    target: 'es2022', cssMinify: true, assetsInlineLimit: 0,
    rollupOptions: { input: { main: resolve(__dirname, 'index.html'), privacy: resolve(__dirname, 'privacy/index.html') } },
  },
});
