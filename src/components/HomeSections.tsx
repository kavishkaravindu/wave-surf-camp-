/**
 * Homepage sections for the calm-luxury redesign. Everything shown here is
 * read from campData.ts / siteContent.ts / packages.ts / rooms.ts.
 */
import { useCallback, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Flame,
  Laptop,
  Sofa,
  Sunset,
  Users,
  Waves,
  LucideIcon,
} from 'lucide-react';
import { CAMP_IMAGES, CampCohort, SURF_LEVELS } from '../data/campData';
import { img } from '../data/images';
import { SURF_PACKAGES } from '../data/packages';
import { ROOM_DETAILS, RoomDetail } from '../data/rooms';
import {
  EXPERIENCE_CATEGORIES,
  Experience,
  FACILITY_GROUPS,
  FAQ_CATEGORIES,
  FacilityIcon,
  GUEST_REVIEWS,
  LOWEST_PRICE,
  formatUsd,
} from '../data/siteContent';
import { Link, ROUTES } from '../router';
import { SafeImage } from './SafeImage';
import { ExperienceDialog, experiencePriceLabel } from './ExperienceDialog';
import { EASE_CALM, ImageReveal, Reveal, Stagger, StaggerItem, TiltCard } from './motion';
import { ArrowLink, BODY, CARD, Eyebrow, FaqList, H2, LIME_BUTTON, Section, CONTAINER } from './ui';

/* ------------------------------------------------------------------------ */
/* 2. Intro: Surf / Stay / Explore                                           */
/* ------------------------------------------------------------------------ */

const THEMES = [
  {
    label: 'Surf',
    title: 'Ten coached sessions',
    text: 'ISA-certified Sri Lankan coaches, daily video analysis and a full board quiver, matched to your level.',
    image: CAMP_IMAGES.dawnSurf,
    alt: 'Surfers paddling out across glassy dawn waves',
    to: ROUTES.surfing,
  },
  {
    label: 'Stay',
    title: 'A villa, not a resort',
    text: 'Seven nights in our eight-bedroom Ahangama villa with a 20m infinity pool, capped at 22 guests.',
    image: CAMP_IMAGES.villaExterior,
    alt: 'Villa infinity pool surrounded by coconut palms',
    to: ROUTES.accommodation,
  },
  {
    label: 'Explore',
    title: 'The island beyond',
    text: 'Jungle waterfalls, cinnamon estates and sunset on the Galle Fort walls, plus shared dinners and a farewell bonfire.',
    image: CAMP_IMAGES.baliWaterfall,
    alt: 'Guests at a jungle waterfall on the island excursion',
    to: ROUTES.experiences,
  },
];

