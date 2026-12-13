// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.merlnai.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  server: { port: 8080 },
  devToolbar: { enabled: false },
});
