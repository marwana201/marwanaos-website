# WP-WEB-16 — SECURITY & PRIVACY REPORT

**Datum:** 2026-12-12 · **Scope:** preview + repo-inspectie.

## HTTP-securityheaders (live, geverifieerd)

| Header | Waarde | Beoordeling |
|---|---|---|
| Content-Security-Policy | `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'` | **PASS** — strikt, geen externeBronnen |
| Strict-Transport-Security | `max-age=31536000; includeSubDomains` | **PASS** |
| X-Content-Type-Options | `nosniff` | **PASS** |
| X-Frame-Options | `DENY` | **PASS** (plus CSP frame-ancestors) |
| Referrer-Policy | `strict-origin-when-cross-origin` | **PASS** |
| Permissions-Policy | `camera=(), microphone=(), geolocation=()` | **PASS** |

Bron: `_headers` (Cloudflare Pages) — consistent op alle routes.

## Inhoudelijke security

| Controle | Resultaat |
|---|---|
| Secrets/API-keys in publieke bestanden | **PASS** — grep over html/js/css/json: geen credentials |
| Onverwachte externe requests | **PASS** — alle resources `self`; externe links alleen navigatie (GitHub, mailto, ICMI) |
| Tracking/analytics | **PASS** — geen trackers, geen cookies, geen pixels |
| Debug-informatie | **PASS** — geen console.logs, geen dev-comments |
| Toegang niet-publieke bestanden | **PASS** — site is statisch; alleen assets/ + pages |
| `functions/` (Pages Functions, untracked) | **GEÏNSPECTEERD NIET-DESTRUCTIEF** — bevat WP-SHARE share-proxy code; secrets via env-vars (`SHARE_PROXY_KEY`), geen hardcoded keys; **untracked → niet deployed** |
| Downloadlinks | extern naar GitHub Releases — geen binaries op Pages-host |

## Privacy

- Geen formulieren → geen PII-verzameling op site.
- Contact via mailto — geen data-opslag.
- Screenshots owner-QC'd op privacy (WP-14).
- Privacyverklaring EN+NL aanwezig met correcte meta.
- Geen third-party requests → geen data-deeld leakage.

## Bevindingen

- **P0: geen. P1: geen.**
- Let op: `functions/` bevat share-proxy die bij toekomstige
  commit/deploy-activeert wordt —-review dan opnieuw.

## Conclusie

**PASS** — security-headers strikt, geen secrets, geen tracking,
geen attack surface buiten statische content.
