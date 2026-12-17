import manifestJson from '../../public/assets/albums/manifest.json';
import { toKebabCase } from './utils';

export type AlbumImage = { original: string; compressed: string };
export type Album = { title: string; slug: string; images: AlbumImage[] };

type Manifest = Record<string, AlbumImage[]>;
const manifest = manifestJson as Manifest;

export const ALBUMS: Album[] = Object.keys(manifest).map((key) => ({
  title: key,
  slug: toKebabCase(key),
  images: manifest[key].map((img) => ({
    original: `assets/albums/${key}/${img.original}`,
    compressed: `assets/albums/compressed/${key}/${img.compressed}`,
  })),
}));

// If two folder names kebab-case to the same slug, the first one wins.
export function findAlbum(slug: string): Album | undefined {
  return ALBUMS.find((album) => album.slug === slug);
}
