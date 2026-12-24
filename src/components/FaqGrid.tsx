import {useState} from 'react';
import {Minus, Plus} from 'lucide-react';
import {FAQS} from '../data/clinic';

export function FaqGrid() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {FAQS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => toggle(item.id)}
            aria-expanded={isOpen}
            data-active={isOpen ? 'true' : 'false'}
            className="faq-fill-card group flex min-h-[210px] w-full cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border-hairline)] p-5 text-left"
          >
            <div className="flex w-full items-start justify-between gap-3">
              <span className="faq-number tabular-nums text-xs font-semibold tracking-[0.14em] text-[var(--ink-muted)] transition-colors duration-300">
                {item.number}
              </span>
              <span className="faq-icon-wrap inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-primary)] transition-colors duration-300">
                {isOpen ? (
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </span>
            </div>

            <div className="mt-5">
              <h3 className="font-display text-2xl font-semibold leading-snug tracking-tight">
                {item.question}
              </h3>
              <p
                className={`faq-muted mt-3 text-xs leading-relaxed text-[var(--ink-secondary)] transition-all duration-300 sm:text-sm ${
                  isOpen ? 'block' : 'hidden group-hover:block group-focus-visible:block'
                }`}
              >
                {item.answer}
              </p>
              {!isOpen && (
                <p className="faq-muted mt-3 text-xs text-[var(--ink-muted)] group-hover:hidden group-focus-visible:hidden">
                  Tap or hover to read answer
                </p>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
