import { CampCohort, RoomTypeId, SkillLevelId } from '../data/campData';

export const ROOM_BASE_PRICES: Record<RoomTypeId, number> = {
  twin: 1290,
  double: 1650,
  suite: 1420,
};

export const ADDON_PRICES = {
  airportTransfer: 45,
  photoVideoPack: 85,
} as const;

export interface BookingFormValues {
  cohortId: string;
  roomTypeId: RoomTypeId;
  skillLevelId: SkillLevelId;
  guests: number;
  fullName: string;
  email: string;
  notes: string;
  includeAirportTransfer: boolean;
  includePhotoPack: boolean;
}

export interface BookingPriceBreakdown {
  roomSubtotal: number;
  addonsSubtotal: number;
  multiGuestDiscount: number;
  total: number;
  perGuest: number;
}

export interface BookingValidationErrors {
  fullName?: string;
  email?: string;
  guests?: string;
  cohortId?: string;
}

export function calculateBookingTotal(
  roomTypeId: RoomTypeId,
  guests: number,
  includeAirportTransfer: boolean,
  includePhotoPack: boolean,
): BookingPriceBreakdown {
  const safeGuests = Math.max(1, Math.min(4, Math.floor(guests)));
  const unitPrice = ROOM_BASE_PRICES[roomTypeId];
  const roomSubtotal = unitPrice * safeGuests;

  let addonsSubtotal = 0;
  if (includeAirportTransfer) {
    addonsSubtotal += ADDON_PRICES.airportTransfer * safeGuests;
  }
  if (includePhotoPack) {
    addonsSubtotal += ADDON_PRICES.photoVideoPack * safeGuests;
  }

  // Friends discount: 5% off room rate when booking for 2+ guests together
  const multiGuestDiscount = safeGuests >= 2 ? Math.round(roomSubtotal * 0.05) : 0;
  const total = roomSubtotal + addonsSubtotal - multiGuestDiscount;
  const perGuest = Math.round(total / safeGuests);

  return {
    roomSubtotal,
    addonsSubtotal,
    multiGuestDiscount,
    total,
    perGuest,
  };
}

export function validateBookingForm(
  values: BookingFormValues,
  availableSpots: number,
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!values.fullName || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const trimmedEmail = values.email ? values.email.trim() : '';
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!Number.isInteger(values.guests) || values.guests < 1 || values.guests > 4) {
    errors.guests = 'Guest count must be between 1 and 4.';
  } else if (values.guests > availableSpots) {
    errors.guests =
      availableSpots === 0
        ? 'This camp date is currently full. Please select another date.'
        : `Only ${availableSpots} spot${availableSpots === 1 ? '' : 's'} remaining for this date.`;
  }

  if (!values.cohortId) {
    errors.cohortId = 'Please select a camp date.';
  }

  return errors;
}

export function decrementCohortSpots(
  cohorts: CampCohort[],
  cohortId: string,
  guests: number,
): CampCohort[] {
  const safeGuests = Math.max(1, Math.floor(guests));
  return cohorts.map((cohort) => {
    if (cohort.id !== cohortId) return cohort;
    return {
      ...cohort,
      spotsLeft: Math.max(0, cohort.spotsLeft - safeGuests),
    };
  });
}

export function generateBookingReference(cohortId: string, fullName: string): string {
  const prefix = cohortId.slice(0, 3).toUpperCase();
  const initials = fullName
    .trim()
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase() ?? 'W')
    .join('')
    .slice(0, 2)
    .padEnd(2, 'W');
  const hash = Array.from(fullName.trim()).reduce((acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 9000, 1000);
  return `WVC-${prefix}-${initials}${hash}`;
}

export function getNextSlideIndex(
  currentIndex: number,
  totalSlides: number,
  direction: 'prev' | 'next',
): number {
  if (totalSlides <= 0) return 0;
  if (direction === 'next') {
    return (currentIndex + 1) % totalSlides;
  }
  return (currentIndex - 1 + totalSlides) % totalSlides;
}
