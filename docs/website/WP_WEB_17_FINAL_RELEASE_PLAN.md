# WP-WEB-17 — FINAL RELEASE PLAN

**Datum:** 2026-12-12 · **Status: READY FOR RELEASE AUTHORIZATION**
(= klaar voor besluit, NIET-gepubliceerd)

## Release-inhoud (definitief)

**Reeds gecommit op `preview/next-01` (5 commits, reviewed):**
WP-12 i18n-infra → WP-13 locale trees+SEO → WP-14 screenshots.

**Nog te committen (WP-15/16, exact 16 bestanden):**

```
M  en/privacy.html
M  nl/privacy.html
M  styles.css
A  docs/website/WP_WEB_14C_RELEASE_REPORT.md
A  docs/website/WP_WEB_15_IMPLEMENTATION_REPORT.md
A  docs/website/WP_WEB_15_INTERNATIONAL_DISCOVERABILITY.md
A  docs/website/WP_WEB_15_KEYWORD_STRATEGY.md
A  docs/website/WP_WEB_15_SEARCH_CONSOLE_SETUP.md
A  docs/website/WP_WEB_15_SEO_AUDIT.md
A  docs/website/WP_WEB_15_VALIDATION_REPORT.md
A  docs/website/WP_WEB_16_ACCESSIBILITY_REPORT.md
A  docs/website/WP_WEB_16_PERFORMANCE_REPORT.md
A  docs/website/WP_WEB_16_PRODUCTION_READINESS.md
A  docs/website/WP_WEB_16_REGRESSION_REPORT.md
A  docs/website/WP_WEB_16_SECURITY_REPORT.md
A  docs/website/WP_WEB_16_VALIDATION_REPORT.md
A  docs/website/WP_WEB_17_RELEASE_INVENTORY.md
A  docs/website/WP_WEB_17_FINAL_RELEASE_PLAN.md
A  docs/website/WP_WEB_17_OWNER_ACTIONS.md
```

**Uitgesloten:** `functions/` (Share, untracked), alle andere
WIP, desktoprepository.

## Releasevolgorde

1. **Commit WP-15/16** — één commit, strikte staging (above).
2. **Push `preview/next-01`** — Cloudflare preview-deploy.
3. **Preview-validatie** — 14 pagina's, switcher, 641–850px fix,
   25/25 i18n-checker, 0 console errors.
4. **Main-diff review** — `git diff main...preview/next-01`
   (nu: 63 files + WP-15/16 delta — volledig geclassificeerd).
5. **Merge `preview/next-01` → `main`** — na aparte autorisatie.
6. **Productie-deploy** — Cloudflare Pages built-in bij merge.
7. **Productievalidatie** — live checks (zie checklist).
8. **Owner-acties** — GSC-verificatie, sitemap, screenreader.

## Productiechecklist

### Website (14 routes EN+NL)
- [ ] `/en/` + `/nl/` homepage, correcte `lang`
- [ ] `/en|nl/product|educators|community|download|geting-started|privacy` → 200
- [ ] Taalwisselaar → exacte equivalent
- [ ] Navigatie/footer consistent
- [ ] 404 correct

### Techniek
- [ ] `/` → 301 `/en/` + 6 root-redirects
- [ ] sitemap.xml 14 URLs + hreflang
- [ ] robots.txt + sitemap-verwijzing
- [ ] canonical self-referencing productiedomein
- [ ] JSON-LD valide
- [ ] Security headers (CSP/HSTS/nosniff/DENY)
- [ ] Downloads exe+zip+SHA256SUMS → 200
- [ ] 0 console errors, 0 broken images
- [ ] 641–850px header-fix live

### Toegankelijkheid
- [ ] Keyboard tab-volgorde + focus
- [ ] Skip-link, heading-hiërarchie
- [ ] Contrast AA
- [ ] Screenreader: owner handmatig (NOT RUN hier)

## Rollbackplan

| Stap | Actie |
|---|---|
| 1 | Identificeer vorige productie-HEAD: `git rev-parse main` **vóór** merge → noteer commit (verwacht `bef2d98`) |
| 2 | Bij defect na release: `git revert -m 1 <merge-commit>` op `main` (GEEN reset/rebase) |
| 3 | Of: Cloudflare Pages dashboard → Deployments → vorige deployment "Retry/Restore" |
| 4 | Verifieer: `curl -I https://marwanaos-website.pages.dev/` → 200 + content-check |
| 5 | sitemap/canonical blijven correct (rollback = volledige vorige staat) |

*Geen destructieve Git-operaties; revert preserves history.*

## Resterende risico's

- Screenreader: NOT RUN (owner checklist in OWNER_ACTIONS)
- CWV: NOT MEASURED (Lighthouse optioneel post-release)
- GSC: OWNER ACTION (niet-blokkerend)
- MarwanAI/3 EN-surfaces: retakes lopen (content-gat, geen defect)
- `functions/`: untracked, bij activatie her-reviewen

## Antwoorden op de 6 vragen

1. **WP-15/16 veilig uit te brengen?** Ja — minimale, geteste
   wijzigingen; 25/25 i18n PASS; fix geverifieerd.
2. **Wijzigingen geïsoleerd?** Ja — exact 16 bestanden, geen
   `functions/`, geen WIP.
3. **Technische blockers?** Geen.
4. **Owner-acties?** GSC-verificatie, sitemap, screenreader
   spot-check (checklist klaar).
5. **Handmatige controles ontbreken?** Screenreader + CWV
   (beide niet-blokkerend, beide optioneel).
6. **Exacte publicatiebestanden?** 63 committed files + 16
   WP-15/16 files = de volledige locale-site.

## Eindoordeel

**`READY FOR RELEASE AUTHORIZATION`**

Alles is bekend, geclassificeerd, getest en gedocumenteerd.
Release vereist expliciete owner-beschikking voor:
commit → push → merge → productie.
