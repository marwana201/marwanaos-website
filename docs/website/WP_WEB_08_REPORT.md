# WP-WEB-08 — Rapport (FASE 1 voltooid — OWNER GATE)

**Datum:** 2026-12-11 · **Repo:** `marwanaos-website` · **Branch:** `preview/next-01`

## FASE 1 — Owner Visual Review: VOORBEREID ✅

- `WP_WEB_08_OWNER_REVIEW.md` — screenshot-overzicht (48 PNG's, 8 pagina's × 6 viewports),
  checklist, beperkingen, beslisflow.
- **Basale screenreader-check uitgevoerd** (gratis, CDP Accessibility Tree):
  - 553 AX-nodes op index, **0 unnamed interactive elements** op alle 3 geteste pagina's.
  - Headings, navigation landmarks, accessible names: correct blootgelegd.
  - **Fix toegepast:** `aria-label="Main navigation"` ontbrak op 6 pagina's → toegevoegd
    (kreeg inconsistente landmark-namen in AX-tree). HTML hervalidated: 8/8 OK.
  - Echte NVDA/Narrator-spreektest: **NOT RUN** — Windows Narrator is gratis
    (Win+Ctrl+Enter) als je die zelf wilt proberen; documenteer in review.

## FASE 2 — Release Comparison: VOORBEREID, NIET UITGEVOERD ⏸

- `WP_WEB_08_RELEASE_CHECK.md` — volledige inventaris.
- **Kritieke bevinding:** WP-05/06/07-wijzigingen zijn **ongcommitteerd**.
  Merge zonder commit zou alleen WP-04 (`302cfbb`) meenemen.
  Vereiste volgorde gedocumenteerd: commit → push preview → merge main → push main
  → Cloudflare auto-deploy.
- Productclaims-verificatie: alle claims op site matchen met beta.5-release-notes
  en GitHub-Releases-state. Geen fake social proof.

## FASE 3 — Search Console: HANDLEIDING KLAAR, OWNER ACTIE VEREIST

- `WP_WEB_08_GOOGLE_SEARCH_CONSOLE_GUIDE.md` — stap-voor-stap,
  eerlijke treateds (HTML-tag of HTML-bestand aanbevolen; DNS TXT werkt
  NIET voor `*.pages.dev`-subdomein).
- `WP_WEB_08_INDEXING_STATUS.md` — eerlijke pre-publicatie status:
  productie = oude versie; niets geïndexeerd/ontdekt bij Google-index
  (te nieuw, geen Search Console).

## Statussen

| Onderdeel | Status |
|---|---|
| Owner visual review | **OWNER ACTION REQUIRED** — review `visual-qa/` + checklist |
| Screenreader (basal) | PASS (AX-tree) — volledige spraaktest NOT RUN |
| Pre-release controle | PASS — inventaris compleet |
| Commit WP-05/06/07 | **OWNER ACTION REQUIRED** — toestemming voor commit+push |
| Merge naar main | BLOCKED — wacht op review + commit-goedkeuring |
| Cloudflare productie | BLOCKED — wacht op merge |
| Productievalidatie | NOT RUN — wacht op deploy |
| Search Console | OWNER ACTION REQUIRED — account + verificatie |
| Google indexering | NOT TESTED — te vroeg, geen data |

## Volgende OWNER-gates

1. **Nu:** bekijk de 48 screenshots (`docs/website/visual-qa/`) + checklist in
   `WP_WEB_08_OWNER_REVIEW.md` —zeg "GO" of "WAIT/changes".
2. **Daarna:** geef toestemming voor commit + push + merge + deploy (ik doe
   alles in één gecontroleerde flow, of stap voor stap zoals jij wilt).
3. **Parallel:** stel Search Console in met de handleiding; plak me de
   verificatiecode als je HTML-tag/method gebruikt → ik implementeer + deploy.

**STOP NA OWNER GATE. Geen merge/push/deploy zonder expliciete toestemming.**
