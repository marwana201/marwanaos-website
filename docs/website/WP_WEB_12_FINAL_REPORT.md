# WP-WEB-12 — FINAL REPORT

**Datum:** 2026-12-12 · **Status:** architectuurfase afgerond ·
**Eindoordeel: PASS WITH LIMITATIONS**

## Wat is gebouwd

- `assets/i18n/routes.json` — route-map voor 7 pagina's × EN/NL
  (14 URLs), met `_meta`-documentatie van de WP-13 contracten.
- `assets/i18n/en.json` / `nl.json` — catalogs met 24 `common.*`
  chrome-keys (nav, footer, switcher, aria) in beide talen;
  `pages.*` bewust leeg tot WP-13 content.
- `assets/i18n/i18n.js` — runtime: `window.MarwanaI18n.t()` met
  EN-fallback, `[data-i18n]`/`[data-i18n-aria]`/`[data-i18n-placeholder]`
  fill, routes-gedreven taalwisselaar (enkel bestaande routes),
  `console.warn` op ontbrekende keys. Geen cookies/tracking/externe calls.
- `tools/check_i18n.py` — 12-check architectuurchecker;
  `--strict` = WP-13 release gate.

## Wat is getest

- `check_i18n.py`: **11 PASS · 1 WARN** (14 pending locale-routes —
  by design) · 0 FAIL. `--strict` faalt zoals bedoeld.
- Playwright-probe (eerder in fase): `t()` werkt, fallback werkt,
  switcher rendert correcte `/en/…` + `/nl/…` hrefs.
- Catalog-pariteit EN↔NL: 24/24 keys, 0 empty values.

## WP-WEB-12A Integration

84 screenshots geïnventariseerd (40 EN / 42 NL / 2 onbekend);
shortlist 16 EN + 10 NL vastgelegd in
`WP_WEB_12A_SCREENSHOT_SELECTION.md`. Retake-verzoeken in
`WP_WEB_12B_DESKTOP_RETAKE_REQUEST.md`. **Nog geen assets gekopieerd
of gepubliceerd.**

## Gewijzigde/nieuwe bestanden (allemaal uncommitted)

- Nieuw: `assets/i18n/{routes.json,en.json,nl.json,i18n.js}`
- Nieuw: `tools/check_i18n.py`
- Nieuw: `docs/website/WP_WEB_12_INTERNATIONALIZATION_ARCHITECTURE.md`
- Nieuw: `docs/website/WP_WEB_12_FINAL_REPORT.md` (dit doc)
- Nieuw: `docs/website/WP_WEB_12A_SCREENSHOT_INVENTORY.md`
- Nieuw: `docs/website/WP_WEB_12A_SCREENSHOT_SELECTION.md`
- Nieuw: `docs/website/WP_WEB_12B_DESKTOP_RETAKE_REQUEST.md`

## Limitations (eerlijk)

- Locale-trees `en/`/`nl/` bestaan niet — geen pagina is truly NL.
- `pages.*`-catalogs leeg; paginacontent niet vertaald (WP-13).
- Visuele QC van screenshots is owner/WP-13-taak.
- `functions/` volledig buiten scope; blijft untracked.

## WP-WEB-13 gereed?

**Ja, veilig te starten.** De architectuur is aantoonbaar consistent
(checker PASS), de contracten zijn gedocumenteerd, en de
screenshot-selectie ligt klaar. Grootste risiko is scope van
content-vertaling (`pages.*`), geen technische blokkade.
