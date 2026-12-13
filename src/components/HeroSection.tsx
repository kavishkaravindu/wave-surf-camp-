import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CAMP_IMAGES } from '../data/campData';
import { Link, ROUTES } from '../router';
import { SafeImage } from './SafeImage';
import { EASE_CALM, SplitHeadline } from './motion';
import { GLASS_BUTTON, LIME_BUTTON } from './ui';

interface HeroSectionProps {
  nextCohortDates: string;
  surferCount: number;
}

/** Cinematic opening: slow zoom, restrained parallax, staged headline. */
export function HeroSection({ nextCohortDates, surferCount }: HeroSectionProps) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 900], ['0%', '14%']);
  const contentOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const contentY = useTransform(scrollY, [0, 500], ['0px', '-60px']);

  return (
    <section
      id="top"
      className="relative w-full min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#10211A] text-white"
    >
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: imageY }}>
        <SafeImage
          src={CAMP_IMAGES.heroPalmSurf}
          alt="Overhead view of two surfers carrying lime and white surfboards through lush green Sri Lankan palm trees"
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="w-full h-full object-cover object-center animate-calm-zoom"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#10211A]/65 via-[#10211A]/25 to-[#10211A]/80"
      />

      <div className="relative z-10 h-20" aria-hidden="true" />

      <motion.div
        className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 py-14 flex flex-col items-center text-center"
        style={reduce ? undefined : { opacity: contentOpacity, y: contentY }}
      >
        <motion.p
          className="mb-6 inline-flex items-center gap-3 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#D9E5A3]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE_CALM }}
        >
          <span aria-hidden="true" className="hidden sm:block h-px w-8 bg-[#D9E5A3]/60" />
          Ahangama · Sri Lanka’s South Coast
          <span aria-hidden="true" className="hidden sm:block h-px w-8 bg-[#D9E5A3]/60" />
        </motion.p>

        <SplitHeadline
          text={'Wave Ceylon\nSurf Camp'}
          className="font-display font-light tracking-[-0.03em] leading-[0.98] text-[clamp(3.4rem,9vw,8.5rem)] text-white"
          delay={0.25}
        />

        <motion.p
          className="mt-7 max-w-[46ch] text-base sm:text-lg leading-[1.6] text-white/85"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: EASE_CALM }}
        >
          Eight days of coached surf, a tropical villa and island adventures, for every level from first wave to
          reef break.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: EASE_CALM }}
        >
          <Link to={ROUTES.packages} className={LIME_BUTTON}>
            Explore Surf Camps
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link to={`${ROUTES.home}#upcoming`} className={GLASS_BUTTON}>
            View Available Dates · {nextCohortDates}
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        className="relative z-10 max-w-[1320px] w-full mx-auto px-5 sm:px-8 pb-8 md:pb-10 flex items-end justify-between gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.2 }}
      >
        <p className="flex items-baseline gap-2.5 text-white/95">
          <span className="font-display text-3xl sm:text-4xl font-light tabular-nums">{surferCount}+</span>
          <span className="text-sm text-white/80">surfers have caught waves with us</span>
        </p>
        <a
          href="#intro"
          aria-label="Scroll to the introduction"
          className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/40 bg-white/10 backdrop-blur-md hover:bg-white hover:text-[#172B21] transition-colors duration-200"
        >
          <ArrowDown className="w-4 h-4 animate-float-soft" aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
