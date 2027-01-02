// MarwanaOS Share — /les-api/<path>  (WP-SHARE-03)
//
// Same-origin API-proxy voor de geproxiede lesviewer. Strikte
// whitelist: alleen paden onder public/share/ — precies wat
// viewer.js nodig heeft (meta, content, en sinds WP-COLLAB-D de
// anonieme collab-session/state/ops/participants/heartbeat/leave).
// Geen andere backend-routes worden bereikbaar; geen credentials of
// secrets worden doorgelaten.
//
// Wachtwoord-beveiligde lessen: de browser stuurt X-Share-Password;
// die header wordt selectief doorgelaten (nooit andere headers).
// Client-IP wordt als X-Forwarded-For + proxy-key doorgestuurd zodat
// backend-rate-limits per echte bezoeker blijven werken.

const TOKEN = '[A-Za-z0-9_-]{8,128}'
// WP-SHARE-26: 'gallery' is een vaste route (community-galerij-listing),
// geen token — die regex-optie moet vóór de token-match staan.
const GET_PATH = new RegExp(
  '^public/share/(?:gallery' +
  `|${TOKEN}(?:\\/content)?` +
  `|${TOKEN}\\/collab\\/(?:state|operations|participants))$`)
const POST_PATH = new RegExp(
  `^public/share/${TOKEN}\\/collab\\/(?:session|heartbeat|leave|ops)$`)
// Opslaan in de webviewer loopt via PUT /content (optimistic
// concurrency, base_version) — zonder deze route gaf elke save een
// 405. PUT is bewust eng-whitelisted: alleen content, geen collab-
// of admin-paden.
const PUT_PATH = new RegExp(
  `^public/share/${TOKEN}\\/content$`)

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

async function proxy(request, context, method) {
  const { env, params } = context
  const backend = String(env?.SHARE_BACKEND_URL || '').replace(/\/+$/, '')
  if (!backend) return bad(503, 'Share backend niet geconfigureerd.')

  let p = context.params.path
  if (Array.isArray(p)) p = p.join('/')
  p = String(p || '')

  const allowed = method === 'GET' ? GET_PATH
    : method === 'POST' ? POST_PATH : PUT_PATH
  if (!allowed.test(p)) return bad(404, 'Niet gevonden.')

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

  // Query-params alleen waar ze nodig zijn: gallery limit/offset,
  // collab operations?after_seq, collab leave?session_id.
  const u = new URL(request.url)
  const qs = /\/(?:gallery|operations|leave)$/.test(p) ? u.search : ''

  const init = { method, headers, cf: { cacheTtl: 0 } }
  if (method === 'POST' || method === 'PUT') {
    // Alleen JSON-bodies doorlaten; content-type als application/json
    // markeren — backend Swagger valideert daarop.
    const ct = request.headers.get('Content-Type') || ''
    if (!ct.includes('application/json')) {
      return bad(415, 'Alleen JSON.')
    }
    headers['Content-Type'] = 'application/json'
    try {
      init.body = await request.text()
    } catch {
      return bad(400, 'Ongeldig verzoek.')
    }
  }

  let upstream
  try {
    upstream = await fetch(`${backend}/api/v1/${p}${qs}`, init)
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

export function onRequestGet(context) {
  return proxy(context.request, context, 'GET')
}

export function onRequestPost(context) {
  return proxy(context.request, context, 'POST')
}

export function onRequestPut(context) {
  return proxy(context.request, context, 'PUT')
}

export function onRequest(context) {
  return bad(405, 'Alleen GET, POST en PUT.')
}
