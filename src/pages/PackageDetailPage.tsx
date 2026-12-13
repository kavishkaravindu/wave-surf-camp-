import { absoluteUrl } from '../base';
import { useMemo, useState } from 'react';
import { Check, MapPin, Minus } from 'lucide-react';
import { useCamp } from '../campContext';
import { COACH_TEAM, RoomTypeId } from '../data/campData';
import { img } from '../data/images';
import { ROOM_OPTIONS, SURF_PACKAGES, SurfPackage } from '../data/packages';
import {
  BOOKING_CONDITIONS,
  CONTACT,
  EXPERIENCE_CATEGORIES,
  FAQ_CATEGORIES,
  NOT_INCLUDED,
  PAID_EXTRAS,
  ROOM_BOOKING_NOTES,
  formatUsd,
} from '../data/siteContent';
import { Link, ROUTES } from '../router';
import { SITE_NAME, usePageMeta } from '../seo';
import { calculateBookingTotal } from '../utils/booking';
import { ImageGallery } from '../components/ImageGallery';
import { PackageCard } from '../components/PackageCard';
import {
  ArrowLink,
  CARD,
  CONTAINER,
  CtaBand,
  FaqList,
  HOME_CRUMB,
  LIME_BUTTON,
  PageHero,
  Section,
} from '../components/ui';

const IMPORTANT_INFO = [
  'Tide windows shift daily, so coaches choose the cleanest break for your level each morning.',
  'Reef breaks are only surfed by intermediate and advanced groups.',
  'Fly into Colombo (CMB). A private round-trip transfer can be added when you book.',
  'Add dietary needs, allergies, stance or board preferences to your booking notes.',
];

