// MarwanaOS Share — /les-app/<path>  (WP-SHARE-03)
//
// Same-origin asset-proxy voor de geproxiede lesviewer: mapped vast
// op <backend>/shareapp/<path>. Geen open proxy — alleen GET, alleen
// paden onder shareapp/, geen query-strings, geen traversal.

const BACKEND_PATH = '/shareapp/'

const MIME = {
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
  '.map': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
}

function extOf(p) {
  const i = p.lastIndexOf('.')
  return i < 0 ? '' : p.slice(i).toLowerCase()
}

function bad(status, msg) {
  return new Response(msg, {
    status,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}

export async function onRequestGet(context) {
  const env = context.env
  const backend = String(env?.SHARE_BACKEND_URL || '').replace(/\/+$/, '')
  if (!backend) return bad(503, 'Share backend niet geconfigureerd.')

  // Pages geeft [[path]] als string of array — normaliseren.
  let p = context.params.path
  if (Array.isArray(p)) p = p.join('/')
  p = String(p || '').replace(/^\/+/, '')

  // Traversal/absolute-paden en weird tekens weren — de proxy mag
  //ALLEEN onder /shareapp/ van de backend komen.
  if (!p || p.includes('..') || p.includes('\\') ||
      /[?#\0]/.test(p) || p.split('/').some((s) => !s)) {
    return bad(400, 'Ongeldig pad.')
  }

  let upstream
  try {
    upstream = await fetch(`${backend}${BACKEND_PATH}${p}`, {
      headers: { 'Accept': '*/*' },
      cf: { cacheTtl: 300 },
    })
  } catch {
    return bad(502, 'Share backend niet bereikbaar.')
  }
  if (!upstream.ok) return bad(upstream.status, 'Niet gevonden.')

  const body = await upstream.arrayBuffer()
  const headers = {
    'Content-Type': MIME[extOf(p)] || upstream.headers.get('content-type') || 'application/octet-stream',
    'X-Robots-Tag': 'noindex, nofollow',
    // Viewer-assets zijn statisch per deploy; korte cache is veilig
    // omdat de HTML canvassing no-store is en assets zelden wijzigen.
    'Cache-Control': 'public, max-age=3600',
    'X-Content-Type-Options': 'nosniff',
  }
  return new Response(body, { status: 200, headers })
}

export function onRequest(context) {
  return bad(405, 'Alleen GET.')
}
