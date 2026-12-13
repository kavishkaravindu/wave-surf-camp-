import { useMemo, useState } from 'react';
import { MapPin } from 'lucide-react';
import { useCamp } from '../campContext';
import { CAMP_IMAGES, INITIAL_COHORTS, SURF_LEVELS, SkillLevelId } from '../data/campData';
import { SURF_SPOTS, levelLabel, spotMapUrl } from '../data/siteContent';
import { ROUTES } from '../router';
import { usePageMeta } from '../seo';
import { ArrowLink, CARD, CtaBand, HOME_CRUMB, PageHero, Section } from '../components/ui';
import { WeligamaSection } from '../components/WeligamaSection';

const CRUMBS = [HOME_CRUMB, { name: 'Surf Spots', path: ROUTES.surfSpots }];

export function SurfSpotsPage() {
  const camp = useCamp();
  const [filter, setFilter] = useState<SkillLevelId | 'all'>('all');

  usePageMeta({
    title: 'Surf Spots near Ahangama, Sri Lanka | Wavy Ceylon',
    description:
      'The South Coast breaks we surf: Weligama Bay, Kabalana, Marshmallow, Sticks, Lazy Left, Midigama, The Rock and Rams Right, with the surf level each suits.',
    path: ROUTES.surfSpots,
    breadcrumbs: CRUMBS,
  });

  const spots = useMemo(
    () => (filter === 'all' ? SURF_SPOTS : SURF_SPOTS.filter((spot) => spot.levels.includes(filter))),
    [filter],
  );

  return (
    <>
      <PageHero
        eyebrow="Sri Lanka’s South Coast"
        title="Surf Spots"
        intro="From Weligama’s gentle sandbar to reef breaks around Midigama, these are the breaks our coaches choose from each morning, depending on tide and your level."
        image={CAMP_IMAGES.dawnSurf}
        imageAlt="Clean dawn waves on Sri Lanka's South Coast"
        crumbs={CRUMBS}
      />

      <WeligamaSection />

      <Section
        id="spots"
        eyebrow="The Breaks"
        title={
          <>
            Where you <span className="text-[#8A9A86] italic">will surf</span>
          </>
        }
        intro="Coaches choose the cleanest break for each level every morning. Reef breaks are only surfed by intermediate and advanced groups."
      >
        <div role="radiogroup" aria-label="Filter spots by surf level" className="mb-8 flex flex-wrap gap-2">
          {[{ id: 'all' as const, label: 'All levels' }, ...SURF_LEVELS.map((l) => ({ id: l.id, label: l.tierLabel }))].map(
            (option) => (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={filter === option.id}
                onClick={() => setFilter(option.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  filter === option.id ? 'bg-[#172B21] text-white' : 'bg-white text-[#455247] hover:bg-[#E6DDCE]'
                }`}
              >
                {option.label}
              </button>
            ),
          )}
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {spots.map((spot) => (
            <li key={spot.id} id={spot.id} className={`${CARD} p-6 flex flex-col justify-between gap-6 scroll-mt-24`}>
              <div>
                <p className="text-xs font-medium text-[#6F7A6F]">
                  {spot.area} · {spot.type}
                </p>
                <h3 className="mt-2 font-display text-xl font-medium text-[#172B21]">{spot.name}</h3>
                <p className="mt-3 text-sm text-[#5F6B60] leading-relaxed">{spot.description}</p>
              </div>
              <div className="flex items-center justify-between gap-4">
                <ul className="flex flex-wrap gap-1.5" aria-label="Suitable levels">
                  {spot.levels.map((level) => (
                    <li
                      key={level}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                        spot.type === 'Reef break' ? 'bg-[#172B21] text-white' : 'bg-[#D9E5A3] text-[#172B21]'
                      }`}
                    >
                      {levelLabel(level)}
                    </li>
                  ))}
                </ul>
                <a
                  href={spotMapUrl(spot)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${spot.name} on Google Maps`}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#E6DDCE] hover:bg-[#D9E5A3] text-[#172B21] transition-colors duration-150 shrink-0"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="season"
        eyebrow="Conditions"
        title={
          <>
            Swell <span className="text-[#8A9A86] italic">by camp date</span>
          </>
        }
        action={<ArrowLink to={ROUTES.packages}>Check availability</ArrowLink>}
      >
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {INITIAL_COHORTS.map((cohort) => (
            <li key={cohort.id} className={`${CARD} p-6`}>
              <p className="text-xs font-medium text-[#6F7A6F]">{cohort.label}</p>
              <h3 className="mt-2 font-display text-lg font-medium text-[#172B21] tabular-nums">{cohort.dates}</h3>
              <p className="mt-2 text-sm text-[#5F6B60]">{cohort.seasonNote}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="We pick the break, you surf it"
        text="Tell us your level when you book and your coach plans each morning around the tide."
        buttonLabel="Book Now"
        onClick={() => camp.openBooking()}
        secondary={{ to: ROUTES.surfing, label: 'Surf levels' }}
      />
    </>
  );
}
