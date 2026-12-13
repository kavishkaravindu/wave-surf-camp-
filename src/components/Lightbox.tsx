import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { getNextSlideIndex } from '../utils/booking';
import { SafeImage } from './SafeImage';

export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
}

/**
 * Full-screen photo viewer. Arrow keys move, Escape closes. The caller owns
 * the open index so it can return focus to the thumbnail on close.
 */
export function Lightbox({
  items,
  index,
  onChange,
  onClose,
}: {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChange(getNextSlideIndex(index, items.length, 'next'));
      if (event.key === 'ArrowLeft') onChange(getNextSlideIndex(index, items.length, 'prev'));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, items.length, onChange, onClose]);

  if (index === null || !items[index]) return null;
  const current = items[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between px-5 sm:px-8 h-16 text-white">
        <span className="text-xs font-medium tabular-nums text-white/75">
          {index + 1} / {items.length}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center px-4 sm:px-20 min-h-0">
        <SafeImage
          key={current.src + index}
          src={current.src}
          alt={current.alt}
          loading="eager"
          className="max-w-full max-h-full object-contain rounded-2xl"
        />
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => onChange(getNextSlideIndex(index, items.length, 'prev'))}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onChange(getNextSlideIndex(index, items.length, 'next'))}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <p className="px-5 sm:px-8 py-5 text-center text-sm text-white/85">
        {current.alt}
        {current.caption && <span className="block mt-1 text-xs text-white/55">{current.caption}</span>}
      </p>
    </div>
  );
}
