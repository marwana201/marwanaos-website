# WP-WEB-06 — SEO, Structured Data & International Discoverability

**Datum:** 2026-12-11 · **Repo:** `marwanaos-website` · **Branch:** `preview/next-01`
**Werkboom:** 8 HTML-bestanden modified + docs — **geen commit/push/deploy**.
Alle SEO-wijzigingen leven op de preview-branch tot WP-WEB-08 (merge-besluit).

## 1. SEO-verbeteringen

- **5 titles hernoemd** naar zoekintentie-patroon ("Mathematics Teaching…"):
  product, download, getting-started, educators + index-description verrijkt
  met "mathematics teaching software", "interactive whiteboard", "lesson planner",
  "AI assistance" — natuurlijk, geen keyword stuffing.
- og:description/twitter:description op index gesynchroniseerd met nieuwe meta description.

## 2. Structured-data-dekking

JSON-LD `@graph` per pagina, gevalideerd met `json.loads`:

| Pagina | Types |
|---|---|
| index | Organization, WebSite, SoftwareApplication |
| product | SoftwareApplication, BreadcrumbList |
| download | SoftwareApplication, BreadcrumbList, FAQPage (6) |
| getting-started | SoftwareApplication, BreadcrumbList, FAQPage (5) |
| educators/community/privacy | BreadcrumbList |
| 404 | — (noindex) |

SoftwareApplication-data: Windows 10/11, EducationalApplication, `isAccessibleForFree`,
`softwareVersion=1.0.0-beta.5`, url/downloadUrl — **geen verzonnen reviews/ratings/users**.
FAQPage alleen op pagina's met echte zichtbare FAQ's; "SHA-256 checksums"-detail correct uitgesloten.
Geen dubbele Organization/WebSite nodes.

## 3. Social-metadata-dekking

Alle 7 canonieke pagina's: volledige OG-set (title/description/type/url/image/
**width=1200/height=630/alt/locale=en_US**) + twitter (card=summary, title, description, image).
`og-image.png` (1200×630) HTTP 200 op preview én productie. 404 = noindex, geen OG nodig.

## 4. Sitemapkwaliteit

` sitemap.xml`: 7 canonieke URL's, geen preview/temp-URL's, geen duplicaten,
`lastmod=2026-12-11` = werkelijke wijzigingsdatum. robots.txt correct (Allow + sitemap).
Canonical URLs consistent met sitemap (geen trailing-slash drift).

## 5. Internationale zoekintentie

- "mathematics teaching software" → index + download titles
- "digital/interactive math whiteboard" → product + getting-started
- "math lesson planning/worksheet tools" → product + getting-started
- "interactive math animations" → product eco + getting-started
- "download for Windows" → download title

Alleen Engelstalig (correct — international head language); NL-versie is WP-WEB-09+ piste
pas als traffic dat rechtvaardigt (hreflang dan vereist).

## 6. Validatieresultaten

| Controle | Resultaat |
|---|---|
| HTML-validiteit (8 pagina's) | 8/8 OK |
| JSON-LD syntax | alle blokken `json.loads`-clean |
| OG/twitter/canonical dekking | 7/7 canonieke pagina's volledig |
| Sitemap/robots/canonical consistentie | OK |
| Interne links | geen nieuwe dode links |
| Productclaims consistent | OK (beta.5 = newest public, preview.1 intern) |
| CSS/JS regressies | geen CSS/JS-wijzigingen |

Details: `WP_WEB_06_VALIDATION.md`.

## 7. Resterende beperkingen

- **Google Search Console niet aangemaakt** — vereist eigenaarsaccount ( niet door mij).
  Stappen staan in VALIDATION.md.
- SEO-wijzigingen staan op `preview/next-01`; productie is pas na de WP-WEB-08-merge bijgewerkt.
- Geen echte Rich Results-test gedraaid (online tool); JSON handmatig gevalideerd.
- Te nieuw voor betekenisvolle ranking-data; geen ranking-beloftes gedaan.

## 8. Voorstel WP-WEB-07

**Visual QA & mobile pass** (P2/P3 uit WP-09-roadmap):
- Multi-viewport screenshots (1920/1366/tablet/375px) per kernpagina.
- Mobile-nav touch-targets, lightbox keyboard, `prefers-reduced-motion` visueel.
- Eventueel per-pagina OG-images (screenshots als social previews) — pequeno.
- Daarna WP-WEB-08: merge→productie + Search Console-indiening (owner-actie).

**Gestopt na rapportage. Geen commit/push/deploy. Wacht op instructie.**
