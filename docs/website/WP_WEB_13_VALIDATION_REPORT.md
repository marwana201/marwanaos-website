# WP-WEB-13 — VALIDATION REPORT

**Datum:** 2026-12-12 · **Branch:** `preview/next-01`

## 1. Checker (release gate)

`python tools/check_i18n.py --strict` → **25 PASS / 0 WARN / 0 FAIL**

- Route coverage: 7/7 root-pagina's in routes.json ✅
- Duplicate URLs: 14 uniquely ✅
- NL/EN key parity: 24/24 ✅
- EN catalog non-empty ✅
- SEO metadata: **14/14 locale-pagina's** lang+canonical+hreflang ✅
- Sitemap: 14 URLs, allen resolven ✅

## 2. Runtime-validatie (lokale server + Playwright/Edge)

14 locale-pagina's + 2 homepages, desktop 1366×768 én mobile 375×812:

| Check | Resultaat |
|---|---|
| HTTP-status | 200 op alle 16 geteste paden |
| Horizontale overflow | **0** op alle viewports |
| Console errors | **0** (exclusief verwachte 404 op niet-bestaande paden) |
| Taalwisselaar | 2 links/pagina; `is-current` correct (EN↔NL) |
| i18n.js | laadt correct; NL-pagina's detecteren `lang="nl"` |
| Interne links | herschreven naar `/en/` resp. `/nl/` clean URLs |

Let op: Python `http.server` serveert geen pretty-URLs — tests lopen
op `/*.html`-paden; op Cloudflare Pages zijn de canonieke
`/en/product`-vormen actief (zelfde bestanden).

## 3. Handmatige content-controles

- NL-pagina's volledig vertaald (geen EN-restteksten in body).
- EN-pagina's identiek aan goedgekeurde root-content.
- Statuslabels consistent met `WEBSITE_CONTENT_TRUTH_POLICY.md`.
- Geen nieuwe productclaims; beta/preview/in-development-eerlijkheid
  behouden in beide talen.
- JSON-LD gevalideerd als parseerbare JSON met juiste types.

## 4. Regressies

- Root-pagina's onaangeroerd (EN-bron).
- `functions/` onaangeroerd.
- `_headers`/CSP ongewijzigd; `i18n.js` valt onder `script-src 'self'`.
- `robots.txt` ongewijzigd.
- Downloads/GitHub/mailto-links identiek in beide talen.

## 5. Wat NIET is getest

- `_redirects`-gedrag (alleen actief na Cloudflare-deploy; syntax
  is standaard Pages-formaat).
- Screenreader op NL-pagina's (NOT RUN).
- Preview-deploy van deze branch (geen push geautoriseerd).
- Screenshot-beelden (deferred, zie implementation report §2).

## 6. Definitieve status

`PASS WITH LIMITATIONS` — de tweetalige site werkt aantoonbaar;
open punt = WP-14 screenshot-QC + optionele `pages.*`-catalogvulling.
