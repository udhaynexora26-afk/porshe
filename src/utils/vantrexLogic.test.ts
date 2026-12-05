import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PAINT_COLORS,
  CAMERA_PRESETS,
  evaluateScrollCamera,
  calculateCorrectionMetrics,
  calculatePackagePrice,
  parseEditablePrice,
  validateBookingForm,
  getPaintById,
  type BookingFormValues,
} from './vantrexLogic';

test('provides all six required customizer paint finishes with valid PBR values', () => {
  const names = PAINT_COLORS.map((p) => p.name);
  assert.deepEqual(names, [
    'Racing Red',
    'Electric Blue',
    'Metallic Silver',
    'Pearl White',
    'Matte Black',
    'Emerald Green',
  ]);

  for (const paint of PAINT_COLORS) {
    assert.ok(paint.hex.startsWith('#') && paint.hex.length === 7);
    assert.ok(paint.metalness >= 0 && paint.metalness <= 1);
    assert.ok(paint.roughness >= 0 && paint.roughness <= 1);
    assert.ok(paint.clearcoat >= 0 && paint.clearcoat <= 1);
  }
  assert.equal(getPaintById('emerald-green').name, 'Emerald Green');
});

test('evaluateScrollCamera clamps progress and smoothly interpolates keyframes', () => {
  const start = evaluateScrollCamera(-0.5);
  const mid = evaluateScrollCamera(0.5);
  const end = evaluateScrollCamera(1.4);

  assert.equal(start.carRotationY, -0.22);
  assert.equal(end.carRotationY, 1.68);
  assert.ok(mid.carRotationY > start.carRotationY && mid.carRotationY < end.carRotationY);
  assert.ok(CAMERA_PRESETS.length >= 6);
});

test('calculateCorrectionMetrics tracks swirls from 3400 down to 0', () => {
  const dirty = calculateCorrectionMetrics(0);
  const half = calculateCorrectionMetrics(50);
  const flawless = calculateCorrectionMetrics(100);

  assert.equal(dirty.swirlCount, 3400);
  assert.equal(dirty.glossClarityPercent, 58);
  assert.equal(half.swirlCount, 1700);
  assert.equal(flawless.swirlCount, 0);
  assert.equal(flawless.glossClarityPercent, 99.8);
  assert.equal(flawless.reflectionScore, 'Concours Mirror');
});

test('pricing calculator scales by vehicle class and pickup option', () => {
  assert.equal(calculatePackagePrice(1000, 'coupe', false), 1000);
  assert.equal(calculatePackagePrice(1000, 'suv', false), 1180);
  assert.equal(calculatePackagePrice(1000, 'track', true), 1425);
  assert.equal(parseEditablePrice('$2,450', 1000), 2450);
  assert.equal(parseEditablePrice('invalid', 1799), 1799);
});

test('validateBookingForm rejects incomplete forms and accepts valid bookings', () => {
  const emptyForm: BookingFormValues = {
    fullName: '',
    email: 'not-an-email',
    phone: '123',
    vehicleMake: '',
    vehicleModel: '',
    vehicleYear: '1800',
    vehicleClass: 'coupe',
    packageId: 'ceramic-flagship',
    preferredDate: '',
    preferredSlot: '',
    pickupDelivery: false,
    notes: '',
  };

  const invalidResult = validateBookingForm(emptyForm);
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.fullName);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.phone);
  assert.ok(invalidResult.errors.vehicleMake);
  assert.ok(invalidResult.errors.vehicleModel);
  assert.ok(invalidResult.errors.vehicleYear);
  assert.ok(invalidResult.errors.preferredDate);

  const validForm: BookingFormValues = {
    fullName: 'Julian Mercer',
    email: 'julian@vantrex-client.com',
    phone: '+1 (305) 555-0194',
    vehicleMake: 'Aston Martin',
    vehicleModel: 'Vantage F1 Edition',
    vehicleYear: '2025',
    vehicleClass: 'track',
    packageId: 'ceramic-flagship',
    preferredDate: '2026-12-18',
    preferredSlot: '10:00 AM',
    pickupDelivery: true,
    notes: 'Enclosed pickup requested.',
  };

  const validResult = validateBookingForm(validForm);
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});
