# WP-WEB-15 — SEO AUDIT

**Datum:** 2026-12-12 · **Scope:** live preview
`https://preview-next-01.marwanaos-website.pages.dev` @ `93b1aaf`
**Methode:** integrale crawl van alle 14 sitemap-URL's + reciprocity-
analyse van hreflang-verwijzingen.

## Samenvatting

De technische SEO-basis is **volledig en correct**. Geen FAILs.
Twee WARNINGs (meta-description-lengte privacy) zijn verholpen.
Eén OWNER ACTION REQUIRED (Search Console-verificatie).

## Per-controle-resultaat

| # | Controle | Resultaat | Toelichting |
|---|---|---|---|
| 1 | Sitemap-URL's (14) | **PASS** | alle 14 resolven 200; 42 `xhtml:link`-alternates |
| 2 | hreflang en/nl/x-default | **PASS** | op alle 14 pagina's aanwezig |
| 3 | Reciprocal hreflang | **PASS** | elk paar wijst correct naar elkaar + x-default→en |
| 4 | Canonical URLs | **PASS** | self-referencing, consistent productiedomein |
| 5 | robots.txt | **PASS** | `Allow: /` + sitemap-verwijzing |
| 6 | Meta titles | **PASS** | uniek per pagina, correct taal, ≤65 chars |
| 7 | Meta descriptions | **PASS*** | *privacy was 46 tekens → uitgebreid naar ~110 (EN+NL) |
| 8 | Open Graph | **PASS** | title/description/url/image/locale complete |
| 9 | Twitter cards | **PASS** | `summary` + description op alle pagina's |
| 10 | JSON-LD | **PASS** | valide; Organization+WebSite+SoftwareApplication (home), BreadcrumbList (sub), FAQPage alleen op download/getting-started waar FAQ zichtbaar is |
| 11 | Interne links | **PASS** | taalbewust, locale-root links consistent |
| 12 | Taalwisselaar | **PASS** | switcht correct EN↔NL per pagina |
| 13 | 404-pagina | **PASS** | bestaat, correcte status |
| 14 | Redirects | **PASS** | `/`→`/en/` 301, 6 root-pagina's→`/en/…` — live geverifieerd |
| 15 | Indexeerbaarheid | **PASS** | geen `noindex`; canonical wijst naar productie |
| 16 | Dubbele metadata | **PASS** | titles/descriptions uniek per URL |
| 17 | `lang`-attributen | **PASS** | `en`/`nl` correct per boom |
| 18 | Afbeelding-alt's | **PASS** | alle beschrijvend; `alt=""` alleen decoratief |
| 19 | Single H1 | **PASS** | exact 1× H1 per pagina |
| 20 | Search Console | **OWNER ACTION** | verificatie vereist eigenaar (zie SEARCH_CONSOLE_SETUP) |

## Waarnemingen (geen actie vereist)

- Canonicals wijzen naar `marwanaos-website.pages.dev` (productie) —
  correct: preview-inhoud is identiek, canonicals moeten stabiel
  blijven zodra productie volgt.
- `nl/community` title "Community | MarwanaOS" — "Community" is
  identiek in het Nederlands; geen probleem.
- Preview-URL's zijn niet indexeerbaar als aparte property's —
  canonical + redirect-structuur voorkomt dubbele content.

## Gewijzigd in deze fase

- `en/privacy.html`, `nl/privacy.html`: meta/OG/Twitter
  descriptions uitgebreid van ~46 naar ~110 tekens (SEO-snippet
  kwaliteit). Geen contentwijziging.
