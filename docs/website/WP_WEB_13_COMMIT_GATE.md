# WP-WEB-13 — COMMIT GATE (Fase 0)

**Datum:** 2026-12-12 · **Branch:** `preview/next-01` @ `bc256c8`
**Status:** ⏸ WACHT OP EIGENAARGOEDKEURING — geen commit uitgevoerd.

## 1. Git-status (volledig)

```
 M docs/website/INTERNATIONAL_WEBSITE_ROADMAP.md          (WP-PREVIEW-01 v2)
 M docs/website/WP_WEBSITE_PREVIEW_01_FINDINGS.md         (WP-PREVIEW-01 v2)
 M docs/website/WP_WEBSITE_PREVIEW_01_REPORT.md           (WP-PREVIEW-01 v2)
 M docs/website/WP_WEBSITE_PREVIEW_01_SCORECARD.md        (WP-PREVIEW-01 v2)
?? assets/i18n/        (WP-WEB-12 infrastructuur)
?? tools/              (WP-WEB-12 checker)
?? docs/website/WP_WEB_12_INTERNATIONALIZATION_ARCHITECTURE.md
?? docs/website/WP_WEB_12_FINAL_REPORT.md
?? docs/website/WP_WEB_12A_SCREENSHOT_INVENTORY.md
?? docs/website/WP_WEB_12A_SCREENSHOT_SELECTION.md
?? docs/website/WP_WEB_12B_DESKTOP_RETAKE_REQUEST.md
?? functions/          (UITGESLOTEN — WP-SHARE scope)
```

Geenongebruikelijke wijzigingen; alle untracked paden zijn bekende
WP-12/12A/12B/PREVIEW-01 deliverables. Geen secrets, geen binaries,
geen temp-bestanden in scope.

## 2. Voorgestelde commit — OPTIE A (aanbevolen): WP-WEB-12 infrastructuur

| Bestand | Grootte | Motivatie |
|---|---|---|
| `assets/i18n/routes.json` | 1.8KB | Route-map EN/NL — foundation van alle locale-URLs |
| `assets/i18n/en.json` | 1.2KB | EN catalog (bron), 24 `common.*` keys |
| `assets/i18n/nl.json` | 1.2KB | NL catalog, volledige pariteit |
| `assets/i18n/i18n.js` | 4.6KB | Runtime: `MarwanaI18n.t()`, data-i18n fill, switcher |
| `tools/check_i18n.py` | 7.2KB | Architectuurchecker; `--strict` = WP-13 gate |
| `docs/website/WP_WEB_12_INTERNATIONALIZATION_ARCHITECTURE.md` | — | Architectuurcontract |
| `docs/website/WP_WEB_12_FINAL_REPORT.md` | — | Fase-evaluatie |
| `docs/website/WP_WEB_12A_SCREENSHOT_INVENTORY.md` | — | 84-PNG inventaris |
| `docs/website/WP_WEB_12A_SCREENSHOT_SELECTION.md` | — | Shortlist 16EN+10NL |
| `docs/website/WP_WEB_12B_DESKTOP_RETAKE_REQUEST.md` | — | Desktop-handoff |

**Voorgestelde commitomschrijving:**

```
WP-WEB-12: i18n architecture foundation (routes, catalogs, runtime, checker)

Static per-locale HTML plan with shared JSON catalogs and a small
same-origin runtime (window.MarwanaI18n.t). 24 chrome keys in EN+NL,
14-route map, language switcher driven by routes.json, and
tools/check_i18n.py as the WP-13 strict release gate.
Includes WP-12A screenshot inventory/selection and WP-12B retake
request docs. No locale trees yet; no page changes.
```

## 3. Voorgestelde commit — OPTIE B (apart, optioneel): PREVIEW-01 doc-updates

| Bestand | Motivatie |
|---|---|
| 4× `WP_WEBSITE_PREVIEW_01_*.md` (modified) | v2 evaluatie @ bc256c8, score 8.6/10 |
| `INTERNATIONAL_WEBSITE_ROADMAP.md` (modified) | Roadmap v2 met WP-05…14 status |

**Commitomschrijving:** `docs: refresh PREVIEW-01 evaluation + roadmap (v2)`

## 4. Expliciete uitsluitingen

- `functions/` — volledig uitgesloten (WP-SHARE scope, untracked).
- Geen screenshotbestanden — WP-12A selecteerde, integreert in WP-14.
- Geen desktop-repo-bestanden.
- Geen code-wijzigingen aan bestaande pagina's — deze commit is
  puur additief (nieuwe directories + docs).

## 5. Testbewijs

- `python tools/check_i18n.py` → **11 PASS / 1 WARN / 0 FAIL**
  (WARN = 14 pending locale-routes, by design).
- `--strict` → FAIL op pending zoals bedoeld (WP-13 gate).
- Catalog-pariteit: EN 24 keys = NL 24 keys, 0 empty, 0 mismatches.
- Playwright-probe eerder in WP-12: `t()` + fallback + switcher
  hrefs geverifieerd.
- Geen bestaande bestand aangeraakt → regressierisico **nul**.

## 6. Risicoanalyse

- **Laag.** Alles is additief; geen bestaande pagina laadt
  `i18n.js` of de catalogs nog — er is **geen runtime-impact**
  op de huidige site. `check_i18n.py` is standalone.
- Enige "risico": docs auxiliair aan toekomstige WPs — geen
  productie-effect.

## 7. Git-diffcontrole

`git diff` op tracked files toont alleen de 4 PREVIEW-01 doc-wijzigingen
(Optie B). `assets/i18n/` + `tools/` zijn untracked → geen diff-baseline;
inhoud direct geïnspecteerd (routes/catalogs/runtime/checker).

## 8. Beslissing vereist

- [ ] **Optie A goedkeuren** → infra-commit uitvoeren (geen push).
- [ ] **Optie B goedkeuren** → docs-commit (of meenemen in A).
- [ ] **Beide / geen** →/specificeer.

**Na goedkeuring:** commit A (+B) op `preview/next-01`, géén push.
Daarna WP-WEB-13 Fase 1 (locale trees) start.
