/**
 * Page-level content for the multi-page site.
 *
 * Every fact here is taken from (or computed from) campData.ts / booking.ts,
 * which remain the single source of truth. Nothing here introduces new
 * prices, packages, reviews or business details: when data changes in
 * campData.ts, these pages update with it.
 */
import { ROUTES } from '../router';
import { ADDON_PRICES } from '../utils/booking';
import { ImageKey } from './images';
import {
  CAMP_IMAGES,
  INCLUDED_PERKS,
  INITIAL_COHORTS,
  RoomTypeId,
  SURF_LEVELS,
  SkillLevelId,
  VILLA_SPACES,
} from './campData';

export const CONTACT = {
  email: 'hello@wavyceylon.com',
  address: 'Matara Road No. 88, Ahangama, Galle 80650, Sri Lanka',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Matara Road No. 88, Ahangama, Galle 80650, Sri Lanka'),
} as const;

/** Founder story, shown on the Surf Camp page and in the story modal. */
export const CAMP_STORY: string[] = [
  'Wavy Ceylon began in 2019 when founder Kavindu Perera hosted eight friends from four continents in a tucked-away teak house near Kabalana Beach. The rule was simple: wake before dawn, surf uncrowded peaks, share honest Sri Lankan meals, and leave no one behind in the lineup.',
  'Seven seasons later, over 350 guests have caught their first green waves or dialed in South Coast reefs with us — yet we still cap every camp at 22 people so the villa feels like home, never a resort.',
];

/** Bookable rooms with a price, in ascending price order. */
export const BOOKABLE_ROOMS = VILLA_SPACES.filter(
  (space): space is typeof space & { roomTypeId: RoomTypeId; pricePerGuest: number } =>
    Boolean(space.roomTypeId && space.pricePerGuest),
).sort((a, b) => a.pricePerGuest - b.pricePerGuest);

export const COMMON_AREAS = VILLA_SPACES.find((space) => space.id === 'common');

const usd = (value: number) => `$${value.toLocaleString('en-US')}`;
export const formatUsd = usd;

export const LOWEST_PRICE = BOOKABLE_ROOMS[0]?.pricePerGuest ?? 0;

/** How each room is booked: drives the private vs shared explanation. */
export const ROOM_BOOKING_NOTES: Record<RoomTypeId, { privacy: string; whoFor: string }> = {
  twin: {
    privacy: 'Shared room · two king-single beds',
    whoFor: 'Solo travellers or friends sharing',
  },
  double: {
    privacy: 'Private room · one king bed',
    whoFor: 'Couples or anyone wanting their own room',
  },
  suite: {
    privacy: 'Private wing · sleeps 3–4',
    whoFor: 'Groups of friends travelling together',
  },
};

// ---------------------------------------------------------------------------
// Facilities & food (from VILLA_SPACES common areas + WEEKLY_PROGRAM meals)
// ---------------------------------------------------------------------------

export type FacilityIcon = 'pool' | 'sunset' | 'laptop' | 'sofa' | 'surfboard' | 'flame' | 'video';

export interface Facility {
  title: string;
  detail: string;
  icon: FacilityIcon;
}

/** Grouped from the Common Areas description and room data in campData.ts. */
export const FACILITY_GROUPS: { title: string; items: Facility[] }[] = [
  {
    title: 'Pool & relaxation',
    items: [
      { title: '20m infinity pool', detail: 'The centre of villa life between sessions.', icon: 'pool' },
      { title: 'Rooftop terrace', detail: 'Ocean views from the top of the villa.', icon: 'sunset' },
      { title: 'Outdoor lounge zones', detail: 'Hammocks, daybeds and shaded decks.', icon: 'sofa' },
    ],
  },
  {
    title: 'Surf',
    items: [
      { title: 'Surf gear storage & showers', detail: 'Quiver racks and rinse-off showers.', icon: 'surfboard' },
      { title: 'Video review lounge', detail: 'Where the day’s waves are played back and coached.', icon: 'video' },
    ],
  },
  {
    title: 'Work & dining',
    items: [
      { title: 'Coworking space', detail: 'A quiet spot if you need to check in on work.', icon: 'laptop' },
      { title: 'Fully equipped kitchen & BBQ area', detail: 'Home of the family dinners and BBQ night.', icon: 'flame' },
    ],
  },
];

