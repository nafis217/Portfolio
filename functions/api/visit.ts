import { clip, json, recordKey, requestContext, RETENTION_SECONDS, sameOrigin, type Ctx } from './_shared';

/** POST /api/visit: one record per page load. ?ref= tags identify which personal link was used. */
export async function onRequestPost({ request, env }: Ctx): Promise<Response> {
  if (!env.VISITORS) return json({ ok: false, error: 'storage not configured' }, 503);
  if (!sameOrigin(request)) return json({ ok: false }, 403);

  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    return json({ ok: false }, 400);
  }
  const utm = (body.utm ?? {}) as Record<string, unknown>;

  // Stored as KV metadata (max 1 KB) so the admin page can list visits without extra reads.
  const record = {
    ...requestContext(request),
    userAgent: clip(request.headers.get('User-Agent'), 160),
    ref: clip(body.ref, 60),
    path: clip(body.path, 80),
    referrer: clip(body.referrer, 150),
    utmSource: clip(utm.source, 40),
    utmMedium: clip(utm.medium, 40),
    utmCampaign: clip(utm.campaign, 60),
    language: clip(body.language, 16),
    timezone: clip(body.timezone, 40),
    screen: clip(body.screen, 12),
  };
  await env.VISITORS.put(recordKey('visit'), '1', { metadata: record, expirationTtl: RETENTION_SECONDS });
  return json({ ok: true });
}
