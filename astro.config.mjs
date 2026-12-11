import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { noIndexPaths, site } from './src/config/site.ts';

export default defineConfig({
  site: site.origin,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  image: { layout: 'constrained', objectFit: 'contain', responsiveStyles: true },
  integrations: [
    sitemap({ filter: (url) => !noIndexPaths.includes(new URL(url).pathname) }),
  ],
});
