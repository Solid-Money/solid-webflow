import { defineConfig } from 'astro/config';

// Static site. URLs match the Webflow site exactly: /vision, /post/<slug>,
// with no trailing slash (vercel.json serves /vision from vision.html).
export default defineConfig({
  site: 'https://www.solid.xyz',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Keep the imported markup byte-for-byte; inline scripts depend on it.
  compressHTML: false,
  devToolbar: { enabled: false },
});
