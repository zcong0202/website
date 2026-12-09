// @ts-check
import { defineConfig } from 'astro/config';

// Site is served from the apex domain congzheng.org (domain bought 2026-12-09).
export default defineConfig({
  site: 'https://congzheng.org',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
