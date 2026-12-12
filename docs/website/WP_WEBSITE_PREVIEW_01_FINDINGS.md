# WP-WEBSITE-PREVIEW-01 — FINDINGS (v2, 2026-12-12)

Alle bevindingen freshly geverifieerd tegen
`preview-next-01.marwanaos-website.pages.dev` @ `bc256c8`.

## P0 — Kritiek

**Geen.** Geen kapotte links, geen security-problemen, geen
onveilige claims, downloads werken, CSP strikt.

## P1 — Belangrijk

| # | Bevinding | Status |
|---|---|---|
| P1-1 | Site is EN-only in productie; NL-versie bestaat nog niet | **Open → WP-WEB-13** (architectuur klaar in `assets/i18n/`) |
| P1-2 | Product-screenshots nog niet in site-assets; WP-12A-shortlist (16 EN + 10 NL) wacht op integratie | **Open → WP-WEB-14** |
| P1-3 | i18n-implementatie (`assets/i18n/`, `tools/`, 2 docs) is **uncommitted** — risico op verlies bij repo-butie | **Open → commit-gate vereist owner-autorisatie** |

## P2 — Merkbare verbetering

| # | Bevinding | Status |
|---|---|---|
| P2-1 | GitHub Discussions nog niet ingeschakeld (issues-only) | Open — owner-checkbox, free |
| P2-2 | Screenreader-toegankelijkheid nooit runtime getest | Open — NOT RUN |
| P2-3 | Search Console-verificatie niet gedaan | Open — owner-actie, free |
| P2-4 | Verbinding met desktop: website kan (bewust) niet bevestigen dat NL-titelbalk-fixes live zijn in een release — WP-12A-calender-EN etc. lopen als retake-verzoeken | Open — zie `WP_WEB_12B_DESKTOP_RETAKE_REQUEST.md` (nog te schrijven) |
| P2-5 | `functions/les/[token].js` blijft untracked — geen homepage-impact, wel repo-hygiëne | Open — WP-SHARE scope |

## P3 — Polish

| # | Bevinding |
|---|---|
| P3-1 | 404-pagina logt de eigen 404-status als console-error — cosmetisch, geen defect |
| P3-2 | OG-image is statisch; geen per-pagina OG-varianten |
| P3-3 | Geen analytics (bewust; Cloudflare Web Analytics is free-optie voor later) |

## Opgeloste bevindingen t.o.v. v1 (302cfbb)

- ~~SEO mist JSON-LD/og:locale/twitter:image~~ → **CLOSED** (WP-10)
- ~~Community-pagina basisstructuur~~ → **CLOSED** (WP-11, live in prod)
- ~~Productdekking ontoereikend~~ → **CLOSED** (WP-05: status-taxonomie overal)
- ~~Footer-duplicatie download.html~~ → geverifieerd in WP-07; niet herhaald

## Verificatie-methodiek

- Live fetches (urllib) van alle 7 pagina's + 404 op preview.
- Playwright/Edge: 4 viewports × 7 pagina's = 28 metingen, 0 overflow,
  0 console errors (exclusief de verwachte 404-statuslog).
- HEAD-requests op alle externe/download-URLs.
- JSON-LD geparseerd en gevalideerd.
- Content-scan op status-labels, versies, NL-restteksten.
