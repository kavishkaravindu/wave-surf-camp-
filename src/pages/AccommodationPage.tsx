import { useCamp } from '../campContext';
import { CAMP_IMAGES } from '../data/campData';
import { BOOKABLE_ROOMS, ROOM_BOOKING_NOTES, formatUsd } from '../data/siteContent';
import { Link, ROUTES } from '../router';
import { ROOM_DETAILS } from '../data/rooms';
import { RoomCard } from '../components/HomeSections';
import { Stagger, StaggerItem } from '../components/motion';
import { usePageMeta } from '../seo';
import { StaySection } from '../components/StaySection';
import { SafeImage } from '../components/SafeImage';
import { ArrowLink, CARD, CtaBand, HOME_CRUMB, PageHero, Section } from '../components/ui';

const CRUMBS = [HOME_CRUMB, { name: 'Accommodation', path: ROUTES.accommodation }];

export function AccommodationPage() {
  const camp = useCamp();

  usePageMeta({
    title: 'Surf Camp Accommodation in Ahangama | Wavy Ceylon',
    description: `Twin, double and group suite rooms in our 8-bedroom surf villa in Ahangama, Sri Lanka. Shared and private options from ${formatUsd(
      BOOKABLE_ROOMS[0].pricePerGuest,
    )} per guest for the full surf week.`,
    path: ROUTES.accommodation,
    breadcrumbs: CRUMBS,
  });

  return (
    <>
      <PageHero
        eyebrow="Our Villa · Ahangama"
        title="Accommodation"
        intro="An 8-bedroom tropical villa sleeping 20–24 guests. Choose a shared twin room, a private double, or a group suite for friends travelling together."
        image={CAMP_IMAGES.villaInterior}
        imageAlt="Sunlit teak bedroom at the Wavy Ceylon villa overlooking the palm garden"
        crumbs={CRUMBS}
      />

      <Section
        id="rooms"
        eyebrow="Rooms & Spaces"
        title={
          <>
            Explore each <span className="text-[#8A9A86] italic">room</span>
          </>
        }
        intro="Open a room for photos, beds, capacity, what’s included and live pricing for your dates."
      >
        <Stagger className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {ROOM_DETAILS.map((room) => (
            <StaggerItem key={room.slug} className="h-full">
              <RoomCard room={room} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <StaySection onReserveRoom={(roomTypeId) => camp.openBooking({ roomTypeId })} />

      <Section
        id="compare-rooms"
        eyebrow="Private or Shared?"
        title={
          <>
            Which room <span className="text-[#8A9A86] italic">is right for you</span>
          </>
        }
        intro="Every price is per guest for the full surf week, with surfing, breakfast and the inclusions listed on the packages page. You pay for each guest, not for the whole room."
        action={<ArrowLink to={ROUTES.packages}>What’s included</ArrowLink>}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BOOKABLE_ROOMS.map((room) => {
            const notes = ROOM_BOOKING_NOTES[room.roomTypeId];
            return (
              <article key={room.id} className={`${CARD} overflow-hidden flex flex-col`}>
                <div className="h-48 bg-[#E6DDCE]">
                  <SafeImage src={room.previewImage} alt={room.previewAlt} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
                  <div>
                    <p className="text-xs font-medium text-[#6F7A6F]">{notes.privacy}</p>
                    <h3 className="mt-2 font-display text-xl font-medium text-[#172B21]">{room.title}</h3>
                    <dl className="mt-5 divide-y divide-black/10 border-y border-black/10 text-sm">
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#6F7A6F]">Capacity</dt>
                        <dd className="font-semibold text-[#172B21] text-right">{room.capacity}</dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#6F7A6F]">Best for</dt>
                        <dd className="font-semibold text-[#172B21] text-right">{notes.whoFor}</dd>
                      </div>
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#6F7A6F]">Price</dt>
                        <dd className="font-semibold text-[#172B21] tabular-nums">
                          {formatUsd(room.pricePerGuest)} / guest / week
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-4 text-xs font-medium text-[#2F3D33]">{room.highlights.join(' · ')}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                  <Link
                    to={ROOM_DETAILS.find((detail) => detail.roomTypeId === room.roomTypeId)?.path ?? ROUTES.accommodation}
                    className="w-full py-3 px-4 rounded-full text-sm font-semibold text-center border border-[#172B21]/15 hover:bg-[#172B21] hover:text-white text-[#172B21] transition-colors duration-150"
                  >
                    Room details
                  </Link>
                  <button
                    type="button"
                    onClick={() => camp.openBooking({ roomTypeId: room.roomTypeId })}
                    className="w-full py-3 px-4 rounded-full text-sm font-semibold bg-[#F5F3EB] hover:bg-[#E6DDCE] text-[#172B21] transition-colors duration-150 cursor-pointer"
                  >
                    Check dates
                  </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <CtaBand
        title="Pick your room, then your dates"
        text={`Next camp: ${camp.activeCohort.dates} · ${camp.activeCohort.spotsLeft} spots left.`}
        buttonLabel="Check Availability"
        onClick={() => camp.openBooking()}
        secondary={{ to: ROUTES.faq, label: 'Accommodation FAQ' }}
      />
    </>
  );
}
