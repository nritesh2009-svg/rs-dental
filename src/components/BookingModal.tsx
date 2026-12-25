import {FormEvent, useEffect, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {BOOKING_SLOTS, CLINIC, SERVICES} from '../data/clinic';
import {
  BookingErrors,
  buildWhatsAppBookingUrl,
  validateBooking,
} from '../utils/site';
import {saveAppointment} from '../utils/supabase';

interface BookingModalProps {
  open: boolean;
  defaultService?: string;
  onClose: () => void;
}

type SaveState = 'idle' | 'saved' | 'failed';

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setService(defaultService || SERVICES[0].title);
      setErrors({});
      setIsSubmitting(false);
      setSaveState('idle');
      setSaveMessage(null);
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) {
      return;
    }

    const input = {name, phone, service, slot, note};
    const validation = validateBooking(input);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setWhatsappUrl(null);
      setSaveState('idle');
      setSaveMessage(null);
      return;
    }

    setIsSubmitting(true);
    setSaveState('idle');
    setSaveMessage(null);

    const result = await saveAppointment(input);
    const url = buildWhatsAppBookingUrl(input, CLINIC.whatsappNumber, CLINIC.name);

    setIsSubmitting(false);
    setWhatsappUrl(url);
    if (result.ok) {
      setSaveState('saved');
      setSaveMessage(
        'Your appointment request has been saved securely to our clinic database.'
      );
    } else {
      setSaveState('failed');
      setSaveMessage(
        result.error ??
          'We could not save your request to the database right now. You can still send it via WhatsApp below.'
      );
    }
  };

  const handleEditDetails = () => {
    setWhatsappUrl(null);
    setSaveState('idle');
    setSaveMessage(null);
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
          Book your dental appointment
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {CLINIC.planningNote}. Submitting saves your appointment request to our clinic
          records and prepares a pre-filled WhatsApp message (sent only if you press{' '}
          <strong>Send</strong>).
        </p>

        {whatsappUrl ? (
          <div
            className={`mt-6 rounded-xl border p-5 ${
              saveState === 'saved'
                ? 'border-emerald-700/20 bg-emerald-50/70'
                : 'border-amber-700/25 bg-amber-50/80'
            }`}
          >
            <div className="flex items-start gap-3">
              {saveState === 'saved' ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              )}
              <div>
                <h3 className="font-sans text-base font-semibold text-[var(--ink-primary)]">
                  {saveState === 'saved'
                    ? 'Appointment request saved'
                    : 'WhatsApp message ready'}
                </h3>
                {saveMessage && (
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {saveMessage}
                  </p>
                )}
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  Tap below to open WhatsApp with your details filled in. Your WhatsApp
                  message is sent <strong>only after you press Send</strong> inside
                  WhatsApp ({CLINIC.phoneDisplay}).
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
                    onClick={handleEditDetails}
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
                maxLength={120}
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
                maxLength={30}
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
                maxLength={1000}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Any tooth pain duration or preference"
                className="mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-white px-3.5 py-2 text-sm text-[var(--ink-primary)] outline-none transition-colors focus:border-[var(--accent-blue)]"
              />
            </div>

            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--accent-crimson)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-crimson-bright)] disabled:cursor-not-allowed disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Saving appointment...
                  </>
                ) : (
                  <>
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Save &amp; Continue to WhatsApp
                  </>
                )}
              </button>
              <a
                href={`tel:${CLINIC.phoneE164}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-3 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--hover-fill-border)] hover:bg-[var(--hover-fill-bg)] hover:text-[var(--ink-primary)]"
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
