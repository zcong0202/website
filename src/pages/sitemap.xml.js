// Sitemap for search engines (2026-12-11): every page the site builds. Listed in /robots.txt.
import { projects } from '../data/projects.js';
import { films } from '../data/films.js';

const SITE = 'https://congzheng.org';
export function GET() {
  const paths = ['/', '/projects/', '/media/', '/publications/', '/posts/', '/cv/',
    ...projects.map((p) => `/projects/${p.slug}/`), ...films.map((f) => `/media/${f.slug}/`)];
  const body = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + [...new Set(paths)].map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n') + '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
