// MarwanaOS Share — /les/<token>  (WP-SHARE-03)
//
// De officiële website-ingang voor gedeelde lessen. De adresbalk blijft
// op https://<site>/les/<token> — de backend is autoriteit voor
// tokenvalidatie, intrekking, rate-limiting en documentinhoud.
//
// Flow:
//   1. Token-vorm valideren (base64url).
//   2. Server-side metadata-check tegen de backend public-API:
//        200 → geldige link           → serveer geproxiede viewer
//        401 share_password_required  → serveer viewer (vraagt wachtwoord)
//        overig                        → nette foutpagina op website-domein
//   3. Viewer-HTML wordt opgehaald bij <backend>/shareapp/viewer.html en
//      herschreven zodat alle asset-paden (/shareapp/…) via de
//      same-origin proxy /les-app/ lopen; API-calls lopen via /les-api/
//      (beide Workers proxies naar SHARE_BACKEND_URL).
//
// Configuratie (Pages project → Environment variables):
//   SHARE_BACKEND_URL   bijv. https://api.marwanaos.example  (vereist)
//   SHARE_PROXY_KEY     gedeelde secret met backend share_proxy_key
//                       (option eel; zonder key werkt alles, maar alle
//                       bezoekers delen één CF-IP in backend rate-limits)
//
// Beveiliging: geen secrets naar de browser; alleen de publieke
// share-endpoints worden geproxied; responses zijn noindex + no-store;
// de viewer leidt nooit door naar een andere origin.

const TOKEN_RE = /^[A-Za-z0-9_-]{16,128}$/

const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

function page(title, inner) {
  return `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(title)} — MarwanaOS</title>
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
    background:#f6f8fb;color:#172333;font-family:"DM Sans",Arial,sans-serif;line-height:1.6}
  .card{max-width:520px;margin:24px;padding:44px 38px;background:#fff;
    border:1px solid #e4eaf1;border-radius:22px;box-shadow:0 24px 70px rgba(34,65,101,.11);text-align:center}
  .brand{display:inline-flex;align-items:center;gap:10px;font:800 18px Manrope,sans-serif;margin-bottom:22px}
  .mark{width:32px;height:32px;display:grid;place-items:center;border-radius:10px;
    background:linear-gradient(145deg,#76a8e3,#3f79bd);color:#fff;font:800 17px Manrope}
  h1{font:800 26px/1.2 Manrope,sans-serif;letter-spacing:-.8px;margin:0 0 10px}
  p{color:#5a6879;font-size:14.5px;margin:0 0 22px}
  a.btn{display:inline-flex;padding:12px 22px;border-radius:999px;background:#4774b2;
    color:#fff;font-size:13px;font-weight:700;text-decoration:none}
  a.btn:hover{background:#3a68a0}
  .fine{margin-top:20px;font-size:11.5px;color:#8a97a8}
</style>
</head>
<body><div class="card">
  <div class="brand"><span class="mark">M</span>MarwanaOS</div>
  ${inner}
</div></body></html>`
}

function html(title, heading, text) {
  return page(title, `<h1>${esc(heading)}</h1><p>${esc(text)}</p>
  <p style="margin-top:24px"><a class="btn" href="/">Naar de MarwanaOS-website</a></p>
  <p class="fine">Deze pagina is privé gedeeld via MarwanaOS Share.</p>`)
}

const HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
}

function respond(status, body, type = 'text/html; charset=utf-8') {
  return new Response(body, {
    status,
    headers: { ...HEADERS, 'Content-Type': type },
  })
}

// Gedeelde proxy-headers naar de backend: echte client-IP doorgeven
// (alleen vertrouwd mét SHARE_PROXY_KEY) voor correcte rate-limits.
function proxyHeaders(request, env) {
  const h = { 'Accept': 'application/json' }
  const key = env?.SHARE_PROXY_KEY
  if (key) {
    h['X-MarwanaOS-Proxy-Key'] = key
    const ip = request.headers.get('CF-Connecting-IP')
    if (ip) h['X-Forwarded-For'] = ip
  }
  return h
}

