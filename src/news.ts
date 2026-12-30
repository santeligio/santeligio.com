import { getCollection, type CollectionEntry } from 'astro:content';
import { DEFAULT_LOCALE, isLocale, type Locale } from './i18n';

export type Post = CollectionEntry<'news'>;

// Italian posts sit directly in src/content/news/. A translation has the same
// file name in a subfolder named after its language, e.g. en/my-post.md.
export function postLocale(post: Post): Locale {
  const [folder] = post.id.split('/');
  return isLocale(folder) ? folder : DEFAULT_LOCALE;
}

/** The post's file name, shared by all of its translations. */
export function postSlug(post: Post): string {
  return post.id.split('/').pop()!;
}

/** Published posts written in `lang`. */
export async function postsIn(lang: Locale): Promise<Post[]> {
  return getCollection(
    'news',
    (post) => !post.data.draft && postLocale(post) === lang,
  );
}

/** Every post, newest first: in `lang` if translated, otherwise in Italian. */
export async function postsFor(lang: Locale): Promise<Post[]> {
  const translated = new Map(
    (await postsIn(lang)).map((post) => [postSlug(post), post]),
  );
  return (await postsIn(DEFAULT_LOCALE))
    .map((post) => translated.get(postSlug(post)) ?? post)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
