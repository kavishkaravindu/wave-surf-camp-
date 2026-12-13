/**
 * Image library: every photo the site shows is registered here once, with
 * its credit and licence. Pages refer to images by key, so swapping a photo
 * means changing one entry, and every card, hero and gallery updates.
 *
 * TO ADD LICENSED WELIGAMA PHOTOS:
 *   1. Put the file in public/images/ (WebP preferred, ~2000px wide for
 *      heroes, ~1200px for cards), named descriptively, e.g.
 *      public/images/weligama-bay-beginner-lesson.webp
 *   2. Replace the matching entry's `src`, `alt`, `credit`, `licence` and set
 *      `location` to where the photo was actually taken.
 *   3. Set `verifiedLocation: true` only once you have confirmed the place.
 *
 * Slots still marked `placeholder: true` are reusing an existing camp image
 * until a real photograph for that slot is supplied.
 */
import { CAMP_IMAGES } from './campData';

export interface SiteImage {
  src: string;
  alt: string;
  /** Photographer / owner, shown in the gallery viewer. */
  credit: string;
  /** e.g. "Unsplash License", "Owned by Wavy Ceylon", "Licensed from …". */
  licence: string;
  location: string;
  verifiedLocation: boolean;
  /** True while the slot reuses an existing image awaiting a real photo. */
  placeholder: boolean;
}

const EXISTING = {
  credit: 'Wavy Ceylon',
  licence: 'Existing site asset',
  verifiedLocation: false,
};

export const IMAGES = {
  heroSurf: {
    src: CAMP_IMAGES.heroPalmSurf,
    alt: 'Overhead view of two surfers carrying boards through green palm trees',
    location: 'South Coast, Sri Lanka',
    placeholder: false,
    ...EXISTING,
  },
  dawnLineup: {
    src: CAMP_IMAGES.dawnSurf,
    alt: 'Two surfers paddling out across glassy golden dawn waves',
    location: 'South Coast, Sri Lanka',
    placeholder: false,
    ...EXISTING,
  },
  villaPool: {
    src: CAMP_IMAGES.villaExterior,
    alt: 'Surf villa and infinity pool surrounded by coconut palms',
    location: 'Ahangama, Sri Lanka',
    placeholder: false,
    ...EXISTING,
  },
  villaRoom: {
    src: CAMP_IMAGES.villaInterior,
    alt: 'Sunlit teak bedroom opening onto the palm garden',
    location: 'Ahangama, Sri Lanka',
    placeholder: false,
    ...EXISTING,
  },
  waterfall: {
    src: CAMP_IMAGES.baliWaterfall,
    alt: 'Surfers standing on mossy rocks beneath a jungle waterfall',
    location: 'Inland excursion',
    placeholder: false,
    ...EXISTING,
  },
  coach: {
    src: CAMP_IMAGES.founderPortrait,
    alt: 'Kavindu Perera, founder and head coach of Wavy Ceylon',
    location: 'Ahangama, Sri Lanka',
    placeholder: false,
    ...EXISTING,
  },

  // --- Slots awaiting licensed Weligama photography -----------------------
  weligamaBay: {
    src: CAMP_IMAGES.dawnSurf,
    alt: 'Gentle waves rolling into Weligama Bay',
    location: 'Weligama Bay, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  beginnerLesson: {
    src: CAMP_IMAGES.dawnSurf,
    alt: 'Surf coach helping a first-time surfer catch a wave',
    location: 'Weligama Bay, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  greenWave: {
    src: CAMP_IMAGES.heroPalmSurf,
    alt: 'Beginner surfer riding an unbroken green wave',
    location: 'South Coast, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  reefTurn: {
    src: CAMP_IMAGES.dawnSurf,
    alt: 'Surfer carving a turn on a reef break',
    location: 'South Coast, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  advancedBarrel: {
    src: CAMP_IMAGES.heroPalmSurf,
    alt: 'Experienced surfer in a critical section of a reef wave',
    location: 'South Coast, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  boardsOnBeach: {
    src: CAMP_IMAGES.heroPalmSurf,
    alt: 'Surfboards lined up on the sand ready for a lesson',
    location: 'Weligama, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  sunsetSession: {
    src: CAMP_IMAGES.dawnSurf,
    alt: 'Surfers in the water during a golden sunset session',
    location: 'South Coast, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },

  // --- Experience slots awaiting real photography --------------------------
  galleFort: {
    src: CAMP_IMAGES.baliWaterfall,
    alt: 'Sunset over the ramparts of Galle Fort',
    location: 'Galle, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  ahangamaCafe: {
    src: CAMP_IMAGES.villaInterior,
    alt: 'Relaxed café table in Ahangama',
    location: 'Ahangama, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  breathwork: {
    src: CAMP_IMAGES.villaExterior,
    alt: 'Guests doing a guided breathwork and mobility session by the pool',
    location: 'Ahangama, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  iceBath: {
    src: CAMP_IMAGES.villaExterior,
    alt: 'Surfers recovering in an ice bath after a session',
    location: 'Ahangama, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  welcomeFeast: {
    src: CAMP_IMAGES.villaExterior,
    alt: 'Long table of Sri Lankan rice and curry under the palms',
    location: 'Ahangama, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  videoReview: {
    src: CAMP_IMAGES.dawnSurf,
    alt: 'Surfers watching session footage on the rooftop at sunset',
    location: 'Ahangama, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  acousticNight: {
    src: CAMP_IMAGES.dawnSurf,
    alt: 'Guitar and friends on the beach at dusk',
    location: 'Ahangama, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  seafoodBbq: {
    src: CAMP_IMAGES.villaExterior,
    alt: 'Wood-fired seafood BBQ on the villa terrace',
    location: 'Ahangama, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  bonfire: {
    src: CAMP_IMAGES.dawnSurf,
    alt: 'Bonfire dinner on the coast after the final session',
    location: 'South Coast, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
  airportTransfer: {
    src: CAMP_IMAGES.heroPalmSurf,
    alt: 'Private transfer van loaded with surfboards',
    location: 'Colombo to Ahangama, Sri Lanka',
    placeholder: true,
    ...EXISTING,
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof IMAGES;

export const img = (key: ImageKey): SiteImage => IMAGES[key];

export const PLACEHOLDER_SLOTS = (Object.keys(IMAGES) as ImageKey[]).filter(
  (key) => IMAGES[key].placeholder,
);
