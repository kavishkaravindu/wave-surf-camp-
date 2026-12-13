import { absoluteUrl } from '../base';
import { useMemo, useState } from 'react';
import { BedDouble, Check, Users } from 'lucide-react';
import { useCamp } from '../campContext';
import { VILLA_SPACES } from '../data/campData';
import { ROOM_DETAILS, RoomDetail } from '../data/rooms';
import { BOOKING_CONDITIONS, COMMON_AREAS, FACILITIES, formatUsd } from '../data/siteContent';
import { Link, ROUTES } from '../router';
import { usePageMeta } from '../seo';
import { calculateBookingTotal } from '../utils/booking';
import { Lightbox } from '../components/Lightbox';
import { SafeImage } from '../components/SafeImage';
import { RoomCard } from '../components/HomeSections';
import { ImageReveal, Reveal, Stagger, StaggerItem } from '../components/motion';
import { BODY, CARD, CONTAINER, CtaBand, H2, HOME_CRUMB, LIME_BUTTON, PageHero, Section } from '../components/ui';

export function RoomDetailPage({ room }: { room: RoomDetail }) {
  const camp = useCamp();
  const { space } = room;
  const crumbs = [HOME_CRUMB, { name: 'Accommodation', path: ROUTES.accommodation }, { name: space.title, path: room.path }];

  const jsonLd = useMemo(
    () =>
      room.bookable && space.pricePerGuest
        ? [
            {
              '@type': 'Product',
              name: `${space.title}, Wavy Ceylon Surf Camp`,
              description: space.summary,
              image: absoluteUrl(space.previewImage),
              offers: {
                '@type': 'Offer',
                price: space.pricePerGuest,
                priceCurrency: 'USD',
                description: 'Per guest for the full 8-day / 7-night surf camp',
                url: absoluteUrl(room.path),
              },
            },
          ]
        : undefined,
    [room, space],
  );

  usePageMeta({
    title: `${space.title} — Surf Villa in Ahangama | Wavy Ceylon`,
    description: `${space.summary}${space.pricePerGuest ? ` From ${formatUsd(space.pricePerGuest)} per guest for the 8-day camp.` : ''}`,
    path: room.path,
    breadcrumbs: crumbs,
    jsonLd,
    image: space.previewImage,
  });

  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  // Booking panel (prices from the existing booking engine).
  const [cohortId, setCohortId] = useState(camp.selectedCohortId);
  const [guests, setGuests] = useState(1);
  const cohort = camp.cohorts.find((c) => c.id === cohortId) ?? camp.cohorts[0];
  const maxGuests = Math.max(1, Math.min(4, cohort.spotsLeft));
  const safeGuests = Math.min(guests, maxGuests);
  const pricing = room.roomTypeId ? calculateBookingTotal(room.roomTypeId, safeGuests, false, false) : null;
  const soldOut = cohort.spotsLeft === 0;

  const others = ROOM_DETAILS.filter((other) => other.slug !== room.slug);
  const amenities = room.bookable ? COMMON_AREAS?.highlights ?? [] : FACILITIES.map((f) => f.title);

  return (
    <>
      <PageHero
        eyebrow={`Accommodation · ${space.capacity}`}
        title={space.title}
        intro={space.summary}
        image={space.heroImage}
        imageAlt={space.previewAlt}
        crumbs={crumbs}
      >
        {room.bookable && space.pricePerGuest ? (
          <div className="flex flex-wrap items-center gap-4">
            <p className="px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
              <span className="block text-[11px] text-white/75">Per guest · full 8-day camp</span>
              <span className="font-display text-2xl tabular-nums">{formatUsd(space.pricePerGuest)}</span>
            </p>
            <a href="#book" className={LIME_BUTTON}>
              Check dates &amp; book
            </a>
          </div>
        ) : (
          <Link to={ROUTES.accommodation} className={LIME_BUTTON}>
            Choose a room
          </Link>
        )}
      </PageHero>

      {/* Gallery */}
      <section className="py-14 md:py-20">
        <div className={CONTAINER}>
          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {room.photos.map((photo, index) => (
              <StaggerItem key={photo.src} className={index === 0 ? 'col-span-2 row-span-2' : ''}>
                <button
                  type="button"
                  onClick={() => setPhotoIndex(index)}
                  aria-label={`Open photo ${index + 1} of ${room.photos.length}: ${photo.alt}`}
                  className={`group block w-full overflow-hidden rounded-[22px] bg-[#172B21] cursor-zoom-in ${
                    index === 0 ? 'aspect-square md:aspect-[4/3.6]' : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage src={photo.src} alt={photo.alt} className="w-full h-full object-cover group-hover:scale-[1.05]" />
                </button>
              </StaggerItem>
            ))}
          </Stagger>
          {photoIndex !== null && (
            <Lightbox
              items={room.photos}
              index={photoIndex}
              onChange={setPhotoIndex}
              onClose={() => setPhotoIndex(null)}
            />
          )}
        </div>
      </section>

      {/* Details + booking */}
      <section id="book" className="scroll-mt-24 pb-20 md:pb-28">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14`}>
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className={H2}>
                About the <span className="italic text-[#8A9A86]">{space.title.toLowerCase()}</span>
              </h2>
              <p className={`mt-6 ${BODY}`}>{space.summary}</p>
            </Reveal>

            <Reveal delay={0.05}>
              <dl className={`mt-10 ${CARD} p-7 divide-y divide-[#172B21]/10`}>
                <div className="py-3.5 grid grid-cols-[130px_1fr] gap-4">
                  <dt className="text-sm text-[#6F7A6F] inline-flex items-center gap-2">
                    <Users className="w-4 h-4" aria-hidden="true" /> Capacity
                  </dt>
                  <dd className="text-sm font-medium text-[#172B21]">{space.capacity}</dd>
                </div>
                {room.beds && (
                  <div className="py-3.5 grid grid-cols-[130px_1fr] gap-4">
                    <dt className="text-sm text-[#6F7A6F] inline-flex items-center gap-2">
                      <BedDouble className="w-4 h-4" aria-hidden="true" /> Beds
                    </dt>
                    <dd className="text-sm font-medium text-[#172B21]">{room.beds}</dd>
                  </div>
                )}
                {room.privacy && (
                  <div className="py-3.5 grid grid-cols-[130px_1fr] gap-4">
                    <dt className="text-sm text-[#6F7A6F]">Room type</dt>
                    <dd className="text-sm font-medium text-[#172B21]">{room.privacy}</dd>
                  </div>
                )}
                {room.whoFor && (
                  <div className="py-3.5 grid grid-cols-[130px_1fr] gap-4">
                    <dt className="text-sm text-[#6F7A6F]">Best for</dt>
                    <dd className="text-sm font-medium text-[#172B21]">{room.whoFor}</dd>
                  </div>
                )}
              </dl>
            </Reveal>

            <Reveal delay={0.1}>
              <h3 className="mt-12 font-display text-2xl text-[#172B21]">
                {room.bookable ? 'In the room' : 'What’s here'}
              </h3>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {space.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#2F3D33]">
                    <Check className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              {amenities.length > 0 && (
                <>
                  <h3 className="mt-10 font-display text-2xl text-[#172B21]">
                    {room.bookable ? 'Shared with every guest' : 'Facilities'}
                  </h3>
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {amenities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#2F3D33]">
                        <Check className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </Reveal>
          </div>

          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              {room.bookable && room.roomTypeId && pricing ? (
                <ImageReveal className={`${CARD} bg-white p-7`}>
                  <h2 className="font-display text-2xl text-[#172B21]">Book the {space.title.toLowerCase()}</h2>
                  <p className="mt-1 text-sm text-[#6F7A6F]">Prices include the full 8-day surf camp.</p>

                  <fieldset className="mt-6">
                    <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6B60]">Camp dates</legend>
                    <div className="mt-3 space-y-2">
                      {camp.cohorts.map((c) => (
                        <label
                          key={c.id}
                          className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 cursor-pointer transition-colors ${
                            c.id === cohortId ? 'border-[#172B21] bg-[#F5F3EB]' : 'border-[#172B21]/10 hover:border-[#172B21]/30'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <input
                              type="radio"
                              name="room-cohort"
                              value={c.id}
                              checked={c.id === cohortId}
                              onChange={() => setCohortId(c.id)}
                              className="accent-[#172B21]"
                            />
                            <span className="text-sm font-medium text-[#172B21] tabular-nums">{c.dates}</span>
                          </span>
                          <span className="text-xs text-[#6F7A6F]">
                            {c.spotsLeft > 0 ? `${c.spotsLeft} camp spots left` : 'Full'}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <label className="mt-5 block">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6B60]">Guests</span>
                    <select
                      value={safeGuests}
                      onChange={(event) => setGuests(Number(event.target.value))}
                      className="mt-2 w-full rounded-2xl border border-[#172B21]/15 bg-white px-4 py-3 text-sm"
                    >
                      {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'guest' : 'guests'}
                        </option>
                      ))}
                    </select>
                  </label>

                  <dl className="mt-6 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-[#6F7A6F]">
                        {formatUsd(space.pricePerGuest ?? 0)} × {safeGuests}
                      </dt>
                      <dd className="tabular-nums">{formatUsd(pricing.roomSubtotal)}</dd>
                    </div>
                    {pricing.multiGuestDiscount > 0 && (
                      <div className="flex justify-between text-[#455247]">
                        <dt>Group discount (5%)</dt>
                        <dd className="tabular-nums">−{formatUsd(pricing.multiGuestDiscount)}</dd>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-[#172B21]/10 pt-3 font-semibold text-[#172B21]">
                      <dt>Total</dt>
                      <dd className="font-display text-xl tabular-nums">{formatUsd(pricing.total)}</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    disabled={soldOut}
                    onClick={() =>
                      camp.openBooking({ cohortId, roomTypeId: room.roomTypeId, guests: safeGuests })
                    }
                    className={`${LIME_BUTTON} mt-6 w-full disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {soldOut ? 'These dates are full' : 'Continue to booking'}
                  </button>
                  <ul className="mt-5 space-y-1.5 text-xs text-[#6F7A6F]">
                    {BOOKING_CONDITIONS.map((condition) => (
                      <li key={condition}>· {condition}</li>
                    ))}
                  </ul>
                </ImageReveal>
              ) : (
                <div className={`${CARD} p-7`}>
                  <h2 className="font-display text-2xl text-[#172B21]">Shared by every guest</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#5F6B60]">
                    The common areas come with every room. Choose a room to book your place at camp.
                  </p>
                  <ul className="mt-5 space-y-2">
                    {VILLA_SPACES.filter((s) => s.pricePerGuest).map((s) => (
                      <li key={s.id} className="flex justify-between text-sm">
                        <span className="text-[#172B21]">{s.title}</span>
                        <span className="tabular-nums text-[#5F6B60]">{formatUsd(s.pricePerGuest ?? 0)} / guest</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      <Section tone="sand" eyebrow="More at the villa" title="Other spaces">
        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {others.map((other) => (
            <StaggerItem key={other.slug} className="h-full">
              <RoomCard room={other} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CtaBand
        title="Questions about the rooms?"
        text="Tell us who you’re travelling with and we’ll suggest the best room for your group."
        buttonLabel="Start your application"
        onClick={() => camp.openBooking({ roomTypeId: room.roomTypeId })}
        secondary={{ to: ROUTES.contact, label: 'Contact us' }}
      />
    </>
  );
}
