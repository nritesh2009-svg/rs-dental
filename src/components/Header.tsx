import {useEffect, useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {CLINIC, NAV_ITEMS} from '../data/clinic';
import {buildHash, RouteId} from '../utils/site';
import {BrandLogo} from './BrandLogo';

interface HeaderProps {
  currentRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  onOpenBooking: () => void;
}

export function Header({currentRoute, onNavigate, onOpenBooking}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [currentRoute]);

  const handleLinkClick = (route: RouteId) => {
    onNavigate(route);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/12 bg-[#070f11]/96 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href={buildHash('home')}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group flex shrink-0 items-center gap-2 whitespace-nowrap text-white transition-transform duration-300 hover:scale-[1.03]"
          aria-label="R.S. Multispeciality Dental Clinic Home"
        >
          <BrandLogo className="h-8 w-7 transition-transform duration-300 group-hover:scale-110" />
          <span className="font-display text-xl font-semibold tracking-tight whitespace-nowrap sm:text-2xl">
            R.S. Dental
          </span>
        </a>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.id;
            return (
              <a
                key={item.id}
                href={buildHash(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors duration-200 ${
                  active ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--accent-nav-active)] transition-transform duration-300 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`tel:${CLINIC.phoneE164}`}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/30 bg-white/5 px-3 text-xs font-medium text-white transition-all duration-200 hover:border-[#38bdf8] hover:bg-[var(--accent-blue-mid)] hover:text-white sm:px-3.5 sm:text-sm"
            aria-label={`Call ${CLINIC.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{CLINIC.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </a>
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex h-9 cursor-pointer items-center whitespace-nowrap rounded-full bg-[var(--accent-crimson)] px-3.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[var(--accent-crimson-bright)] hover:shadow-md hover:shadow-[#0d9488]/30 sm:px-4 sm:text-sm"
          >
            Book
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15 lg:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-white/12 bg-[#0b1518] px-4 py-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={buildHash(item.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-white/12 text-[#5eead4]'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="text-xs text-white/60">Current</span>}
                </a>
              );
            })}
            <a
              href={`tel:${CLINIC.phoneE164}`}
              className="mt-2 flex items-center gap-2 rounded-lg border-t border-white/12 px-3 pt-3 pb-2 text-sm font-medium text-white transition-colors hover:bg-[#0284c7]/30"
            >
              <Phone className="h-4 w-4 text-[var(--accent-nav-active)]" />
              <span>Call {CLINIC.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
