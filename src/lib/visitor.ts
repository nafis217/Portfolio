/** Visitor notice + welcome state, and the calls to the /api Pages Functions. */

const NOTICE_KEY = 'portfolio-notice-seen';
const WELCOME_KEY = 'portfolio-welcome-seen';
const OPEN_SETTINGS_EVENT = 'portfolio:open-privacy';

function read(storage: Storage | undefined, key: string): string | null {
  try {
    return storage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function write(storage: Storage | undefined, key: string, value: string): void {
  try {
    storage?.setItem(key, value);
  } catch {
    /* storage unavailable: the prompt simply shows again next visit */
  }
}

const local = typeof window === 'undefined' ? undefined : window.localStorage;

export function hasSeenNotice(): boolean {
  return read(local, NOTICE_KEY) === '1';
}

export function markNoticeSeen(): void {
  write(local, NOTICE_KEY, '1');
}

export function hasSeenWelcome(): boolean {
  return read(local, WELCOME_KEY) === '1';
}

export function markWelcomeSeen(): void {
  write(local, WELCOME_KEY, '1');
}

/** Lets other components (e.g. the footer) reopen the privacy banner. */
export function openPrivacySettings(): void {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

export function onOpenPrivacySettings(handler: () => void): () => void {
  window.addEventListener(OPEN_SETTINGS_EVENT, handler);
  return () => window.removeEventListener(OPEN_SETTINGS_EVENT, handler);
}

const API_ENABLED = import.meta.env.PROD;

let visitLogged = false;

/**
 * Records one visit per page load: page, referrer, ?ref= / utm tags, language, timezone, screen.
 * No cookies or identifiers are set; the server adds country/city and device from the request.
 */
export function logVisit(): void {
  if (!API_ENABLED || visitLogged) return;
  visitLogged = true;
  const params = new URLSearchParams(window.location.search);
  const body = {
    path: window.location.pathname + window.location.hash,
    referrer: document.referrer || null,
    ref: params.get('ref'),
    utm: {
      source: params.get('utm_source'),
      medium: params.get('utm_medium'),
      campaign: params.get('utm_campaign'),
    },
    language: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    screen: `${window.screen.width}x${window.screen.height}`,
  };
  void fetch('/api/visit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    keepalive: true,
  }).catch(() => {});
}

export interface HelloPayload {
  name: string;
  email: string;
  company: string;
  reason: string;
  message: string;
  website: string; // honeypot: real visitors leave it empty
}

export async function sendHello(payload: HelloPayload): Promise<void> {
  if (!API_ENABLED) {
    console.info('[visitor] dev mode, hello not sent:', payload);
    return;
  }
  const res = await fetch('/api/hello', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, referrer: document.referrer || null }),
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
}
