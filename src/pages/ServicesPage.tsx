import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {SERVICE_CATEGORIES, SERVICES} from '../data/clinic';
import {filterByCategory} from '../utils/site';
import {FaqGrid} from '../components/FaqGrid';
import {ScrollReveal} from '../components/ScrollReveal';

interface ServicesPageProps {
  onOpenBooking: (service?: string) => void;
}

export function ServicesPage({onOpenBooking}: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const filtered = filterByCategory(SERVICES, activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-crimson)]">
          Services & FAQ
        </p>
        <h1 className="font-display mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-6xl">
          Dental treatments mentioned by our patients
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          Only treatments verified from the clinic signboard and Google reviews are listed
          here. Fees and additional multispeciality procedures are not published online —
          please call to ask about your specific concern.
        </p>
      </ScrollReveal>

      {/* Filter tabs with uniform light-blue bottom-fill hover & active state */}
      <div
        className="mt-10 flex flex-wrap gap-2.5"
        role="group"
        aria-label="Filter services by category"
      >
        {SERVICE_CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={active}
              className="blue-fill-tab cursor-pointer rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] sm:text-sm"
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Service cards with uniform light-blue bottom-fill hover and crisp black text */}
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => (
          <article
            key={service.id}
            className="blue-fill-card flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] p-6 text-[var(--ink-primary)]"
          >
            <div>
              <p className="blue-card-muted tabular-nums text-xs font-semibold tracking-[0.14em] text-[var(--ink-muted)] transition-colors duration-300">
                {service.number} · {service.category}
              </p>
              <h2 className="blue-card-text font-display mt-3 text-3xl font-semibold tracking-tight text-[var(--ink-primary)] transition-colors duration-300">
                {service.title}
              </h2>
              <p className="blue-card-muted mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] transition-colors duration-300">
                {service.summary}
              </p>
            </div>

            <div className="blue-card-divider mt-6 border-t border-[var(--border-hairline)] pt-4 transition-colors duration-300">
              <p className="blue-card-muted text-xs text-[var(--ink-muted)] transition-colors duration-300">
                {service.patientNote}
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking(service.title)}
                className="blue-card-text mt-4 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[var(--accent-crimson)] transition-colors duration-200 hover:text-[var(--accent-blue)]"
              >
                Book this consultation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* 4x2 Expandable FAQ Grid with bottom-fill gradient hover/tap */}
      <section className="mt-24" aria-labelledby="faq-heading">
        <ScrollReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-blue)]">
            Common Questions
          </p>
          <h2
            id="faq-heading"
            className="font-display mt-2 text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl"
          >
            Frequently asked questions
          </h2>
          <p className="mt-3 max-w-xl text-sm text-[var(--ink-secondary)]">
            Hover or tap any card to expand the answer with a smooth colour fill.
          </p>
        </ScrollReveal>

        <div className="mt-10">
          <FaqGrid />
        </div>
      </section>
    </div>
  );
}
