import { useState } from 'react';
import { Waves } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  /** Use 'high' for the above-the-fold hero image only. */
  fetchPriority?: 'high' | 'low' | 'auto';
  /** Rendered width hint for responsive images. */
  sizes?: string;
}

/** `/images/name-lg.webp` has a 960px sibling `/images/name-md.webp`. */
function responsiveSrcSet(src: string): string | undefined {
  if (!/-lg\.webp$/.test(src)) return undefined;
  return `${src.replace(/-lg\.webp$/, '-md.webp')} 960w, ${src} 1376w`;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  fetchPriority,
  sizes = '(min-width: 1024px) 50vw, 100vw',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const srcSet = responsiveSrcSet(src);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1D3428] via-[#2A4535] to-[#10211A] text-white/80 p-6 text-center ${className}`}
      >
        <Waves className="w-8 h-8 mb-2 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setHasError(true)}
      // Soft fade-in once decoded (the dark container behind acts as the loading state).
      // Covers transform too, so hover zooms on the image keep working.
      style={{
        opacity: loaded ? undefined : 0,
        transition:
          'opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), transform 700ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={className}
    />
  );
}