async function backendJson(request, env, path) {
  const backend = String(env?.SHARE_BACKEND_URL || '').replace(/\/+$/, '')
  const r = await fetch(`${backend}${path}`, {
    headers: proxyHeaders(request, env),
    cf: { cacheTtl: 0 },
  })
  let body = null
  try { body = await r.json() } catch { /* niet-JSON */ }
  return { status: r.status, body }
}

export async function onRequestGet(context) {
  const { request, env, params } = context
  const token = String(params.token || '')

  if (!TOKEN_RE.test(token)) {
    return respond(404, html(
      'Link ongeldig',
      'Deze les-link is ongeldig',
      'De link is onjuist of onvolledig. Vraag de docent om de link nog eens te delen.'))
  }

  const backend = String(env?.SHARE_BACKEND_URL || '').replace(/\/+$/, '')
  if (!backend) {
    return respond(503, html(
      'Tijdelijk niet beschikbaar',
      'Gedeelde lessen zijn tijdelijk niet beschikbaar',
      'De connectie met de MarwanaOS Share-server is nog niet geconfigureerd. Probeer het later opnieuw.'))
  }

  // Metadata-check — de backend blijft autoriteit voor geldigheid,
  // intrekking en wachtwoordstatus. 401+password_required is géén
  // fout: de viewer toont zelf het wachtwoord-scherm.
  let meta
  try {
    meta = await backendJson(
      request, env, `/api/v1/public/share/${encodeURIComponent(token)}`)
  } catch {
    return respond(502, html(
      'Tijdelijk niet beschikbaar',
      'De les is tijdelijk niet bereikbaar',
      'De MarwanaOS Share-server is op dit moment niet bereikbaar. Probeer het later opnieuw.'))
  }
  const metaOk = meta.status === 200
  const errCode = meta.body?.error?.code || meta.body?.detail?.code ||
    meta.body?.code
  const needsPassword = meta.status === 401 &&
    errCode === 'share_password_required'
  if (!metaOk && !needsPassword) {
    return respond(404, html(
      'Les niet gevonden',
      'Deze les is niet (meer) beschikbaar',
      'De link is ingetrokken, verlopen of bestond nooit. Vraag de docent om een nieuwe link als je de les nodig hebt.'))
  }

  // Viewer-HTML proxien en asset-paden herschrijven naar /les-app/.
  // viewer.js herkent het /les/-pad zelf en gebruikt /les-api als
  // API-basis — geen inline scripts, geen tokens in de HTML.
  let htmlText
  try {
    const r = await fetch(`${backend}/shareapp/viewer.html`,
      { headers: { 'Accept': 'text/html' }, cf: { cacheTtl: 60 } })
    if (!r.ok) throw new Error('viewer ' + r.status)
    htmlText = await r.text()
  } catch {
    return respond(502, html(
      'Tijdelijk niet beschikbaar',
      'De les is tijdelijk niet bereikbaar',
      'De MarwanaOS Share-server is op dit moment niet bereikbaar. Probeer het later opnieuw.'))
  }
  const rewritten = htmlText
    .replaceAll('/shareapp/', '/les-app/')
    .replace('<title>MarwanaOS-les</title>',
      `<title>${esc(String(meta.body?.title || 'Gedeelde les'))} — MarwanaOS</title>`)

  return new Response(rewritten, {
    status: 200,
    headers: {
      ...HEADERS,
      'Content-Type': 'text/html; charset=utf-8',
      // De viewer laadt uitsluitend same-origin modules/CSS; inline
      // script is niet nodig (alleen een comment-only placeholder).
      'Content-Security-Policy':
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; " +
        "img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; " +
        "object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'",
    },
  })
}

export function onRequest(context) {
  return respond(405, html(
    'Methode niet toegestaan',
    'Deze les-link ondersteunt alleen bekijken',
    'Open de link in je browser om de les te bekijken.'))
}
