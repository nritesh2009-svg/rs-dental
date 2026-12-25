import {useEffect, useRef} from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  MapPin,
  Phone,
  ShieldCheck,
  SmartphoneNfc,
  Sparkles,
  Star,
} from 'lucide-react';
import {CLINIC, SERVICES} from '../data/clinic';
import {EMBEDDED_ASSETS} from '../data/embeddedAssets';
import {buildHash, RouteId} from '../utils/site';
import {ReviewMarquee} from '../components/ReviewMarquee';
import {ScrollReveal} from '../components/ScrollReveal';

interface HomePageProps {
  onNavigate: (route: RouteId) => void;
  onOpenBooking: (service?: string) => void;
}

export function HomePage({onNavigate, onOpenBooking}: HomePageProps) {
  const layerBackRef = useRef<HTMLDivElement>(null);
  const layerCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 520);
        if (layerBackRef.current) {
          layerBackRef.current.style.transform = `translate3d(0, ${y * 0.14}px, 0)`;
        }
        if (layerCardRef.current) {
          layerCardRef.current.style.transform = `translate3d(0, ${y * -0.06}px, 0)`;
        }
      });
    };

    window.addEventListener('scroll', onScroll, {passive: true});
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div>
      {/* Split Hero with deep charcoal-crimson-navy gradient and 2-layer parallax */}
      <section className="hero-surface relative overflow-x-clip text-white">
        <div
          ref={layerBackRef}
          aria-hidden="true"
          className="hero-grain pointer-events-none absolute inset-0 opacity-75 will-change-transform"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <p className="reveal-headline font-devanagari text-sm tracking-wide text-white/75">
              {CLINIC.hindiName}
            </p>
            <h1 className="reveal-headline-delay-1 font-display mt-3 text-[clamp(2.5rem,5.2vw,4.4rem)] font-semibold leading-[1.06] tracking-tight text-white">
              Happy smile for a joyful life
            </h1>
            <p className="reveal-headline-delay-2 mt-5 max-w-xl text-base leading-relaxed text-white/82 sm:text-lg">
              Calm, clearly explained dental care in Daudpur, Gorakhpur with{' '}
              <strong className="font-semibold text-white">{CLINIC.doctorName}</strong> (
              {CLINIC.doctorCredentials}) — {CLINIC.doctorSpecialization}.
            </p>

            <div className="reveal-headline-delay-2 mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent-crimson)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0f766e]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-crimson-bright)]"
              >
                Book Appointment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={`tel:${CLINIC.phoneE164}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/8 px-5 py-3 text-sm font-medium text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38bdf8] hover:bg-[var(--accent-blue-mid)] hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {CLINIC.phoneDisplay}
              </a>
            </div>

            <div className="mt-8 border-t border-white/15 pt-5 text-sm text-white/82">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="inline-flex items-center gap-1.5 font-medium text-white whitespace-nowrap">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  <span className="tabular-nums">{CLINIC.rating}</span> on Google ({CLINIC.reviewCount}{' '}
                  reviews)
                </span>
                <span className="whitespace-nowrap">{CLINIC.hoursDisplay}</span>
              </div>
              <p className="mt-1.5 text-xs text-white/70 sm:text-sm">
                {CLINIC.addressShort}
              </p>
            </div>
          </div>

          {/* Embedded Base64 Doctor Portrait in Hero Card */}
          <div ref={layerCardRef} className="will-change-transform lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/18 bg-black/35 shadow-2xl backdrop-blur-xs">
              <div className="group relative aspect-[3/2] w-full overflow-hidden">
                <img
                  src={EMBEDDED_ASSETS.doctorPortrait}
                  alt="Dr. Priyanka Jaiswal seated at her consultation desk inside R.S. Multispeciality Dental Clinic"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <p className="absolute bottom-3 left-4 right-4 text-xs font-medium tracking-wide text-white/95">
                  D.P. Tower, Daudpur · Lower ground floor, shop no. 9
                </p>
              </div>

              <div className="flex flex-col justify-between gap-3 border-t border-white/12 bg-white/[0.06] p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-2xl font-semibold text-white">
                    {CLINIC.doctorName}
                  </p>
                  <p className="text-xs text-white/78">
                    {CLINIC.doctorCredentials} · Endodontics
                  </p>
                </div>
                <a
                  href={buildHash('about')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-white/30 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#38bdf8] hover:bg-[var(--accent-blue-mid)]"
                >
                  Doctor Profile
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights strip with subtle stroke-draw line icons */}
      <section className="border-b border-[var(--border-hairline)] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <ScrollReveal delayMs={0}>
              <div className="flex items-start gap-3.5">
                <ShieldCheck
                  className="trust-icon mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-crimson)]"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[var(--ink-primary)]">
                    Sterilized & clean clinic
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Hygiene and clean clinic standards praised across 4 Google reviews.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={80}>
              <div className="flex items-start gap-3.5">
                <Sparkles
                  className="trust-icon mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-blue)]"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[var(--ink-primary)]">
                    Microscopic Endodontics
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Dr. Priyanka holds certification in Endodontics & Microscopic Endodontics.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={160}>
              <div className="flex items-start gap-3.5">
                <CalendarCheck
                  className="trust-icon mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-crimson)]"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[var(--ink-primary)]">
                    {CLINIC.planningNote}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Open · Closes 7:30 PM. Call ahead to confirm exact arrival timing.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={240}>
              <div className="flex items-start gap-3.5">
                <SmartphoneNfc
                  className="trust-icon mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-blue)]"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[var(--ink-primary)]">
                    NFC mobile payments
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Listed on Google Business as accepting contactless mobile payments.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Uniform Service Cards with Light-Blue Bottom-Fill Hover (Black text pops cleanly) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-crimson)]">
                Care Highlighted by Patients
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
                Treatments backed by verified feedback
              </h2>
            </div>
            <a
              href={buildHash('services')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-[var(--accent-blue)] transition-colors hover:text-[var(--accent-crimson)]"
            >
              View all services & FAQs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={service.id} delayMs={index * 60}>
              <article className="blue-fill-card group flex h-full flex-col justify-between rounded-2xl border border-[var(--border-hairline)] p-6 text-[var(--ink-primary)] sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="blue-card-muted tabular-nums text-xs font-semibold tracking-[0.14em] text-[var(--ink-muted)] transition-colors duration-300">
                      {service.number} · {service.category}
                    </span>
                  </div>
                  <h3 className="blue-card-text font-display mt-4 text-3xl font-semibold tracking-tight text-[var(--ink-primary)] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="blue-card-muted mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] transition-colors duration-300">
                    {service.summary}
                  </p>
                </div>

                <div className="blue-card-divider mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4 transition-colors duration-300">
                  <p className="blue-card-muted text-xs text-[var(--ink-muted)] transition-colors duration-300">
                    {service.patientNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(service.title)}
                    className="blue-card-text cursor-pointer text-xs font-semibold whitespace-nowrap text-[var(--accent-crimson)] transition-colors duration-200 hover:text-[var(--accent-blue)]"
                  >
                    Request visit →
                  </button>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Signboard & Doctor Showcase */}
      <section className="border-y border-[var(--border-hairline)] bg-[var(--surface-warm)]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          <ScrollReveal className="lg:col-span-6">
            <div className="group overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-dark)] shadow-md">
              <img
                src={EMBEDDED_ASSETS.clinicSignboard}
                alt="Signboard reading R.S. Multi Speciality Dental Clinic, Happy Smile for a Joyful Life, Dr. Priyanka Jaiswal B.D.S. (KDCRC), MIDA, Certified in Endodontics & Microscopic Endodontics"
                className="w-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="space-y-6 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-blue)]">
                Meet the Dentist
              </p>
              <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
                {CLINIC.doctorName}
              </h2>
              <p className="mt-2 text-sm font-medium text-[var(--ink-secondary)]">
                {CLINIC.doctorCredentials} · {CLINIC.doctorSpecialization}
              </p>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                Patients consistently highlight Dr. Priyanka’s calm manner, patience with
                anxious visitors, and habit of explaining each step before beginning
                treatment.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={buildHash('about')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-crimson)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-crimson-bright)]"
              >
                About Dr. Priyanka
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildHash('gallery')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('gallery');
                }}
                className="inline-flex items-center rounded-full border border-[var(--border-strong)] bg-white px-5 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--hover-fill-border)] hover:bg-[var(--hover-fill-bg)] hover:text-[var(--ink-primary)]"
              >
                Open Full Gallery
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Continuous Left-to-Right Review Marquee + Topic Filters */}
      <ReviewMarquee />

      {/* Visit Callout */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <ScrollReveal>
          <div className="hero-surface flex flex-col justify-between gap-8 rounded-3xl p-8 text-white sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                Visit Daudpur, Gorakhpur
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
                Ready to schedule a check-up or talk about tooth pain?
              </h2>
              <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-white/82">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/70" aria-hidden="true" />
                <span>{CLINIC.address}</span>
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[var(--accent-crimson)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0f766e]/30 transition-colors hover:bg-[var(--accent-crimson-bright)]"
              >
                Book on WhatsApp
              </button>
              <a
                href={buildHash('visit')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('visit');
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/40 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#38bdf8] hover:bg-[var(--accent-blue-mid)]"
              >
                Directions & Map
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
