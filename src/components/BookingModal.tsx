import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  CampCohort,
  RoomTypeId,
  SURF_LEVELS,
  SkillLevelId,
  VILLA_SPACES,
} from '../data/campData';
import {
  ADDON_PRICES,
  BookingFormValues,
  BookingValidationErrors,
  calculateBookingTotal,
  generateBookingReference,
  validateBookingForm,
} from '../utils/booking';
import { CONTACT } from '../data/siteContent';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  cohorts: CampCohort[];
  initialCohortId: string;
  initialRoomTypeId: RoomTypeId;
  initialSkillLevelId: SkillLevelId;
  initialGuests?: number;
  onBookingConfirmed: (payload: {
    cohortId: string;
    guests: number;
    reference: string;
    guestName: string;
    roomTypeId: RoomTypeId;
    total: number;
  }) => void;
}

export function BookingModal({
  isOpen,
  onClose,
  cohorts,
  initialCohortId,
  initialRoomTypeId,
  initialSkillLevelId,
  initialGuests = 1,
  onBookingConfirmed,
}: BookingModalProps) {
  const [form, setForm] = useState<BookingFormValues>({
    cohortId: initialCohortId,
    roomTypeId: initialRoomTypeId,
    skillLevelId: initialSkillLevelId,
    guests: 1,
    fullName: '',
    email: '',
    notes: '',
    includeAirportTransfer: true,
    includePhotoPack: false,
  });
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [confirmation, setConfirmation] = useState<{
    reference: string;
    cohortDates: string;
    roomTitle: string;
    total: number;
    guests: number;
    fullName: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        cohortId: initialCohortId,
        roomTypeId: initialRoomTypeId,
        skillLevelId: initialSkillLevelId,
        guests: initialGuests,
      }));
      setErrors({});
      setConfirmation(null);
    }
  }, [isOpen, initialCohortId, initialRoomTypeId, initialSkillLevelId, initialGuests]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedCohort =
    cohorts.find((c) => c.id === form.cohortId) ?? cohorts[0];
  const bookableRooms = VILLA_SPACES.filter(
    (space): space is typeof space & { roomTypeId: RoomTypeId; pricePerGuest: number } =>
      Boolean(space.roomTypeId && space.pricePerGuest),
  );
  const pricing = calculateBookingTotal(
    form.roomTypeId,
    form.guests,
    form.includeAirportTransfer,
    form.includePhotoPack,
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(form, selectedCohort.spotsLeft);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const reference = generateBookingReference(form.cohortId, form.fullName);
    const selectedRoom = bookableRooms.find((r) => r.roomTypeId === form.roomTypeId);

    onBookingConfirmed({
      cohortId: form.cohortId,
      guests: form.guests,
      reference,
      guestName: form.fullName.trim(),
      roomTypeId: form.roomTypeId,
      total: pricing.total,
    });

    setConfirmation({
      reference,
      cohortDates: selectedCohort.dates,
      roomTitle: selectedRoom?.title ?? 'Twin Room',
      total: pricing.total,
      guests: form.guests,
      fullName: form.fullName.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-[#F5F3EB] rounded-[28px] p-6 sm:p-8 shadow-2xl my-auto max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/10">
          <div>
            <p className="text-xs font-medium text-[#5F6B60]">
              Wavy Ceylon · Sri Lanka, Ahangama
            </p>
            <h2
              id="booking-modal-title"
              className="font-display text-2xl font-medium text-[#172B21] mt-1"
            >
              {confirmation ? 'Application Ready' : 'Apply for Surf Camp'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close application form"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white hover:bg-[#E6DDCE] text-[#172B21] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {confirmation ? (
          <div className="pt-6 space-y-6">
            <div className="bg-white rounded-2xl p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#172B21]">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#D9E5A3]">
                  <Check className="w-4 h-4 text-[#172B21]" aria-hidden="true" />
                </span>
                <span>Application ready for {confirmation.fullName}</span>
              </div>

              <p className="text-sm text-[#556157] leading-relaxed">
                Send your application to the Wavy Ceylon team at{' '}
                <strong className="text-[#172B21]">{CONTACT.email}</strong> to request
                your spot. Your booking is confirmed once the team replies to{' '}
                <strong className="text-[#172B21]">{form.email}</strong>.
              </p>

              <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-black/8 text-sm">
                <div>
                  <dt className="text-xs text-[#6F7A6F]">Booking Reference</dt>
                  <dd className="font-semibold text-[#172B21] tabular-nums mt-0.5">
                    {confirmation.reference}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6F7A6F]">Camp Dates</dt>
                  <dd className="font-semibold text-[#172B21] tabular-nums mt-0.5">
                    {confirmation.cohortDates}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6F7A6F]">Accommodation</dt>
                  <dd className="font-semibold text-[#172B21] mt-0.5">
                    {confirmation.roomTitle} ({confirmation.guests}{' '}
                    {confirmation.guests === 1 ? 'guest' : 'guests'})
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#6F7A6F]">Estimated Total</dt>
                  <dd className="font-semibold text-[#172B21] tabular-nums mt-0.5">
                    ${confirmation.total.toLocaleString()}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-full text-sm font-medium text-[#455247] hover:bg-black/5 transition-colors cursor-pointer"
              >
                Close
              </button>
              <a
                href={buildApplicationMailto(confirmation, form)}
                className="px-6 py-3 rounded-full bg-[#D9E5A3] hover:bg-[#C9D88A] text-[#172B21] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                Email Application
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="pt-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-cohort"
                  className="block text-xs font-medium text-[#455247] mb-1.5"
                >
                  Camp Dates
                </label>
                <select
                  id="booking-cohort"
                  value={form.cohortId}
                  onChange={(event) => {
                    setForm((prev) => ({ ...prev, cohortId: event.target.value }));
                    setErrors((prev) => ({ ...prev, cohortId: undefined, guests: undefined }));
                  }}
                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-black/12 text-sm text-[#172B21]"
                >
                  {cohorts.map((cohort) => (
                    <option key={cohort.id} value={cohort.id}>
                      {cohort.dates} ({cohort.spotsLeft} spots left)
                    </option>
                  ))}
                </select>
                {errors.cohortId && (
                  <p role="alert" className="text-xs text-red-700 mt-1">
                    {errors.cohortId}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-room"
                  className="block text-xs font-medium text-[#455247] mb-1.5"
                >
                  Villa Room
                </label>
                <select
                  id="booking-room"
                  value={form.roomTypeId}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      roomTypeId: event.target.value as RoomTypeId,
                    }))
                  }
                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-black/12 text-sm text-[#172B21]"
                >
                  {bookableRooms.map((room) => (
                    <option key={room.roomTypeId} value={room.roomTypeId}>
                      {room.title} — ${room.pricePerGuest.toLocaleString()}/guest
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-level"
                  className="block text-xs font-medium text-[#455247] mb-1.5"
                >
                  Current Surf Level
                </label>
                <select
                  id="booking-level"
                  value={form.skillLevelId}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      skillLevelId: event.target.value as SkillLevelId,
                    }))
                  }
                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-black/12 text-sm text-[#172B21]"
                >
                  {SURF_LEVELS.map((level) => (
                    <option key={level.id} value={level.id}>
                      {level.title} ({level.tierLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-guests"
                  className="block text-xs font-medium text-[#455247] mb-1.5"
                >
                  Guests (5% off for 2+)
                </label>
                <select
                  id="booking-guests"
                  value={form.guests}
                  onChange={(event) => {
                    setForm((prev) => ({
                      ...prev,
                      guests: Number(event.target.value),
                    }));
                    setErrors((prev) => ({ ...prev, guests: undefined }));
                  }}
                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-black/12 text-sm text-[#172B21] tabular-nums"
                >
                  {[1, 2, 3, 4].map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? 'Surfer' : 'Surfers'}
                    </option>
                  ))}
                </select>
                {errors.guests && (
                  <p role="alert" className="text-xs text-red-700 mt-1">
                    {errors.guests}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-medium text-[#455247] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Maya Lin"
                  value={form.fullName}
                  onChange={(event) => {
                    setForm((prev) => ({ ...prev, fullName: event.target.value }));
                    setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  aria-invalid={Boolean(errors.fullName)}
                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-black/12 text-sm text-[#172B21] placeholder:text-[#9AA597]"
                />
                {errors.fullName && (
                  <p role="alert" className="text-xs text-red-700 mt-1">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-xs font-medium text-[#455247] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="booking-email"
                  type="email"
                  autoComplete="email"
                  placeholder="maya@example.com"
                  value={form.email}
                  onChange={(event) => {
                    setForm((prev) => ({ ...prev, email: event.target.value }));
                    setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  className="w-full h-11 px-3.5 rounded-xl bg-white border border-black/12 text-sm text-[#172B21] placeholder:text-[#9AA597]"
                />
                {errors.email && (
                  <p role="alert" className="text-xs text-red-700 mt-1">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Optional Add-ons */}
            <div className="bg-white rounded-2xl p-4 space-y-3">
              <p className="text-xs font-semibold text-[#172B21]">
                Optional Extras
              </p>
              <label className="flex items-center justify-between gap-3 text-sm text-[#2F3D33] cursor-pointer">
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={form.includeAirportTransfer}
                    onChange={(event) =>
                      setForm((prev) => ({
                        ...prev,
                        includeAirportTransfer: event.target.checked,
                      }))
                    }
                    className="w-4 h-4 accent-[#172B21]"
                  />
                  <span>Colombo (CMB) round-trip private transfer</span>
                </span>
                <span className="text-xs font-medium tabular-nums text-[#5F6B60] whitespace-nowrap">
                  +${ADDON_PRICES.airportTransfer}/guest
                </span>
              </label>

              <label className="flex items-center justify-between gap-3 text-sm text-[#2F3D33] cursor-pointer">
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={form.includePhotoPack}
                    onChange={(event) =>
                      setForm((prev) => ({
                        ...prev,
                        includePhotoPack: event.target.checked,
                      }))
                    }
                    className="w-4 h-4 accent-[#172B21]"
                  />
                  <span>Edited high-res surf &amp; drone highlight reel</span>
                </span>
                <span className="text-xs font-medium tabular-nums text-[#5F6B60] whitespace-nowrap">
                  +${ADDON_PRICES.photoVideoPack}/guest
                </span>
              </label>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs font-medium text-[#455247] mb-1.5"
              >
                Surf Goals or Dietary Notes (Optional)
              </label>
              <textarea
                id="booking-notes"
                rows={2}
                placeholder="Stance preference, board size, or food allergies..."
                value={form.notes}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, notes: event.target.value }))
                }
                className="w-full p-3.5 rounded-xl bg-white border border-black/12 text-sm text-[#172B21] placeholder:text-[#9AA597]"
              />
            </div>

            {/* Live Pricing Summary & Submit */}
            <div className="bg-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <p className="text-xs text-[#5F6B60]">
                  Total for {form.guests} {form.guests === 1 ? 'surfer' : 'surfers'}
                  {pricing.multiGuestDiscount > 0
                    ? ` (includes -$${pricing.multiGuestDiscount} friends discount)`
                    : ''}
                </p>
                <p className="font-display text-2xl font-medium text-[#172B21] tabular-nums">
                  ${pricing.total.toLocaleString()}
                  <span className="text-xs font-normal text-[#6F7A6F] ml-2">
                    (${pricing.perGuest.toLocaleString()} / guest)
                  </span>
                </p>
              </div>

              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-[#D9E5A3] hover:bg-[#C9D88A] text-[#172B21] text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Submit Application
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/** Builds a mailto: link carrying the full application to the camp inbox. */
function buildApplicationMailto(
  confirmation: { reference: string; cohortDates: string; roomTitle: string; total: number; guests: number; fullName: string },
  form: BookingFormValues,
): string {
  const level = SURF_LEVELS.find((l) => l.id === form.skillLevelId);
  const extras = [
    form.includeAirportTransfer ? 'Colombo (CMB) round-trip transfer' : null,
    form.includePhotoPack ? 'Surf & drone highlight reel' : null,
  ].filter(Boolean);
  const body = [
    `Booking reference: ${confirmation.reference}`,
    `Name: ${confirmation.fullName}`,
    `Email: ${form.email.trim()}`,
    `Camp dates: ${confirmation.cohortDates}`,
    `Room: ${confirmation.roomTitle}`,
    `Guests: ${confirmation.guests}`,
    `Surf level: ${level ? `${level.title} (${level.tierLabel})` : form.skillLevelId}`,
    `Extras: ${extras.length ? extras.join(', ') : 'None'}`,
    `Estimated total: $${confirmation.total.toLocaleString()}`,
    '',
    `Notes: ${form.notes.trim() || '-'}`,
  ].join('\n');
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Surf camp application ${confirmation.reference}`,
  )}&body=${encodeURIComponent(body)}`;
}
