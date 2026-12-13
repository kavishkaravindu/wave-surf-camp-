import { useEffect } from 'react';
import { X } from 'lucide-react';
import { CAMP_IMAGES, COACH_TEAM } from '../data/campData';
import { CAMP_STORY } from '../data/siteContent';
import { SafeImage } from './SafeImage';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJoinClick: () => void;
}

export function StoryModal({ isOpen, onClose, onJoinClick }: StoryModalProps) {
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
      aria-labelledby="story-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-[#F5F3EB] rounded-[28px] p-6 sm:p-8 shadow-2xl my-auto max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/10">
          <div>
            <p className="text-xs font-medium text-[#5F6B60]">
              Our Story · Est. 2019 in Ahangama
            </p>
            <h2
              id="story-modal-title"
              className="font-display text-2xl font-medium text-[#172B21] mt-1"
            >
              Built by surfers, for curious travelers
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close our story"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-[#E6DDCE] text-[#172B21] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="pt-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-start gap-5 bg-white rounded-2xl p-5">
            <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-[#E6DDCE]">
              <SafeImage
                src={CAMP_IMAGES.founderPortrait}
                alt="Kavindu Perera, Founder of Wavy Ceylon Surf Camp"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2.5 text-sm leading-relaxed text-[#455247]">
              {CAMP_STORY.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-medium text-[#172B21] mb-3">
              Meet the Coaching Crew
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {COACH_TEAM.map((member) => (
                <div key={member.name} className="bg-white rounded-2xl p-4">
                  <p className="font-display text-sm font-medium text-[#172B21]">
                    {member.name}
                  </p>
                  <p className="text-xs text-[#6F7A6F] mt-0.5">{member.role}</p>
                  <p className="text-xs text-[#556157] leading-relaxed mt-2.5">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-sm font-medium text-[#455247] hover:bg-black/5 transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onJoinClick();
              }}
              className="px-6 py-2.5 rounded-full bg-[#D9E5A3] hover:bg-[#C9D88A] text-[#172B21] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              Join The Next Camp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
