import { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SURF_LEVELS, SkillLevelId } from '../data/campData';
import { SafeImage } from './SafeImage';

interface LevelsSectionProps {
  selectedLevel: SkillLevelId;
  onSelectLevel: (level: SkillLevelId) => void;
  onSeeProgramClick: () => void;
  onApplyWithLevel: (level: SkillLevelId) => void;
  /** Optional link row shown under the section (used on the homepage). */
  footer?: ReactNode;
}

export function LevelsSection({
  selectedLevel,
  onSelectLevel,
  onSeeProgramClick,
  onApplyWithLevel,
  footer,
}: LevelsSectionProps) {
  const activeLevelObj =
    SURF_LEVELS.find((lvl) => lvl.id === selectedLevel) ?? SURF_LEVELS[0];

  return (
    <section id="levels" className="scroll-mt-20 py-16 md:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <p className="text-xs font-medium tracking-wider text-[#5F6B60] mb-5">
          Levels
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <h2 className="font-display text-[clamp(2rem,3.2vw,2.85rem)] font-medium tracking-[-0.025em] leading-[1.12] text-[#172B21] max-w-xl headline-balance">
            Catch the wave regardless of your{' '}
            <span className="text-[#8A9A86] italic">surfing skills</span>
          </h2>

          <button
            type="button"
            onClick={onSeeProgramClick}
            className="group self-start md:self-auto inline-flex items-center gap-3 text-sm font-semibold text-[#172B21] hover:opacity-80 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>See Full Program</span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#E6DDCE] group-hover:bg-[#D9E5A3] transition-colors duration-150">
              <ArrowUpRight className="w-4 h-4 text-[#172B21]" aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* 4 tall reference-inspired level cards */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          role="tablist"
          aria-label="Surfing skill levels"
        >
          {SURF_LEVELS.map((level) => {
            const isSelected = level.id === selectedLevel;
            return (
              <button
                key={level.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectLevel(level.id)}
                className={`group text-left rounded-[28px] p-6 min-h-[270px] lg:min-h-[300px] flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#172B21] text-white shadow-[0_12px_30px_rgba(22,26,20,0.12)]'
                    : 'bg-white text-[#172B21] hover:bg-white/90 hover:-translate-y-0.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
                }`}
              >
                <div className="flex items-start justify-between gap-4 w-full">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 bg-[#E6DDCE]">
                    <SafeImage
                      src={level.thumbImage}
                      alt={level.thumbAlt}
                      className={`w-full h-full object-cover ${level.thumbPosition}`}
                    />
                  </div>
                  <span
                    className={`text-xs font-medium tracking-wide whitespace-nowrap ${
                      isSelected ? 'text-[#D9E5A3]' : 'text-[#6F7A6F]'
                    }`}
                  >
                    {level.tierLabel}
                  </span>
                </div>

                <div className="pt-10">
                  <p
                    className={`text-sm leading-relaxed mb-5 ${
                      isSelected ? 'text-white/80' : 'text-[#5F6B60]'
                    }`}
                  >
                    {level.shortFocus}
                  </p>
                  <div className="flex items-end justify-between gap-3">
                    <span className="font-display text-xl font-medium tracking-tight">
                      {level.title}
                    </span>
                    <span
                      className={`text-xs tabular-nums whitespace-nowrap ${
                        isSelected ? 'text-white/65' : 'text-[#8A9A86]'
                      }`}
                    >
                      {level.coachRatio}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected level detailed coaching breakdown */}
        <div
          role="tabpanel"
          aria-label={`${activeLevelObj.title} coaching details`}
          className="mt-6 bg-white rounded-[28px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 flex-1">
            <div>
              <p className="text-xs font-medium text-[#6F7A6F] mb-1.5">
                Primary South Coast Spots
              </p>
              <p className="text-sm font-medium text-[#172B21] leading-relaxed">
                {activeLevelObj.spots}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#6F7A6F] mb-1.5">
                Included Quiver
              </p>
              <p className="text-sm font-medium text-[#172B21] leading-relaxed">
                {activeLevelObj.quiver}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#6F7A6F] mb-1.5">
                Weekly Progression Focus
              </p>
              <p className="text-sm font-medium text-[#172B21] leading-relaxed">
                {activeLevelObj.dailyGoal}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onApplyWithLevel(activeLevelObj.id)}
              className="px-6 py-3 rounded-full bg-[#D9E5A3] hover:bg-[#C9D88A] text-[#172B21] text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              Apply as {activeLevelObj.title}
            </button>
          </div>
        </div>
        {footer && <div className="mt-10 flex justify-end">{footer}</div>}
      </div>
    </section>
  );
}
