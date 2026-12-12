# WP-WEB-14C — RELEASE REPORT

**Datum:** 2026-12-12 · **Eindstatus: `RELEASED TO PREVIEW`** ✅

## Release-data

| Item | Waarde |
|---|---|
| Begin-HEAD | `ae7f298` (WP-WEB-13) |
| Nieuwe commit | **`93b1aaf`** — `feat(website): integrate bilingual product screenshots` |
| Push | `ae7f298..93b1aaf → preview/next-01` ✅ |
| Preview-URL | https://preview-next-01.marwanaos-website.pages.dev |
| Cloudflare | deploy live, `/en/product` → 200 |
| Productie | onaangeroerd (`bef2d98`), geen merge naar `main` |

## Commit-inhoud (29 bestanden, strict staged)

- `en/product.html`, `nl/product.html` — `#app-captures`-sectie
- `assets/images/products/` — **23 gekwalificeerde screenshots**
  (desktop JPEG 1600px + 22 PNG's; EN 10 / NL 13 surfaces)
- 4× `WP_WEB_14_*.md` documentatie
- `functions/` **niet** staged, onaangeroerd (untracked)

## Pre-commit tests

- `check_i18n.py --strict`: **25/25 PASS, 0 WARN, 0 FAIL**
- `git diff --check` / `--cached --check`: clean
- Geen unexpected wijzigingen; branch/HEAD conform spec

## Live preview-validatie (Playwright, edge)

| Viewport | EN imgs | NL imgs | Overflow | Console |
|---|---|---|---|---|
| 1920×1080 | 10/10 | 13/13 | nee | 0 |
| 1366×768 | 10/10 | 13/13 | nee | 0 |
| 768×1024 | 10/10 | 13/13 | nee | 0 |
| 375×812 | 10/10 | 13/13 | nee | 0 |

- **Alle 23 afbeeldingen laden live** (geen 404's, geen failed requests)
- **EN toont EN-assets, NL toont NL-assets** (per-taal mappen)
- **Lightbox werkt** ("lightbox open" na klik op shot-card)
- **Alt-teksten**: alle aanwezig, beschrijvend, >10 tekens
- **Geen horizontale overflow** op alle 4 viewports
- **Geen JavaScript-consolefouten**
- Navigatie/footer/talerwisselaar: intact (sectie is additief,
  bestaande `#screenshots`-sectie onaangeroerd)

## `ERR_CONNECTION_REFUSED`-onderzoek

De eerder gemelde error reproduceerde **niet** op de live preview
(0 console errors, 0 failed requests op alle 8 paginaladingen).
Conclusie: artefact van de lokale `http.server`-testomgeving
(bijv. favicon-request na server-shutdown), **geen defect** in
eigen website-assets of externe integraties.

## Bekende beperkingen (documented, niet-blokkerend)

- MarwanAI: geen publiceerbare capture (owner-QC: win04 was
  Whiteboard) → retake aangevraagd
- EN mist calendar/calculator/teaching-library (NL-only surfaces;
  EN-varianten waren pre-fix defecten) → retakes lopen
- Connected: lege vensters nooit gepubliceerd

## Git working tree (na release)

```
?? functions/   (ongewijzigd, uitgesloten — zelfde staat als vóór WP-14)
?? docs/website/WP_WEB_14C_RELEASE_REPORT.md  (dit document)
```

## Bevestigingen

- ✅ Geen productiepush, geen merge naar `main`
- ✅ Geen desktoprepository-wijzigingen
- ✅ `functions/` onaangeroerd
- ✅ Geen reset/stash/clean, geen extra commits
- ✅ Previewcase: tweetalige site met geverifieerde productbeelden

**`RELEASED TO PREVIEW`** — WP-WEB-14 is live op
`preview-next-01.marwanaos-website.pages.dev`.
