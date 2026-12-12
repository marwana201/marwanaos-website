# WP-WEBSITE-PREVIEW-01 — International Website Owner Evaluation (v2)

**Datum:** 2026-12-12 · **Repo:** `marwanaos-website` · **Branch:** `preview/next-01` @ `bc256c8`
**Vervanging:** eerdere evaluatie @ `302cfbb` (2026-12-11). Sindsdien zijn
WP-WEB-05 t/m WP-WEB-11 afgerond; deze evaluatie dekt de **huidige** staat.
**Grens gerespecteerd:** desktop-repo niet gewijzigd; geen commits/push/deploy;
`functions/` onaangeroerd. Alle bevindingen freshly geverifieerd tegen de
live preview (`preview-next-01.marwanaos-website.pages.dev`).

## 1. Huidige toestand

Volwassene statische site: 7 content-pagina's + 404, custom CSS
(Floating-Glass / Scientific Minimalism, accent `#568DD1`, Manrope/DM Sans),
Vanilla-JS (mobile-nav, lightbox, year-stamp), strakke `_headers`
(CSP `default-src 'self'`, HSTS, nosniff, DENY framing). i18n-fundering
(`assets/i18n/` + `tools/check_i18n.py`) aanwezig maar **uncommitted**.

**Preview:** live, identiek aan repo. **Productie** (`bef2d98`) bevat
WP-WEB-11; preview=`bc256c8` = production + 1 docs-commit → drift is
minimaal en beheersbaar.

## 2. Live-verificatie (deze sessie, tegen preview)

| Check | Resultaat |
|---|---|
| 7 pagina's + 404 | ✅ 200 / correcte 404 |
| Titles + meta descriptions | ✅ uniek per pagina |
| Canonical + OG + twitter:card/image + og:locale | ✅ alle 7 pagina's |
| JSON-LD | ✅ valide `@graph`: Organization + WebSite + SoftwareApplication |
| Sitemap | ✅ 7 URLs, `lastmod` per pagina |
| robots.txt | ✅ Allow + sitemap-verwijzing |
| Interne links | ✅ alle resolven (o.a. `.html`-varianten 200) |
| GitHub repo/issues | ✅ HTTP 200 |
| ICMI-link | ✅ `www.mathunion.org/icmi` 200 |
| Download-beta.5 | ✅ exe 73MB · zip 109MB · SHA256SUMS 200 |
| Overflow @1920/1366/768/375 | ✅ 0px op alle 7 pagina's (28 metingen) |
| Console errors | ✅ 0 op alle content-pagina's (404-pagina logt
verwacht de eigen 404-status) |
| Status-taxonomie | ✅ Available in beta/preview · In development · Planned |
| Eerlijkheid | ✅ "Stable 1.0.0" alleen als *Planned*-label; geen
fake testimonials/counts/partners |
| Nederlandse restteksten | ✅ 0 gevonden |
| Contact | ✅ `MarwanaOS@outlook.com` mailto (community + footer);
GitHub Issues als secondair kanaal |

## 3. Resultaten per pagina

| Pagina | Beoordeling |
|---|---|
| index | Sterk: hero, platform-grid met correcte status-pills, principes, educator-panel, CTA. |
| product | Content-rijk; screenshots + lightbox; statuslabels consistent met taxonomie. |
| educators |integer, eerlijke developmental-disclaimer. |
| community | **WP-11 redesign live:** 7 secties / 19 kaarten, "Pick your way in", eerlijke statuskaarten, contribuerbeleid consistent. |
| download | Excellent: beta.5 installer+ZIP+checksums, SmartScreen-waarschuwing, FAQ. |
| getting-started | Grondig: install→tour→language→updates→troubleshooting. |
| privacy | Transparent met eerlijke disclaimer. |
| 404 | Correct status + navigatie. |

## 4. SEO & Google-vindbaarheid

**WP-WEB-06/10 SECUNDEN:** de SEO-gaten uit v1 zijn **gesloten** —
JSON-LD, `og:locale`, `twitter:image`, sitemap `lastmod` zijn anno
vandaag allemaal aanwezig en gevalideerd.

**Resterend:** Search Console-verificatie is een **owner-actie**
(GUIDE: `WP_WEB_08_GOOGLE_SEARCH_CONSOLE_GUIDE.md`). i18n-hreflang
volgt in WP-13. Geen verdere che SEO-blokkades.

## 5. Internationale doelgroep

Engelstalig, educator-gericht, eerlijke producttaal. Feedback-uitnodiging
 breed (tips/vragen/bugs/kritiek/samenwerking) via community-pagina.
Geen responstijdbeloftes. **Geschikt voor internationale uitrol**;
WP-12/13 voegt echte tweetaligheid toe.

## 6. P0/P1/P2/P3-bevindingen

Zie `WP_WEBSITE_PREVIEW_01_FINDINGS.md` (bijgewerkt). Hoofdlijn:
- **P0:** geen.
- **P1:** locale-trees ontbreken (WP-13) — site is EN-only in productie;
  screenshots nog niet in site-assets geïntegreerd.
- **P2:** GitHub Discussions nog uit; screenreader-test NOT RUN;
  i18n-work uncommitted.
- **P3:** polish-itemsklein.

## 7. Score

**~8.6/10** (was 7.9). Stijging door WP-05 t/m 11: productdekking,
SEO-volledig, community-hub, responsive+console schoon geverifieerd.

## 8. Volgende stap

**WP-WEB-13 — Locale trees & content** (EN+NL pagina's, `_redirects`,
meertalige sitemap, `check_i18n.py --strict` als gate) — bouwt voort op
de uncommitted WP-12-fundering. Daarna WP-WEB-14: screenshot-integratie
van de WP-12A-shortlist + Search Console-owner-actie.

**Deliverables:** REPORT · SCORECARD · FINDINGS · INTERNATIONAL_WEBSITE_ROADMAP (bijgewerkt).

**Gestopt. Niets gepusht, niets gedeployed, desktop-repo onaangeroerd.
Wacht op de volgende ontwikkelopdracht.**
