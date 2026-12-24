/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {buildHash, parseRoute, RouteId} from './utils/site';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {BookingModal} from './components/BookingModal';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {ServicesPage} from './pages/ServicesPage';
import {GalleryPage} from './pages/GalleryPage';
import {BlogPage} from './pages/BlogPage';
import {VisitPage} from './pages/VisitPage';

export default function App() {
  const [route, setRoute] = useState<RouteId>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.hash) : 'home'
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState<string>('');

  useEffect(() => {
    const syncRoute = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const navigate = (nextRoute: RouteId) => {
    const targetHash = buildHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const openBooking = (service?: string) => {
    setBookingService(service ?? '');
    setBookingOpen(true);
  };

  const renderPage = () => {
    switch (route) {
      case 'about':
        return <AboutPage onOpenBooking={openBooking} />;
      case 'services':
        return <ServicesPage onOpenBooking={openBooking} />;
      case 'gallery':
        return <GalleryPage />;
      case 'blog':
        return <BlogPage onOpenBooking={openBooking} />;
      case 'visit':
        return <VisitPage onOpenBooking={openBooking} />;
      case 'home':
      default:
        return <HomePage onNavigate={navigate} onOpenBooking={openBooking} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        onOpenBooking={() => openBooking()}
      />

      <main className="flex-1">
        <div key={route} className="page-transition">
          {renderPage()}
        </div>
      </main>

      <Footer onNavigate={navigate} onOpenBooking={() => openBooking()} />

      <BookingModal
        open={bookingOpen}
        defaultService={bookingService}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
