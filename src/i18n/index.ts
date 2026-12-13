import { en, type Dict } from './en';
import { it } from './it';
import { ROUTES, type Lang, type RouteKey } from './routes';
import { site, type FactKey } from '../site.config';

export { path, other, ROUTES, LANGS, LEGAL_KEYS } from './routes';
export type { Lang, RouteKey, LegalKey } from './routes';
export type { Dict };

const dicts: Record<Lang, Dict> = { en, it };
export const t = (lang: Lang): Dict => dicts[lang];

/** A company fact from site.config.ts, or its localized [bracket] placeholder when unknown. */
export const fact = (key: FactKey, lang: Lang): string => site[key] || dicts[lang].placeholders[key];

/** Replace {tokens} in a string. */
export const fill = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));

export const abs = (p: string) => site.url + p;

/** hreflang alternates for a route: en, it, x-default (EN). */
export const alternates = (key: RouteKey) => [
  { hreflang: 'en', href: abs(ROUTES[key].en) },
  { hreflang: 'it', href: abs(ROUTES[key].it) },
  { hreflang: 'x-default', href: abs(ROUTES[key].en) },
];
