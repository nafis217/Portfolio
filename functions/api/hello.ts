import { clip, json, recordKey, requestContext, RETENTION_SECONDS, sameOrigin, type Ctx } from './_shared';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** POST /api/hello: the optional "introduce yourself" form from the welcome popup. */
export async function onRequestPost({ request, env }: Ctx): Promise<Response> {
  if (!env.VISITORS) return json({ ok: false, error: 'storage not configured' }, 503);
  if (!sameOrigin(request)) return json({ ok: false }, 403);

  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    return json({ ok: false }, 400);
  }

  // Honeypot filled in: a bot. Pretend success so it doesn't retry.
  if (clip(body.website, 10)) return json({ ok: true });

  const name = clip(body.name, 100);
  const email = clip(body.email, 200);
  if (!name || !email || !EMAIL.test(email)) return json({ ok: false, error: 'name and a valid email are required' }, 400);

  const record = {
    ...requestContext(request),
    name,
    email,
    company: clip(body.company, 150),
    reason: clip(body.reason, 60),
    message: clip(body.message, 2000),
    referrer: clip(body.referrer, 300),
  };
  await env.VISITORS.put(recordKey('hello'), JSON.stringify(record), { expirationTtl: RETENTION_SECONDS });
  return json({ ok: true });
}
