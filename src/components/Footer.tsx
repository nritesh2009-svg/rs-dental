import {ArrowUpRight, MapPin, Phone} from 'lucide-react';
import {CLINIC, NAV_ITEMS} from '../data/clinic';
import {buildHash, RouteId} from '../utils/site';
import {BrandLogo} from './BrandLogo';

interface FooterProps {
  onNavigate: (route: RouteId) => void;
  onOpenBooking: () => void;
}

export function Footer({onNavigate, onOpenBooking}: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#071519] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href={buildHash('home')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2.5 text-white transition-transform duration-300 hover:scale-[1.02]"
            >
              <BrandLogo className="h-9 w-8" />
              <span className="font-display text-2xl font-semibold tracking-tight">
                {CLINIC.name}
              </span>
            </a>
            <p className="font-devanagari mt-2 text-sm text-white/75">
              {CLINIC.hindiName}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/78">
              {CLINIC.tagline}. Led by {CLINIC.doctorName}, {CLINIC.doctorCredentials} —{' '}
              {CLINIC.doctorSpecialization}.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex cursor-pointer items-center rounded-full bg-[var(--accent-crimson)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-crimson-bright)]"
              >
                Book Appointment
              </button>
              <a
                href={`tel:${CLINIC.phoneE164}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/8 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#38bdf8] hover:bg-[var(--accent-blue-mid)] hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {CLINIC.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#5eead4]">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={buildHash(item.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-white/80 transition-colors hover:text-[#5eead4]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#5eead4]">
              Visit & Hours
            </h3>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-white/80">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#2dd4bf]"
                aria-hidden="true"
              />
              <span>{CLINIC.address}</span>
            </p>
            <p className="mt-3 text-sm font-medium text-white">
              {CLINIC.hoursDisplay}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-white/65">
              {CLINIC.planningNote} · {CLINIC.paymentNote}
            </p>
            <a
              href={CLINIC.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#5eead4] transition-colors hover:text-[#7dd3fc]"
            >
              Get Google Maps directions
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/12 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>{CLINIC.name} · Daudpur, Gorakhpur</p>
          <p>
            Plus Code {CLINIC.plusCode} · {CLINIC.rating}★ Google rating ({CLINIC.reviewCount}{' '}
            reviews)
          </p>
        </div>
      </div>
    </footer>
  );
}
