// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { SITE } from './src/consts';

// https://astro.build
export default defineConfig({
  site: SITE.url,
  // Italian stays unprefixed, so every existing URL keeps working; the other
  // languages live under /en/ and /fr/.
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en', 'fr'],
    routing: { prefixDefaultLocale: false },
  },
  // Photos inside Markdown posts get smaller versions for small screens. Every
  // <Image> in a component sets its own widths and sizes, which take precedence.
  image: { layout: 'constrained' },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'it',
        locales: { it: 'it-IT', en: 'en', fr: 'fr-FR' },
      },
    }),
  ],
  // Keep HTML whitespace rules. Astro 7 defaults to JSX rules, which drop the
  // space between a line of text and a link on the next line.
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Astro defaults to the very latest browsers, which strips the prefixes
      // older phones need. These are Vite's own defaults.
      cssTarget: [
        'chrome111',
        'edge111',
        'firefox114',
        'safari16.4',
        'ios16.4',
      ],
    },
  },
  // Redirects for the previous Gatsby site's URLs are handled by Netlify via
  // public/_redirects (real HTTP 301s, rather than Astro's static meta-refresh
  // pages) since the site stays hosted on Netlify.
});