export const FACILITIES: Facility[] = FACILITY_GROUPS.flatMap((group) => group.items);

export const FOOD_HIGHLIGHTS: string[] = [
  'Daily tropical breakfast',
  '4 chef-prepared family dinners during the week',
  'Long-table Sri Lankan rice & curry welcome feast',
  'Wood-fired seafood BBQ night on the villa terrace',
  'Farewell bonfire dinner on the coast',
];

// ---------------------------------------------------------------------------
// Experiences (from WEEKLY_PROGRAM + ADDON_PRICES)
// ---------------------------------------------------------------------------

export interface Experience {
  slug: string;
  title: string;
  /** Only where WEEKLY_PROGRAM states a place. */
  location?: string;
  detail: string;
  when: string;
  price: 'included' | 'optional' | number;
  image: ImageKey;
}

export interface ExperienceCategory {
  id: string;
  cover: ImageKey;
  title: string;
  intro: string;
  items: Experience[];
}

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  {
    id: 'excursions',
    cover: 'waterfall',
    title: 'Excursions & culture',
    intro: 'One full day inland to see the island beyond the coast.',
    items: [
      {
        slug: 'island-secrets-excursion',
        title: 'Island Secrets excursion',
        location: 'Jungle waterfalls, cinnamon estates & Galle Fort',
        image: 'waterfall',
        detail:
          'Guided trip to jungle waterfalls and cinnamon estates, finishing with sunset on the Galle Fort walls.',
        when: 'Day 04 afternoon',
        price: 'included',
      },
      {
        slug: 'ahangama-cafes',
        title: 'Ahangama cafés',
        location: 'Ahangama',
        image: 'ahangamaCafe',
        detail: 'A free evening to explore Ahangama’s cafés or stay in poolside.',
        when: 'Day 05 evening',
        price: 'optional',
      },
    ],
  },
  {
    id: 'wellness',
    cover: 'breathwork',
    title: 'Wellness & recovery',
    intro: 'Sessions that keep your body ready for the next paddle-out.',
    items: [
      {
        slug: 'surf-breathwork-mobility',
        title: 'Surf breathwork & mobility',
        image: 'breathwork',
        detail: 'Guided surf-specific breathwork plus hip and shoulder mobility.',
        when: 'Day 03 afternoon',
        price: 'included',
      },
      {
        slug: 'ice-bath-recovery',
        title: 'Ice bath recovery',
        image: 'iceBath',
        detail: 'Cold-water recovery after the final progression session.',
        when: 'Day 06 afternoon',
        price: 'included',
      },
    ],
  },
  {
    id: 'social',
    cover: 'bonfire',
    title: 'Social evenings',
    intro: 'Small groups, shared tables and a crew you will keep in touch with.',
    items: [
      {
        slug: 'welcome-feast',
        title: 'Welcome feast',
        location: 'Under the palms at the villa',
        image: 'welcomeFeast',
        detail: 'Long-table Sri Lankan rice & curry under the palms with the coaching crew.',
        when: 'Day 01 evening',
        price: 'included',
      },
      {
        slug: 'sunset-video-review',
        title: 'Sunset video review',
        location: 'Rooftop lounge, Wavy Ceylon villa',
        image: 'videoReview',
        detail: 'Watch the day’s waves back together at the rooftop lounge.',
        when: 'Day 02 evening',
        price: 'included',
      },
      {
        slug: 'beachside-acoustic-night',
        title: 'Beachside acoustic night',
        location: 'Ahangama beachside',
        image: 'acousticNight',
        detail: 'An easy evening by the beach in Ahangama, or a sunset session.',
        when: 'Day 03 evening',
        price: 'optional',
      },
      {
        slug: 'seafood-bbq-night',
        title: 'Seafood BBQ night',
        location: 'Villa terrace',
        image: 'seafoodBbq',
        detail: 'Wood-fired seafood BBQ back on the villa terrace.',
        when: 'Day 04 evening',
        price: 'included',
      },
      {
        slug: 'farewell-bonfire-dinner',
        title: 'Farewell bonfire dinner',
        location: 'On the coast',
        image: 'bonfire',
        detail: 'A coastal bonfire dinner celebrating the week’s waves.',
        when: 'Day 06 evening',
        price: 'included',
      },
    ],
  },
];

