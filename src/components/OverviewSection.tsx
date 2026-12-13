import { useState } from 'react';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { CAMP_IMAGES, TRIP_HIGHLIGHTS } from '../data/campData';
import { getNextSlideIndex } from '../utils/booking';
import { SafeImage } from './SafeImage';

interface OverviewSectionProps {
  nextCohortDates: string;
  onJoinClick: () => void;
  onReadStoryClick: () => void;
}

const OVERVIEW_ATTRIBUTES = ['Perfect Swells', 'Warm Waters', 'Surf Culture'] as const;

export function OverviewSection({
  nextCohortDates,
  onJoinClick,
  onReadStoryClick,
}: OverviewSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentHighlight = TRIP_HIGHLIGHTS[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => getNextSlideIndex(prev, TRIP_HIGHLIGHTS.length, 'prev'));
  };

  const handleNext = () => {
    setActiveSlide((prev) => getNextSlideIndex(prev, TRIP_HIGHLIGHTS.length, 'next'));
  };

  return (
    <section id="overview" className="scroll-mt-20 py-20 md:py-28">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <p className="text-xs font-medium tracking-wider text-[#5F6B60] mb-6">
          Overview
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-stretch">
          {/* Column 1: Editorial pitch & Join CTA */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-10 pr-0 lg:pr-4">
            <div>
              <h2 className="font-display text-[clamp(2rem,3.1vw,2.75rem)] font-medium tracking-[-0.025em] leading-[1.12] text-[#172B21] headline-balance">
                Spend a week living in a surfer&apos;s paradise —{' '}
                <span className="text-[#8A9A86] italic">Sri Lanka</span>
              </h2>

              <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#2F3D33]">
                {OVERVIEW_ATTRIBUTES.map((item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#172B21]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm sm:text-[15px] leading-[1.68] text-[#556157] max-w-[44ch]">
                Sri Lanka&apos;s South Coast has drawn surfers for decades: a warm
                tropical coastline with uncrowded waves for every level. Surf every
                day, explore Ceylon&apos;s jungles and forts, and connect with people
                from all around the world.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={onJoinClick}
                className="group inline-flex items-center gap-3 text-sm font-semibold text-[#172B21] hover:opacity-80 transition-opacity cursor-pointer"
              >
                <span>Join The Camp</span>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#E6DDCE] group-hover:bg-[#D9E5A3] transition-colors duration-150">
                  <ArrowUpRight className="w-4 h-4 text-[#172B21]" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>

          {/* Column 2: Tall interactive Trip Highlights card */}
          <div className="lg:col-span-4 flex">
            <div className="relative w-full min-h-[440px] lg:min-h-[500px] rounded-[28px] overflow-hidden bg-[#172B21] flex flex-col justify-between p-6 text-white">
              <SafeImage
                src={currentHighlight.image}
                alt={currentHighlight.imageAlt}
                className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/35"
              />

              {/* Top bar: unboxed highlight label + prev/next controls */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="text-xs font-medium tracking-wide text-white/90">
                  {currentHighlight.label} · 0{activeSlide + 1}/0{TRIP_HIGHLIGHTS.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous highlight"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/35 hover:bg-black/55 border border-white/25 text-white transition-colors duration-150 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next highlight"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/35 hover:bg-black/55 border border-white/25 text-white transition-colors duration-150 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Bottom caption + slide selector */}
              <div className="relative z-10">
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium leading-[1.15] tracking-tight text-white headline-balance">
                  {currentHighlight.title}
                </h3>
                <p className="mt-2 text-sm text-white/85">
                  {currentHighlight.subtitle}
                </p>

                <div className="mt-5 flex items-center gap-2" role="tablist" aria-label="Trip highlight slides">
                  {TRIP_HIGHLIGHTS.map((slide, index) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={index === activeSlide}
                      aria-label={`View slide ${index + 1}: ${slide.title}`}
                      onClick={() => setActiveSlide(index)}
                      className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                        index === activeSlide
                          ? 'w-7 bg-[#D9E5A3]'
                          : 'w-2.5 bg-white/45 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Structured camp specs + Founder story card */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <dl className="divide-y divide-black/10 border-b border-black/10">
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-sm text-[#6F7A6F]">Where</dt>
                <dd className="text-sm font-semibold text-[#172B21]">Sri Lanka, Ahangama</dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-sm text-[#6F7A6F]">When</dt>
                <dd className="text-sm font-semibold text-[#172B21] tabular-nums">
                  {nextCohortDates}
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-sm text-[#6F7A6F]">For whom</dt>
                <dd className="text-sm font-semibold text-[#172B21]">All Skill Levels</dd>
              </div>
            </dl>

            <div className="flex-1 bg-white rounded-[28px] p-7 flex flex-col justify-between gap-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div>
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 bg-[#E6DDCE]">
                    <SafeImage
                      src={CAMP_IMAGES.founderPortrait}
                      alt="Kavindu Perera, Founder of Wavy Ceylon Surf Camp"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-xs leading-tight">
                    <p className="font-semibold text-[#172B21]">Kavindu Perera</p>
                    <p className="text-[#6F7A6F] mt-0.5">Founder · Head Coach</p>
                  </div>
                </div>

                <p className="text-[15px] leading-[1.6] text-[#24362B] font-medium">
                  It started as a trip.
                  <br />
                  It became a movement. Now we&apos;re building a community of surfers
                  who choose authentic experiences over everything else.
                </p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={onReadStoryClick}
                  className="group w-full flex items-center justify-between text-sm font-semibold text-[#172B21] hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <span>Read Our Story</span>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F5F3EB] group-hover:bg-[#D9E5A3] transition-colors duration-150">
                    <ArrowUpRight className="w-4 h-4 text-[#172B21]" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
