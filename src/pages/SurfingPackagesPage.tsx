import { Check, Minus } from 'lucide-react';
import { useCamp } from '../campContext';
import { CAMP_IMAGES, INCLUDED_PERKS } from '../data/campData';
import {
  BOOKABLE_ROOMS,
  BOOKING_CONDITIONS as CONDITIONS,
  NOT_INCLUDED,
  PAID_EXTRAS,
  ROOM_BOOKING_NOTES,
  formatUsd,
} from '../data/siteContent';
import { SURF_PACKAGES } from '../data/packages';
import { PackageCard } from '../components/PackageCard';
import { ROUTES } from '../router';
import { SITE_NAME, usePageMeta } from '../seo';
import { PricingSection } from '../components/PricingSection';
import { SurfingSections } from '../components/SurfingSections';
import { ArrowLink, CARD, CtaBand, HOME_CRUMB, PageHero, Section } from '../components/ui';

const CRUMBS = [HOME_CRUMB, { name: 'Surfing Packages', path: ROUTES.packages }];


const PACKAGES_JSONLD = [
  {
    '@type': 'Product',
    name: `${SITE_NAME} — 8-day surf camp`,
    description: 'All-inclusive surf week in Ahangama, Sri Lanka with coached surf sessions and villa accommodation.',
    offers: BOOKABLE_ROOMS.map((room) => ({
      '@type': 'Offer',
      name: room.title,
      price: room.pricePerGuest,
      priceCurrency: 'USD',
    })),
  },
];