export const PAID_EXTRAS: { title: string; detail: string; price: number; image: ImageKey }[] = [
  {
    title: 'Colombo (CMB) airport transfer',
    detail: 'Private round-trip transfer between Colombo airport and the villa.',
    price: ADDON_PRICES.airportTransfer,
    image: 'airportTransfer',
  },
  {
    title: 'Surf & drone highlight reel',
    detail: 'Edited high-res surf and drone highlight reel of your week.',
    price: ADDON_PRICES.photoVideoPack,
    image: 'dawnLineup',
  },
];

export const NOT_INCLUDED: string[] = [
  'Meals beyond daily breakfast and the 4 family dinners',
  ...PAID_EXTRAS.map((extra) => `${extra.title} (optional extra)`),
];

export const BOOKING_CONDITIONS: string[] = [
  'Prices are per guest for the full 8-day / 7-night camp.',
  'Book 1–4 guests per application, subject to the spots left on your dates.',
  'Booking 2 or more guests together takes 5% off the room rate.',
  'Your spot is confirmed once the Wavy Ceylon team replies to your application.',
  'Payment and cancellation terms are confirmed by the team with your booking; ask us before you apply if you need them.',
];

// ---------------------------------------------------------------------------
// Guest reviews
// ---------------------------------------------------------------------------

export interface GuestReview {
  name: string;
  quote: string;
  /** e.g. "Google", "TripAdvisor", "Direct". */
  source: string;
  /** Only if the original review has one (1–5). */
  rating?: number;
  /** e.g. "June 2025 camp". */
  stay?: string;
  /** Only with the guest's permission. */
  photo?: string;
}

/**
 * Add GENUINE guest reviews here, copied from their original source with the
 * guest's permission. The homepage reviews section stays hidden while this
 * list is empty, so the site never shows invented testimonials.
 */
export const GUEST_REVIEWS: GuestReview[] = [];

// ---------------------------------------------------------------------------
// Surf spots (from SURF_LEVELS + WEEKLY_PROGRAM)
// ---------------------------------------------------------------------------

export interface SurfSpot {
  id: string;
  name: string;
  area: string;
  type: 'Beach & sandbar' | 'Beach break' | 'Reef break';
  levels: SkillLevelId[];
  description: string;
}

