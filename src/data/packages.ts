/**
 * Surf packages: one per surf level.
 *
 * The business sells one product, the 8-day surf camp, coached in four
 * level groups. Each "package" below is that camp seen through one level,
 * built entirely from existing data: SURF_LEVELS (coaching, boards, spots),
 * WEEKLY_PROGRAM (per-level itinerary notes), INCLUDED_PERKS and room
 * prices. No prices, inclusions or activities are added here, so editing
 * campData.ts updates every package card and detail page.
 *
 * The only fields defined here are presentation: URL slug, image keys and a
 * one-line card summary.
 */
import { ROUTES } from '../router';
import {
  INCLUDED_PERKS,
  SURF_LEVELS,
  SkillLevelId,
  SurfLevel,
  WEEKLY_PROGRAM,
} from './campData';
import { ImageKey } from './images';
import { BOOKABLE_ROOMS, LOWEST_PRICE, SURF_SPOTS } from './siteContent';

interface PackagePresentation {
  slug: string;
  name: string;
  summary: string;
  suitableFor: string;
  cover: ImageKey;
  gallery: ImageKey[];
}

const PRESENTATION: Record<SkillLevelId, PackagePresentation> = {
  'first-time': {
    slug: 'first-timer-surf-package',
    name: 'First-Timer Surf Package',
    summary: 'Never surfed before? Start safely on Weligama’s gentle sandbar with a coach for every two surfers.',
    suitableFor: 'Complete beginners who have never stood up on a surfboard.',
    cover: 'beginnerLesson',
    gallery: ['beginnerLesson', 'weligamaBay', 'boardsOnBeach', 'villaPool', 'waterfall'],
  },
  beginner: {
    slug: 'beginner-surf-package',
    name: 'Beginner Surf Package',
    summary: 'Move from whitewater to unbroken green waves with daily video coaching.',
    suitableFor: 'Surfers who can stand up in whitewater and want to start catching green waves.',
    cover: 'greenWave',
    gallery: ['greenWave', 'boardsOnBeach', 'dawnLineup', 'villaRoom', 'sunsetSession'],
  },
  intermediate: {
    slug: 'intermediate-surf-package',
    name: 'Intermediate Surf Package',
    summary: 'Sharpen bottom turns, speed and cutbacks on South Coast reef breaks.',
    suitableFor: 'Confident surfers riding green waves who want to turn, generate speed and surf reefs.',
    cover: 'reefTurn',
    gallery: ['reefTurn', 'dawnLineup', 'sunsetSession', 'villaPool', 'waterfall'],
  },
  advanced: {
    slug: 'advanced-surf-package',
    name: 'Advanced Surf Package',
    summary: 'Guided dawn missions to uncrowded South Coast reefs, with frame-by-frame video analysis.',
    suitableFor: 'Experienced surfers comfortable on reef breaks and shortboards.',
    cover: 'advancedBarrel',
    gallery: ['advancedBarrel', 'dawnLineup', 'reefTurn', 'villaRoom', 'heroSurf'],
  },
};

export interface ItineraryDay {
  day: string;
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
  levelFocus: string;
}

export interface SurfPackage extends PackagePresentation {
  levelId: SkillLevelId;
  level: SurfLevel;
  path: string;
  durationLabel: string;
  fromPrice: number;
  highlights: string[];
  included: readonly string[];
  itinerary: ItineraryDay[];
  spots: typeof SURF_SPOTS;
}

export const PACKAGES_BASE_PATH = '/surf-packages';

export const SURF_PACKAGES: SurfPackage[] = SURF_LEVELS.map((level) => {
  const p = PRESENTATION[level.id];
  return {
    ...p,
    levelId: level.id,
    level,
    path: `${PACKAGES_BASE_PATH}/${p.slug}`,
    durationLabel: '8 days · 7 nights',
    fromPrice: LOWEST_PRICE,
    highlights: [level.coachRatio, '10 coached sessions', level.quiver.split(' ')[0] + ' boards included'],
    included: INCLUDED_PERKS,
    itinerary: WEEKLY_PROGRAM.map((day) => ({
      day: day.day,
      title: day.title,
      morning: day.morning,
      afternoon: day.afternoon,
      evening: day.evening,
      levelFocus: day.levelNote[level.id],
    })),
    spots: SURF_SPOTS.filter((spot) => spot.levels.includes(level.id)),
  };
});

export const findPackage = (slug: string) => SURF_PACKAGES.find((pkg) => pkg.slug === slug);

export const ROOM_OPTIONS = BOOKABLE_ROOMS;

/** Card helpers */
export const packageLink = (pkg: SurfPackage) => pkg.path;
export const ALL_PACKAGES_LINK = ROUTES.packages;
