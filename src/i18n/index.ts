import { it } from './it';
import { en } from './en';
import { fr } from './fr';

export const DEFAULT_LOCALE = 'it';

export const dictionaries = { it, en, fr };

export type Locale = keyof typeof dictionaries;
export type Dictionary = typeof it;

/** Locales in the order the language switcher should list them. */
export const LOCALES = Object.keys(dictionaries) as Locale[];

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && value in dictionaries;
}

/** Copy for a locale, falling back to Italian for anything unrecognised. */
export function useTranslations(lang: string | undefined): Dictionary {
  return isLocale(lang) ? dictionaries[lang] : it;
}

/**
 * Locale of the page currently being rendered, derived from its URL. The
 * default locale is unprefixed, so anything without a known prefix is Italian.
 */
export function localeFromUrl(url: URL): Locale {
  const [first] = url.pathname.split('/').filter(Boolean);
  return isLocale(first) && first !== DEFAULT_LOCALE ? first : 'it';
}

/**
 * The path of `pathname` in `lang`. The default locale lives at the root, the
 * others under a prefix, so this strips any existing prefix before adding one.
 */
export function localePath(pathname: string, lang: Locale): string {
  const segments = pathname.split('/').filter(Boolean);
  if (isLocale(segments[0]) && segments[0] !== DEFAULT_LOCALE) segments.shift();
  const rest = segments.join('/');
  const base = lang === DEFAULT_LOCALE ? `/${rest}` : `/${lang}/${rest}`;
  // Keep Astro's trailing slash so the switcher never points at a redirect.
  return base.endsWith('/') ? base : `${base}/`;
}

// Translated posts, as "en/my-post". Only the file names are used here.
const translatedPosts = new Set(
  Object.keys(import.meta.glob('../content/news/*/*.md')).map((path) =>
    path.replace('../content/news/', '').replace(/\.md$/, ''),
  ),
);

/**
 * The locales a page exists in. A news post exists in Italian plus whatever it
 * has been translated into, and the 404 page is a single file for the whole
 * site; every other page exists in all of them.
 */
export function pageLocales(pathname: string): Locale[] {
  const path = localePath(pathname, DEFAULT_LOCALE);
  if (path.startsWith('/404')) return [DEFAULT_LOCALE];
  const slug = path.match(/^\/news\/(.+)\/$/)?.[1];
  if (!slug) return LOCALES;
  return LOCALES.filter(
    (code) => code === DEFAULT_LOCALE || translatedPosts.has(`${code}/${slug}`),
  );
}

/**
 * Where to send a reader who switches language: the same page if it is
 * translated, otherwise the closest one that is.
 */
export function switchPath(pathname: string, lang: Locale): string {
  if (pathname.startsWith('/404')) return localePath('/', lang);
  if (pageLocales(pathname).includes(lang)) return localePath(pathname, lang);
  return localePath(pathname.startsWith('/news/') ? '/news' : '/', lang);
}

/** Replace {placeholders} in a copy string. */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    key in values ? String(values[key]) : match,
  );
}