export function PackageDetailPage({ pkg }: { pkg: SurfPackage }) {
  const camp = useCamp();
  const cover = img(pkg.cover);
  const crumbs = useMemo(
    () => [HOME_CRUMB, { name: 'Surfing Packages', path: ROUTES.packages }, { name: pkg.name, path: pkg.path }],
    [pkg],
  );
  const jsonLd = useMemo(
    () => [
      {
        '@type': 'Product',
        name: `${pkg.name} — ${SITE_NAME}`,
        description: pkg.summary,
        image: absoluteUrl(cover.src),
        offers: ROOM_OPTIONS.map((room) => ({
          '@type': 'Offer',
          name: `${pkg.name}, ${room.title}`,
          price: room.pricePerGuest,
          priceCurrency: 'USD',
          url: absoluteUrl(pkg.path),
        })),
      },
    ],
    [pkg, cover.src],
  );

  usePageMeta({
    title: `${pkg.name} — 8-Day Surf Camp in Sri Lanka | Wavy Ceylon`,
    description: `${pkg.summary} ${pkg.durationLabel}, ${pkg.level.coachRatio}, from ${formatUsd(
      pkg.fromPrice,
    )} per guest including villa stay, boards and meals.`,
    path: pkg.path,
    breadcrumbs: crumbs,
    jsonLd,
    image: cover.src,
  });

  // --- Booking panel state (prices come from the existing booking engine) ---
  const [cohortId, setCohortId] = useState(camp.selectedCohortId);
  const [roomTypeId, setRoomTypeId] = useState<RoomTypeId>(ROOM_OPTIONS[0].roomTypeId);
  const [guests, setGuests] = useState(1);
  const cohort = camp.cohorts.find((c) => c.id === cohortId) ?? camp.cohorts[0];
  const maxGuests = Math.max(1, Math.min(4, cohort.spotsLeft));
  const safeGuests = Math.min(guests, maxGuests);
  const pricing = calculateBookingTotal(roomTypeId, safeGuests, false, false);
  const soldOut = cohort.spotsLeft === 0;

  const startBooking = () =>
    camp.openBooking({ cohortId, roomTypeId, skillLevelId: pkg.levelId, guests: safeGuests });

  const experiences = EXPERIENCE_CATEGORIES.flatMap((category) => category.items).filter(
    (item) => item.price === 'included',
  );
  const faqs = [...FAQ_CATEGORIES[1].items, ...FAQ_CATEGORIES[2].items.slice(1, 3), FAQ_CATEGORIES[6].items[0]];
  const others = SURF_PACKAGES.filter((other) => other.slug !== pkg.slug);
  const isFirstTimer = pkg.levelId === 'first-time';

  return (
    <>
      {/* A. Hero */}
      <PageHero
        eyebrow={`${pkg.level.tierLabel} · ${pkg.durationLabel}`}
        title={pkg.name}
        intro={pkg.summary}
        image={cover.src}
        imageAlt={cover.alt}
        crumbs={crumbs}
      >
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <p className="px-5 py-3 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 text-white">
            <span className="block text-[11px] font-medium text-white/75">From</span>
            <span className="font-display text-2xl font-medium tabular-nums">{formatUsd(pkg.fromPrice)}</span>
            <span className="text-xs text-white/75"> / guest</span>
          </p>
          <a href="#book" className={LIME_BUTTON}>
            Check dates &amp; book
          </a>
          <a
            href="#itinerary"
            className="px-6 py-3 rounded-full border border-white/60 bg-black/20 backdrop-blur-[2px] text-sm font-semibold text-white hover:bg-white hover:text-[#172B21] transition-colors duration-150 whitespace-nowrap"
          >
            View itinerary
          </a>
        </div>
      </PageHero>

      {/* C. Overview & key facts */}
      <section id="overview" className="scroll-mt-20 py-16 md:py-24">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12`}>
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#5F6B60] mb-5">About this package</p>
            <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium tracking-[-0.025em] leading-[1.15] text-[#172B21] headline-balance">
              {pkg.level.shortFocus}
            </h2>
            <p className="mt-6 text-sm sm:text-[15px] leading-[1.7] text-[#556157] max-w-[62ch]">
              {pkg.level.dailyGoal} You stay at our villa in Ahangama with surfers of every level, and surf
              each morning with your {pkg.level.tierLabel.toLowerCase()} group.
            </p>
            <div className="mt-8 rounded-[22px] bg-white p-6">
              <p className="text-xs font-medium text-[#6F7A6F]">Who it’s for</p>
              <p className="mt-1.5 text-sm font-medium text-[#172B21]">{pkg.suitableFor}</p>
            </div>
          </div>

          <dl className={`lg:col-span-5 ${CARD} p-7 divide-y divide-black/10 self-start`}>
            {[
              ['Surf level', `${pkg.level.title} (${pkg.level.tierLabel})`],
              ['Duration', pkg.durationLabel],
              ['Coached sessions', '10 sessions with ISA-certified coaches'],
              ['Coach ratio', pkg.level.coachRatio],
              ['Boards', pkg.level.quiver],
              ['Where you surf', pkg.level.spots],
              ['Coaching', 'Daily video analysis & water photography'],
            ].map(([term, value]) => (
              <div key={term} className="py-3.5 grid grid-cols-[120px_1fr] gap-4">
                <dt className="text-sm text-[#6F7A6F]">{term}</dt>
                <dd className="text-sm font-semibold text-[#172B21]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* B. Gallery */}
      <Section
        id="gallery"
        eyebrow="Gallery"
        title={
          <>
            Inside the <span className="text-[#8A9A86] italic">{pkg.level.tierLabel.toLowerCase()} week</span>
          </>
        }
      >
        <ImageGallery images={pkg.gallery} label={`${pkg.name} photos`} />
      </Section>

      {/* D. Itinerary */}
      <Section
        id="itinerary"
        eyebrow="Itinerary"
        title={
          <>
            Your week, <span className="text-[#8A9A86] italic">day by day</span>
          </>
        }
        intro={`The whole camp shares the same days; each morning’s surf session is planned for your ${pkg.level.tierLabel.toLowerCase()} group.`}
      >
        <ol className="relative space-y-4 before:absolute before:left-[27px] before:top-6 before:bottom-6 before:w-px before:bg-black/10">
          {pkg.itinerary.map((day, index) => (
            <li key={day.day} className="relative grid grid-cols-[56px_1fr] gap-4 sm:gap-6">
              <span
                className={`relative z-10 inline-flex items-center justify-center w-14 h-14 rounded-full font-display text-sm font-medium tabular-nums ${
                  index === 0 || index === pkg.itinerary.length - 1
                    ? 'bg-[#172B21] text-[#D9E5A3]'
                    : 'bg-white text-[#172B21] shadow-[0_1px_2px_rgba(0,0,0,0.05)]'
                }`}
              >
                {day.day.replace('Day ', '')}
              </span>
              <div className={`${CARD} p-5 sm:p-6`}>
                <h3 className="font-display text-lg font-medium text-[#172B21]">
                  <span className="sr-only">{day.day}: </span>
                  {day.title}
                </h3>
                <p className="mt-3 inline-flex items-start gap-2 rounded-xl bg-[#D9E5A3]/35 px-3 py-2 text-sm text-[#172B21]">
                  <strong className="font-semibold whitespace-nowrap">Your focus:</strong>
                  <span>{day.levelFocus}</span>
                </p>
                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#556157] leading-relaxed">
                  {(['morning', 'afternoon', 'evening'] as const).map((part) => (
                    <div key={part}>
                      <dt className="font-semibold text-[#172B21] capitalize mb-0.5">{part}</dt>
                      <dd>{day[part]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* C (cont.) What's included */}
      <Section
        id="included"
        eyebrow="What’s Included"
        title={
          <>
            Everything in <span className="text-[#8A9A86] italic">your package</span>
          </>
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className={`${CARD} p-7`}>
            <h3 className="font-display text-lg font-medium text-[#172B21]">Included</h3>
            <ul className="mt-5 space-y-3 text-sm text-[#2F3D33]">
              {pkg.included.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#172B21]" aria-hidden="true" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${CARD} p-7`}>
            <h3 className="font-display text-lg font-medium text-[#172B21]">Not included</h3>
            <ul className="mt-5 space-y-3 text-sm text-[#2F3D33]">
              {NOT_INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Minus className="w-4 h-4 mt-0.5 shrink-0 text-[#6F7A6F]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-display text-lg font-medium text-[#172B21]">Optional extras</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#2F3D33]">
              {PAID_EXTRAS.map((extra) => (
                <li key={extra.title} className="flex justify-between gap-4">
                  <span>{extra.title}</span>
                  <span className="font-semibold tabular-nums whitespace-nowrap">+{formatUsd(extra.price)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[28px] bg-[#172B21] text-white p-7">
            <h3 className="font-display text-lg font-medium">Also in your week</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/85">
              {experiences.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#D9E5A3]" aria-hidden="true" />
                  <span>
                    {item.title} <span className="text-white/55">· {item.when}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-white/15">
              <Link to={ROUTES.experiences} className="text-xs font-semibold text-white hover:text-[#D9E5A3] transition-colors">
                All experiences →
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Coaches, spots & important info */}
      <Section
        id="details"
        eyebrow="Good to Know"
        title={
          <>
            Coaches, spots <span className="text-[#8A9A86] italic">&amp; practical info</span>
          </>
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className={`${CARD} p-7`}>
            <h3 className="font-display text-lg font-medium text-[#172B21]">Your coaching crew</h3>
            <ul className="mt-5 space-y-4">
              {COACH_TEAM.map((member) => (
                <li key={member.name}>
                  <p className="text-sm font-semibold text-[#172B21]">{member.name}</p>
                  <p className="text-xs text-[#6F7A6F]">{member.role}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${CARD} p-7`}>
            <h3 className="font-display text-lg font-medium text-[#172B21]">Where you’ll surf</h3>
            <ul className="mt-5 space-y-3">
              {pkg.spots.map((spot) => (
                <li key={spot.id}>
                  <Link
                    to={`${ROUTES.surfSpots}#${spot.id}`}
                    className="group flex items-start gap-2.5 text-sm text-[#2F3D33] hover:text-[#172B21]"
                  >
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#6F7A6F] group-hover:text-[#172B21]" aria-hidden="true" />
                    <span>
                      <span className="font-semibold">{spot.name}</span> · {spot.type}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${CARD} p-7`}>
            <h3 className="font-display text-lg font-medium text-[#172B21]">Important information</h3>
            <ul className="mt-5 space-y-3 text-sm text-[#2F3D33]">
              {IMPORTANT_INFO.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#172B21]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* E. Booking panel */}
      <section id="book" className="scroll-mt-20 py-16 md:py-24">
        <div className={CONTAINER}>
          <div className="rounded-[32px] bg-[#172B21] text-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-xs font-medium text-[#D9E5A3]">Book this package</p>
                <h2 className="mt-2 font-display text-[clamp(1.75rem,2.8vw,2.5rem)] font-medium tracking-[-0.025em] leading-[1.12]">
                  {isFirstTimer ? 'Ready to Catch Your First Wave?' : 'Book Your Surf Adventure'}
                </h2>
              </div>

              <fieldset>
                <legend className="text-xs font-semibold text-white/80 mb-3">1. Choose your camp dates</legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {camp.cohorts.map((option) => {
                    const selected = option.id === cohortId;
                    const full = option.spotsLeft === 0;
                    return (
                      <label
                        key={option.id}
                        className={`relative rounded-2xl border p-4 transition-colors ${
                          full ? 'opacity-45 cursor-not-allowed border-white/15' : 'cursor-pointer'
                        } ${selected ? 'border-[#D9E5A3] bg-white/8' : 'border-white/15 hover:border-white/35'}`}
                      >
                        <input
                          type="radio"
                          name="pkg-cohort"
                          value={option.id}
                          checked={selected}
                          disabled={full}
                          onChange={() => setCohortId(option.id)}
                          className="sr-only peer"
                        />
                        <span className="block text-sm font-semibold tabular-nums">{option.dates}</span>
                        <span className={`block text-xs mt-1 ${selected ? 'text-[#D9E5A3]' : 'text-white/60'}`}>
                          {full ? 'Sold out' : `${option.spotsLeft} spots left`}
                        </span>
                        <span className="pointer-events-none absolute inset-0 rounded-2xl peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[#D9E5A3]" />
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold text-white/80 mb-3">2. Choose your room</legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {ROOM_OPTIONS.map((room) => {
                    const selected = room.roomTypeId === roomTypeId;
                    return (
                      <label
                        key={room.id}
                        className={`relative rounded-2xl border p-4 cursor-pointer transition-colors ${
                          selected ? 'border-[#D9E5A3] bg-white/8' : 'border-white/15 hover:border-white/35'
                        }`}
                      >
                        <input
                          type="radio"
                          name="pkg-room"
                          value={room.roomTypeId}
                          checked={selected}
                          onChange={() => setRoomTypeId(room.roomTypeId)}
                          className="sr-only peer"
                        />
                        <span className="block text-sm font-semibold">{room.title}</span>
                        <span className="block text-xs mt-1 text-white/60">
                          {ROOM_BOOKING_NOTES[room.roomTypeId].privacy}
                        </span>
                        <span className={`block text-sm font-semibold mt-2 tabular-nums ${selected ? 'text-[#D9E5A3]' : ''}`}>
                          {formatUsd(room.pricePerGuest)}
                          <span className="text-xs font-normal text-white/60"> / guest</span>
                        </span>
                        <span className="pointer-events-none absolute inset-0 rounded-2xl peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[#D9E5A3]" />
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold text-white/80 mb-3">3. Guests</legend>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 p-1.5">
                  {Array.from({ length: 4 }, (_, i) => i + 1).map((count) => (
                    <button
                      key={count}
                      type="button"
                      disabled={count > maxGuests}
                      aria-pressed={count === safeGuests}
                      onClick={() => setGuests(count)}
                      className={`w-11 h-11 rounded-full text-sm font-semibold tabular-nums transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                        count === safeGuests ? 'bg-[#D9E5A3] text-[#172B21]' : 'text-white hover:bg-white/10'
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-white/60">5% off the room rate for 2 or more guests.</p>
              </fieldset>
            </div>

            {/* Live summary */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 rounded-[24px] bg-white text-[#172B21] p-6 sm:p-7">
                <p className="text-xs font-medium text-[#6F7A6F]">{pkg.name}</p>
                <p className="mt-1 font-display text-lg font-medium">
                  {cohort.label} · {cohort.dates}
                </p>
                <dl className="mt-5 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#5F6B60]">
                      {ROOM_OPTIONS.find((r) => r.roomTypeId === roomTypeId)?.title} × {safeGuests}
                    </dt>
                    <dd className="tabular-nums">{formatUsd(pricing.roomSubtotal)}</dd>
                  </div>
                  {pricing.multiGuestDiscount > 0 && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5F6B60]">Group discount (5%)</dt>
                      <dd className="tabular-nums">−{formatUsd(pricing.multiGuestDiscount)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4 pt-3 border-t border-black/10">
                    <dt className="font-semibold">Total</dt>
                    <dd className="font-display text-2xl font-medium tabular-nums">{formatUsd(pricing.total)}</dd>
                  </div>
                  <p className="text-xs text-[#6F7A6F]">
                    {formatUsd(pricing.perGuest)} per guest · {pkg.durationLabel}. Extras can be added in the next step.
                  </p>
                </dl>
                <button
                  type="button"
                  onClick={startBooking}
                  disabled={soldOut}
                  className={`mt-6 w-full ${LIME_BUTTON} disabled:opacity-45 disabled:cursor-not-allowed`}
                >
                  {soldOut ? 'These dates are full' : 'Continue to booking'}
                </button>
                <ul className="mt-5 space-y-1.5 text-xs text-[#5F6B60]">
                  {BOOKING_CONDITIONS.slice(2).map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. FAQ, location, other packages */}
      <Section
        id="faq"
        eyebrow="FAQ"
        title={
          <>
            Questions about <span className="text-[#8A9A86] italic">this package</span>
          </>
        }
        action={<ArrowLink to={ROUTES.faq}>All questions</ArrowLink>}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <FaqList items={faqs} idPrefix={`${pkg.slug}-faq`} />
          </div>
          <aside className={`lg:col-span-4 ${CARD} p-7 self-start`}>
            <MapPin className="w-6 h-6 text-[#172B21]" aria-hidden="true" />
            <h3 className="mt-4 font-display text-lg font-medium text-[#172B21]">Where you’ll stay</h3>
            <p className="mt-2 text-sm text-[#556157] leading-relaxed">{CONTACT.address}</p>
            <a
              href={CONTACT.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex text-sm font-semibold text-[#172B21] underline underline-offset-4 hover:opacity-70"
            >
              Open in Google Maps
            </a>
          </aside>
        </div>
      </Section>

      <Section
        id="more-packages"
        eyebrow="Other Packages"
        title={
          <>
            Explore your <span className="text-[#8A9A86] italic">surf experience</span>
          </>
        }
        action={<ArrowLink to={ROUTES.packages}>Compare packages</ArrowLink>}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {others.map((other) => (
            <PackageCard key={other.slug} pkg={other} />
          ))}
        </div>
      </Section>

      <CtaBand
        title={isFirstTimer ? 'Ready to Catch Your First Wave?' : 'Book Your Surf Adventure'}
        text={`${pkg.name} · ${pkg.durationLabel} · from ${formatUsd(pkg.fromPrice)} per guest.`}
        buttonLabel="Book Now"
        onClick={startBooking}
        secondary={{ to: ROUTES.packages, label: 'All packages' }}
      />
    </>
  );
}
