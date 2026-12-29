import { services } from '../data/services.js';
import { getPosts } from '../data/posts.js';

export async function GET({ site }) {
  const posts = await getPosts();
  const pages = [
    ...['/', ...services.map((s) => `/services/${s.slug}`), '/blog', '/privacy'].map((path) => ({ path })),
    // Articles carry the date they were last changed.
    ...posts.map((p) => ({ path: `/blog/${p.id}`, date: (p.data.updated ?? p.data.date).toISOString().slice(0, 10) })),
  ];
  const urls = pages.map(({ path, date }) => `  <url><loc>${new URL(path, site).href}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
