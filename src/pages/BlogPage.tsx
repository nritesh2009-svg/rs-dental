import {useEffect, useState} from 'react';
import {ArrowRight, X} from 'lucide-react';
import {BLOG_ARTICLES, BlogArticle} from '../data/clinic';
import {ScrollReveal} from '../components/ScrollReveal';

interface BlogPageProps {
  onOpenBooking: (service?: string) => void;
}

export function BlogPage({onOpenBooking}: BlogPageProps) {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  useEffect(() => {
    if (!selectedArticle) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-crimson)]">
          Patient Reading
        </p>
        <h1 className="font-display mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-6xl">
          Short dental care guides
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          General educational information prepared for review. Every article is marked{' '}
          <strong>Draft - for client approval</strong> and does not substitute for an
          in-person dental examination.
        </p>
      </ScrollReveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {BLOG_ARTICLES.map((article, index) => (
          <ScrollReveal key={article.id} delayMs={index * 70}>
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-white p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]">
              <div>
                <p className="text-xs font-medium text-[var(--accent-crimson)]">
                  {article.status} · {article.readTime}
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold leading-snug tracking-tight text-[var(--ink-primary)]">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[var(--accent-blue)] transition-colors hover:text-[var(--accent-crimson)]"
                >
                  Read article
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-reader-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedArticle(null);
            }
          }}
        >
          <article className="modal-animate relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-6 shadow-2xl sm:p-10">
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-warm)] hover:text-[var(--ink-primary)]"
              aria-label="Close article reader"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-crimson)]">
              {selectedArticle.status} · {selectedArticle.readTime}
            </p>
            <h2
              id="blog-reader-title"
              className="font-display mt-2 pr-8 text-3xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl"
            >
              {selectedArticle.title}
            </h2>
            <p className="mt-2 text-xs text-[var(--ink-muted)]">
              {selectedArticle.subtitle}
            </p>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {selectedArticle.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
              <p className="text-xs text-[var(--ink-muted)]">
                General information only · Pending clinic review before publication.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedArticle(null);
                  onOpenBooking();
                }}
                className="cursor-pointer rounded-full bg-[var(--ink-primary)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-crimson)]"
              >
                Book a check-up
              </button>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
