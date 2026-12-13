import { withBase } from '../base';

export type SkillLevelId = 'first-time' | 'beginner' | 'intermediate' | 'advanced';
export type RoomTypeId = 'twin' | 'double' | 'suite';
export type VillaSpaceId = RoomTypeId | 'common';

/**
 * Optimised WebP photos in public/images/ (`-lg` full size, `-md` 960px).
 * SafeImage serves the -md file to small screens automatically.
 * Originals are kept in src/assets/images/.
 */
export const CAMP_IMAGES = {
  heroPalmSurf: withBase('/images/surfers-carrying-boards-through-palms-lg.webp'),
  baliWaterfall: withBase('/images/jungle-waterfall-excursion-lg.webp'),
  dawnSurf: withBase('/images/surfers-paddling-out-at-dawn-lg.webp'),
  villaExterior: withBase('/images/villa-infinity-pool-palms-lg.webp'),
  villaInterior: withBase('/images/villa-teak-bedroom-lg.webp'),
  founderPortrait: withBase('/images/founder-kavindu-perera-lg.webp'),
} as const;

export interface TripHighlight {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export const TRIP_HIGHLIGHTS: TripHighlight[] = [
  {
    id: 'island-secrets',
    label: 'Trip Highlights',
    title: "Discover the Island's Secrets",
    subtitle: 'Waterfalls, temples, jungles and more',
    image: CAMP_IMAGES.baliWaterfall,
    imageAlt: 'Surfers standing on mossy river rocks beneath a tall Sri Lankan jungle waterfall',
  },
  {
    id: 'dawn-patrol',
    label: 'Daily Sessions',
    title: 'Dawn Patrol Lineups',
    subtitle: 'Glassy Ahangama reefs and Weligama beach breaks at first light',
    image: CAMP_IMAGES.dawnSurf,
    imageAlt: 'Two surfers paddling out across glassy golden dawn waves in Ahangama, Sri Lanka',
  },
  {
    id: 'villa-living',
    label: 'Tropical Base',
    title: 'Slow Afternoons by the Pool',
    subtitle: 'Private teak villa, sunset dinners, and lifelong surf crew',
    image: CAMP_IMAGES.villaExterior,
    imageAlt: 'Tropical Sri Lankan surf villa and emerald infinity pool surrounded by coconut palms',
  },
];

export interface SurfLevel {
  id: SkillLevelId;
  tierLabel: string;
  title: string;
  shortFocus: string;
  coachRatio: string;
  spots: string;
  quiver: string;
  dailyGoal: string;
  thumbImage: string;
  thumbPosition: string;
  thumbAlt: string;
}

export const SURF_LEVELS: SurfLevel[] = [
  {
    id: 'first-time',
    tierLabel: 'First-time',
    title: 'Total Newbie',
    shortFocus: 'Pop-up rhythm, ocean safety, and riding your first clean whitewater.',
    coachRatio: '1:2 coach ratio',
    spots: 'Weligama Bay gentle sandbar & protected rolling bays',
    quiver: '8\'0"–9\'0" high-volume soft-top longboards',
    dailyGoal: 'Build effortless paddling posture, confident stand-ups, and board control in waist-deep water.',
    thumbImage: CAMP_IMAGES.dawnSurf,
    thumbPosition: 'object-left-bottom',
    thumbAlt: 'Gentle rolling dawn waves in Weligama Bay',
  },
  {
    id: 'beginner',
    tierLabel: 'Beginner',
    title: 'Still Learning',
    shortFocus: 'Reading green waves, angling takeoffs, and linking frontside trims.',
    coachRatio: '1:3 coach ratio',
    spots: 'Kabalana Beach & Marshmallow mellow peeling shoulders',
    quiver: '7\'2"–8\'0" funboards & epoxy mini-mals',
    dailyGoal: 'Transition cleanly from whitewater to unbroken green faces with daily video playback coaching.',
    thumbImage: CAMP_IMAGES.heroPalmSurf,
    thumbPosition: 'object-center',
    thumbAlt: 'Surfboards carried along a lush Sri Lankan palm path',
  },
  {
    id: 'intermediate',
    tierLabel: 'Intermediate',
    title: 'Pretty Confident',
    shortFocus: 'Bottom turns, generating speed down the line, and reef positioning.',
    coachRatio: '1:3 coach ratio',
    spots: 'Sticks, Lazy Left & Midigama reef breaks',
    quiver: '6\'2"–7\'0" mid-lengths, twins & performance hybrids',
    dailyGoal: 'Sharpen wave selection, rail-to-rail transitions, and cutbacks using frame-by-frame surf analysis.',
    thumbImage: CAMP_IMAGES.baliWaterfall,
    thumbPosition: 'object-center',
    thumbAlt: 'Lush Sri Lankan coastline and waterfall exploration',
  },
  {
    id: 'advanced',
    tierLabel: 'Advanced',
    title: 'Already a Pro',
    shortFocus: 'Hollow reef timing, critical pocket turns, and guided South Coast swell hunts.',
    coachRatio: '1:4 surf guide',
    spots: 'The Rock at Kabalana, Rams Right & dawn Ahangama peaks',
    quiver: '5\'8"–6\'2" performance shortboards & step-ups',
    dailyGoal: 'Score uncrowded tide windows with local surf guides and fine-tune technical maneuvers on video.',
    thumbImage: CAMP_IMAGES.dawnSurf,
    thumbPosition: 'object-right-top',
    thumbAlt: 'Clean peeling Ceylon ocean swell at sunrise',
  },
];

export interface VillaSpace {
  id: VillaSpaceId;
  roomTypeId?: RoomTypeId;
  title: string;
  capacity: string;
  pricePerGuest?: number;
  summary: string;
  highlights: string[];
  previewImage: string;
  previewAlt: string;
  heroImage: string;
}

export const VILLA_SPACES: VillaSpace[] = [
  {
    id: 'twin',
    roomTypeId: 'twin',
    title: 'Twin Room',
    capacity: '2 guests · Shared ensuite',
    pricePerGuest: 1290,
    summary:
      'Sunlit teak-framed twin bedroom designed for solo travelers or friends sharing. Includes two king-single beds, private rain shower, air conditioning, and direct access to the palm garden deck.',
    highlights: ['2 King-Single Beds', 'Ensuite Rain Shower', 'Board Rack Access'],
    previewImage: CAMP_IMAGES.villaInterior,
    previewAlt: 'Sunlit tropical teak bedroom overlooking palm garden and pool',
    heroImage: CAMP_IMAGES.villaInterior,
  },
  {
    id: 'double',
    roomTypeId: 'double',
    title: 'Double Room',
    capacity: '1–2 guests · Private king suite',
    pricePerGuest: 1650,
    summary:
      'Quiet private sanctuary with a four-poster king bed, organic linen drapery, work desk, and private sliding terrace overlooking the emerald infinity pool.',
    highlights: ['Private King Bed', 'Pool-View Terrace', 'Dedicated Desk'],
    previewImage: CAMP_IMAGES.villaInterior,
    previewAlt: 'Private tropical king bedroom with crisp white linens and teak doors',
    heroImage: CAMP_IMAGES.villaInterior,
  },
  {
    id: 'suite',
    roomTypeId: 'suite',
    title: 'Group Suite',
    capacity: '3–4 guests · Private wing',
    pricePerGuest: 1420,
    summary:
      'Spacious two-zone villa wing built for close friends traveling together. Features an interconnected lounge, dual marble sinks, shaded daybed veranda, and quick access to the outdoor shower.',
    highlights: ['Sleeps 3–4 Friends', 'Private Lounge Deck', 'Dual Ensuite Bath'],
    previewImage: CAMP_IMAGES.villaExterior,
    previewAlt: 'Tropical thatched-roof villa wing surrounded by coconut palms in Sri Lanka',
    heroImage: CAMP_IMAGES.villaExterior,
  },
  {
    id: 'common',
    title: 'Common Areas',
    capacity: '20–24 guests · Full compound',
    summary:
      'Private pool, rooftop terrace with ocean views, fully equipped kitchen, coworking space, outdoor lounge zones, surf gear storage, and BBQ area. Everything you need between sessions.',
    highlights: ['20m Infinity Pool', 'Video Review Lounge', 'Quiver Storage & Showers'],
    previewImage: CAMP_IMAGES.villaExterior,
    previewAlt: 'Tropical Sri Lanka surf villa pool and outdoor lounge deck',
    heroImage: CAMP_IMAGES.villaExterior,
  },
];

export interface CampCohort {
  id: string;
  label: string;
  dates: string;
  seasonNote: string;
  totalSpots: number;
  spotsLeft: number;
}

export const INITIAL_COHORTS: CampCohort[] = [
  {
    id: 'may-2026',
    label: 'May Swell',
    dates: '18 May – 26 May',
    seasonNote: 'Dry season kickoff · Clean SE trades',
    totalSpots: 22,
    spotsLeft: 5,
  },
  {
    id: 'jun-2026',
    label: 'June Reefs',
    dates: '08 Jun – 16 Jun',
    seasonNote: 'Consistent 4–6ft Indian Ocean groundswell',
    totalSpots: 22,
    spotsLeft: 9,
  },
  {
    id: 'jul-2026',
    label: 'July Tradewinds',
    dates: '06 Jul – 14 Jul',
    seasonNote: 'Peak dry season · Crisp offshore mornings',
    totalSpots: 22,
    spotsLeft: 14,
  },
];

export interface ProgramDay {
  day: string;
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
  levelNote: Record<SkillLevelId, string>;
}

export const WEEKLY_PROGRAM: ProgramDay[] = [
  {
    day: 'Day 01',
    title: 'Arrival, Quiver Fitting & Welcome Feast',
    morning: 'Airport pickup from Colombo (CMB) and check-in at the Ahangama villa.',
    afternoon: 'Board quiver selection, surf assessment chat, and poolside welcome king coconuts.',
    evening: 'Long-table Sri Lankan rice & curry feast under the palms with the coaching crew.',
    levelNote: {
      'first-time': 'Soft-top board sizing and dry-land pop-up walkthrough by the pool.',
      beginner: 'Funboard volume fitting and wave-reading intro.',
      intermediate: 'Mid-length/hybrid board selection matched to your height and stance.',
      advanced: 'Shortboard/step-up check and weekly tide chart briefing.',
    },
  },
  {
    day: 'Day 02',
    title: 'First Dawn Patrol & Video Baseline',
    morning: '6:15 AM coached surf session matched to your level group with water photographer.',
    afternoon: 'Nourishing smoothie bowl, hammock recovery, and first surf theory workshop.',
    evening: 'Sunset video playback review at the rooftop lounge.',
    levelNote: {
      'first-time': 'Whitewater timing and balanced stance drills at Weligama Bay.',
      beginner: 'Paddling efficiency and catching unbroken shoulder waves.',
      intermediate: 'Bottom-turn compression and line speed at Sticks.',
      advanced: 'Dawn reef patrol at The Rock with local guide.',
    },
  },
  {
    day: 'Day 03',
    title: 'Double Session & Surf Mobility',
    morning: 'Early-tide surf session focused on individual video goals from Day 2.',
    afternoon: 'Guided surf-specific breathwork and hip/shoulder mobility session.',
    evening: 'Optional sunset session or Ahangama beachside acoustic night.',
    levelNote: {
      'first-time': 'Angling your takeoff and trimming left and right.',
      beginner: 'Clean pop-up timing before the lip breaks.',
      intermediate: 'Linking top turns and cutbacks on open faces.',
      advanced: 'High-tide reef positioning and barrel-entry drills.',
    },
  },
  {
    day: 'Day 04',
    title: 'Island Secrets Excursion',
    morning: 'Sunrise surf followed by breakfast at the villa.',
    afternoon: 'Guided inland trip to jungle waterfalls, cinnamon estates, and Galle Fort sunset walls.',
    evening: 'Wood-fired seafood BBQ night back at the villa terrace.',
    levelNote: {
      'first-time': 'Recovery day in the water with relaxed longboard cruising.',
      beginner: 'Confidence session in clean waist-high sets before heading inland.',
      intermediate: 'Early morning peak chase prior to waterfall road trip.',
      advanced: 'Sunrise reef hunt before full-crew island adventure.',
    },
  },
  {
    day: 'Day 05',
    title: 'Breakthrough Coaching & Reef Exploration',
    morning: 'Guided coastal tuk-tuk & van mission to the day\'s cleanest swell window.',
    afternoon: 'Detailed frame-by-frame video breakdown with your lead coach.',
    evening: 'Free evening to explore Ahangama cafes or chill poolside.',
    levelNote: {
      'first-time': 'First guided paddle-out into gentle green rolling waves.',
      beginner: 'Reading sets and independent takeoff selection.',
      intermediate: 'Reef-break awareness and rail carving at Lazy Left.',
      advanced: 'South Coast reef mission (Rams Right / Midigama depending on tide).',
    },
  },
  {
    day: 'Day 06',
    title: 'Sunset Glass-Off & Farewell Celebration',
    morning: 'Peak progression morning session with full photo & drone coverage.',
    afternoon: 'Ice bath recovery, pack-down, and personal progress clip downloads.',
    evening: 'Farewell bonfire dinner on the coast celebrating the week\'s waves.',
    levelNote: {
      'first-time': 'Independent green-wave rides with coach in the lineup.',
      beginner: 'Full-wave rides linking frontside and backside turns.',
      intermediate: 'Putting full wave choreography together for final video review.',
      advanced: 'All-day swell chase and personal highlight reel screening.',
    },
  },
  {
    day: 'Day 07',
    title: 'Final Sunrise Dip & Departures',
    morning: 'Optional dawn surf for early risers and farewell Ceylon tea & tropical breakfast.',
    afternoon: 'Private transfers to Colombo Airport or onward Sri Lanka destinations.',
    evening: 'Safe travels — and lifetime access to the Wavy Ceylon alumni crew.',
    levelNote: {
      'first-time': 'Relaxed morning paddle to cement your new surf habits.',
      beginner: 'Funboard sunrise glide with your camp mates.',
      intermediate: 'Final unhurried dawn lineup at Ahangama.',
      advanced: 'Last-light reef session before airport transfer.',
    },
  },
];

export const INCLUDED_PERKS = [
  '7 nights in our 8-bedroom Ahangama tropical villa',
  '10 coached surf sessions with ISA-certified Sri Lankan coaches',
  'Daily video analysis & professional water photography',
  'Full surfboard quiver access & coastal transport',
  'Daily tropical breakfast + 4 chef-prepared family dinners',
  'Guided jungle waterfall & Galle Fort island excursion',
] as const;

export const COACH_TEAM = [
  {
    name: 'Kavindu Perera',
    role: 'Founder & Head Surf Coach',
    bio: 'Born on Sri Lanka\'s South Coast with 15 years coaching surfers across Weligama, Arugam Bay, and Portugal.',
  },
  {
    name: 'Sienna Vance',
    role: 'Video Analyst & Mobility Lead',
    bio: 'Former longboard competitor focused on biomechanics, wave reading, and calm ocean confidence.',
  },
  {
    name: 'Kasun Silva',
    role: 'Senior Reef Guide',
    bio: 'Ahangama local who reads Indian Ocean tides by instinct and finds uncrowded peaks before sunrise.',
  },
] as const;
