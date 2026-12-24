import {useState} from 'react';
import {LayoutGrid, Play, Star} from 'lucide-react';
import {CLINIC, REVIEW_TAGS, ReviewItem, REVIEWS} from '../data/clinic';
import {filterByTag} from '../utils/site';

interface ReviewCardProps {
  review: ReviewItem;
  marquee?: boolean;
}

function ReviewCard({review, marquee = false}: ReviewCardProps) {
  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-white p-6 ${
        marquee
          ? 'review-marquee-card w-[300px] shrink-0 sm:w-[360px]'
          : 'transition-transform duration-300 hover:-translate-y-1'
      }`}
    >
      <div>
        <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 stars">
          {Array.from({length: 5}).map((_, index) => (
            <Star
              key={index}
              className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
              aria-hidden="true"
            />
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[var(--ink-primary)]">
          “{review.quote}”
        </p>
      </div>

      <footer className="mt-5 border-t border-[var(--border-hairline)] pt-4">
        <p className="text-sm font-semibold text-[var(--ink-primary)]">{review.author}</p>
        <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
          {review.meta} · {review.dateLabel}
        </p>
      </footer>
    </article>
  );
}

export function ReviewMarquee() {
  const [activeTag, setActiveTag] = useState<string>('All');
  const [staticGrid, setStaticGrid] = useState<boolean>(false);

  const filtered = filterByTag(REVIEWS, activeTag);
  const useMarquee = !staticGrid && activeTag === 'All' && filtered.length >= 4;

  return (
    <section className="py-20 sm:py-24" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-crimson)]">
              Verified Google Reviews
            </p>
            <h2
              id="reviews-heading"
              className="font-display mt-2 text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl"
            >
              In our patients’ own words
            </h2>
            <p className="mt-3 text-sm text-[var(--ink-secondary)]">
              <span className="tabular-nums font-semibold text-[var(--ink-primary)]">
                {CLINIC.rating}★
              </span>{' '}
              across{' '}
              <span className="tabular-nums font-semibold text-[var(--ink-primary)]">
                {CLINIC.reviewCount}
              </span>{' '}
              Google reviews · Showing 15 verbatim excerpts from the listing.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setStaticGrid((prev) => !prev)}
            className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-4 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--surface-warm)] sm:text-sm"
            aria-pressed={staticGrid}
          >
            {staticGrid ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Resume scrolling marquee
              </>
            ) : (
              <>
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                Show static grid
              </>
            )}
          </button>
        </div>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter reviews by topic"
        >
          {REVIEW_TAGS.map((tag) => {
            const active = activeTag === tag.label;
            return (
              <button
                key={tag.label}
                type="button"
                onClick={() => setActiveTag(tag.label)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-white'
                    : 'border-[var(--border-hairline)] bg-white text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {tag.label}
                {typeof tag.count === 'number' && (
                  <span
                    className={`tabular-nums ml-1.5 ${
                      active ? 'text-white/75' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {tag.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {useMarquee ? (
        <div
          className="review-marquee-viewport relative mt-10 w-full overflow-x-clip py-4"
          aria-label="Scrolling patient reviews. Hover to pause and enlarge a review."
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[var(--surface-canvas)] to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[var(--surface-canvas)] to-transparent sm:w-20"
          />
          <div className="review-marquee-track gap-5 px-2">
            {[...filtered, ...filtered].map((review, index) => (
              <ReviewCard
                key={`${review.id}-${index}`}
                review={review}
                marquee
              />
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-[var(--ink-muted)]">
            Hover over any review card to pause and zoom · Or select a topic above to filter
          </p>
        </div>
      ) : (
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          {activeTag !== 'All' && (
            <p className="mt-5 text-xs text-[var(--ink-muted)]">
              Showing {filtered.length} verbatim excerpt
              {filtered.length === 1 ? '' : 's'} tagged “{activeTag}”.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
