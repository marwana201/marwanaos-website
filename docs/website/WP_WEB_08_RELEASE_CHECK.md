# WP-WEB-08 — Release Check (pre-merge inventaris)

**Datum:** 2026-12-11 · **Preview:** `preview/next-01` @ `302cfbb` + oncommitte wijzigingen
**Main:** `main` @ `f66a3a4` (initial website commit)
**Remote:** `origin` = github.com/marwana201/marwanaos-website — preview is gesynchroniseerd
met `origin/preview/next-01` (geen unpushed commits).

## Git-toestand

| Item | Waarde |
|---|---|
| Ongecommitte wijzigingen | 8 HTML/CSS bestanden (WP-05/06/07) + `docs/website/` (nieuw, ongetrackt) |
| Commits op preview (niet op main) | `302cfbb` (WP-WEB-04 screenshots + NEXT-01 contact) |
| Working tree | geen conflicten, geen onverwachte bestanden |

## Belangrijke vaststelling voor de merge

**De WP-05/06/07-resultaten zijn nog ONGECOMMITTEERD.** Een merge van
`preview/next-01` naar `main` zou op dit moment ALLEEN de WP-04-wijzigingen
(`302cfbb`) meenemen — niet de productdekking, SEO of contrastfixes.

**Vereiste volgorde (na owner-goedkeuring):**
1. Commit op `preview/next-01` van alle WP-05/06/07-bestanden + docs.
2. Push `preview/next-01`.
3. Merge `preview/next-01` → `main` (geen force, geen squash — volledige history).
4. Push `main` → Cloudflare Pages deployt productie automatisch.

## Release-verschillen (main → preview+uncommitted)

### Nieuw op de site (vs productie)

- **Ecosysteem-dekking:** Desktop Shell, Connected, MARWANA CHAT,
  Teacher Workspace, Teaching Library, Lesson Planner,
  Math animations & toolbox, roadmap-card — met eerlijke statuspills.
- **Statusmodel:** Available in beta / preview / In development / Planned.
- **Download-pagina:** FAQ "newer preview build?", footer-dedup, HTML-validiteitsfixes.
- **SEO:** JSON-LD (Organization, WebSite, SoftwareApplication, BreadcrumbList,
  FAQPage), volledige OG/twitter-metadata, geoptimaliseerde titles.
- **Toegankelijkheid:** 20 WCAG-AA contrastfixes, uniforme nav aria-labels.
- **Screenshots-galerij** (WP-04, al committed in 302cfbb) + lightbox.

### Productclaims-verificatie

| Claim op site | Bewijs | OK? |
|---|---|---|
| "v1.0.0-beta.5 = current release" | GitHub Releases API: nieuwste prerelease | ✅ |
| "preview.1 not published" | niet op GitHub Releases | ✅ |
| "Available in beta" (shell/whiteboard/mathstudio/etc.) | beta.5 release notes | ✅ |
| "In development" (Connected/chat/MarwanAI) | beta.5 notes + owner | ✅ |
| "Planned" (1.0.0, geometry, sync, non-Windows) | beta.5 known limitations | ✅ |
| Geen fake testimonials/users/partners | review van alle pagina's | ✅ |

## Risico's

| Risico | Beoordeling |
|---|---|
| Productie wijkt af van preview | LOW — Cloudflare Pages deployt `main` automatisch bij push |
| Ongeldige HTML | LOW — 8/8 parser-clean |
| Dode links | LOW — geverifieerd WP-05 t/m 07 |
| SEO-regressie | LOW — metadata intact, JSON-LD geverifieerd |
| Ongewenste bestandsinclusie | LOW — `docs/website/` is documentatie; `.gitignore` dekt geen build-artifacts |
| Cloudflare config | Check `_headers`/`_redirects` — alleen `_headers` aanwezig, correct |

## Conclusie

**Release is technisch gereed, maar vereist eerst commit van de
WP-05/06/07-werkzaamheden.** Wacht op owner-goedkeuring voor:
(a) visuele review, (b) commit + push + merge, (c) productie-deploy.
