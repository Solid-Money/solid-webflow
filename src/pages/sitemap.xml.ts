// The sitemap: every page below, then every blog post. Hand-written (the
// Webflow importer leaves this file alone).
import type { APIRoute } from 'astro';

import { collection } from '../lib/webflow';

const PAGES = [
  '/',
  '/vision',
  '/business',
  '/compare',
  '/fees',
  '/countries',
  '/ultra',
  '/prime',
  '/core',
  '/ai',
  '/about',
  '/app',
  '/refer',
  '/whats-new',
  '/blog',
  '/invite',
];

export const GET: APIRoute = ({ site }) => {
  const base = String(site).replace(/\/$/, '');
  const urls = [
    ...PAGES.map((path) => base + (path === '/' ? '' : path)),
    ...collection('blog-posts').map((post) => `${base}/post/${post.slug}`),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
