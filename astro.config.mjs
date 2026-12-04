import { defineConfig } from 'astro/config';

// Static site: every page is pre-rendered to plain HTML at build time.
export default defineConfig({
  site: 'https://screenix.io',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
