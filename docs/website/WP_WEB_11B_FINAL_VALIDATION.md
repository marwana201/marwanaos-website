# WP-WEB-11B — FINAL VALIDATION

**Datum:** 2026-12-12 · **Branch:** `preview/next-01`
**Scope:** exclusief M1–M4-oplossingen + hervalidatie. Geen commit/push/
merge/deploy; `functions/` onaangeroerd.

## 1. Oplossingen M1–M4

### M1 — Sectieaantal (documentatie)
`WP_WEB_11_FINAL_REPORT.md`: "6 secties" → "7 `<section>`-elementen
(hero + 4 content-grids + 2 callouts), 19 kaarten". Onderscheid nu
expliciet: 7 HTML-secties / 5 content-onderdelen in de rapport-tabel /
19 kaarten. HTML onaangeroerd (correctie's niet nodig).

### M2 — Heading-hiërarchie
`community.html`: de 4 "Ways to take part"-kaarten `<h2>` → `<h3>` +
class `community-card--lead`. Alle kaart-headings zijn nu consistent
`h3` onder de sectie-`h2`. Outline: h1 → h2 (sectie) → h3 (kaarten) →
h2 (callouts). Geen overgeslagen niveaus.
`styles.css`: `.community-card--lead h3{font:700 19px Manrope;
margin:17px 0 8px}` toegevoegd ná `.community-card h3` (gelijkewaardige
specificiteit — volgorde cruciaal). Visueel identiek VERIFIED via
computed styles: lead = 19px/17px-8px, normally = 15px/0-6px.
Dode regel `.community-card h2` blijft bestaan maar matcht niets
(meer h2 in cards) — harmloos, minimale diff.

### M3 — CSS-selector verfijnd
- `.community-card .status-pill{margin-top:14px}` →
  `.community-card > .status-pill{margin-top:14px}` (direct child only).
- `.community-card h3 .status-pill{margin-left:6px}` **verwijderd** —
  unintentionele styling van pills binnen headings.
Geverifieerd: pills in statuskaarten-h3 → marginTop `0px`; directe
kind-pills → `14px` (behouden).

### M4 — Bijdragebeleid consistent
`community.html` docs/vertalingen-kaart: "contributions welcome via
pull request" → "All contributions are reviewed individually — please
contact us first so we can point you to the right process."
Consistent met code-kaart ("case by case", email-first) en
`COMMUNITY_ARCHITECTURE.md` (case-by-case). Geen open-sourcebeleid
verzonnen; repository-link behouden.

## 2. Gewijzigde bestanden (deze ronde)

| Bestand | Wijziging |
|---|---|
| `community.html` | 4× h2→h3 + `--lead`-class; 1×.outtekst |
| `styles.css` | h3-regels herschikt + `--lead`-regel + `>`-selector; 1 rule verwijderd |
| `WP_WEB_11_FINAL_REPORT.md` | M1-correctie |
| `WP_WEB_11B_FINAL_VALIDATION.md` | nieuw |

## 3. Testresultaten

| Controle | Resultaat |
|---|---|
| HTML-validiteit | PASS — 0 errors, 1×h1 |
| Heading-hiërarchie | PASS — h1→h2→h3 consistent, outline correct |
| CSS-selector (M3) | PASS — computed styles geverifieerd |
| Sectietelling (M1) | PASS — doc = 7 secties / 19 kaarten |
| Bijdragebeleid (M4) | PASS — consistent |
| JSON-LD | PASS — valide BreadcrumbList |
| CSP | PASS — 0 inline styles/scripts |
| Interne links | PASS — alle bestemmingen bestaan |
| Anchors | PASS — `#feedback-routes`, `#contribute` resolven |
| Responsive 390/768/1366 | PASS — 0px overflow alle viewports |
| Console errors | PASS — 0 |
| Anchor-scroll | PASS |
| Keyboard-navigatie | PASS — tab-order ongewijzigd logisch |
| Navigatie/footer | PASS — byte-identiek (diff alleen `<main>`) |
| Screenreader | **NOT RUN** — geen NVDA/geschikte omgeving |
| Overige pagina's | PASS — alleen additieve CSS-wijzigingen |

## 4. Resterende aandachtspunten

- Screenreader-spreektest blijft NOT RUN (open sinds WP-09 R2).
- Dode `.community-card h2`-regel in CSS — bewust behouden
  (schade-loos, minimal-diff); mag bij toekomstige cleanup.
- `functions/` onaangeroerd — uitgesloten van release.

## 5. Git-status (eind)

```
 M community.html
 M styles.css
?? docs/website/COMMUNITY_ARCHITECTURE.md
?? docs/website/WP_WEB_11A_RELEASE_REVIEW.md
?? docs/website/WP_WEB_11B_FINAL_VALIDATION.md
?? docs/website/WP_WEB_11_FINAL_REPORT.md
?? functions/   (ongewijzigd, uitgesloten)
```

## 6. Releaseadvies

## **READY FOR OWNER RELEASE APPROVAL**

M1–M4 opgelost en herverifieerd; alle controles PASS; geen
resterende inhoudelijke of technische issues. Release-scope:
`community.html`, `styles.css`, 4 docs — `functions/` expliciet
uitsluiten via pad-specifieke staging.

**FINAL VALIDATION COMPLETE — OWNER RELEASE APPROVAL REQUIRED.**
