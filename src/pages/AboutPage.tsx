import {Phone} from 'lucide-react';
import {CARE_STEPS, CLINIC} from '../data/clinic';
import {EMBEDDED_ASSETS} from '../data/embeddedAssets';
import {ScrollReveal} from '../components/ScrollReveal';

interface AboutPageProps {
  onOpenBooking: (service?: string) => void;
}

export function AboutPage({onOpenBooking}: AboutPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-crimson)]">
          About the Clinic
        </p>
        <h1 className="font-display mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-6xl">
          Patient-first dental care led by {CLINIC.doctorName}
        </h1>
        <p className="font-devanagari mt-3 text-base text-[var(--ink-secondary)]">
          {CLINIC.hindiName}
        </p>
      </ScrollReveal>

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
        <ScrollReveal className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white">
            <div className="group aspect-[3/2] w-full overflow-hidden">
              <img
                src={EMBEDDED_ASSETS.doctorPortrait}
                alt="Dr. Priyanka Jaiswal seated at her consultation desk at R.S. Multispeciality Dental Clinic"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h2 className="font-display text-3xl font-semibold text-[var(--ink-primary)]">
                {CLINIC.doctorName}
              </h2>
              <p className="mt-1 text-sm font-medium text-[var(--accent-blue)]">
                {CLINIC.doctorCredentials}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                {CLINIC.doctorSpecialization}
              </p>

              <p className="mt-4 text-xs leading-relaxed text-[var(--ink-muted)]">
                Details such as years in practice and clinic founding year will be added
                once confirmed by the clinic.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex cursor-pointer items-center rounded-full bg-[var(--accent-crimson)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-crimson-bright)]"
                >
                  Book Appointment
                </button>
                <a
                  href={`tel:${CLINIC.phoneE164}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--hover-fill-border)] hover:bg-[var(--hover-fill-bg)] hover:text-[var(--ink-primary)]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {CLINIC.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={90} className="lg:col-span-7">
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-white p-7 sm:p-9">
            <h2 className="font-display text-3xl font-semibold text-[var(--ink-primary)] sm:text-4xl">
              Step-by-step care approach
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              Based solely on the clinic’s signboard credentials and what patients repeat
              most often across 60 Google reviews (4.9★ overall).
            </p>

            <div className="mt-8 divide-y divide-[var(--border-hairline)]">
              {CARE_STEPS.map((step) => (
                <div key={step.number} className="flex gap-5 py-6 first:pt-0 last:pb-0">
                  <span className="tabular-nums font-display text-3xl font-semibold text-[var(--accent-crimson)]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-[var(--ink-primary)]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="cursor-pointer rounded-full bg-[var(--accent-crimson)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-crimson-bright)]"
              >
                Request an Appointment
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
