import { ReactNode, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { RoomTypeId, VILLA_SPACES, VillaSpaceId } from '../data/campData';
import { SafeImage } from './SafeImage';

interface StaySectionProps {
  onReserveRoom: (roomTypeId: RoomTypeId) => void;
  /** Optional link row shown under the section (used on the homepage). */
  footer?: ReactNode;
}

export function StaySection({ onReserveRoom, footer }: StaySectionProps) {
  const [openSpaceId, setOpenSpaceId] = useState<VillaSpaceId>('common');
  const activeSpace =
    VILLA_SPACES.find((space) => space.id === openSpaceId) ?? VILLA_SPACES[3];

  const handleToggle = (spaceId: VillaSpaceId) => {
    setOpenSpaceId(spaceId);
  };

  return (
    <section id="stay" className="scroll-mt-20 py-16 md:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <p className="text-xs font-medium tracking-wider text-[#5F6B60] mb-5">
          Stay
        </p>

        {/* Split heading & intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2rem,3.2vw,2.85rem)] font-medium tracking-[-0.025em] leading-[1.12] text-[#172B21] max-w-lg headline-balance">
              Live in a <span className="text-[#8A9A86] italic">tropical villa</span> with
              friends or on your own
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm sm:text-[15px] leading-[1.68] text-[#556157] max-w-[52ch]">
              Our villa in Ahangama has 8 bedrooms sleeping 20–24 people maximum.
              Choose from shared twin rooms, private double rooms for couples, or
              group suites for friends traveling together.
            </p>
          </div>
        </div>

        {/* Stretched 2-column architectural photo + room accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Large tropical villa photograph */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[380px] lg:min-h-[540px] rounded-[28px] overflow-hidden bg-[#172B21]">
              <SafeImage
                src={activeSpace.heroImage}
                alt={activeSpace.previewAlt}
                className="w-full h-full object-cover object-center transition-opacity duration-300"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/45"
              />

              <div className="absolute top-6 left-6 text-xs font-medium tracking-wide text-white drop-shadow-sm">
                Our Villa · Ahangama
              </div>

              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="font-display text-lg font-medium">
                    {activeSpace.title}
                  </p>
                  <p className="text-xs text-white/85 mt-0.5">
                    {activeSpace.capacity}
                  </p>
                </div>
                {activeSpace.pricePerGuest && (
                  <p className="text-sm font-semibold tabular-nums text-[#D9E5A3] whitespace-nowrap">
                    ${activeSpace.pricePerGuest.toLocaleString()} / week
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right: Hairline-divided interactive room accordion */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="divide-y divide-black/10 border-t border-b border-black/10">
              {VILLA_SPACES.map((space) => {
                const isOpen = space.id === openSpaceId;
                return (
                  <div key={space.id} className="py-5 sm:py-6">
                    <button
                      type="button"
                      onClick={() => handleToggle(space.id)}
                      aria-expanded={isOpen}
                      aria-label={`Toggle ${space.title}`}
                      className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                    >
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-medium text-[#172B21] group-hover:opacity-75 transition-opacity">
                          {space.title}
                        </h3>
                        {!isOpen && (
                          <p className="text-xs text-[#6F7A6F] mt-1">
                            {space.capacity}
                            {space.pricePerGuest
                              ? ` · $${space.pricePerGuest.toLocaleString()} / guest`
                              : ''}
                          </p>
                        )}
                      </div>

                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 transition-colors duration-150 ${
                          isOpen
                            ? 'bg-[#172B21] text-white'
                            : 'bg-[#E6DDCE] text-[#172B21] group-hover:bg-[#DCD1BC]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-5 flex flex-col sm:flex-row items-start justify-between gap-6">
                        <div className="flex-1">
                          <p className="text-sm leading-[1.68] text-[#556157]">
                            {space.summary}
                          </p>

                          <p className="mt-4 text-xs font-medium text-[#2F3D33]">
                            {space.highlights.join(' · ')}
                          </p>

                          <div className="mt-5 flex flex-wrap items-center gap-4">
                            {space.roomTypeId ? (
                              <button
                                type="button"
                                onClick={() => onReserveRoom(space.roomTypeId!)}
                                className="px-5 py-2.5 rounded-full bg-[#172B21] hover:bg-[#22392C] text-white text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer"
                              >
                                Reserve {space.title} · $
                                {space.pricePerGuest?.toLocaleString()}
                              </button>
                            ) : (
                              <span className="text-xs text-[#6F7A6F]">
                                Included for every camp guest throughout the 8-day stay.
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="w-full sm:w-36 h-28 rounded-2xl overflow-hidden shrink-0 bg-[#E6DDCE]">
                          <SafeImage
                            src={space.previewImage}
                            alt={space.previewAlt}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        {footer && <div className="mt-10 flex justify-end">{footer}</div>}
      </div>
    </section>
  );
}
