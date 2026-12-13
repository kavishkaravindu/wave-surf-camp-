import { Check, MapPin } from 'lucide-react';
import { useCamp } from '../campContext';
import { CAMP_IMAGES, COACH_TEAM, SURF_LEVELS, TRIP_HIGHLIGHTS } from '../data/campData';
import {
  CAMP_STORY,
  COMMON_AREAS,
  CONTACT,
  FACILITIES,
  FOOD_HIGHLIGHTS,
  GALLERY_ITEMS,
} from '../data/siteContent';
import { ROUTES } from '../router';
import { usePageMeta } from '../seo';
import { SafeImage } from '../components/SafeImage';
import {
  ArrowLink,
  BODY,
  CARD,
  CONTAINER,
  CtaBand,
  Eyebrow,
  H2,
  HOME_CRUMB,
  PageHero,
  Section,
} from '../components/ui';

const CRUMBS = [HOME_CRUMB, { name: 'Surf Camp', path: ROUTES.camp }];

export function CampPage() {
  const camp = useCamp();

  usePageMeta({
    title: 'The Surf Camp in Ahangama, Sri Lanka | Wavy Ceylon',
    description:
      'Meet Wavy Ceylon: a small-group surf camp in an 8-bedroom tropical villa in Ahangama on Sri Lanka’s South Coast. Our story, location, facilities, food and coaching crew.',
    path: ROUTES.camp,
    breadcrumbs: CRUMBS,
  });

  return (
    <>
      <PageHero
        eyebrow="Ahangama · Sri Lanka’s South Coast"
        title="The Surf Camp"
        intro="A small-group surf camp in a private tropical villa, where every day is built around the ocean, good food and the people you share it with."
        image={CAMP_IMAGES.villaExterior}
        imageAlt="Tropical surf villa and infinity pool surrounded by coconut palms in Ahangama"
        crumbs={CRUMBS}
      />

      {/* Story */}
      <section id="story" className="scroll-mt-20 py-16 md:py-24">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center`}>
          <div className="lg:col-span-5">
            <div className="relative w-full min-h-[380px] lg:min-h-[480px] rounded-[28px] overflow-hidden bg-[#172B21]">
              <SafeImage
                src={CAMP_IMAGES.founderPortrait}
                alt="Kavindu Perera, founder and head coach of Wavy Ceylon Surf Camp"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <Eyebrow>Our Story · Est. 2019</Eyebrow>
            <h2 className={H2}>
              Built by surfers, <span className="text-[#8A9A86] italic">for curious travellers</span>
            </h2>
            <div className={`mt-6 space-y-4 ${BODY} max-w-[60ch]`}>
              {CAMP_STORY.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Atmosphere */}
      <Section
        id="atmosphere"
        eyebrow="Camp Life"
        title={
          <>
            Surf, explore, <span className="text-[#8A9A86] italic">slow down</span>
          </>
        }
        intro="Days start with dawn patrol and end around one long table. In between there is coaching, video review, pool time and the occasional trip inland."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TRIP_HIGHLIGHTS.map((highlight) => (
            <div
              key={highlight.id}
              className="relative min-h-[360px] rounded-[28px] overflow-hidden bg-[#172B21] p-6 flex flex-col justify-end text-white"
            >
              <SafeImage
                src={highlight.image}
                alt={highlight.imageAlt}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/35" />
              <div className="relative z-10">
                <p className="text-xs font-medium tracking-wide text-white/85">{highlight.label}</p>
                <h3 className="mt-2 font-display text-2xl font-medium leading-[1.15] tracking-tight">
                  {highlight.title}
                </h3>
                <p className="mt-2 text-sm text-white/85">{highlight.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Who it's for */}
      <Section
        id="who"
        eyebrow="Who Can Join"
        title={
          <>
            Every level, <span className="text-[#8A9A86] italic">one crew</span>
          </>
        }
        intro="Guests are grouped by surf level, so first-timers and advanced surfers both get coaching that fits. Solo travellers, couples and groups of friends all have a room type made for them."
        action={<ArrowLink to={ROUTES.surfing}>Surf levels</ArrowLink>}
      >
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SURF_LEVELS.map((level) => (
            <li key={level.id} className={`${CARD} p-6`}>
              <p className="text-xs font-medium text-[#6F7A6F]">{level.tierLabel}</p>
              <h3 className="mt-2 font-display text-lg font-medium text-[#172B21]">{level.title}</h3>
              <p className="mt-2 text-sm text-[#5F6B60] leading-relaxed">{level.shortFocus}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Facilities & food */}
      <Section
        id="facilities"
        eyebrow="Facilities & Food"
        title={
          <>
            Your base <span className="text-[#8A9A86] italic">between sessions</span>
          </>
        }
        intro={COMMON_AREAS?.summary}
        action={<ArrowLink to={ROUTES.accommodation}>See the rooms</ArrowLink>}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FACILITIES.map((facility) => (
              <li key={facility.title} className={`${CARD} p-6 flex items-start gap-3`}>
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#D9E5A3] shrink-0">
                  <Check className="w-4 h-4 text-[#172B21]" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-medium text-[#172B21]">{facility.title}</h3>
                  <p className="mt-1 text-sm text-[#5F6B60]">{facility.detail}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-4 rounded-[28px] bg-[#172B21] text-white p-7">
            <p className="text-xs font-medium text-[#D9E5A3]">Food &amp; dining</p>
            <h3 className="mt-2 font-display text-xl font-medium">Eating well at camp</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/85">
              {FOOD_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 text-[#D9E5A3] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 pt-5 border-t border-white/15 text-xs text-white/70">
              Dietary needs or allergies? Add them to your booking notes.
            </p>
          </div>
        </div>
      </Section>

      {/* Location */}
      <Section
        id="location"
        eyebrow="Location"
        title={
          <>
            Ahangama, <span className="text-[#8A9A86] italic">Sri Lanka’s South Coast</span>
          </>
        }
        intro="Ahangama sits on Sri Lanka’s South Coast, with beach breaks and reefs for every level within reach of the villa. Guests fly into Colombo (CMB)."
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <dl className={`lg:col-span-7 ${CARD} p-7 divide-y divide-black/10`}>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-sm text-[#6F7A6F]">Address</dt>
              <dd className="text-sm font-semibold text-[#172B21] text-right">{CONTACT.address}</dd>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-sm text-[#6F7A6F]">Nearest airport</dt>
              <dd className="text-sm font-semibold text-[#172B21]">Colombo (CMB)</dd>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-sm text-[#6F7A6F]">Nearby</dt>
              <dd className="text-sm font-semibold text-[#172B21] text-right">
                Weligama Bay · Kabalana · Midigama · Galle Fort
              </dd>
            </div>
            <div className="py-3.5 flex items-baseline justify-between gap-4">
              <dt className="text-sm text-[#6F7A6F]">Contact</dt>
              <dd className="text-sm font-semibold text-[#172B21]">
                <a href={`mailto:${CONTACT.email}`} className="hover:opacity-70">
                  {CONTACT.email}
                </a>
              </dd>
            </div>
          </dl>
          <div className="lg:col-span-5 rounded-[28px] bg-[#172B21] text-white p-7 flex flex-col justify-between gap-8">
            <div>
              <MapPin className="w-6 h-6 text-[#D9E5A3]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-medium">Find us on the map</h3>
              <p className="mt-2 text-sm text-white/75">
                Open the villa’s location in Google Maps for directions.
              </p>
            </div>
            <a
              href={CONTACT.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start px-6 py-3 rounded-full bg-[#D9E5A3] hover:bg-[#C9D88A] text-[#172B21] text-sm font-semibold transition-colors duration-150 whitespace-nowrap"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </Section>

      {/* Team */}
      <Section
        id="team"
        eyebrow="Coaching Crew"
        title={
          <>
            The people <span className="text-[#8A9A86] italic">in the water with you</span>
          </>
        }
      >
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {COACH_TEAM.map((member) => (
            <li key={member.name} className={`${CARD} p-7`}>
              <h3 className="font-display text-lg font-medium text-[#172B21]">{member.name}</h3>
              <p className="text-xs text-[#6F7A6F] mt-1">{member.role}</p>
              <p className="mt-4 text-sm text-[#556157] leading-relaxed">{member.bio}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Gallery strip */}
      <Section
        eyebrow="Gallery"
        title={
          <>
            A look <span className="text-[#8A9A86] italic">around camp</span>
          </>
        }
        action={<ArrowLink to={ROUTES.gallery}>Full gallery</ArrowLink>}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_ITEMS.slice(0, 4).map((item) => (
            <div key={item.src} className="aspect-[4/5] rounded-[22px] overflow-hidden bg-[#E6DDCE]">
              <SafeImage src={item.src} alt={item.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Ready to join the crew?"
        text={`Next camp: ${camp.activeCohort.dates} · ${camp.activeCohort.spotsLeft} spots left.`}
        buttonLabel="Book Now"
        onClick={() => camp.openBooking()}
        secondary={{ to: ROUTES.packages, label: 'View packages' }}
      />
    </>
  );
}
