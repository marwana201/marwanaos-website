# WP-WEB-06 — SEO Audit (voor → na)

## Voorgaande staat (na WP-WEB-05)

| Onderdeel | Status voor |
|---|---|
| Titles/descriptions/canonical | ✅ aanwezig, generiek |
| OG (basis) | ✅ title/desc/type/url/image |
| OG extend (dims/alt/locale) | ❌ |
| twitter:*
 | ⚠️ alleen card |
| JSON-LD | ❌ afwezig |
| Sitemap/robots | ✅ correct |
| FAQ structured data | ❌ |
| Zoekintentie-titels | ⚠️ generiek ("Platform", "Download") |

## Huidige staat

| Onderdeel | Status na |
|---|---|
| JSON-LD | ✅ Organization+WebSite+SoftwareApplication (index), SoftwareApplication+BreadcrumbList (product/download/getting-started), BreadcrumbList (educators/community/privacy), FAQPage (download 6Q, getting-started 5Q) |
| OG completeness | ✅ 11/11 tags per canonieke pagina, incl. 1200×630 image + alt + locale |
| Twitter cards | ✅ title/description/image + summary card |
| Sitemap | ✅ 7 canonieke URL's, reële lastmod, geen duplicaten |
| Robots | ✅ Allow all + sitemap |
| Canonical | ✅ consistent met sitemap |
| 404 | ✅ noindex |
| Zoekintentie | ✅ titles hernoemd naar "Mathematics Teaching…"-patroon; descriptions verrijkt met software/whiteboard/lesson-planner/animations |

## Scores

| Categorie | Voor | Na |
|---|---|---|
| Technical SEO | 7/10 | 9/10 |
| Structured data | 0/10 | 9/10 |
| Social metadata | 6/10 | 9/10 |
| International intent | 7/10 | 8/10 |
| Sitemap/robots | 9/10 | 9/10 |

**Resterende SEO-gaten (bewust):**
- Geen blog/contentpagina's (organische rankings hebben content nodig — WP-WEB-09+).
- Geen hreflang (single-language site; alleen relevant als NL-versie komt).
- Geen reviews/ratings (bewust niet verzonnen —LEGIT, niet een gat).
- `og:image` is statisch; per-pagina screenshots als OG-image zou nicer zijn (P3).

## Zoekintentie-kaart

| Intentie | Pagina die rankt |
|---|---|
| mathematics teaching software | index, download |
| digital math whiteboard / interactive whiteboard math | product#whiteboard, getting-started |
| math lesson planner / worksheet generator | product (Math Studio/Teacher Workspace), getting-started |
| math animations interactive | product eco-card, getting-started |
| download marwanaos windows | download |
| marwanaos review/alternative | community, educators (eerlijk, geen fake reviews) |
