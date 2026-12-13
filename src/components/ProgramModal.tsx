import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SURF_LEVELS, SkillLevelId, WEEKLY_PROGRAM } from '../data/campData';

interface ProgramModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLevel: SkillLevelId;
  onApplyClick: (level: SkillLevelId) => void;
}

export function ProgramModal({
  isOpen,
  onClose,
  initialLevel,
  onApplyClick,
}: ProgramModalProps) {
  const [activeLevel, setActiveLevel] = useState<SkillLevelId>(initialLevel);

  useEffect(() => {
    if (isOpen) setActiveLevel(initialLevel);
  }, [isOpen, initialLevel]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl bg-[#F5F3EB] rounded-[28px] p-6 sm:p-8 shadow-2xl my-auto max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/10">
          <div>
            <p className="text-xs font-medium text-[#5F6B60]">
              7-Day Surf &amp; Island Schedule
            </p>
            <h2
              id="program-modal-title"
              className="font-display text-2xl font-medium text-[#172B21] mt-1"
            >
              Full Weekly Program
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close weekly program"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-[#E6DDCE] text-[#172B21] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Filter schedule notes by surf skill level */}
        <div className="pt-5 flex flex-wrap items-center gap-2">
          {SURF_LEVELS.map((level) => (
            <button
              key={level.id}
              type="button"
              onClick={() => setActiveLevel(level.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeLevel === level.id
                  ? 'bg-[#172B21] text-white'
                  : 'bg-white text-[#455247] hover:bg-[#E6DDCE]'
              }`}
            >
              {level.title}
            </button>
          ))}
        </div>

        <ol className="mt-6 space-y-4">
          {WEEKLY_PROGRAM.map((day) => (
            <li key={day.day} className="bg-white rounded-2xl p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-medium text-[#172B21]">
                  {day.day}. {day.title}
                </h3>
              </div>

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#556157] leading-relaxed">
                <div>
                  <span className="block font-semibold text-[#172B21] mb-0.5">
                    Morning
                  </span>
                  {day.morning}
                </div>
                <div>
                  <span className="block font-semibold text-[#172B21] mb-0.5">
                    Afternoon
                  </span>
                  {day.afternoon}
                </div>
                <div>
                  <span className="block font-semibold text-[#172B21] mb-0.5">
                    Evening
                  </span>
                  {day.evening}
                </div>
              </div>

              <p className="mt-3 pt-3 border-t border-black/8 text-xs text-[#24362B]">
                <strong className="font-semibold">Level Focus:</strong>{' '}
                {day.levelNote[activeLevel]}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/10">
          <p className="text-xs text-[#5F6B60]">
            Tide windows shift daily — coaches select the cleanest break each morning.
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onApplyClick(activeLevel);
            }}
            className="px-6 py-3 rounded-full bg-[#D9E5A3] hover:bg-[#C9D88A] text-[#172B21] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            Apply for This Program
          </button>
        </div>
      </div>
    </div>
  );
}