export const SURF_SPOTS: SurfSpot[] = [
  {
    id: 'weligama-bay',
    name: 'Weligama Bay',
    area: 'Weligama',
    type: 'Beach & sandbar',
    levels: ['first-time'],
    description:
      'A gentle sandbar and protected rolling bays. Where first-timers work on whitewater timing and balanced stance.',
  },
  {
    id: 'kabalana-beach',
    name: 'Kabalana Beach',
    area: 'Kabalana',
    type: 'Beach break',
    levels: ['beginner'],
    description:
      'Mellow, peeling shoulders for surfers moving from whitewater onto unbroken green waves.',
  },
  {
    id: 'marshmallow',
    name: 'Marshmallow',
    area: 'South Coast',
    type: 'Beach break',
    levels: ['beginner'],
    description: 'Another mellow peeling shoulder used for beginner wave-reading and angled take-offs.',
  },
  {
    id: 'sticks',
    name: 'Sticks',
    area: 'South Coast',
    type: 'Reef break',
    levels: ['intermediate'],
    description: 'Reef break used for bottom-turn compression and generating line speed.',
  },
  {
    id: 'lazy-left',
    name: 'Lazy Left',
    area: 'South Coast',
    type: 'Reef break',
    levels: ['intermediate'],
    description: 'Reef break for reef-break awareness and rail carving.',
  },
  {
    id: 'midigama',
    name: 'Midigama',
    area: 'Midigama',
    type: 'Reef break',
    levels: ['intermediate', 'advanced'],
    description:
      'Reef breaks surfed by intermediate groups and on advanced South Coast reef missions, depending on tide.',
  },
  {
    id: 'the-rock',
    name: 'The Rock',
    area: 'Kabalana',
    type: 'Reef break',
    levels: ['advanced'],
    description: 'Advanced reef break for dawn patrols with a local guide.',
  },
  {
    id: 'rams-right',
    name: 'Rams Right',
    area: 'South Coast',
    type: 'Reef break',
    levels: ['advanced'],
    description: 'Advanced reef break visited on guided South Coast reef missions when the tide suits.',
  },
  {
    id: 'ahangama',
    name: 'Ahangama dawn peaks',
    area: 'Ahangama',
    type: 'Reef break',
    levels: ['intermediate', 'advanced'],
    description: 'Glassy reefs on the camp’s doorstep, surfed at first light.',
  },
];

export const levelLabel = (id: SkillLevelId) =>
  SURF_LEVELS.find((level) => level.id === id)?.tierLabel ?? id;

