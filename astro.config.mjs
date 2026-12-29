import { defineConfig } from 'astro/config';

// The public address of the site, used for canonical links, the sitemap and social previews.
// Vercel and Netlify both provide your primary domain automatically. Set SITE_URL to override it.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: process.env.SITE_URL || (vercel && `https://${vercel}`) || process.env.URL || 'https://creativeedgesolution.netlify.app',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Fonts stay as files: an embedded one would be blocked by the security policy in vercel.json.
  vite: { build: { assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined) } },
});
