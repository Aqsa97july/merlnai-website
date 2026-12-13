// Shared page list and browser path for the tools/ scripts.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';

export const PAGES = [
  '/en/', '/it/',
  '/en/solutions/', '/it/soluzioni/',
  '/en/custom-solutions/', '/it/soluzioni-su-misura/',
  '/en/about/', '/it/chi-siamo/',
  '/en/blog/', '/it/blog/',
  '/en/contact/', '/it/contatti/',
  '/en/privacy-policy/', '/it/privacy-policy/',
  '/en/cookie-policy/', '/it/cookie-policy/',
  '/en/terms/', '/it/termini-e-condizioni/',
  '/en/accessibility/', '/it/accessibilita/',
  '/en/legal-notice/', '/it/note-legali/',
  '/404.html',
];
// Playwright's own Chromium download is blocked here, so use an installed Chrome.
export const exe = process.env.PLAYWRIGHT_CHROMIUM ||
  ['C:/Program Files/Google/Chrome/Application/chrome.exe',
   join(homedir(), 'AppData/Local/ms-playwright/chromium-1208/chrome-win64/chrome.exe')].find(existsSync) || '';
