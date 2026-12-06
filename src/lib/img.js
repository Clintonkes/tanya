import { routerBasename, SITE_URL } from './paths';

/**
 * Photos are Pexels images (free Pexels license) re-hosted on this site as
 * WebP in public/images/<id>-<width>.webp, so they come from the same origin
 * as the page and appear as it loads. To add a photo: download it, then
 * export 640, 1024 and 1600 px wide WebP copies with those file names.
 */
export const pexels = (id) => String(id);

export const WIDTHS = [640, 1024, 1600];

/** Site-root path that works at the domain root and under /tanya/ on github.io. */
const root = routerBasename === '/' ? '' : routerBasename;

export const sized = (id, w) => `${root}/images/${id}-${w}.webp`;

export const srcSet = (id) => WIDTHS.map((w) => `${sized(id, w)} ${w}w`).join(', ');

/** Absolute URL for Open Graph images. */
export const absoluteImage = (id, w = 1600) => `${SITE_URL}/images/${id}-${w}.webp`;
