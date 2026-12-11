# WP-WEB-08 — Rapport

**Datum:** 2026-12-11 · **Repo:** `marwanaos-website` · **Branches:** `preview/next-01` → `main`

## FASE 1 — Owner Visual Review: VOLTOOID ✅

- `WP_WEB_08_OWNER_REVIEW.md` — screenshot-overzicht (48 PNG's, 8 pagina's × 6 viewports).
- **Basale screenreader-check uitgevoerd** (gratis, CDP Accessibility Tree):
  - 553 AX-nodes, **0 unnamed interactive elements**.
  - **Fix:** `aria-label="Main navigation"` ontbrak op 6 pagina's → toegevoegd; HTML 8/8 OK.
  - Volledige NVDA/Narrator-spreektest: **NOT RUN** (optioneel, Windows Narrator gratis).
- **Owner review: GO** — expliciete goedkeuring voor commit/push/merge/deploy.

## FASE 2 — Gecontroleerde Productiepublicatie: UITGEVOERD ✅

| Stap | Resultaat |
|---|---|
| Pre-release validatie | PASS — HTML 8/8, JSON-LD parse-clean |
| Releasecommit | `2d4db67` op `preview/next-01` (76 bestanden: 8 site-bestanden + `docs/website/`) |
| Push preview | `302cfbb..2d4db67` → remote hash geverifieerd = `2d4db67` |
| Merge → main | `--no-ff` merge, **geen conflicts** → merge-commit `6e47907` |
| Push main | `f66a3a4..6e47907` → `origin/main` |
| Cloudflare Pages | Auto-deploy van `main` — productie live binnen ~1 min |

### Productievalidatie (`https://marwanaos-website.pages.dev/`)

| Check | Resultaat |
|---|---|
| Alle 8 pagina's + 404 | PASS — `/` + 7 routes HTTP 200, `/does-not-exist` → 404 |
| Canonical redirects | `/product.html` → `/product` (308, Pages-normaal) |
| JSON-LD | PASS — Organization+WebSite+SoftwareApplication (home), BreadcrumbList (alle subpagina's), FAQPage (download, getting-started), SoftwareApplication (product/download/getting-started) |
| `aria-label="Main navigation"` | PASS op alle pagina's |
| beta.5-downloads | PASS — installer + ZIP + SHA256SUMS links correct, newest public release |
| sitemap.xml | PASS — 7 `<loc>` entries |
| robots.txt | PASS — Allow + Sitemap-verwijzing |
| Assets | PASS — styles.css, script.js, og-image.png, screenshots HTTP 200 |
| Mobile 390px (live spot-check) | PASS — 0px horizontale overflow, nav-toggle werkt |
| Preview↔productie | Gelijk — zelfde commit `6e47907`/`2d4db67`-inhoud |

### Statussen

| Onderdeel | Status |
|---|---|
| Owner visual review | PASS — GO ontvangen |
| Screenreader (basal) | PASS (AX-tree) — volledige spraaktest NOT RUN |
| Commit + push preview | PASS — `2d4db67` |
| Merge naar main | PASS — `6e47907`, geen conflicts |
| Cloudflare productie | PASS — live + gevalideerd |
| Productievalidatie | PASS — alle checks |
| Search Console | **OWNER ACTION REQUIRED** — handleiding klaar |
| Google indexering | NOT TESTED — wacht op Search Console + tijd |

## FASE 3 — Search Console: OWNER ACTIE VEREIST ⏸

- `WP_WEB_08_GOOGLE_SEARCH_CONSOLE_GUIDE.md` — stap-voor-stap.
- Verificatie: HTML-tag of HTML-bestand (DNS TXT werkt niet voor `*.pages.dev`).
- Zodra de eigenaar verificatie voltooit: tag/bestand toevoegen → commit → deploy.

**WP-WEB-08 FASE 2 AFGEROND. Productie live. Wacht op Search Console-eigenaaractie.**
