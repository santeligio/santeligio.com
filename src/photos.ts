import type { ImageMetadata } from 'astro';

// Every photo under public/santeligio/, keyed by its public URL path. The
// originals stay in public/ (they are linked and shared by URL); importing them
// from there lets astro:assets derive small WebP versions at build time, so
// pages never make a phone download a full-size original.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../public/santeligio/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

export const PHOTOS = new Map(
  Object.entries(files).map(([path, mod]) => [
    path.replace(/^.*\/public/, ''),
    mod.default,
  ]),
);

/** Look up a photo by public path; a wrong path fails the build. */
export function photo(path: string): ImageMetadata {
  const found = PHOTOS.get(path);
  if (!found) throw new Error(`Photo not found under public/: ${path}`);
  return found;
}
