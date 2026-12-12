# WP-WEB-10 — INDEXING & CRAWLABILITY AUDIT

**Datum:** 2026-12-12 · **Productie:** `marwanaos-website.pages.dev` (baseline `bf46203`)
**Let op:** vier verschillende staten — Crawlable ≠ Eligible ≠ Submitted ≠ Indexed.

## Per-pagina audit

| Pagina | HTTP | Indexable | Canonical | Sitemap | Robots | Interne links | JSON-LD |
|---|---|---|---|---|---|---|---|
| `/` (index) | 200 ✅ | ✅ | self ✅ | ✅ | Allow | ✅ | Org+WebSite+SWApp ✅ |
| `/product` | 200 ✅ | ✅ | self ✅ | ✅ | Allow | ✅ | SWApp+Breadcrumb ✅ |
| `/download` | 200 ✅ | ✅ | self ✅ | ✅ | Allow | ✅ | SWApp+Breadcrumb+FAQ ✅ |
| `/getting-started` | 200 ✅ | ✅ | self ✅ | ✅ | Allow | ✅ | SWApp+Breadcrumb+FAQ ✅ |
| `/educators` | 200 ✅ | ✅ | self ✅ | ✅ | Allow | ✅ | Breadcrumb ✅ |
| `/community` | 200 ✅ | ✅ | self ✅ | ✅ | Allow | ✅ | Breadcrumb ✅ |
| `/privacy` | 200 ✅ | ✅ | self ✅ | ✅ | Allow | ✅ | Breadcrumb ✅ |
| `404` | 404 ✅ | **noindex** ✅ | n.v.t. | niet in sitemap ✅ | — | — | — |

## Crawl-gedrag

- **Redirects:** `/page.html` → `/page` (308, Pages-normaal) — canonical wijst
  naar de clean URL → geen duplicate-content-risico.
- **Dubbele content:** geen — elke pagina heeft eigen title/description/h1.
- **404:** serveert echte 404 + `noindex` — correct.
- **Blocked resources:** `robots.txt` = `Allow: /` + sitemap-verwijzing; geen
  `Disallow` op assets (CSS/JS/fonts crawlable — goed voor rendering).
- **Crawlable nav:** alle pagina's onderling gelinkt via header+footer;
  anchor-links (`#platform`, `#principles`, `#marwanai`…) resolven.

## Status per staat (eerlijk)

| Staat | Status |
|---|---|
| Crawlable | ✅ Ja — alle pagina's reachable via links + sitemap |
| Eligible for indexing | ✅ Ja — indexable, canonicals correct, geen noindex op content |
| Submitted to Google | ❌ **NEE** — Search Console niet geverifieerd; sitemap niet ingediend |
| Indexed by Google | ❓ **ONBEKAND** — geen GSC-data; site te nieuw voor significante organische index |

## Bevindingen

| ID | Bevinding | Ernst |
|---|---|---|
| I1 | Sitemap `lastmod` voor index/product/educators/community was verouderd → **gefix** naar 2026-12-12 (truthful) | P3 — opgelost |
| I2 | Geen `X-Robots-Tag` headers — niet nodig; meta robots afwezig = index,follow (correct) | OK |
| I3 | `og:url`/canonical consistent met sitemap-URL's | OK |
| I4 | Geen AMP/SSR nodig — statische site is crawl-vriendelijk | OK |

## Te doen (eigenaar)

1. Search Console verifiëren (zie `WP_WEB_10_SEARCH_CONSOLE_GUIDE.md`).
2. Sitemap indienen.
3. URL Inspection op 4–5 kernpagina's → "Request indexing" (beperkt aantal).
4. Na ~1–2 weken Pages-rapport checken.
