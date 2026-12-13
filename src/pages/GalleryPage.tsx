import { useCallback, useMemo, useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import { useCamp } from '../campContext';
import { CAMP_IMAGES } from '../data/campData';
import { GALLERY_CATEGORY_ORDER, GALLERY_ITEMS, GalleryCategory } from '../data/siteContent';
import { ROUTES } from '../router';
import { usePageMeta } from '../seo';
import { Lightbox } from '../components/Lightbox';
import { SafeImage } from '../components/SafeImage';
import { CtaBand, HOME_CRUMB, PageHero, Section } from '../components/ui';

const CRUMBS = [HOME_CRUMB, { name: 'Gallery', path: ROUTES.gallery }];


export function GalleryPage() {
  const camp = useCamp();
  const [filter, setFilter] = useState<GalleryCategory | 'All'>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  usePageMeta({
    title: 'Photo Gallery | Wavy Ceylon Surf Camp, Sri Lanka',
    description: 'Photos of surfing, the villa, camp life and the surroundings at Wavy Ceylon Surf Camp in Ahangama, Sri Lanka.',
    path: ROUTES.gallery,
    breadcrumbs: CRUMBS,
  });

  const counts = useMemo(() => {
    const map = new Map<GalleryCategory, number>();
    GALLERY_ITEMS.forEach((item) => map.set(item.category, (map.get(item.category) ?? 0) + 1));
    return map;
  }, []);
  const categories = GALLERY_CATEGORY_ORDER.filter((category) => counts.has(category));

  const items = filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  const close = useCallback(() => {
    setOpenIndex((current) => {
      if (current !== null) window.setTimeout(() => thumbRefs.current[current]?.focus(), 0);
      return null;
    });
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Wavy Ceylon in pictures"
        title="Gallery"
        intro="Surf, villa, camp life and the island around it."
        image={CAMP_IMAGES.heroPalmSurf}
        imageAlt="Overhead view of surfers carrying boards through palm trees"
        crumbs={CRUMBS}
      />

      <Section
        eyebrow={`${GALLERY_ITEMS.length} photos`}
        title={
          <>
            Life <span className="text-[#8A9A86] italic">at camp</span>
          </>
        }
      >
        <div role="radiogroup" aria-label="Filter photos by category" className="mb-8 flex flex-wrap gap-2">
          {(['All', ...categories] as const).map((category) => {
            const count = category === 'All' ? GALLERY_ITEMS.length : counts.get(category) ?? 0;
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setFilter(category);
                  setOpenIndex(null);
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active ? 'bg-[#172B21] text-white' : 'bg-white text-[#455247] hover:bg-[#E6DDCE]'
                }`}
              >
                {category}
                <span className={`tabular-nums ${active ? 'text-[#D9E5A3]' : 'text-[#8A9A86]'}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <ul
          aria-label={`${filter === 'All' ? 'All' : filter} photos`}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[160px] sm:auto-rows-[200px] lg:auto-rows-[230px] gap-3 sm:gap-4"
        >
          {items.map((item, index) => (
            <li
              key={`${item.src}-${index}`}
              // The first photo is a 2×2 feature tile; the rest fill the grid without gaps.
              className={index === 0 ? 'col-span-2 row-span-2' : ''}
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
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300"
                />
                <span className="absolute left-4 bottom-4 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-[11px] font-medium text-white">
                  {item.category}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-4 bottom-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Section>

      <Lightbox
        items={items.map((item) => ({ src: item.src, alt: item.alt, caption: item.category }))}
        index={openIndex}
        onChange={setOpenIndex}
        onClose={close}
      />

      <CtaBand
        title="See it for yourself"
        text={`Next camp: ${camp.activeCohort.dates} · ${camp.activeCohort.spotsLeft} spots left.`}
        buttonLabel="Book Now"
        onClick={() => camp.openBooking()}
      />
    </>
  );
}
