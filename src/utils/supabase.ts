import {BookingInput, validateBooking} from './site.ts';

export interface SupabaseConfig {
  url: string;
  publishableKey: string;
}

export interface AppointmentPayload {
  full_name: string;
  phone: string;
  service: string;
  preferred_slot: string;
  note: string | null;
  source: 'website';
}

export interface SaveAppointmentResult {
  ok: boolean;
  code?:
    | 'NOT_CONFIGURED'
    | 'VALIDATION_ERROR'
    | 'TABLE_MISSING'
    | 'PERMISSION_DENIED'
    | 'NETWORK_ERROR'
    | 'SERVER_ERROR';
  error?: string;
}

type FetchLike = (
  input: string,
  init?: RequestInit
) => Promise<{ok: boolean; status: number; text: () => Promise<string>}>;

function readViteEnv(name: 'VITE_SUPABASE_URL' | 'VITE_SUPABASE_PUBLISHABLE_KEY'): string {
  const env = (import.meta as {env?: Record<string, string | undefined>}).env;
  return (env?.[name] ?? '').trim();
}

export function resolveSupabaseConfig(
  urlOverride?: string,
  keyOverride?: string
): SupabaseConfig | null {
  const rawUrl = (urlOverride ?? readViteEnv('VITE_SUPABASE_URL')).trim();
  const rawKey = (keyOverride ?? readViteEnv('VITE_SUPABASE_PUBLISHABLE_KEY')).trim();

  if (!rawUrl || !rawKey) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' || parsed.username || parsed.password) {
    return null;
  }

  // Never permit privileged secret keys in browser configuration.
  if (rawKey.startsWith('sb_secret_')) {
    return null;
  }

  const normalizedUrl = `${parsed.origin}${parsed.pathname.replace(/\/+$/, '')}`;
  return {url: normalizedUrl, publishableKey: rawKey};
}

export function buildAppointmentPayload(input: BookingInput): AppointmentPayload {
  const trimmedNote = (input.note ?? '').trim().slice(0, 1000);
  return {
    full_name: input.name.trim().slice(0, 120),
    phone: input.phone.trim().slice(0, 30),
    service: input.service.trim().slice(0, 160),
    preferred_slot: input.slot.trim().slice(0, 120),
    note: trimmedNote.length > 0 ? trimmedNote : null,
    source: 'website',
  };
}

function parseErrorCode(bodyText: string): string {
  try {
    const parsed = JSON.parse(bodyText) as {code?: unknown};
    return typeof parsed.code === 'string' ? parsed.code : '';
  } catch {
    return '';
  }
}

export async function saveAppointment(
  input: BookingInput,
  options?: {
    config?: SupabaseConfig | null;
    fetchFn?: FetchLike;
    timeoutMs?: number;
  }
): Promise<SaveAppointmentResult> {
  const validationErrors = validateBooking(input);
  if (Object.keys(validationErrors).length > 0) {
    return {
      ok: false,
      code: 'VALIDATION_ERROR',
      error: 'Please complete all required appointment fields before submitting.',
    };
  }

  const config =
    options && 'config' in options ? options.config ?? null : resolveSupabaseConfig();
  if (!config) {
    return {
      ok: false,
      code: 'NOT_CONFIGURED',
      error:
        'Database connection is not configured yet. You can still send your booking via WhatsApp below.',
    };
  }

  const payload = buildAppointmentPayload(input);
  const fetchFn: FetchLike = options?.fetchFn ?? globalThis.fetch.bind(globalThis);
  const timeoutMs = options?.timeoutMs ?? 10_000;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchFn(`${config.url}/rest/v1/appointments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: config.publishableKey,
        // Use minimal return because anonymous visitors are intentionally barred from SELECT.
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (response.ok) {
      return {ok: true};
    }

    const bodyText = await response.text().catch(() => '');
    const code = parseErrorCode(bodyText);

    if (code === 'PGRST205' || code === '42P01' || response.status === 404) {
      return {
        ok: false,
        code: 'TABLE_MISSING',
        error:
          'Online database setup is not finished yet (appointments table missing). Your booking was not saved to the database yet — you can still send it on WhatsApp below.',
      };
    }

    if (code === '42501' || response.status === 401 || response.status === 403) {
      return {
        ok: false,
        code: 'PERMISSION_DENIED',
        error:
          'Could not save your booking due to database access permissions. You can still send it directly on WhatsApp below.',
      };
    }

    return {
      ok: false,
      code: 'SERVER_ERROR',
      error:
        'We could not save your booking right now. Please send it on WhatsApp below or call the clinic directly.',
    };
  } catch {
    return {
      ok: false,
      code: 'NETWORK_ERROR',
      error:
        'Unable to reach the clinic database right now. You can still send your request on WhatsApp below.',
    };
  } finally {
    clearTimeout(timer);
  }
}