export function IntroSection({ nextDates, onReadStory }: { nextDates: string; onReadStory: () => void }) {
  return (
    <section id="intro" className="scroll-mt-20 py-20 md:py-32">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-14 md:mb-20">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Welcome to Wavy Ceylon</Eyebrow>
            <h2 className={H2}>
              Surf, stay and explore <span className="italic text-[#8A9A86]">on Sri Lanka’s South Coast</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className={BODY}>
              Wavy Ceylon began in 2019 when founder Kavindu Perera hosted eight friends in a teak house near Kabalana
              Beach. Today it is an 8-day surf camp in Ahangama for every level, small enough that the villa still
              feels like home.
            </p>
            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-[#172B21]/10 pt-5 text-sm">
              <div>
                <dt className="text-[#6F7A6F]">Where</dt>
                <dd className="mt-1 font-medium text-[#172B21]">Ahangama</dd>
              </div>
              <div>
                <dt className="text-[#6F7A6F]">Next camp</dt>
                <dd className="mt-1 font-medium text-[#172B21] tabular-nums">{nextDates}</dd>
              </div>
              <div>
                <dt className="text-[#6F7A6F]">For</dt>
                <dd className="mt-1 font-medium text-[#172B21]">All levels</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={onReadStory}
              className="mt-6 text-sm font-semibold text-[#172B21] underline underline-offset-4 hover:opacity-70 cursor-pointer"
            >
              Read our story
            </button>
          </Reveal>
        </div>

        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {THEMES.map((theme, index) => (
            <StaggerItem key={theme.label} className={index === 1 ? 'md:mt-14' : ''}>
              <Link to={theme.to} className="group block">
                <ImageReveal className="relative aspect-[4/5] rounded-[28px] overflow-hidden bg-[#172B21]">
                  <SafeImage
                    src={theme.image}
                    alt={theme.alt}
                    sizes="(min-width:768px) 33vw, 100vw"
                    className="w-full h-full object-cover group-hover:scale-[1.05]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#10211A]/70 via-transparent to-transparent" />
                  <span className="absolute top-5 left-5 font-display italic text-white text-4xl">{theme.label}</span>
                  <span className="absolute bottom-5 right-5 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 border border-white/30 backdrop-blur-md text-white group-hover:bg-[#D9E5A3] group-hover:text-[#172B21] transition-colors">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </ImageReveal>
                <h3 className="mt-5 font-display text-2xl font-normal text-[#172B21]">{theme.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6B60] max-w-[38ch]">{theme.text}</p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------------ */
/* 4. Surf school levels                                                     */
/* ------------------------------------------------------------------------ */

export function SurfSchoolSection() {
  return (
    <Section
      id="surf-school"
      tone="forest"
      eyebrow="Surf School"
      title={
        <>
          Four levels, <span className="italic text-[#B7C6B2]">one patient crew</span>
        </>
      }
      intro="Groups are coached by level, with smaller ratios for first-timers. Pick where you are today; your coach adjusts every session from there."
    >
      <Stagger as="ol" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {SURF_LEVELS.map((level, index) => {
          const pkg = SURF_PACKAGES.find((p) => p.levelId === level.id);
          return (
            <StaggerItem as="li" key={level.id}>
              <Link
                to={pkg?.path ?? ROUTES.surfing}
                className="group flex flex-col h-full rounded-[28px] p-6 bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] backdrop-blur-sm transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D9E5A3]">
                    Level 0{index + 1}
                  </span>
                  <span className="text-xs text-[#F5F3EB]/70">{level.coachRatio}</span>
                </div>
                {/* Level meter: bars fill to the level's position (1 to 4). */}
                <div className="mt-5 flex gap-1.5" aria-hidden="true">
                  {SURF_LEVELS.map((_, bar) => (
                    <span key={bar} className="h-1.5 flex-1 rounded-full bg-white/15 overflow-hidden">
                      {bar <= index && (
                        <motion.span
                          className="block h-full bg-[#D9E5A3] origin-left"
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, delay: 0.25 + bar * 0.15, ease: EASE_CALM }}
                        />
                      )}
                    </span>
                  ))}
                </div>
                <h3 className="mt-6 font-display text-2xl font-normal text-[#F5F3EB]">{level.tierLabel}</h3>
                <p className="text-sm italic text-[#B7C6B2]">{level.title}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#F5F3EB]/75">{level.shortFocus}</p>
                <p className="mt-4 text-xs text-[#F5F3EB]/60">Boards: {level.quiver}</p>
                <span className="mt-auto pt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#F5F3EB] group-hover:text-[#D9E5A3] transition-colors">
                  Lesson details
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}

/* ------------------------------------------------------------------------ */
/* 5. Rooms                                                                  */
/* ------------------------------------------------------------------------ */

export function RoomCard({ room }: { room: RoomDetail }) {
  const { space } = room;
  return (
    <TiltCard className="h-full">
      <Link
        to={room.path}
        aria-label={`${space.title} details`}
        className="group flex flex-col h-full bg-white rounded-[28px] overflow-hidden border border-[#172B21]/[0.06] hover:shadow-[0_22px_48px_rgba(23,43,33,0.14)] transition-shadow duration-300"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-[#172B21]">
          <SafeImage
            src={space.previewImage}
            alt={space.previewAlt}
            sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw"
            className="w-full h-full object-cover group-hover:scale-[1.05]"
          />
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-[11px] font-semibold text-[#172B21]">
            <Users className="w-3.5 h-3.5" aria-hidden="true" />
            {space.capacity.split('·')[0].trim()}
          </span>
        </div>
        <div className="flex flex-col flex-1 p-6">
          <h3 className="font-display text-2xl font-normal text-[#172B21]">{space.title}</h3>
          <p className="mt-1 text-sm text-[#6F7A6F]">{room.privacy ?? space.capacity}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {space.highlights.map((item) => (
              <li key={item} className="px-2.5 py-1 rounded-full bg-[#F5F3EB] text-xs text-[#455247]">
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6 flex items-end justify-between gap-3">
            {space.pricePerGuest ? (
              <p className="text-xs text-[#6F7A6F]">
                <span className="block font-display text-2xl text-[#172B21] tabular-nums">
                  {formatUsd(space.pricePerGuest)}
                </span>
                per guest · 8 days
              </p>
            ) : (
              <p className="text-xs text-[#6F7A6F]">Shared by every guest</p>
            )}
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#172B21] whitespace-nowrap">
              View room
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}

export function RoomsSection() {
  return (
    <Section
      id="rooms"
      tone="sand"
      eyebrow="Accommodation"
      title={
        <>
          Rooms around <span className="italic text-[#8A9A86]">the pool</span>
        </>
      }
      intro="Every room price includes the full camp: coaching, boards, breakfasts, family dinners and excursions."
      action={<ArrowLink to={ROUTES.accommodation}>All accommodation</ArrowLink>}
    >
      <Stagger className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {ROOM_DETAILS.map((room) => (
          <StaggerItem key={room.slug} className="h-full">
            <RoomCard room={room} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

/* ------------------------------------------------------------------------ */
/* 6. Facilities                                                             */
/* ------------------------------------------------------------------------ */

const FACILITY_ICONS: Record<FacilityIcon, LucideIcon> = {
  pool: Waves,
  sunset: Sunset,
  laptop: Laptop,
  sofa: Sofa,
  surfboard: Waves,
  flame: Flame,
  video: Clapperboard,
};

export function FacilitiesSection() {
  return (
    <Section
      id="facilities"
      eyebrow="Facilities"
      title={
        <>
          Everything you need <span className="italic text-[#8A9A86]">between sessions</span>
        </>
      }
      action={<ArrowLink to={`${ROUTES.camp}#facilities`}>Facilities &amp; food</ArrowLink>}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {FACILITY_GROUPS.map((group) => (
          <div key={group.title} className={`${CARD} p-7`}>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5F6B60]">{group.title}</h3>
            <Stagger as="ul" className="mt-5 space-y-5">
              {group.items.map((item) => {
                const Icon = FACILITY_ICONS[item.icon];
                return (
                  <StaggerItem as="li" key={item.title} className="group flex items-start gap-4">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#B7C6B2]/40 text-[#172B21] shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-lg text-[#172B21]">{item.title}</p>
                      <p className="mt-0.5 text-sm text-[#5F6B60]">{item.detail}</p>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------------ */
/* 7. Experiences carousel                                                   */
/* ------------------------------------------------------------------------ */

export function ExperienceCard({ experience, onOpen }: { experience: Experience; onOpen: (e: Experience) => void }) {
  const image = img(experience.image);
  return (
    <article className="group relative w-full h-full flex flex-col">
      <div className="relative aspect-[4/5] w-full rounded-[28px] overflow-hidden bg-[#172B21]">
        <SafeImage src={image.src} alt={image.alt} sizes="(min-width:1024px) 25vw, 80vw" className="w-full h-full object-cover group-hover:scale-[1.05]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#10211A]/75 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-md text-[11px] font-semibold text-[#172B21]">
          {experiencePriceLabel(experience.price)}
        </span>
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <p className="text-xs text-white/75">{experience.when}</p>
          <h3 className="mt-1 font-display text-2xl font-normal leading-tight">{experience.title}</h3>
        </div>
      </div>
      <button
        type="button"
        onClick={() => onOpen(experience)}
        aria-haspopup="dialog"
        aria-label={`View details: ${experience.title}`}
        className="mt-4 self-start inline-flex items-center gap-1.5 text-sm font-semibold text-[#172B21] cursor-pointer after:absolute after:inset-0 after:content-['']"
      >
        View details
        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </button>
    </article>
  );
}

export function ExperiencesCarousel() {
  const [open, setOpen] = useState<Experience | null>(null);
  const track = useRef<HTMLUListElement>(null);
  const items = EXPERIENCE_CATEGORIES.flatMap((category) => category.items);
  const close = useCallback(() => setOpen(null), []);

  const scroll = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <Section
      id="experiences"
      eyebrow="Island Experiences"
      title={
        <>
          The week beyond <span className="italic text-[#8A9A86]">the lineup</span>
        </>
      }
      intro="Excursions, recovery sessions and shared evenings from the camp programme. Tap any card for the details."
      action={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous experiences"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#172B21]/15 hover:bg-[#172B21] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next experiences"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#172B21]/15 hover:bg-[#172B21] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
          <ArrowLink to={ROUTES.experiences} className="ml-3">All experiences</ArrowLink>
        </div>
      }
    >
      <ul
        ref={track}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-2 -mx-5 px-5 sm:mx-0 sm:px-0"
        aria-label="Island experiences"
      >
        {items.map((experience) => (
          <li key={experience.slug} className="snap-start shrink-0 w-[78%] sm:w-[44%] lg:w-[calc(25%-15px)]">
            <ExperienceCard experience={experience} onOpen={setOpen} />
          </li>
        ))}
      </ul>
      <ExperienceDialog experience={open} onClose={close} />
    </Section>
  );
}

/* ------------------------------------------------------------------------ */
/* 8. Reviews: only renders genuine reviews from GUEST_REVIEWS               */
/* ------------------------------------------------------------------------ */

export function ReviewsSection() {
  if (GUEST_REVIEWS.length === 0) return null;
  return (
    <Section id="reviews" tone="sage" eyebrow="Guest Reviews" title="In their words">
      <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {GUEST_REVIEWS.map((review) => (
          <StaggerItem key={`${review.name}-${review.quote.slice(0, 20)}`}>
            <figure className={`${CARD} p-7 h-full flex flex-col`}>
              {review.rating && (
                <p className="text-sm text-[#172B21]" aria-label={`Rated ${review.rating} out of 5`}>
                  {'★'.repeat(review.rating)}
                </p>
              )}
              <blockquote className="mt-3 font-display text-lg leading-relaxed text-[#172B21]">“{review.quote}”</blockquote>
              <figcaption className="mt-auto pt-6 text-sm text-[#5F6B60]">
                <span className="font-semibold text-[#172B21]">{review.name}</span>
                {review.stay && ` · ${review.stay}`} · {review.source}
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

/* ------------------------------------------------------------------------ */
/* 9. FAQ with category tabs                                                 */
/* ------------------------------------------------------------------------ */

export function FaqTabsSection() {
  const [active, setActive] = useState(FAQ_CATEGORIES[0].id);
  const category = FAQ_CATEGORIES.find((c) => c.id === active) ?? FAQ_CATEGORIES[0];

  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title={
        <>
          Questions before <span className="italic text-[#8A9A86]">you book?</span>
        </>
      }
      action={<ArrowLink to={ROUTES.faq}>All questions</ArrowLink>}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4">
          <div role="tablist" aria-label="FAQ categories" className="flex lg:flex-col gap-2 overflow-x-auto scrollbar-none -mx-5 px-5 sm:mx-0 sm:px-0">
            {FAQ_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                id={`faq-tab-${c.id}`}
                aria-selected={c.id === active}
                aria-controls="faq-tabpanel"
                onClick={() => setActive(c.id)}
                className={`relative shrink-0 text-left px-5 py-3 rounded-full lg:rounded-2xl text-sm font-medium transition-colors cursor-pointer ${
                  c.id === active ? 'text-[#F5F3EB]' : 'text-[#455247] hover:bg-[#E6DDCE]/60'
                }`}
              >
                {c.id === active && (
                  <motion.span
                    layoutId="faq-tab-pill"
                    className="absolute inset-0 rounded-full lg:rounded-2xl bg-[#172B21]"
                    transition={{ duration: 0.45, ease: EASE_CALM }}
                  />
                )}
                <span className="relative">{c.title}</span>
              </button>
            ))}
          </div>
        </div>
        <div id="faq-tabpanel" role="tabpanel" aria-labelledby={`faq-tab-${category.id}`} className="lg:col-span-8">
          <FaqList key={category.id} items={category.items} idPrefix={`home-faq-${category.id}`} />
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------------ */
/* 10. Upcoming camps                                                        */
/* ------------------------------------------------------------------------ */

export function UpcomingCampsSection({
  cohorts,
  onReserve,
}: {
  cohorts: CampCohort[];
  onReserve: (cohortId: string) => void;
}) {
  return (
    <Section
      id="upcoming"
      tone="sand"
      eyebrow="Upcoming Camps"
      title={
        <>
          Choose your <span className="italic text-[#8A9A86]">week</span>
        </>
      }
      intro={`Every camp runs 8 days / 7 nights for up to 22 guests. From ${formatUsd(LOWEST_PRICE)} per guest. Your place is confirmed when our team replies to your application.`}
    >
      <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {cohorts.map((cohort) => {
          const full = cohort.spotsLeft <= 0;
          return (
            <StaggerItem key={cohort.id}>
              <article className={`${CARD} p-7 h-full flex flex-col`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-sm text-[#5F6B60]">
                    <CalendarDays className="w-4 h-4" aria-hidden="true" />
                    {cohort.label}
                  </span>
                  <span className="text-xs text-[#6F7A6F] tabular-nums">
                    {full ? 'Full' : `${cohort.spotsLeft} spots left`}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-normal text-[#172B21] tabular-nums">{cohort.dates}</h3>
                <p className="mt-2 text-sm text-[#5F6B60]">{cohort.seasonNote}</p>
                <div className="mt-6 h-1.5 rounded-full bg-[#E6DDCE] overflow-hidden" aria-hidden="true">
                  <motion.div
                    className="h-full bg-[#172B21] origin-left"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: (cohort.totalSpots - cohort.spotsLeft) / cohort.totalSpots }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: EASE_CALM }}
                  />
                </div>
                <div className="mt-auto pt-7">
                  <button
                    type="button"
                    disabled={full}
                    onClick={() => onReserve(cohort.id)}
                    className={`${LIME_BUTTON} w-full disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {full ? 'Fully booked' : 'Apply for these dates'}
                  </button>
                </div>
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
