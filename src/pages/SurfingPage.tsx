import { Check } from 'lucide-react';
import { useCamp } from '../campContext';
import { CAMP_IMAGES, INCLUDED_PERKS, SURF_LEVELS, WEEKLY_PROGRAM } from '../data/campData';
import { ROUTES } from '../router';
import { usePageMeta } from '../seo';
import { LevelsSection } from '../components/LevelsSection';
import {
  ArrowButton,
  ArrowLink,
  CARD,
  CtaBand,
  HOME_CRUMB,
  PageHero,
  Section,
} from '../components/ui';

const CRUMBS = [HOME_CRUMB, { name: 'Surfing', path: ROUTES.surfing }];

const METHOD = [
  {
    title: 'Grouped by level',
    text: 'You surf with people at your level, at a coach ratio that fits: from 1:2 for first-timers to a 1:4 surf guide for advanced surfers.',
  },
  {
    title: 'Video baseline & daily review',
    text: 'Day 2 sets your video baseline. From there, sunset playback sessions and a frame-by-frame breakdown with your lead coach shape each day’s goals.',
  },
  {
    title: 'Professional water photography',
    text: 'A water photographer shoots your sessions, with full photo and drone coverage on the final progression morning.',
  },
  {
    title: 'The right break every morning',
    text: 'Tide windows shift daily, so coaches choose the cleanest break for each level every morning.',
  },
];

const SAFETY = [
  'First-timers begin with ocean safety, dry-land pop-up practice by the pool and whitewater in waist-deep water.',
  'Reef breaks are reserved for intermediate and advanced groups; beginners stay on sandbars and mellow beach breaks.',
  'Advanced reef sessions are led by a local surf guide who reads the tides.',
  'Coaches are ISA-certified and stay in the lineup with you.',
];

export function SurfingPage() {
  const camp = useCamp();
  const surfPerks = INCLUDED_PERKS.filter((perk) => /surf|video|quiver/i.test(perk));

  usePageMeta({
    title: 'Surf Lessons & Coaching in Sri Lanka for All Levels | Wavy Ceylon',
    description:
      'Coached surf lessons in Ahangama, Sri Lanka for first-timers to advanced surfers. 10 coached sessions with ISA-certified coaches, daily video analysis and boards included.',
    path: ROUTES.surfing,
    breadcrumbs: CRUMBS,
  });

  return (
    <>
      <PageHero
        eyebrow="Coached Surf Sessions · All Levels"
        title="Surfing at Wavy Ceylon"
        intro="Ten coached sessions across the week with ISA-certified Sri Lankan coaches, daily video analysis and a board quiver matched to your level."
        image={CAMP_IMAGES.dawnSurf}
        imageAlt="Two surfers paddling out across glassy golden dawn waves in Ahangama"
        crumbs={CRUMBS}
      />

      <LevelsSection
        selectedLevel={camp.selectedLevel}
        onSelectLevel={camp.setSelectedLevel}
        onSeeProgramClick={camp.openProgram}
        onApplyWithLevel={(level) => camp.openBooking({ skillLevelId: level })}
      />

      <Section
        id="method"
        eyebrow="Coaching Method"
        title={
          <>
            How you progress <span className="text-[#8A9A86] italic">in one week</span>
          </>
        }
      >
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {METHOD.map((item, index) => (
            <li key={item.title} className={`${CARD} p-6`}>
              <span className="text-xs font-medium text-[#6F7A6F] tabular-nums">0{index + 1}</span>
              <h3 className="mt-3 font-display text-lg font-medium text-[#172B21]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#5F6B60] leading-relaxed">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="equipment"
        eyebrow="Boards & Equipment"
        title={
          <>
            A quiver <span className="text-[#8A9A86] italic">for every level</span>
          </>
        }
        intro="Full surfboard quiver access is included all week. Boards are matched to your level, height and stance during quiver fitting on arrival day."
      >
        <div className={`${CARD} p-2 sm:p-4 overflow-x-auto`}>
          <table className="w-full min-w-[640px] text-sm text-left">
            <caption className="sr-only">Boards, spots and coach ratio by surf level</caption>
            <thead>
              <tr className="text-xs text-[#6F7A6F]">
                <th scope="col" className="font-medium p-4">Level</th>
                <th scope="col" className="font-medium p-4">Boards</th>
                <th scope="col" className="font-medium p-4">Where you surf</th>
                <th scope="col" className="font-medium p-4">Ratio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {SURF_LEVELS.map((level) => (
                <tr key={level.id}>
                  <th scope="row" className="p-4 font-display font-medium text-[#172B21] whitespace-nowrap">
                    {level.title}
                    <span className="block text-xs font-sans font-medium text-[#6F7A6F]">{level.tierLabel}</span>
                  </th>
                  <td className="p-4 text-[#2F3D33]">{level.quiver}</td>
                  <td className="p-4 text-[#2F3D33]">{level.spots}</td>
                  <td className="p-4 text-[#2F3D33] whitespace-nowrap">{level.coachRatio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6">
          <ArrowLink to={ROUTES.surfSpots}>Explore the surf spots</ArrowLink>
        </div>
      </Section>

      <Section
        id="schedule"
        eyebrow="Typical Week"
        title={
          <>
            Your week, <span className="text-[#8A9A86] italic">day by day</span>
          </>
        }
        action={<ArrowButton onClick={camp.openProgram}>Full program by level</ArrowButton>}
      >
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WEEKLY_PROGRAM.map((day) => (
            <li key={day.day} className={`${CARD} p-6`}>
              <p className="text-xs font-medium text-[#6F7A6F]">{day.day}</p>
              <h3 className="mt-2 font-display text-base font-medium text-[#172B21] leading-snug">{day.title}</h3>
              <p className="mt-2 text-sm text-[#5F6B60] leading-relaxed">{day.morning}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="safety"
        eyebrow="Safety & Inclusions"
        title={
          <>
            Confidence <span className="text-[#8A9A86] italic">in the water</span>
          </>
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className={`${CARD} p-7`}>
            <h3 className="font-display text-lg font-medium text-[#172B21]">Ocean safety</h3>
            <ul className="mt-5 space-y-3 text-sm text-[#2F3D33]">
              {SAFETY.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 text-[#172B21] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[28px] bg-[#172B21] text-white p-7">
            <h3 className="font-display text-lg font-medium">Surfing included in every package</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/85">
              {surfPerks.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 text-[#D9E5A3] shrink-0" aria-hidden="true" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-white/15">
              <button
                type="button"
                onClick={camp.openStory}
                className="text-xs font-semibold text-white hover:text-[#D9E5A3] transition-colors cursor-pointer"
              >
                Meet the coaching crew →
              </button>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Start at your level"
        text="Tell us your surf level when you book and we will match your group, boards and spots."
        buttonLabel="Book Surf Camp"
        onClick={() => camp.openBooking({ skillLevelId: camp.selectedLevel })}
        secondary={{ to: ROUTES.packages, label: 'See packages' }}
      />
    </>
  );
}
