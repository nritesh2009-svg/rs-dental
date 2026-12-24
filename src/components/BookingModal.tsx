import {FormEvent, useEffect, useState} from 'react';
import {CheckCircle2, ExternalLink, MessageCircle, Phone, X} from 'lucide-react';
import {BOOKING_SLOTS, CLINIC, SERVICES} from '../data/clinic';
import {
  BookingErrors,
  buildWhatsAppBookingUrl,
  validateBooking,
} from '../utils/site';

interface BookingModalProps {
  open: boolean;
  defaultService?: string;
  onClose: () => void;
}

export function BookingModal({
  open,
  defaultService = '',
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService || SERVICES[0].title);
  const [slot, setSlot] = useState(BOOKING_SLOTS[0]);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<BookingErrors>({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setService(defaultService || SERVICES[0].title);
      setErrors({});
      setWhatsappUrl(null);
    }
  }, [open, defaultService]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateBooking({name, phone, service, slot, note});
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setWhatsappUrl(null);
      return;
    }
    const url = buildWhatsAppBookingUrl(
      {name, phone, service, slot, note},
      CLINIC.whatsappNumber,
      CLINIC.name
    );
    setWhatsappUrl(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-animate relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-warm)] hover:text-[var(--ink-primary)]"
          aria-label="Close booking form"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-crimson)]">
          Appointment Request
        </p>
        <h2
          id="booking-modal-title"
          className="font-display mt-1 pr-8 text-3xl font-semibold tracking-tight text-[var(--ink-primary)]"
        >
          Prepare your booking on WhatsApp
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {CLINIC.planningNote}. Submitting this form prepares a pre-filled WhatsApp
          message — your request is sent <strong>only after you press Send</strong> inside
          WhatsApp.
        </p>

        {whatsappUrl ? (
          <div className="mt-6 rounded-xl border border-emerald-700/20 bg-emerald-50/70 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <h3 className="font-sans text-base font-semibold text-[var(--ink-primary)]">
                  Your WhatsApp message is ready
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Tap below to open WhatsApp with your details filled in. Nothing has been
                  sent yet — please press <strong>Send</strong> in WhatsApp to confirm
                  your request with {CLINIC.phoneDisplay}.
                </p>
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Open WhatsApp
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setWhatsappUrl(null)}
                    className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-white"
                  >
                    Edit details
                  </button>
                </div>
                <p className="mt-3 text-xs text-[var(--ink-muted)]">
                  Note: WhatsApp is linked to the clinic mobile number (
                  {CLINIC.phoneDisplay}).
                </p>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="booking-name"
                className="block text-sm font-medium text-[var(--ink-primary)]"
              >
                Full name
              </label>
              <input
                id="booking-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink-primary)] outline-none transition-colors focus:border-[var(--accent-blue)]"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-[var(--accent-crimson)]">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="block text-sm font-medium text-[var(--ink-primary)]"
              >
                Mobile number
              </label>
              <input
                id="booking-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 98765 43210"
                className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink-primary)] outline-none transition-colors focus:border-[var(--accent-blue)]"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-[var(--accent-crimson)]">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-service"
                className="block text-sm font-medium text-[var(--ink-primary)]"
              >
                Treatment or concern
              </label>
              <select
                id="booking-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink-primary)] outline-none transition-colors focus:border-[var(--accent-blue)]"
              >
                {SERVICES.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
                <option value="General dental consultation">
                  General dental consultation
                </option>
              </select>
              {errors.service && (
                <p className="mt-1 text-xs text-[var(--accent-crimson)]">
                  {errors.service}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-slot"
                className="block text-sm font-medium text-[var(--ink-primary)]"
              >
                Preferred time window
              </label>
              <select
                id="booking-slot"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink-primary)] outline-none transition-colors focus:border-[var(--accent-blue)]"
              >
                {BOOKING_SLOTS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.slot && (
                <p className="mt-1 text-xs text-[var(--accent-crimson)]">{errors.slot}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-note"
                className="block text-sm font-medium text-[var(--ink-primary)]"
              >
                Short note (optional)
              </label>
              <textarea
                id="booking-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Any tooth pain duration or preference"
                className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-white px-3.5 py-2 text-sm text-[var(--ink-primary)] outline-none transition-colors focus:border-[var(--accent-blue)]"
              />
            </div>

            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#b91c22] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#dc2626]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Prepare WhatsApp Message
              </button>
              <a
                href={`tel:${CLINIC.phoneE164}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-3 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[#3b82f6] hover:bg-[#dbeafe] hover:text-[#0f172a]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call instead
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