/** Surfing + packages in one page: levels, coaching, dates, prices and inclusions. */
export function SurfingPackagesPage() {
  const camp = useCamp();

  usePageMeta({
    title: 'Surfing Packages — Surf Lessons, Dates & Prices in Sri Lanka | Wavy Ceylon',
    description: `Surf lessons for every level and all-inclusive surf camp packages in Ahangama, Sri Lanka: 10 coached sessions, video analysis and boards. ${BOOKABLE_ROOMS.map(
      (room) => `${room.title} ${formatUsd(room.pricePerGuest)}`,
    ).join(', ')} per guest for 8 days with surf coaching, villa stay and excursions.`,
    path: ROUTES.packages,
    breadcrumbs: CRUMBS,
    jsonLd: PACKAGES_JSONLD,
  });

  return (
    <>
      <PageHero
        eyebrow="8 Days · 7 Nights · All Levels"
        title="Surfing Packages"
        intro="Ten coached surf sessions with ISA-certified Sri Lankan coaches, daily video analysis and boards for your level, plus villa stay, breakfast, family dinners and the island excursion. Choose your level, dates and room."
        image={CAMP_IMAGES.heroPalmSurf}
        imageAlt="Overhead view of surfers carrying boards through green palm trees in Sri Lanka"
        crumbs={CRUMBS}
      />

      <Section
        id="surf-packages"
        eyebrow="Surf Packages"
        title={
          <>
            Choose the package <span className="text-[#8A9A86] italic">for your level</span>
          </>
        }
        intro="Every package is the same all-inclusive 8-day camp, coached for your surf level. Open a package for its gallery, itinerary and booking."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {SURF_PACKAGES.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      </Section>

      <SurfingSections />

      <PricingSection
        cohorts={camp.cohorts}
        selectedCohortId={camp.selectedCohortId}
        onSelectCohort={camp.setSelectedCohortId}
        onSelectPackage={(cohortId, roomTypeId) => camp.openBooking({ cohortId, roomTypeId })}
      />

      <Section
        id="compare"
        eyebrow="Compare Packages"
        title={
          <>
            Same surf week, <span className="text-[#8A9A86] italic">different room</span>
          </>
        }
        intro="Every package includes the same surf coaching, meals and excursion. The only difference is where you sleep."
        action={<ArrowLink to={ROUTES.accommodation}>See the rooms</ArrowLink>}
      >
        <div className={`${CARD} p-2 sm:p-4 overflow-x-auto`}>
          <table className="w-full min-w-[640px] text-sm text-left">
            <caption className="sr-only">Surf camp package comparison</caption>
            <thead>
              <tr>
                <td className="p-4" />
                {BOOKABLE_ROOMS.map((room) => (
                  <th key={room.id} scope="col" className="p-4 font-display text-base font-medium text-[#172B21]">
                    {room.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              <tr>
                <th scope="row" className="p-4 font-medium text-[#6F7A6F]">Price per guest</th>
                {BOOKABLE_ROOMS.map((room) => (
                  <td key={room.id} className="p-4 font-semibold text-[#172B21] tabular-nums">
                    {formatUsd(room.pricePerGuest)}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-4 font-medium text-[#6F7A6F]">Room</th>
                {BOOKABLE_ROOMS.map((room) => (
                  <td key={room.id} className="p-4 text-[#2F3D33]">
                    {ROOM_BOOKING_NOTES[room.roomTypeId].privacy}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-4 font-medium text-[#6F7A6F]">Capacity</th>
                {BOOKABLE_ROOMS.map((room) => (
                  <td key={room.id} className="p-4 text-[#2F3D33]">
                    {room.capacity}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-4 font-medium text-[#6F7A6F]">Best for</th>
                {BOOKABLE_ROOMS.map((room) => (
                  <td key={room.id} className="p-4 text-[#2F3D33]">
                    {ROOM_BOOKING_NOTES[room.roomTypeId].whoFor}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="p-4 font-medium text-[#6F7A6F]">Room features</th>
                {BOOKABLE_ROOMS.map((room) => (
                  <td key={room.id} className="p-4 text-[#2F3D33]">
                    {room.highlights.join(' · ')}
                  </td>
                ))}
              </tr>
              {INCLUDED_PERKS.map((perk) => (
                <tr key={perk}>
                  <th scope="row" className="p-4 font-medium text-[#6F7A6F]">{perk}</th>
                  {BOOKABLE_ROOMS.map((room) => (
                    <td key={room.id} className="p-4">
                      <Check className="w-4 h-4 text-[#172B21]" aria-label="Included" />
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-4" />
                {BOOKABLE_ROOMS.map((room) => (
                  <td key={room.id} className="p-4">
                    <button
                      type="button"
                      onClick={() => camp.openBooking({ roomTypeId: room.roomTypeId })}
                      className="px-5 py-2.5 rounded-full bg-[#172B21] hover:bg-[#22392C] text-white text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer"
                    >
                      Book {room.title}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="included"
        eyebrow="What’s Included"
        title={
          <>
            Know exactly <span className="text-[#8A9A86] italic">what you pay for</span>
          </>
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className={`${CARD} p-7`}>
            <h3 className="font-display text-lg font-medium text-[#172B21]">Included</h3>
            <ul className="mt-5 space-y-3 text-sm text-[#2F3D33]">
              {INCLUDED_PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 text-[#172B21] shrink-0" aria-hidden="true" />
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
                  <Minus className="w-4 h-4 mt-0.5 text-[#6F7A6F] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] bg-[#172B21] text-white p-7">
            <h3 className="font-display text-lg font-medium">Optional extras</h3>
            <ul className="mt-5 space-y-4 text-sm">
              {PAID_EXTRAS.map((extra) => (
                <li key={extra.title} className="flex items-start justify-between gap-4">
                  <span>
                    <span className="block font-semibold">{extra.title}</span>
                    <span className="block text-white/70 text-xs mt-0.5">{extra.detail}</span>
                  </span>
                  <span className="text-[#D9E5A3] font-semibold tabular-nums whitespace-nowrap">
                    +{formatUsd(extra.price)}/guest
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 pt-5 border-t border-white/15 text-xs text-white/70">
              Add extras in the booking form. They are included in your total.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="conditions"
        eyebrow="Booking Conditions"
        title={
          <>
            How booking <span className="text-[#8A9A86] italic">works</span>
          </>
        }
        action={<ArrowLink to={ROUTES.faq}>Booking FAQ</ArrowLink>}
      >
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CONDITIONS.map((item, index) => (
            <li key={item} className={`${CARD} p-6`}>
              <span className="text-xs font-medium text-[#6F7A6F] tabular-nums">0{index + 1}</span>
              <p className="mt-3 text-sm text-[#2F3D33] leading-relaxed">{item}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand
        title={`${camp.activeCohort.label}: ${camp.activeCohort.dates}`}
        text={`${camp.activeCohort.seasonNote} · ${camp.activeCohort.spotsLeft} spots left.`}
        buttonLabel="Book Now"
        onClick={() => camp.openBooking()}
      />
    </>
  );
}
