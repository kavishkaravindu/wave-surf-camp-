import { ReactNode } from 'react';
import { ArrowUpRight, Check, Users } from 'lucide-react';
import { SafeImage } from './SafeImage';
import {
  CampCohort,
  INCLUDED_PERKS,
  RoomTypeId,
  VILLA_SPACES,
} from '../data/campData';

interface PricingSectionProps {
  cohorts: CampCohort[];
  selectedCohortId: string;
  onSelectCohort: (cohortId: string) => void;
  onSelectPackage: (cohortId: string, roomTypeId: RoomTypeId) => void;
  /** Optional link row shown under the section (used on the homepage). */
  footer?: ReactNode;
}

export function PricingSection({
  cohorts,
  selectedCohortId,
  onSelectCohort,
  onSelectPackage,
  footer,
}: PricingSectionProps) {
  const bookableRooms = VILLA_SPACES.filter(
    (space): space is typeof space & { roomTypeId: RoomTypeId; pricePerGuest: number } =>
      Boolean(space.roomTypeId && space.pricePerGuest),
  );

  const selectedCohort =
    cohorts.find((c) => c.id === selectedCohortId) ?? cohorts[0];

  return (
    <section id="pricing" className="scroll-mt-20 py-16 md:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <p className="text-xs font-medium tracking-wider text-[#5F6B60] mb-5">
          Dates &amp; Pricing
        </p>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <h2 className="font-display text-[clamp(2rem,3.2vw,2.85rem)] font-medium tracking-[-0.025em] leading-[1.12] text-[#172B21] max-w-xl headline-balance">
            One all-inclusive week in{' '}
            <span className="text-[#8A9A86] italic">Ahangama, Sri Lanka</span>
          </h2>

          {/* Interactive Cohort Date Selector */}
          <div
            role="radiogroup"
            aria-label="Select upcoming camp dates"
            className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          >
            {cohorts.map((cohort) => {
              const isSelected = cohort.id === selectedCohort.id;
              return (
                <button
                  key={cohort.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectCohort(cohort.id)}
                  className={`px-4 py-2.5 rounded-xl text-left transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#172B21] text-white'
                      : 'text-[#2F3D33] hover:bg-[#F5F3EB]'
                  }`}
                >
                  <span className="block text-xs font-semibold tabular-nums whitespace-nowrap">
                    {cohort.dates}
                  </span>
                  <span
                    className={`block text-[11px] mt-0.5 tabular-nums whitespace-nowrap ${
                      isSelected ? 'text-[#D9E5A3]' : 'text-[#6F7A6F]'
                    }`}
                  >
                    {cohort.spotsLeft === 0
                      ? 'Sold out'
                      : `${cohort.spotsLeft} spots left`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Room Tier Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {bookableRooms.map((room) => {
              const isPopular = room.roomTypeId === 'double';
              const isFull = selectedCohort.spotsLeft === 0;
              return (
                <article
                  key={room.id}
                  className={`group relative rounded-[28px] overflow-hidden flex flex-col transition-all duration-300 ${
                    isFull ? '' : 'hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(22,26,20,0.14)]'
                  } ${
                    isPopular
                      ? 'bg-[#172B21] text-white ring-1 ring-[#D9E5A3]/40'
                      : 'bg-white text-[#172B21] shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
                  }`}
                >
                  {/* Room photo */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#172B21]">
                    <SafeImage
                      src={room.previewImage}
                      alt={room.previewAlt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-black/15"
                    />
                    {isPopular && (
                      <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-[#D9E5A3] text-[11px] font-semibold text-[#172B21] shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
                        Most Chosen
                      </span>
                    )}
                    <span className="absolute bottom-4 left-4 right-4 inline-flex items-center gap-1.5 text-xs font-medium text-white/95">
                      <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {room.capacity}
                    </span>
                  </div>

                  <div className="flex flex-col flex-1 p-6">
                    <h3 className="font-display text-lg font-medium tracking-tight">
                      {room.title}
                    </h3>

                    <p className="mt-3 flex items-baseline gap-1.5 flex-wrap">
                      <span className="font-display text-3xl font-medium tracking-tight tabular-nums">
                        ${room.pricePerGuest.toLocaleString()}
                      </span>
                      <span
                        className={`text-xs whitespace-nowrap ${
                          isPopular ? 'text-white/65' : 'text-[#6F7A6F]'
                        }`}
                      >
                        / guest · 8 days
                      </span>
                    </p>

                    <ul
                      className={`mt-5 pt-5 border-t space-y-2 text-sm ${
                        isPopular ? 'border-white/12' : 'border-black/8'
                      }`}
                    >
                      {room.highlights.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              isPopular ? 'text-[#D9E5A3]' : 'text-[#172B21]'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={
                              isPopular ? 'text-white/90' : 'text-[#455247]'
                            }
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-7">
                      {/* The button's ::after covers the card, so the whole card is clickable */}
                      <button
                        type="button"
                        disabled={isFull}
                        onClick={() =>
                          onSelectPackage(selectedCohort.id, room.roomTypeId)
                        }
                        className={`w-full py-3 px-4 rounded-full text-sm font-semibold transition-colors duration-150 whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed after:absolute after:inset-0 after:rounded-[28px] after:content-[''] ${
                          isPopular
                            ? 'bg-[#D9E5A3] group-hover:bg-[#C9D88A] text-[#172B21]'
                            : 'bg-[#F5F3EB] group-hover:bg-[#D9E5A3] text-[#172B21]'
                        }`}
                      >
                        <span>{isFull ? 'Cohort Full' : `Reserve ${room.title}`}</span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* What's Included Summary Column */}
          <div className="lg:col-span-4 bg-white rounded-[28px] p-7 flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div>
              <p className="text-xs font-medium text-[#6F7A6F]">
                {selectedCohort.label} · {selectedCohort.dates}
              </p>
              <h3 className="font-display text-xl font-medium text-[#172B21] mt-2">
                Included in every stay
              </h3>
              <p className="text-xs text-[#5F6B60] mt-1.5">
                {selectedCohort.seasonNote}
              </p>

              <ul className="mt-6 space-y-3.5 text-sm text-[#2F3D33]">
                {INCLUDED_PERKS.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 mt-0.5 text-[#172B21] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-black/8 flex items-baseline justify-between text-xs text-[#5F6B60]">
              <span>Booking with a friend?</span>
              <span className="font-semibold text-[#172B21]">
                5% off for 2+ guests
              </span>
            </div>
          </div>
        </div>
        {footer && <div className="mt-10 flex justify-end">{footer}</div>}
      </div>
    </section>
  );
}
