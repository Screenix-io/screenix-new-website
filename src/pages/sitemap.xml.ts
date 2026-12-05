// Simple sitemap of every public page.
import { apps, industries } from '../lib/content';
const pages = ['/', '/apps', '/how-it-works', '/samsung-spatial-content', '/work', '/partners', '/about', '/contact', '/blueprint', '/privacy',
  ...apps.map((a) => `/apps/${a.slug}`), ...industries.map((i) => `/industries/${i.slug}`)];
export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>https://screenix.io${p}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
