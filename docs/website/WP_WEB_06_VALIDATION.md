# WP-WEB-06 — SEO & Technical Validation

Geautomatiseerde controles over alle 8 HTML-pagina's + JSON-LD + meta-dekking.

## HTML-validiteit

| Pagina | Resultaat |
|---|---|
| index, product, educators, community, download, getting-started, privacy, 404 | **8/8 OK** — geen unclosed/stray tags (custom parser, void-element aware) |

## JSON-LD structured data

| Pagina | @graph-inhoud | Syntax |
|---|---|---|
| index | Organization + WebSite + SoftwareApplication | ✅ json.loads OK |
| product | SoftwareApplication + BreadcrumbList | ✅ |
| download | SoftwareApplication + BreadcrumbList + **FAQPage (6 Q&A)** | ✅ |
| getting-started | SoftwareApplication + BreadcrumbList + **FAQPage (5 Q&A)** | ✅ |
| educators, community, privacy | BreadcrumbList | ✅ |
| 404 | — (noindex, correct) | — |

- Geen dubbele Organization/WebSite nodes; SoftwareApplication alleen op product-pagina's.
- FAQPage alleen waar echte `<details>`-FAQ's zichtbaar zijn; "SHA-256 checksums"-detail
  correct uitgesloten (heeft class-attribuut, geen vraag).
- Geen verzonnen ratings, reviews, prices of user counts. `isAccessibleForFree: true`,
  `softwareVersion: 1.0.0-beta.5`, OS=Windows.

## Open Graph / social metadata

| Pagina | og:title/desc/type/url/image | og:image:w/h/alt | og:locale | twitter:card/title/desc/image |
|---|---|---|---|---|
| 7 canonieke pagina's | ✅ (bestaand) | ✅ 1200×630 + alt | ✅ en_US | ✅ volledig |
| 404 | — (noindex) | — | — | — |

- `og-image.png` = 1200×630, HTTP 200 op zowel preview als productie.
- `twitter:card=summary` + twitter:image added (SVG favicon niet geschikt als OG — PNG correct).

## Canonical & sitemap

- 7 canonieke URL's consistent met `sitemap.xml` (geen trailing-slash mismatch).
- `sitemap.xml`: 7 URL's, geen preview/temp-URL's, geen duplicaten.
- `lastmod=2026-12-11` op alle URL's = **werkelijke wijzigingsdatum** (bestanden vandaag
  aangemaakt/bijgewerkt) — geen fictieve data.
- `robots.txt`: `Allow: /` + sitemap-verwijzing — correct.
- 404.html: `noindex` aanwezig — correct.

## Titel/description optimalisatie (natuurlijk, geen stuffing)

| Pagina | Wijziging |
|---|---|
| index | meta description → "mathematics teaching software…interactive whiteboard, math studio, lesson planner and AI assistance"; og/twitter gesynchroniseerd |
| product | title → "MarwanaOS Platform — Mathematics Teaching Tools" |
| download | title → "Download MarwanaOS — Mathematics Teaching Software for Windows" |
| getting-started | title → "Getting started with MarwanaOS — Install & tour" |
| educators | title → "MarwanaOS for Mathematics Educators" |

## Zoekintentie-dekking

- "mathematics teaching software" → index description + download title
- "digital mathematics whiteboard" → product/whiteboard + getting-started
- "math lesson planning tools" → index description (lesson planner) + product
- "interactive math animations" → product eco-card + getting-started
- "teacher productivity" → educators-page + Teacher Workspace

Geen keyword stuffing; alle tekstd we're leesbaar.

## Google-vindbaarheid (documentatie, geen account-acties)

**Search Console-indiening (eigenaar, free):**
1. Ga naar https://search.google.com/search-console → "Add property" → URL-prefix
   `https://marwanaos-website.pages.dev/` (of domein als die later komt).
2. Verifieer via HTML-file-upload of DNS (Cloudflare DNS = TXT record, free).
3. Sitemap indienen: `https://marwanaos-website.pages.dev/sitemap.xml`.
4. Na.indexering: Core Web Vitals + Coverage rapporten monitoren.

**TechnischeUGHbasis al aanwezig:** canonical URLs, sitemap, robots, semantische HTML,
HTTPS (Pages default), mobile-friendly responsive CSS, JSON-LD.

**Niet gegarandeerd:** indexing/ranking is Google's keuze; site is te nieuw voor
betekenisvolle posities. Verkeerde aannames niet gedaan.

## Beperkingen / niet-getest

- Geen echte Google Rich Results-test gedraaid (tool vereist online POST — JSON handmatig
  gevalideerd; syntax + vereiste velden gecontroleerd).
- Preview-deploy is nog niet live op main — SEO-wijzigingen leven op `preview/next-01` tot merge.
- Geen Search Console-account aangemaakt (verboden/geen permissie).
