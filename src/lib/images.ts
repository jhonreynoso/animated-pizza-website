import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('../assets/images/**/*.webp', {
  eager: true,
  import: 'default',
});

/**
 * Finds a photo by its path inside `src/assets/images`, without extension.
 * Runs while the site is built, so a misspelled name in `src/data` stops the build.
 */
export function getImage(name: string): ImageMetadata {
  const image = files[`../assets/images/${name}.webp`];
  if (!image) throw new Error(`Missing image: src/assets/images/${name}.webp`);
  return image;
}