export const spotMapUrl = (spot: SurfSpot) =>
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${spot.name} ${spot.area === 'South Coast' ? '' : spot.area} Sri Lanka`);

// ---------------------------------------------------------------------------
// Gallery (existing images, grouped)
// ---------------------------------------------------------------------------

/**
 * ADDING GALLERY PHOTOS: drop image files into a category folder:
 *
 *   src/assets/gallery/surfing/
 *   src/assets/gallery/accommodation/
 *   src/assets/gallery/camp-life/
 *   src/assets/gallery/food-dining/
 *   src/assets/gallery/activities/
 *   src/assets/gallery/surroundings/
 *
 * They appear on the Gallery page automatically. The file name becomes the
 * alt text, so name files descriptively, e.g.
 * "weligama-bay-beginner-lesson-at-sunrise.webp". Use photos you own or are
 * licensed to use.
 */
export type GalleryCategory =
  | 'Surfing'
  | 'Accommodation'
  | 'Camp life'
  | 'Food & dining'
  | 'Activities'
  | 'Surroundings';

const GALLERY_FOLDERS: Record<string, GalleryCategory> = {
  surfing: 'Surfing',
  accommodation: 'Accommodation',
  'camp-life': 'Camp life',
  'food-dining': 'Food & dining',
  activities: 'Activities',
  surroundings: 'Surroundings',
};

export const GALLERY_CATEGORY_ORDER = Object.values(GALLERY_FOLDERS);

const uploadedPhotos = import.meta.glob('../assets/gallery/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

function altFromFileName(path: string): string {
  const name = path.split('/').pop()!.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
  return name.charAt(0).toUpperCase() + name.slice(1);
}

const UPLOADED_GALLERY_ITEMS = Object.entries(uploadedPhotos)
  .map(([path, src]) => {
    const folder = path.split('/').slice(-2, -1)[0];
    const category = GALLERY_FOLDERS[folder];
    return category ? { src, alt: altFromFileName(path), category } : null;
  })
  .filter((item): item is { src: string; alt: string; category: GalleryCategory } => item !== null)
  .sort((a, b) => a.alt.localeCompare(b.alt));

const EXISTING_GALLERY_ITEMS: { src: string; alt: string; category: GalleryCategory }[] = [
  {
    src: CAMP_IMAGES.dawnSurf,
    alt: 'Two surfers paddling out across glassy golden dawn waves in Ahangama, Sri Lanka',
    category: 'Surfing',
  },
  {
    src: CAMP_IMAGES.heroPalmSurf,
    alt: 'Overhead view of surfers carrying boards through green palm trees',
    category: 'Surfing',
  },
  {
    src: CAMP_IMAGES.villaInterior,
    alt: 'Sunlit teak bedroom at the villa overlooking the palm garden',
    category: 'Accommodation',
  },
  {
    src: CAMP_IMAGES.villaExterior,
    alt: 'Surf villa and infinity pool surrounded by coconut palms',
    category: 'Accommodation',
  },
  {
    src: CAMP_IMAGES.founderPortrait,
    alt: 'Kavindu Perera, founder and head coach of Wavy Ceylon',
    category: 'Camp life',
  },
  {
    src: CAMP_IMAGES.baliWaterfall,
    alt: 'Surfers on mossy river rocks beneath a jungle waterfall',
    category: 'Surroundings',
  },
];

export const GALLERY_ITEMS = [...EXISTING_GALLERY_ITEMS, ...UPLOADED_GALLERY_ITEMS];

// ---------------------------------------------------------------------------
// FAQ (answers computed from data so prices stay in sync)
// ---------------------------------------------------------------------------

export interface FaqItem {
  q: string;
  a: string;
  link?: { to: string; label: string };
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}

const roomPriceList = BOOKABLE_ROOMS.map((room) => `${room.title} ${usd(room.pricePerGuest)}`).join(
  ', ',
);
const cohortList = INITIAL_COHORTS.map((c) => `${c.dates} (${c.label})`).join(', ');
const ratioList = SURF_LEVELS.map((l) => `${l.tierLabel} ${l.coachRatio.replace(' coach ratio', '').replace(' surf guide', ' guide')}`).join(
  ', ',
);

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'general',
    title: 'General information',
    items: [
      {
        q: 'Where is Wavy Ceylon Surf Camp?',
        a: `In Ahangama on Sri Lanka’s South Coast. Our villa is at ${CONTACT.address}.`,
        link: { to: `${ROUTES.camp}#location`, label: 'Location & surroundings' },
      },
      {
        q: 'How long is a camp?',
        a: 'Each camp is one week: 8 days and 7 nights in our Ahangama villa, on set camp dates.',
        link: { to: ROUTES.packages, label: 'See dates & packages' },
      },
      {
        q: 'How big are the groups?',
        a: 'We cap every camp at 22 guests so the villa feels like home, never a resort.',
      },
    ],
  },
  {
    id: 'surfing',
    title: 'Surfing & lessons',
    items: [
      {
        q: 'Do I need surfing experience?',
        a: 'No. We coach four levels, from total first-timers to advanced surfers, and group you with surfers at your level.',
        link: { to: ROUTES.surfing, label: 'Surf levels & coaching' },
      },
      {
        q: 'How many surf sessions are included?',
        a: INCLUDED_PERKS.find((p) => p.includes('surf sessions')) ?? '',
      },
      {
        q: 'What is the coach-to-surfer ratio?',
        a: `It depends on your level: ${ratioList}.`,
      },
      {
        q: 'Are surfboards included?',
        a: 'Yes. Full surfboard quiver access is included, with boards matched to your level, from soft-top longboards for first-timers to performance shortboards for advanced surfers.',
        link: { to: `${ROUTES.surfing}#equipment`, label: 'Boards by level' },
      },
    ],
  },
  {
    id: 'packages',
    title: 'Packages & pricing',
    items: [
      {
        q: 'How much does the surf camp cost?',
        a: `Prices are per guest for the full week and depend on your room: ${roomPriceList}.`,
        link: { to: ROUTES.packages, label: 'Compare packages' },
      },
      {
        q: 'What is included in the price?',
        a: `${INCLUDED_PERKS.join('; ')}.`,
      },
      {
        q: 'What costs extra?',
        a: `Optional extras are the Colombo airport transfer (${usd(ADDON_PRICES.airportTransfer)} per guest) and an edited surf & drone highlight reel (${usd(ADDON_PRICES.photoVideoPack)} per guest). Meals beyond daily breakfast and the 4 family dinners are not included.`,
      },
      {
        q: 'Is there a discount for groups?',
        a: 'Yes. Booking 2 or more guests together takes 5% off the room rate.',
      },
    ],
  },
  {
    id: 'accommodation',
    title: 'Accommodation',
    items: [
      {
        q: 'What rooms are available?',
        a: 'A shared Twin Room (two king-single beds), a private Double Room with a king bed for 1–2 guests, and a Group Suite (a private wing for 3–4 friends). All rooms are in our 8-bedroom villa in Ahangama.',
        link: { to: ROUTES.accommodation, label: 'Explore the rooms' },
      },
      {
        q: 'I am travelling alone. Which room should I book?',
        a: 'The Twin Room is designed for solo travellers or friends sharing. If you would rather have your own room, choose the Double Room.',
      },
      {
        q: 'Are prices per room or per person?',
        a: 'Per guest, for the full week. Your total is the room’s per-guest price multiplied by the number of guests, minus the 5% group discount for 2 or more guests, plus any extras.',
      },
    ],
  },
  {
    id: 'booking',
    title: 'Booking & payments',
    items: [
      {
        q: 'How do I book?',
        a: 'Choose your camp dates, room, surf level and number of guests in the application form, then send it to our team. Your spot is confirmed once we reply.',
      },
      {
        q: 'How many guests can I book at once?',
        a: 'Between 1 and 4 guests per application, subject to the spots left on your chosen dates.',
      },
      {
        q: 'How can I contact you?',
        a: `Email us at ${CONTACT.email}.`,
      },
    ],
  },
  {
    id: 'activities',
    title: 'Activities & facilities',
    items: [
      {
        q: 'What is there to do besides surfing?',
        a: 'A guided excursion to jungle waterfalls, cinnamon estates and Galle Fort, breathwork and mobility, an ice bath recovery session, a seafood BBQ night and a farewell bonfire dinner are all included.',
        link: { to: ROUTES.experiences, label: 'See experiences' },
      },
      {
        q: 'What facilities does the villa have?',
        a: COMMON_AREAS?.summary ?? '',
        link: { to: `${ROUTES.camp}#facilities`, label: 'Facilities & food' },
      },
    ],
  },
  {
    id: 'safety',
    title: 'Safety & surf conditions',
    items: [
      {
        q: 'Is the camp safe for complete beginners?',
        a: 'First-timers start with ocean safety on Weligama Bay’s gentle sandbar, at a 1:2 coach ratio. Reef breaks are reserved for intermediate and advanced groups.',
        link: { to: ROUTES.surfSpots, label: 'Surf spots by level' },
      },
      {
        q: 'How do you choose where to surf each day?',
        a: 'Tide windows shift daily, so coaches choose the cleanest break for your level each morning.',
      },
    ],
  },
  {
    id: 'travel',
    title: 'Travel & location',
    items: [
      {
        q: 'Which airport should I fly into?',
        a: `Colombo (CMB). A private round-trip transfer to the villa is available for ${usd(ADDON_PRICES.airportTransfer)} per guest.`,
      },
      {
        q: 'When are the camp dates?',
        a: `Upcoming camps: ${cohortList}.`,
        link: { to: ROUTES.packages, label: 'Check availability' },
      },
    ],
  },
];

/** A short selection for the homepage FAQ teaser. */
export const HOME_FAQ: FaqItem[] = [
  FAQ_CATEGORIES[1].items[0],
  FAQ_CATEGORIES[2].items[0],
  FAQ_CATEGORIES[3].items[1],
  FAQ_CATEGORIES[2].items[2],
];
