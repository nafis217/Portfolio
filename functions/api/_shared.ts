// Shared helpers for the Cloudflare Pages Functions under /api.
// Setup: bind a KV namespace as VISITORS and set an ADMIN_KEY secret (see README).

export interface KV {
  put(key: string, value: string, options?: { expirationTtl?: number; metadata?: unknown }): Promise<void>;
  get(key: string): Promise<string | null>;
  list(options?: { prefix?: string; limit?: number }): Promise<{ keys: { name: string; metadata?: unknown }[] }>;
}

export interface Env {
  VISITORS?: KV;
  ADMIN_KEY?: string;
}

export interface Ctx {
  request: Request & { cf?: Record<string, unknown> };
  env: Env;
}

export const RETENTION_SECONDS = 60 * 60 * 24 * 180; // keep records ~6 months

/** Newest-first keys: KV lists keys in ascending order. */
export function recordKey(prefix: string): string {
  const reverse = (9_999_999_999_999 - Date.now()).toString().padStart(13, '0');
  return `${prefix}:${reverse}:${crypto.randomUUID().slice(0, 8)}`;
}

export function clip(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : null;
}

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

/** Where the request came from, as Cloudflare sees it. The IP address itself is not stored. */
export function requestContext(request: Ctx['request']) {
  const cf = request.cf ?? {};
  return {
    at: new Date().toISOString(),
    country: clip(cf.country, 8),
    city: clip(cf.city, 60),
    region: clip(cf.region, 60),
    userAgent: clip(request.headers.get('User-Agent'), 300),
  };
}

export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get('Origin');
  return !origin || origin === new URL(request.url).origin;
}
