import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assetUrl,
  parseRoute,
  buildHash,
  validateBooking,
  buildWhatsAppBookingUrl,
  filterByTag,
  filterByCategory,
} from './site.ts';
import {REVIEWS, SERVICES} from '../data/clinic.ts';

test('assetUrl resolves relative paths with BASE_URL and no leading slash', () => {
  assert.equal(assetUrl('assets/clinic-front.png', './'), './assets/clinic-front.png');
  assert.equal(assetUrl('/assets/clinic-front.png', './'), './assets/clinic-front.png');
  assert.equal(
    assetUrl('assets/clinic-signboard.png', '/rs-dental/'),
    '/rs-dental/assets/clinic-signboard.png'
  );
  assert.equal(assetUrl('assets/clinic-signboard.png', './'), './assets/clinic-signboard.png');
});

test('parseRoute and buildHash handle valid and unknown hash values', () => {
  assert.equal(parseRoute('#/about'), 'about');
  assert.equal(parseRoute('#/services?tab=rct'), 'services');
  assert.equal(parseRoute('#gallery'), 'gallery');
  assert.equal(parseRoute('#/unknown'), 'home');
  assert.equal(parseRoute(''), 'home');
  assert.equal(buildHash('visit'), '#/visit');
});

test('validateBooking catches empty/invalid fields and accepts valid input', () => {
  const emptyErrors = validateBooking({name: '', phone: '123', service: '', slot: ''});
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.slot);

  const validErrors = validateBooking({
    name: 'Asha Verma',
    phone: '87261 39550',
    service: 'Root Canal Treatment (RCT)',
    slot: 'Evening before 7:30 PM',
  });
  assert.deepEqual(validErrors, {});
});

test('buildWhatsAppBookingUrl creates properly encoded wa.me link', () => {
  const url = buildWhatsAppBookingUrl(
    {
      name: 'Rohan',
      phone: '9876543210',
      service: 'Scaling (Teeth Cleaning)',
      slot: 'Evening before 7:30 PM',
      note: 'Mild sensitivity',
    },
    '918726139550',
    'R.S. Multispeciality Dental Clinic'
  );
  assert.ok(url.startsWith('https://wa.me/918726139550?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /R\.S\. Multispeciality Dental Clinic/);
  assert.match(decoded, /Rohan/);
  assert.match(decoded, /9876543210/);
  assert.match(decoded, /Scaling \(Teeth Cleaning\)/);
  assert.match(decoded, /Mild sensitivity/);
});

test('filterByTag and filterByCategory filter verified data accurately', () => {
  assert.equal(filterByTag(REVIEWS, 'All').length, REVIEWS.length);
  const rctReviews = filterByTag(REVIEWS, 'RCT');
  assert.ok(rctReviews.length >= 4);
  assert.ok(rctReviews.every((r) => r.tags.includes('RCT')));

  assert.equal(filterByCategory(SERVICES, 'All').length, SERVICES.length);
  const endoServices = filterByCategory(SERVICES, 'Endodontics');
  assert.equal(endoServices.length, 2);
});
