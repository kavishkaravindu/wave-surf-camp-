import { useCamp } from '../campContext';
import { BOOKABLE_ROOMS, CONTACT, LOWEST_PRICE, formatUsd } from '../data/siteContent';
import { SURF_PACKAGES } from '../data/packages';
import { ROUTES } from '../router';
import { SITE_NAME, usePageMeta } from '../seo';
import { HeroSection } from '../components/HeroSection';
import { PackageCard } from '../components/PackageCard';
import { WeligamaSection } from '../components/WeligamaSection';
import {
  ExperiencesCarousel,
  FacilitiesSection,
  FaqTabsSection,
  IntroSection,
  ReviewsSection,
  RoomsSection,
  SurfSchoolSection,
  UpcomingCampsSection,
} from '../components/HomeSections';
import { Stagger, StaggerItem } from '../components/motion';
import { ArrowLink, CtaBand, Section } from '../components/ui';

const HOME_JSONLD = [
  {
    '@type': 'LodgingBusiness',
    name: SITE_NAME,
    description:
      'Small-group 8-day surf camps in Ahangama, Sri Lanka with daily coached surf sessions and a private tropical villa.',
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Matara Road No. 88',
      addressLocality: 'Ahangama',
      addressRegion: 'Galle',
      postalCode: '80650',
      addressCountry: 'LK',
    },
    priceRange: `${formatUsd(BOOKABLE_ROOMS[0].pricePerGuest)}–${formatUsd(
      BOOKABLE_ROOMS[BOOKABLE_ROOMS.length - 1].pricePerGuest,
    )} per guest per week`,
  },
];

export function HomePage() {
  const camp = useCamp();

  usePageMeta({
    title: 'Wavy Ceylon Surf Camp — Sri Lanka, Ahangama',
    description: `Small-group 8-day surf camp in Ahangama, Sri Lanka. Daily coached surf lessons for every level, a tropical villa with infinity pool, and island excursions. From ${formatUsd(LOWEST_PRICE)} per guest.`,
    path: ROUTES.home,
    jsonLd: HOME_JSONLD,
  });

  return (
    <>
      {/* 1. Cinematic hero */}
      <HeroSection nextCohortDates={camp.activeCohort.dates} surferCount={camp.surferCount} />

      {/* 2. Surf / Stay / Explore */}
      <IntroSection nextDates={camp.activeCohort.dates} onReadStory={camp.openStory} />

      {/* 3. Surf camp packages */}
      <Section
        id="packages"
        tone="sand"
        eyebrow="Surf Camp Packages"
        title={
          <>
            Find the right camp <span className="text-[#8A9A86] italic">for your level</span>
          </>
        }
        intro="Every package is our all-inclusive 8-day camp: villa stay, 10 coached sessions, boards, breakfast and family dinners, coached for your level."
        action={<ArrowLink to={ROUTES.packages}>Dates &amp; prices</ArrowLink>}
      >
        <Stagger className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {SURF_PACKAGES.map((pkg) => (
            <StaggerItem key={pkg.slug} className="h-full">
              <PackageCard pkg={pkg} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* 4. Surf school levels */}
      <SurfSchoolSection />

      {/* Weligama & the South Coast */}
      <WeligamaSection />

      {/* 5. Accommodation */}
      <RoomsSection />

      {/* 6. Facilities */}
      <FacilitiesSection />

      {/* 7. Island experiences */}
      <ExperiencesCarousel />

      {/* 8. Genuine reviews (hidden until real reviews are added) */}
      <ReviewsSection />

      {/* 9. FAQ */}
      <FaqTabsSection />

      {/* 10. Upcoming camps & booking */}
      <UpcomingCampsSection cohorts={camp.cohorts} onReserve={(cohortId) => camp.openBooking({ cohortId })} />

      <CtaBand
        title="Ready for your surf week?"
        text={`Send an application and our team will confirm your dates, room and level. From ${formatUsd(LOWEST_PRICE)} per guest for the full week.`}
        buttonLabel="Book Your Spot"
        onClick={() => camp.openBooking()}
        secondary={{ to: ROUTES.contact, label: 'Ask a question' }}
      />
    </>
  );
}
