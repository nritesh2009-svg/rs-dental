import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAppointmentPayload,
  resolveSupabaseConfig,
  saveAppointment,
} from './supabase.ts';

test('resolveSupabaseConfig validates HTTPS URL and rejects secret keys', () => {
  assert.deepEqual(
    resolveSupabaseConfig('https://example.supabase.co/', 'sb_publishable_demo123'),
    {
      url: 'https://example.supabase.co',
      publishableKey: 'sb_publishable_demo123',
    }
  );
  assert.equal(resolveSupabaseConfig('http://example.supabase.co', 'sb_publishable_demo'), null);
  assert.equal(resolveSupabaseConfig('javascript:alert(1)', 'sb_publishable_demo'), null);
  assert.equal(resolveSupabaseConfig('https://example.supabase.co', 'sb_secret_nope'), null);
  assert.equal(resolveSupabaseConfig('', 'sb_publishable_demo'), null);
});

test('buildAppointmentPayload trims, clamps, and normalizes optional note', () => {
  const payload = buildAppointmentPayload({
    name: `  ${'A'.repeat(150)}  `,
    phone: '  9876543210  ',
    service: '  Root Canal Treatment (RCT)  ',
    slot: '  Evening before 7:30 PM  ',
    note: '   ',
  });
  assert.equal(payload.full_name.length, 120);
  assert.equal(payload.phone, '9876543210');
  assert.equal(payload.service, 'Root Canal Treatment (RCT)');
  assert.equal(payload.preferred_slot, 'Evening before 7:30 PM');
  assert.equal(payload.note, null);
  assert.equal(payload.source, 'website');

  const withNote = buildAppointmentPayload({
    name: 'Asha',
    phone: '9876543210',
    service: 'RCT',
    slot: 'Morning',
    note: 'x'.repeat(1200),
  });
  assert.equal(withNote.note?.length, 1000);
});

test('saveAppointment posts insert-only payload with Prefer: return=minimal', async () => {
  let capturedUrl = '';
  let capturedInit: RequestInit | undefined;

  const result = await saveAppointment(
    {
      name: 'Nikhil Singh',
      phone: '9876543210',
      service: 'Root Canal Treatment (RCT)',
      slot: 'Evening before 7:30 PM',
      note: 'Lower molar pain',
    },
    {
      config: {
        url: 'https://demo.supabase.co',
        publishableKey: 'sb_publishable_test',
      },
      fetchFn: async (url, init) => {
        capturedUrl = url;
        capturedInit = init;
        return {
          ok: true,
          status: 201,
          text: async () => '',
        };
      },
    }
  );

  assert.deepEqual(result, {ok: true});
  assert.equal(capturedUrl, 'https://demo.supabase.co/rest/v1/appointments');
  assert.equal(capturedInit?.method, 'POST');
  const headers = capturedInit?.headers as Record<string, string>;
  assert.equal(headers.Prefer, 'return=minimal');
  assert.equal(headers.apikey, 'sb_publishable_test');
  assert.equal(headers.Authorization, undefined);
  assert.deepEqual(JSON.parse(String(capturedInit?.body)), {
    full_name: 'Nikhil Singh',
    phone: '9876543210',
    service: 'Root Canal Treatment (RCT)',
    preferred_slot: 'Evening before 7:30 PM',
    note: 'Lower molar pain',
    source: 'website',
  });
});

test('saveAppointment maps missing table, RLS denial, and network failure safely', async () => {
  const baseInput = {
    name: 'Shveta Gupta',
    phone: '9876543210',
    service: 'Check-up',
    slot: 'Morning',
  };
  const cfg = {url: 'https://demo.supabase.co', publishableKey: 'sb_publishable_test'};

  const missing = await saveAppointment(baseInput, {
    config: cfg,
    fetchFn: async () => ({
      ok: false,
      status: 404,
      text: async () => JSON.stringify({code: 'PGRST205', message: 'not found'}),
    }),
  });
  assert.equal(missing.ok, false);
  assert.equal(missing.code, 'TABLE_MISSING');

  const denied = await saveAppointment(baseInput, {
    config: cfg,
    fetchFn: async () => ({
      ok: false,
      status: 403,
      text: async () => JSON.stringify({code: '42501', message: 'rls'}),
    }),
  });
  assert.equal(denied.ok, false);
  assert.equal(denied.code, 'PERMISSION_DENIED');

  const offline = await saveAppointment(baseInput, {
    config: cfg,
    fetchFn: async () => {
      throw new Error('offline');
    },
  });
  assert.equal(offline.ok, false);
  assert.equal(offline.code, 'NETWORK_ERROR');
});
