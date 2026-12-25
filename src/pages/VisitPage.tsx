import {ArrowUpRight, Clock, CreditCard, MapPin, Phone} from 'lucide-react';
import {CLINIC} from '../data/clinic';
import {EMBEDDED_ASSETS} from '../data/embeddedAssets';
import {ScrollReveal} from '../components/ScrollReveal';

interface VisitPageProps {
  onOpenBooking: (service?: string) => void;
}

export function VisitPage({onOpenBooking}: VisitPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-crimson)]">
          Visit the Clinic
        </p>
        <h1 className="font-display mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-6xl">
          Find us at D.P. Tower, Daudpur
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          {CLINIC.planningNote}. Call or prepare a WhatsApp message to confirm your visit
          before heading to Gorakhpur’s Daudpur chauraha.
        </p>
      </ScrollReveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <ScrollReveal className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-6 sm:p-7">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-crimson)]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[var(--ink-primary)]">
                    Address
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {CLINIC.address}
                  </p>
                  <p className="mt-1 text-xs text-[var(--ink-muted)]">
                    Plus Code: {CLINIC.plusCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[var(--border-hairline)] pt-5">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-blue)]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[var(--ink-primary)]">
                    Hours
                  </h2>
                  <p className="mt-1 text-sm text-[var(--ink-primary)]">
                    {CLINIC.hoursDisplay}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {CLINIC.hoursNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[var(--border-hairline)] pt-5">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-crimson)]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[var(--ink-primary)]">
                    Phone
                  </h2>
                  <a
                    href={`tel:${CLINIC.phoneE164}`}
                    className="mt-1 inline-block text-base font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-crimson)]"
                  >
                    {CLINIC.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[var(--border-hairline)] pt-5">
                <CreditCard
                  className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-blue)]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[var(--ink-primary)]">
                    Planning & Payments
                  </h2>
                  <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                    {CLINIC.planningNote} · {CLINIC.paymentNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-[var(--border-hairline)] pt-5">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="cursor-pointer rounded-full bg-[var(--accent-crimson)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-crimson-bright)]"
              >
                Book on WhatsApp
              </button>
              <a
                href={CLINIC.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--hover-fill-border)] hover:bg-[var(--hover-fill-bg)] hover:text-[var(--ink-primary)]"
              >
                Directions
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white">
            <img
              src={EMBEDDED_ASSETS.clinicFront}
              alt="R.S. Multispeciality Dental Clinic storefront entrance"
              className="aspect-[16/9] w-full object-cover object-top"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={100} className="lg:col-span-7">
          <div className="flex h-full min-h-[380px] flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-5 py-3.5">
              <p className="text-xs font-medium text-[var(--ink-secondary)]">
                Map pin built from verified coordinates ({CLINIC.coordinates.lat},{' '}
                {CLINIC.coordinates.lng})
              </p>
              <a
                href={CLINIC.mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-blue)] hover:text-[var(--accent-crimson)]"
              >
                Open in Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <iframe
              title="Map showing R.S. Multispeciality Dental Clinic in Daudpur, Gorakhpur"
              src={CLINIC.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-[380px] w-full flex-1 border-0"
              allowFullScreen
            />
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
