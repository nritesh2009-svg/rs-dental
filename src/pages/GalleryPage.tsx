import {useEffect, useState} from 'react';
import {X, ZoomIn} from 'lucide-react';
import {GALLERY_CATEGORIES, GALLERY_ITEMS, GalleryItem} from '../data/clinic';
import {filterByCategory} from '../utils/site';
import {ScrollReveal} from '../components/ScrollReveal';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered = filterByCategory(GALLERY_ITEMS, activeCategory);

  useEffect(() => {
    if (!lightboxItem) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <ScrollReveal>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-crimson)]">
          Gallery
        </p>
        <h1 className="font-display mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-6xl">
          Doctor & clinic photos
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          All clinic photos are embedded directly inside this page — tap any photo to zoom
          in for a closer look.
        </p>
      </ScrollReveal>

      <div
        className="mt-10 flex flex-wrap gap-2.5"
        role="group"
        aria-label="Filter gallery by category"
      >
        {GALLERY_CATEGORIES.map((category) => {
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

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <figure
            key={item.id}
            className="group overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-white"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(item)}
              className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[var(--surface-dark)] text-left"
              aria-label={`Zoom image: ${item.title}`}
            >
              <img
                src={item.imageSrc}
                alt={item.title}
                className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                  item.id === 'g4'
                    ? 'object-contain p-4'
                    : item.id === 'g1'
                    ? 'object-contain bg-[var(--surface-dark)]'
                    : 'object-cover'
                }`}
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition-transform duration-200 group-hover:scale-105">
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                Zoom
              </span>
            </button>
            <figcaption className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                {item.category}
              </p>
              <h2 className="font-display mt-1 text-2xl font-semibold text-[var(--ink-primary)]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {item.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setLightboxItem(null);
            }
          }}
        >
          <div className="modal-animate relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[var(--surface-dark)]">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black"
              aria-label="Close image preview"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxItem.imageSrc}
              alt={lightboxItem.title}
              className="max-h-[75vh] w-full object-contain"
            />
            <div className="border-t border-white/10 p-5 text-white">
              <h2 className="font-display text-2xl font-semibold">{lightboxItem.title}</h2>
              <p className="mt-1 text-sm text-white/75">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
