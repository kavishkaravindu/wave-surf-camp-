import { useCallback, useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import { ImageKey, img } from '../data/images';
import { Lightbox } from './Lightbox';
import { SafeImage } from './SafeImage';

/**
 * Mosaic gallery (one large + four small) with a click-to-expand viewer.
 * Used on package detail pages.
 */
export function ImageGallery({ images, label }: { images: ImageKey[]; label: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const items = images.map(img);

  const close = useCallback(() => {
    setOpenIndex((current) => {
      if (current !== null) window.setTimeout(() => thumbRefs.current[current]?.focus(), 0);
      return null;
    });
  }, []);

  return (
    <>
      <ul aria-label={label} className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-3 sm:gap-4 md:h-[520px]">
        {items.map((item, index) => (
          <li
            key={`${item.src}-${index}`}
            className={index === 0 ? 'col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto' : 'aspect-square md:aspect-auto'}
          >
            <button
              ref={(node) => {
                thumbRefs.current[index] = node;
              }}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Open photo: ${item.alt}`}
              className="group relative block w-full h-full rounded-[22px] overflow-hidden bg-[#172B21] cursor-zoom-in"
            >
              <SafeImage
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 bottom-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/35 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
              >
                <Expand className="w-4 h-4" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        items={items.map((item) => ({ src: item.src, alt: item.alt, caption: `${item.location} · © ${item.credit}` }))}
        index={openIndex}
        onChange={setOpenIndex}
        onClose={close}
      />
    </>
  );
}
