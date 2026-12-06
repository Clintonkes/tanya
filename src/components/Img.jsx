import { useState } from 'react';
import { sized, srcSet } from '@/lib/img';

/**
 * Responsive photo, loaded with the page (no lazy loading, so images appear as soon as the page does). If an image ever fails to load it is swapped for a
 * branded swath panel, so the layout never shows a broken image.
 */
export default function Img({ src, alt, sizes = '100vw', className = '', priority = false, width = 1600, height = 1067, style }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        style={style}
        className={`swath-bone bg-caliche ${className}`}
      />
    );
  }
  return (
    <img
      src={sized(src, 1024)}
      srcSet={srcSet(src)}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading="eager"
      decoding={priority ? 'sync' : 'async'}
      fetchpriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      style={style}
      className={`bg-caliche object-cover ${className}`}
    />
  );
}
