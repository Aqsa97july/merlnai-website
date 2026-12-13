// Localized slug map: the single source for URLs, hreflang pairs, the language switch,
// aria-current, breadcrumbs and the sitemap.
export const LANGS = ['en', 'it'] as const;
export type Lang = (typeof LANGS)[number];

export const ROUTES = {
  home: { en: '/en/', it: '/it/', sitemap: true, noindex: false },
  solutions: { en: '/en/solutions/', it: '/it/soluzioni/', sitemap: true, noindex: false },
  custom: { en: '/en/custom-solutions/', it: '/it/soluzioni-su-misura/', sitemap: true, noindex: false },
  about: { en: '/en/about/', it: '/it/chi-siamo/', sitemap: true, noindex: false },
  blog: { en: '/en/blog/', it: '/it/blog/', sitemap: true, noindex: false },
  contact: { en: '/en/contact/', it: '/it/contatti/', sitemap: true, noindex: false },
  // Legal pages stay noindex and out of the sitemap until the owner confirms lawyer approval.
  privacy: { en: '/en/privacy-policy/', it: '/it/privacy-policy/', sitemap: false, noindex: true },
  cookies: { en: '/en/cookie-policy/', it: '/it/cookie-policy/', sitemap: false, noindex: true },
  terms: { en: '/en/terms/', it: '/it/termini-e-condizioni/', sitemap: false, noindex: true },
  accessibility: { en: '/en/accessibility/', it: '/it/accessibilita/', sitemap: false, noindex: true },
  legalNotice: { en: '/en/legal-notice/', it: '/it/note-legali/', sitemap: false, noindex: true },
} as const;

export type RouteKey = keyof typeof ROUTES;
export const LEGAL_KEYS = ['privacy', 'cookies', 'terms', 'accessibility', 'legalNotice'] as const;
export type LegalKey = (typeof LEGAL_KEYS)[number];

export const path = (key: RouteKey, lang: Lang) => ROUTES[key][lang];
export const other = (lang: Lang): Lang => (lang === 'en' ? 'it' : 'en');
