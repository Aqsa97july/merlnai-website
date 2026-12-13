// JSON-LD builders. Only facts that exist on the page or in site.config.ts; unknown facts are omitted
// (never emitted as brackets), and FAQ answers that are still [placeholders] are left out of FAQPage.
import { t, abs, path, type Lang, type RouteKey } from '../i18n';
import { site } from '../site.config';

const ctx = 'https://schema.org';
const isPlaceholder = (s: string) => /^\s*\[.*\]\s*$/.test(s);

export const organization = (description: string) => ({
  '@context': ctx, '@type': 'Organization', '@id': `${site.url}/#org`,
  name: site.name, url: site.url, logo: site.logo, description,
  ...(site.legalName ? { legalName: site.legalName } : {}),
  // site.email is UNCONFIRMED (see site.config.ts), so it is not published in schema.
  sameAs: [...site.sameAs],
});

export const website = (lang: Lang) => ({
  '@context': ctx, '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.name, url: abs(path('home', lang)),
  inLanguage: lang, publisher: { '@id': `${site.url}/#org` },
});

export const breadcrumbs = (lang: Lang, key: RouteKey, name: string) => ({
  '@context': ctx, '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: t(lang).crumbsHome, item: abs(path('home', lang)) },
    { '@type': 'ListItem', position: 2, name, item: abs(path(key, lang)) },
  ],
});

export const faqPage = (items: { q: string; a: string }[]) => {
  const real = items.filter((i) => !isPlaceholder(i.a));
  return real.length ? {
    '@context': ctx, '@type': 'FAQPage',
    mainEntity: real.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  } : null;
};

export const service = (lang: Lang, name: string, description: string, url: string) => ({
  '@context': ctx, '@type': 'Service', name, description, url,
  provider: { '@id': `${site.url}/#org` }, inLanguage: lang,
});

export const article = (o: { lang: Lang; headline: string; description: string; url: string; image?: string; datePublished?: string; dateModified?: string }) => ({
  '@context': ctx, '@type': 'Article', headline: o.headline, description: o.description, url: o.url, inLanguage: o.lang,
  ...(o.image ? { image: o.image } : {}),
  ...(o.datePublished ? { datePublished: o.datePublished } : {}),
  ...(o.dateModified ? { dateModified: o.dateModified } : {}),
  publisher: { '@id': `${site.url}/#org` },
});
