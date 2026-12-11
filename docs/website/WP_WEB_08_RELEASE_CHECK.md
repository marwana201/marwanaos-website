# WP-WEB-08 — Release Check (UITGEVOERD)

**Datum:** 2026-12-11 · **Uitkomst:** RELEASE VOLTOOID

## Git-verloop

| Stap | Commit |
|---|---|
| Releasecommit (`preview/next-01`) | `2d4db67` — 76 bestanden (8 site + docs/website/) |
| Push preview | `302cfbb..2d4db67` — remote geverifieerd |
| Merge `preview/next-01` → `main` | `6e47907` (--no-ff, **0 conflicts**) |
| Push main | `f66a3a4..6e47907` |
| Productie | Cloudflare Pages auto-deploy — live & gevalideerd |

## Meegekomen wijzigingen (main-f66a3a4 → main-6e47907)

- WP-WEB-04: screenshots-galerij + lightbox, NEXT-01 contact (`302cfbb`)
- WP-WEB-05: ecosysteem-dekking + 4-statussenmodel
- WP-WEB-06: JSON-LD, OG/twitter metadata, SEO-titles
- WP-WEB-07: 20 WCAG-AA contrastfixes, 48 screenshots
- WP-WEB-08: nav aria-labels + alle WP-documentatie

## Productclaims-verificatie (ongewijzigd, herbevestigd)

| Claim | Bewijs | OK? |
|---|---|---|
| beta.5 = newest public release | GitHub Releases + live links | ✅ |
| preview.1 niet publiek | niet op GitHub Releases | ✅ |
| "Available in beta" productlabels | beta.5 release notes | ✅ |
| Geen fake testimonials/users | review alle pagina's | ✅ |

## Live-verificatie (productie, 2026-12-11)

- 8/8 pagina's + 404: HTTP 200/404 correct
- JSON-LD: alle verwachte types aanwezig per pagina
- sitemap (7 URLs), robots.txt, canonical redirects: correct
- Assets (CSS/JS/images): HTTP 200
- Mobile 390px: 0px overflow, menu werkt
- Geen restpunten of regressies gevonden

## Conclusie

Release schoon en volledig. Geen conflicts, geen verloren wijzigingen,
productie = preview-inhoud. **Enige open gate: Search Console (eigenaar).**
