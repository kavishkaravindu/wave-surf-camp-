import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Clock, MapPin, X } from 'lucide-react';
import { img } from '../data/images';
import { Experience, formatUsd } from '../data/siteContent';
import { SafeImage } from './SafeImage';
import { EASE_CALM } from './motion';

export function experiencePriceLabel(price: Experience['price']) {
  if (price === 'included') return 'Included in your camp';
  if (price === 'optional') return 'Optional · free evening';
  return `Optional extra · ${formatUsd(price)}`;
}

/** Detail view for one experience: opened from any experience card. */
export function ExperienceDialog({
  experience,
  onClose,
}: {
  experience: Experience | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!experience) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [experience, onClose]);

  const image = experience ? img(experience.image) : null;

  return (
    <AnimatePresence>
      {experience && image && (
        <motion.div
          key="experience-dialog"
          className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button
            type="button"
            aria-label="Close experience details"
            onClick={onClose}
            className="absolute inset-0 bg-[#10211A]/60 backdrop-blur-sm cursor-default"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-dialog-title"
            className="relative w-full sm:max-w-2xl max-h-[92svh] overflow-y-auto bg-[#F5F3EB] rounded-t-[28px] sm:rounded-[28px] shadow-2xl"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_CALM }}
          >
            <div className="relative aspect-[16/10] bg-[#172B21]">
              <SafeImage src={image.src} alt={image.alt} sizes="(min-width:640px) 672px, 100vw" className="w-full h-full object-cover" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#10211A]/60 to-transparent" />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/85 backdrop-blur-md text-[#172B21] hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              <span className="absolute bottom-4 left-5 px-3 py-1.5 rounded-full bg-[#D9E5A3] text-[11px] font-semibold text-[#172B21]">
                {experiencePriceLabel(experience.price)}
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <h2 id="experience-dialog-title" className="font-display text-3xl font-normal tracking-tight text-[#172B21]">
                {experience.title}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#455247]">
                <li className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  {experience.when}
                </li>
                {experience.location && (
                  <li className="inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    {experience.location}
                  </li>
                )}
              </ul>
              <p className="mt-5 text-[15px] leading-[1.75] text-[#556157]">{experience.detail}</p>
              {image.placeholder && (
                <p className="mt-5 text-xs text-[#8A9A86]">Illustrative photo from the camp; event photography coming soon.</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
