# WP-WEB-10 — RELEASE REVIEW (owner-besluit)

**Datum:** 2026-12-12 · **Branch:** `preview/next-01` · **Status:** READY — wacht op owner-goedkeuring

## 1. Exact changed-file lijst (WP-WEB-10, excluding Function)

**Gewijzigd (5):**
- `index.html` — JSON-LD WebSite `+ inLanguage:"en"`
- `product.html` — meta description ecosysteem-breed
- `educators.html` — meta description verrijkt
- `community.html` — meta description concreter
- `sitemap.xml` — lastmod truthvol (4 pagina's → 2026-12-12)

**Nieuw/untracked docs (6):**
- `docs/website/WP_WEB_10_SEARCH_CONSOLE_GUIDE.md`
- `docs/website/WP_WEB_10_INDEXING_AUDIT.md`
- `docs/website/WP_WEB_10_KEYWORD_RESEARCH.md`
- `docs/website/WP_WEB_10_FREE_DISCOVERY_CHANNELS.md`
- `docs/website/WP_WEB_10_FINAL_REPORT.md`
- `docs/website/CLOUDFLARE_LES_FUNCTION_INVESTIGATION.md` (10B)

## 2. Exact untracked-file lijst (buiten release)

- `functions/les/[token].js` — **Cloudflare Pages Function, WP-SHARE-gerelateerd,
  expresselijk UITGESLOTEN** — zie `CLOUDFLARE_LES_FUNCTION_INVESTIGATION.md`.
  Blijft untracked; wordt NIET gestaged.

Geen andere onbedoelde wijzigingen gevonden.

## 3. Sitemap-date bevindingen (geverifieerd)

| URL | lastmod | Bewijs |
|---|---|---|
| `/` | 2026-12-12 | uncommitted content-wijziging (inLanguage) vandaag |
| `/product` | 2026-12-12 | uncommitte description-wijziging vandaag |
| `/educators` | 2026-12-12 | idem |
| `/community` | 2026-12-12 | idem |
| `/privacy` | 2026-12-11 | laatste commit `2d4db67` (12-11), geen latere wijziging |
| `/download` | 2026-12-11 | idem |
| `/getting-started` | 2026-12-11 | idem (markup-only fix, geen content-wijziging) |

**Alle datums correct** — geen correctie nodig. Geen fictieve/toekomstige data.

## 4. Validatie-resultaten (deze run)

- HTML: **8/8 OK** (404 geen canonical — correct, noindex)
- JSON-LD: alle blokken parse-clean; `inLanguage:"en"` aanwezig
- Meta descriptions: 8/8 aanwezig
- Canonicals: 7/7 correct
- robots.txt: ongewijzigd, correct
- CSP/`_headers`: ongewijzigd; **0 inline styles/scripts** in HTML
- Sitemap XML: valid
- Productclaims: descriptions beschrijven alleen geverifieerde
  functionaliteit (local-first, whiteboard, lesson prep, feedback) —
  geen "free/open-source/AI-ready"-claims toegevoegd

## 5. Function-exclusie-bevestiging

`functions/les/[token].js`:
- ❌ niet staged, niet committed, niet deployed
- ✅ blijft untracked in working tree
- ✅apart gedocumenteerd in investigation-report
- ⚠️ **waarschuwing:** `functions/` wordt auto-deployd door Pages —
  zukünftige commits moeten `functions/` bewust uitsluiten
  (`git add` met expliciete paden, niet `git add .`)

## 6. Resterende owner-acties

1. **Release-besluit WP-WEB-10** — commit van de 5 modified + 6 docs
   (exclusief `functions/`).
2. **Search Console** — verificatie-tag/-bestand → ik implementeer.
3. **Bing WMT** — optioneel, ~10 min.
4. **`functions/`-bestemming** — KEEP FOR SEPARATE WP-SHARE RELEASE
   (recommendatie); vereist owner-besluit + env var + backend-hosting.

## 7. Release-aanbeveling

**GO** — kleine, gevalideerde SEO-wijziging + documentatie. Flow:
commit op `preview/next-01` met expliciete bestandslijst → push →
preview-test → merge `--no-ff` → push main → productie-validatie
(zelfde checklist als 09B).

*Einde RELEASE REVIEW — WP-WEB-10/10B.*
