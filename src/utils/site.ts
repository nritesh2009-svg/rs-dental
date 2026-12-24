export type RouteId = 'home' | 'about' | 'services' | 'gallery' | 'blog' | 'visit';

export const VALID_ROUTES: readonly RouteId[] = [
  'home',
  'about',
  'services',
  'gallery',
  'blog',
  'visit',
];

/**
 * Single helper for resolving static assets in public/assets/ using Vite BASE_URL.
 * Never produces a leading-slash path so GitHub Pages subpath hosting always resolves.
 */
export function assetUrl(relativePath: string, baseOverride?: string): string {
  const rawBase =
    baseOverride ??
    (typeof import.meta !== 'undefined'
      ? (import.meta as {env?: {BASE_URL?: string}}).env?.BASE_URL
      : undefined) ??
    './';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const cleanPath = relativePath.replace(/^\.?\//, '');
  return `${normalizedBase}${cleanPath}`;
}

export function parseRoute(hash: string): RouteId {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].trim().toLowerCase();
  if ((VALID_ROUTES as readonly string[]).includes(cleaned)) {
    return cleaned as RouteId;
  }
  return 'home';
}

export function buildHash(route: RouteId): string {
  return `#/${route}`;
}

export interface BookingInput {
  name: string;
  phone: string;
  service: string;
  slot: string;
  note?: string;
}

export interface BookingErrors {
  name?: string;
  phone?: string;
  service?: string;
  slot?: string;
}

export function validateBooking(input: BookingInput): BookingErrors {
  const errors: BookingErrors = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }
  if (!input.service.trim()) {
    errors.service = 'Please select a dental concern or treatment.';
  }
  if (!input.slot.trim()) {
    errors.slot = 'Please pick a preferred time window.';
  }
  return errors;
}

export function buildWhatsAppBookingUrl(
  input: BookingInput,
  whatsappNumber: string,
  clinicName: string
): string {
  const lines = [
    `Hello ${clinicName},`,
    '',
    'I would like to request an appointment:',
    `• Name: ${input.name.trim()}`,
    `• Phone: ${input.phone.trim()}`,
    `• Treatment / Concern: ${input.service.trim()}`,
    `• Preferred Time: ${input.slot.trim()}`,
  ];
  if (input.note && input.note.trim()) {
    lines.push(`• Note: ${input.note.trim()}`);
  }
  lines.push('', 'Please confirm availability before the clinic closes at 7:30 PM.');
  const phoneDigits = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function filterByTag<T extends {tags: readonly string[]}>(
  items: readonly T[],
  activeTag: string
): T[] {
  if (!activeTag || activeTag === 'All') {
    return [...items];
  }
  return items.filter((item) => item.tags.includes(activeTag));
}

export function filterByCategory<T extends {category: string}>(
  items: readonly T[],
  activeCategory: string
): T[] {
  if (!activeCategory || activeCategory === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === activeCategory);
}
