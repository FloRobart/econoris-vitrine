// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config/site.ts';

const GUIDES_DIRECTORY = new URL('./src/content/guides/', import.meta.url);

/**
 * Reads the last modification date of each guide from its front matter
 * (updatedDate, or pubDate when the guide was never updated).
 * @returns {Map<string, string>} guide path (e.g. "/guides/regle-50-30-20/") -> ISO date
 */
function readGuideLastModifiedDates() {
  const lastModifiedDates = new Map();

  for (const fileName of readdirSync(GUIDES_DIRECTORY)) {
    if (!fileName.endsWith('.md')) continue;

    const fileContent = readFileSync(new URL(fileName, GUIDES_DIRECTORY), 'utf8');
    const frontMatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(fileContent)?.[1] ?? '';
    const readDate = (/** @type {string} */ key) =>
      new RegExp(`^${key}:\\s*["']?([0-9-]+)`, 'm').exec(frontMatter)?.[1];

    const lastModified = readDate('updatedDate') ?? readDate('pubDate');
    if (!lastModified) continue;

    const guidePath = `/guides/${fileName.replace(/\.md$/, '')}/`;
    lastModifiedDates.set(guidePath, new Date(lastModified).toISOString());
  }

  return lastModifiedDates;
}

const guideLastModifiedDates = readGuideLastModifiedDates();

// The guide list changes whenever one of its guides changes.
const latestGuideDate = [...guideLastModifiedDates.values()].sort().at(-1);
if (latestGuideDate) guideLastModifiedDates.set('/guides/', latestGuideDate);

export default defineConfig({
  site: SITE.url,
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: {
    build: {
      /* Scripts are never inlined in the pages, so the Content-Security-Policy of nginx needs no
         'unsafe-inline' in script-src. Other assets keep the default limit of Vite. */
      assetsInlineLimit: (filePath) => (filePath.endsWith('.js') ? false : undefined),
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR' } },
      // Only pages with a reliable date get a lastmod: a date that changes on
      // every build teaches Google to ignore the field for the whole site.
      // No changefreq either: Google ignores it.
      serialize(item) {
        const lastModified = guideLastModifiedDates.get(new URL(item.url).pathname);
        return lastModified ? { ...item, lastmod: lastModified } : item;
      },
    }),
  ],
});
