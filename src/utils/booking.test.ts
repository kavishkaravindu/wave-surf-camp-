import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBookingTotal,
  validateBookingForm,
  decrementCohortSpots,
  generateBookingReference,
  getNextSlideIndex,
  BookingFormValues,
} from './booking';
import { INITIAL_COHORTS } from '../data/campData';

test('calculateBookingTotal computes solo Twin Room with no add-ons', () => {
  const result = calculateBookingTotal('twin', 1, false, false);
  assert.equal(result.roomSubtotal, 1290);
  assert.equal(result.addonsSubtotal, 0);
  assert.equal(result.multiGuestDiscount, 0);
  assert.equal(result.total, 1290);
  assert.equal(result.perGuest, 1290);
});

test('calculateBookingTotal applies 5% group discount and add-ons for 2 guests in Double Room', () => {
  const result = calculateBookingTotal('double', 2, true, true);
  assert.equal(result.roomSubtotal, 3300);
  assert.equal(result.addonsSubtotal, 260); // (45 + 85) * 2
  assert.equal(result.multiGuestDiscount, 165); // 5% of 3300
  assert.equal(result.total, 3395);
  assert.equal(result.perGuest, 1698);
});

test('validateBookingForm rejects empty name, invalid email, and excess guests', () => {
  const invalidForm: BookingFormValues = {
    cohortId: 'may-2026',
    roomTypeId: 'twin',
    skillLevelId: 'beginner',
    guests: 3,
    fullName: ' ',
    email: 'not-an-email',
    notes: '',
    includeAirportTransfer: false,
    includePhotoPack: false,
  };
  const errors = validateBookingForm(invalidForm, 2);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.guests);
});

test('validateBookingForm accepts valid guest application within available spots', () => {
  const validForm: BookingFormValues = {
    cohortId: 'may-2026',
    roomTypeId: 'double',
    skillLevelId: 'intermediate',
    guests: 2,
    fullName: 'Maya Lin',
    email: 'maya@example.com',
    notes: 'Regular footer, bringing own 6ft board.',
    includeAirportTransfer: true,
    includePhotoPack: false,
  };
  const errors = validateBookingForm(validForm, 5);
  assert.deepEqual(errors, {});
});

test('decrementCohortSpots immutably reduces spotsLeft without going below zero', () => {
  const updated = decrementCohortSpots(INITIAL_COHORTS, 'may-2026', 2);
  assert.equal(updated[0].spotsLeft, 3);
  assert.equal(INITIAL_COHORTS[0].spotsLeft, 5); // original untouched

  const floored = decrementCohortSpots(updated, 'may-2026', 10);
  assert.equal(floored[0].spotsLeft, 0);
});

test('generateBookingReference produces deterministic Wavy Ceylon booking code', () => {
  const code = generateBookingReference('may-2026', 'Maya Lin');
  assert.match(code, /^WVC-MAY-ML\d+$/);
});

test('getNextSlideIndex wraps cleanly in both directions', () => {
  assert.equal(getNextSlideIndex(0, 3, 'next'), 1);
  assert.equal(getNextSlideIndex(2, 3, 'next'), 0);
  assert.equal(getNextSlideIndex(0, 3, 'prev'), 2);
  assert.equal(getNextSlideIndex(1, 3, 'prev'), 0);
});
