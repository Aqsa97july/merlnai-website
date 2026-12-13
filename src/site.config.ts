// Company facts and technical settings. Single source for footer, legal pages, schema and forms.
// RULE: never invent a value. Leave unknown facts as '' — they render as the localized
// [bracket] placeholder from src/i18n (see `placeholders`). Track them in docs/FACTS_NEEDED.md.

export const site = {
  name: 'Merln AI',
  url: 'https://www.merlnai.com',
  logo: 'https://www.merlnai.com/assets/img/merln-symbol-color.svg',
  ogImage: 'https://www.merlnai.com/assets/img/og-image.png',

  // Company (FACTS_NEEDED.md › Company). All unknown.
  legalName: '',
  legalForm: '',
  address: '',
  vat: '',
  rea: '',
  shareCapital: '',
  pec: '',
  phone: '',
  privacyEmail: '',
  accessibilityEmail: '',

  // UNCONFIRMED: this address was already in the contact form's mail fallback before the
  // migration, but FACTS_NEEDED.md leaves "General email" blank. Confirm before launch.
  email: 'hello@merlnai.com',

  // Technical (FACTS_NEEDED.md › Technical choices). Placeholders until decided.
  formEndpoint: 'https://formspree.io/f/XXXX', // 'XXXX' = not connected; the form falls back to mailto
  analyticsSrc: '', // loaded only after cookie consent
  searchConsole: '', // google-site-verification content
  bookingUrl: '',
  sameAs: [] as string[],
} as const;

export type FactKey = 'legalName' | 'address' | 'vat' | 'rea';
