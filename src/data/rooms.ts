/**
 * Room detail pages (/accommodation/:slug), built from VILLA_SPACES in
 * campData.ts, the single source of room data. Only URL slugs and the
 * explicitly stated bed arrangement are added; a room whose bed layout is
 * not documented simply omits that row.
 */
import { CAMP_IMAGES, RoomTypeId, VILLA_SPACES, VillaSpace, VillaSpaceId } from './campData';
import { COMMON_AREAS, ROOM_BOOKING_NOTES } from './siteContent';

export const ROOMS_BASE_PATH = '/accommodation';

const SLUGS: Record<VillaSpaceId, string> = {
  twin: 'twin-room',
  double: 'double-room',
  suite: 'group-suite',
  common: 'common-areas',
};

/** Only stated where campData describes the beds. */
const BED_ARRANGEMENT: Partial<Record<VillaSpaceId, string>> = {
  twin: 'Two king-single beds',
  double: 'One four-poster king bed',
};

export interface RoomDetail {
  space: VillaSpace;
  slug: string;
  path: string;
  roomTypeId?: RoomTypeId;
  bookable: boolean;
  privacy?: string;
  whoFor?: string;
  beds?: string;
  photos: { src: string; alt: string }[];
}

export const ROOM_DETAILS: RoomDetail[] = VILLA_SPACES.map((space) => {
  const notes = space.roomTypeId ? ROOM_BOOKING_NOTES[space.roomTypeId] : undefined;
  const photos = [
    { src: space.previewImage, alt: space.previewAlt },
    { src: space.heroImage, alt: space.previewAlt },
    { src: CAMP_IMAGES.villaExterior, alt: COMMON_AREAS?.previewAlt ?? 'Villa pool and gardens' },
    { src: CAMP_IMAGES.villaInterior, alt: 'Teak bedroom interior at the villa' },
  ].filter((photo, index, all) => all.findIndex((p) => p.src === photo.src) === index);

  return {
    space,
    slug: SLUGS[space.id],
    path: `${ROOMS_BASE_PATH}/${SLUGS[space.id]}`,
    roomTypeId: space.roomTypeId,
    bookable: Boolean(space.roomTypeId && space.pricePerGuest),
    privacy: notes?.privacy,
    whoFor: notes?.whoFor,
    beds: BED_ARRANGEMENT[space.id],
    photos,
  };
});

export const findRoom = (slug: string) => ROOM_DETAILS.find((room) => room.slug === slug);
