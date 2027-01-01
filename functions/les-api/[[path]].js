// MarwanaOS Share — /les-api/<path>  (WP-SHARE-03)
//
// Same-origin API-proxy voor de geproxiede lesviewer. Strikte
// whitelist: alleen GET op paden onder public/share/ — precies wat
// viewer.js nodig heeft (meta + content). Geen andere backend-routes
// worden bereikbaar; geen credentials of secrets worden doorgelaten.
//
// Wachtwoord-beveiligde lessen: de browser stuurt X-Share-Password;
// die header wordt selectief doorgelaten (nooit andere headers).
// Client-IP wordt als X-Forwarded-For + proxy-key doorgestuurd zodat
// backend-rate-limits per echte bezoeker blijven werken.

// WP-SHARE-26: 'gallery' is een vaste route (community-galerij-listing),
// geen token — die regex-optie moet vóór de token-match staan.
const ALLOWED = /^public\/share\/(?:gallery|[A-Za-z0-9_-]{8,128}(\/content)?)$/

const HOP = new Set([
  'connection', 'keep-alive', 'proxy-authenticate', 'proxy-authorization',
  'te', 'trailer', 'transfer-encoding', 'upgrade', 'host', 'content-length',
])

function bad(status, msg) {
  return new Response(JSON.stringify({ code: 'proxy_error', message: msg }), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}

export async function onRequestGet(context) {
  const { request, env, params } = context
  const backend = String(env?.SHARE_BACKEND_URL || '').replace(/\/+$/, '')
  if (!backend) return bad(503, 'Share backend niet geconfigureerd.')

  let p = context.params.path
  if (Array.isArray(p)) p = p.join('/')
  p = String(p || '')

  if (!ALLOWED.test(p)) return bad(404, 'Niet gevonden.')

  const headers = { 'Accept': 'application/json' }
  // Alleen het Share-wachtwoord-header doorlaten — Further headers
  // (Authorization, cookies, …) nooit forwarden.
  const pw = request.headers.get('X-Share-Password')
  if (pw) headers['X-Share-Password'] = pw

  const key = env?.SHARE_PROXY_KEY
  if (key) {
    headers['X-MarwanaOS-Proxy-Key'] = key
    const ip = request.headers.get('CF-Connecting-IP')
    if (ip) headers['X-Forwarded-For'] = ip
  }

  // Alleen de gallery-listing gebruikt query-params (limit/offset);
  // token-paden hebben die nooit nodig.
  const qs = p === 'public/share/gallery'
    ? new URL(request.url).search : ''
  let upstream
  try {
    upstream = await fetch(`${backend}/api/v1/${p}${qs}`, {
      headers,
      // Les-content kan bij live-publicaties wijzigen — nooit cachen.
      cf: { cacheTtl: 0 },
    })
  } catch {
    return bad(502, 'Share backend niet bereikbaar.')
  }

  const out = new Headers()
  for (const [k, v] of upstream.headers) {
    if (!HOP.has(k.toLowerCase())) out.set(k, v)
  }
  out.set('Cache-Control', 'no-store')
  out.set('X-Robots-Tag', 'noindex, nofollow')
  out.set('X-Content-Type-Options', 'nosniff')
  return new Response(upstream.body, { status: upstream.status, headers: out })
}

export function onRequest(context) {
  return bad(405, 'Alleen GET.')
}
