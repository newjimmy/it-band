import { solutions } from '../data/solutions';
export const prerender = true;
export function GET() {
  const paths = ['/', '/solutions/', '/services/', '/advisory/', '/work/', '/approach/', '/contact/', ...solutions.map(s => `/solutions/${s.slug}/`)];
  const entries = paths.map(path => `<url><loc>https://it-band.net${path}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
