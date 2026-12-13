import { ComponentType, useEffect, useMemo, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  CampCohort,
  INITIAL_COHORTS,
  RoomTypeId,
  SkillLevelId,
} from './data/campData';
import { decrementCohortSpots } from './utils/booking';
import { CampContext, CampContextValue, OpenBookingOptions } from './campContext';
import { LEGACY_SURFING_PACKAGES_PATHS, ROUTES, scrollToHash, usePathname } from './router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { ProgramModal } from './components/ProgramModal';
import { StoryModal } from './components/StoryModal';
import { HomePage } from './pages/HomePage';
import { CampPage } from './pages/CampPage';
import { AccommodationPage } from './pages/AccommodationPage';
import { SurfingPackagesPage } from './pages/SurfingPackagesPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { SurfSpotsPage } from './pages/SurfSpotsPage';
import { GalleryPage } from './pages/GalleryPage';
import { FaqPage } from './pages/FaqPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PackageDetailPage } from './pages/PackageDetailPage';
import { PACKAGES_BASE_PATH, findPackage } from './data/packages';
import { ROOMS_BASE_PATH, findRoom } from './data/rooms';
import { RoomDetailPage } from './pages/RoomDetailPage';
import { ContactPage } from './pages/ContactPage';
import { EASE_CALM } from './components/motion';

const PAGES: Record<string, ComponentType> = {
  [ROUTES.home]: HomePage,
  [ROUTES.camp]: CampPage,
  [ROUTES.accommodation]: AccommodationPage,
  [ROUTES.packages]: SurfingPackagesPage,
  ...Object.fromEntries(LEGACY_SURFING_PACKAGES_PATHS.map((path) => [path, SurfingPackagesPage])),
  [ROUTES.experiences]: ExperiencesPage,
  [ROUTES.surfSpots]: SurfSpotsPage,
  [ROUTES.gallery]: GalleryPage,
  [ROUTES.faq]: FaqPage,
  [ROUTES.contact]: ContactPage,
  // The package index lives at /packages; /surf-packages shows the same page.
  [PACKAGES_BASE_PATH]: SurfingPackagesPage,
};

export default function App() {
  const pathname = usePathname();
  const [cohorts, setCohorts] = useState<CampCohort[]>(INITIAL_COHORTS);
  const [surferCount, setSurferCount] = useState<number>(350);

  const [selectedCohortId, setSelectedCohortId] = useState<string>(
    INITIAL_COHORTS[0].id,
  );
  const [selectedLevel, setSelectedLevel] = useState<SkillLevelId>('first-time');
  const [selectedRoomType, setSelectedRoomType] = useState<RoomTypeId>('twin');
  const [selectedGuests, setSelectedGuests] = useState<number>(1);

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [programModalOpen, setProgramModalOpen] = useState(false);
  const [storyModalOpen, setStoryModalOpen] = useState(false);

  // Honour a #section in the URL on first load (e.g. /surf-camp#facilities).
  useEffect(() => {
    if (window.location.hash) scrollToHash(window.location.hash);
  }, []);

  const activeCohort =
    cohorts.find((c) => c.id === selectedCohortId) ?? cohorts[0];

  const openBooking = (options?: OpenBookingOptions) => {
    if (options?.cohortId) setSelectedCohortId(options.cohortId);
    if (options?.roomTypeId) setSelectedRoomType(options.roomTypeId);
    if (options?.skillLevelId) setSelectedLevel(options.skillLevelId);
    setSelectedGuests(options?.guests ?? 1);
    setBookingModalOpen(true);
  };

  const handleBookingConfirmed = (payload: {
    cohortId: string;
    guests: number;
  }) => {
    setCohorts((prev) =>
      decrementCohortSpots(prev, payload.cohortId, payload.guests),
    );
    setSurferCount((prev) => prev + payload.guests);
  };

  const campValue = useMemo<CampContextValue>(
    () => ({
      cohorts,
      activeCohort,
      selectedCohortId,
      setSelectedCohortId,
      selectedLevel,
      setSelectedLevel,
      surferCount,
      openBooking,
      openProgram: () => setProgramModalOpen(true),
      openStory: () => setStoryModalOpen(true),
    }),
    // openBooking only uses stable state setters, so it is safe to omit.
    [cohorts, activeCohort, selectedCohortId, selectedLevel, surferCount],
  );

  // Dynamic package detail route: /surf-packages/:slug
  const packageSlug = pathname.startsWith(`${PACKAGES_BASE_PATH}/`)
    ? pathname.slice(PACKAGES_BASE_PATH.length + 1)
    : null;
  const surfPackage = packageSlug ? findPackage(packageSlug) : undefined;

  // Dynamic room detail route: /accommodation/:slug
  const roomSlug = pathname.startsWith(`${ROOMS_BASE_PATH}/`)
    ? pathname.slice(ROOMS_BASE_PATH.length + 1)
    : null;
  const room = roomSlug ? findRoom(roomSlug) : undefined;

  const Page = PAGES[pathname] ?? NotFoundPage;

  return (
    <MotionConfig reducedMotion="user">
    <CampContext.Provider value={campValue}>
      <div className="min-h-screen bg-[#F5F3EB] text-[#172B21]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#172B21] focus:text-[#F5F3EB] text-sm font-semibold"
        >
          Skip to content
        </a>
        <Navbar onApplyClick={() => openBooking()} />

        <main id="main">
          {/* Page transition: each route fades in softly. */}
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE_CALM }}
          >
            {surfPackage ? (
              <PackageDetailPage key={surfPackage.slug} pkg={surfPackage} />
            ) : room ? (
              <RoomDetailPage key={room.slug} room={room} />
            ) : (
              <Page />
            )}
          </motion.div>
        </main>

        <Footer
          onApplyClick={() => openBooking()}
          onReadStoryClick={() => setStoryModalOpen(true)}
        />

        <BookingModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          cohorts={cohorts}
          initialCohortId={selectedCohortId}
          initialRoomTypeId={selectedRoomType}
          initialSkillLevelId={selectedLevel}
          initialGuests={selectedGuests}
          onBookingConfirmed={handleBookingConfirmed}
        />

        <ProgramModal
          isOpen={programModalOpen}
          onClose={() => setProgramModalOpen(false)}
          initialLevel={selectedLevel}
          onApplyClick={(level) => openBooking({ skillLevelId: level })}
        />

        <StoryModal
          isOpen={storyModalOpen}
          onClose={() => setStoryModalOpen(false)}
          onJoinClick={() => openBooking()}
        />
      </div>
    </CampContext.Provider>
    </MotionConfig>
  );
}
