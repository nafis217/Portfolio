import type { Ctx } from './_shared';

type Row = Record<string, string | null | undefined>;

function escape(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function keysMatch(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function table(title: string, rows: Row[], columns: string[]): string {
  const head = columns.map((c) => `<th>${escape(c)}</th>`).join('');
  const body = rows.length
    ? rows.map((r) => `<tr>${columns.map((c) => `<td>${escape(r[c])}</td>`).join('')}</tr>`).join('')
    : `<tr><td colspan="${columns.length}">Nothing yet.</td></tr>`;
  return `<h2>${escape(title)} <small>(${rows.length})</small></h2><div class="wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

/** GET /api/admin?key=ADMIN_KEY: private view of hello messages and recent visits. */
export async function onRequestGet({ request, env }: Ctx): Promise<Response> {
  const key = new URL(request.url).searchParams.get('key') ?? '';
  if (!env.ADMIN_KEY || !keysMatch(key, env.ADMIN_KEY)) return new Response('Not found', { status: 404 });
  if (!env.VISITORS) return new Response('KV namespace VISITORS is not bound.', { status: 503 });

  const [hellos, visits] = await Promise.all([
    env.VISITORS.list({ prefix: 'hello:', limit: 100 }),
    env.VISITORS.list({ prefix: 'visit:', limit: 500 }),
  ]);
  const helloRows = (
    await Promise.all(hellos.keys.map(async (k) => JSON.parse((await env.VISITORS!.get(k.name)) ?? '{}') as Row))
  );
  const visitRows = visits.keys.map((k) => (k.metadata ?? {}) as Row);

  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Visitors</title>
<style>body{font:14px/1.5 system-ui,sans-serif;margin:24px;background:#f6f4ef;color:#131314}h2{margin-top:32px}small{color:#6f6e68}
.wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;background:#fff}th,td{border:1px solid #ddd;padding:6px 8px;text-align:left;vertical-align:top}
th{background:#0f0f10;color:#f6f4ef;position:sticky;top:0}td{max-width:420px;white-space:pre-wrap;word-break:break-word}</style></head><body>
<h1>Portfolio visitors</h1>
${table('Hello messages', helloRows, ['at', 'name', 'email', 'company', 'reason', 'message', 'country', 'city', 'referrer'])}
${table('Recent visits', visitRows, ['at', 'ref', 'country', 'city', 'referrer', 'utmSource', 'utmMedium', 'utmCampaign', 'path', 'language', 'timezone', 'screen', 'userAgent'])}
</body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}
