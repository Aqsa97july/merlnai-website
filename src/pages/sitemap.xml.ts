// sitemap.xml generated from the slug map (indexable pages only, with hreflang alternates).
import type { APIRoute } from 'astro';
import { ROUTES, LANGS, abs, type RouteKey } from '../i18n';

export const GET: APIRoute = () => {
  const urls = (Object.keys(ROUTES) as RouteKey[])
    .filter((k) => ROUTES[k].sitemap)
    .flatMap((k) => LANGS.map((lang) => {
      const order = lang === 'en' ? (['en', 'it'] as const) : (['it', 'en'] as const);
      const alts = order.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(ROUTES[k][l])}"/>`).join('');
      return `<url><loc>${abs(ROUTES[k][lang])}</loc>${alts}</url>`;
    }));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
