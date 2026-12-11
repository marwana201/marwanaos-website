# WP-WEB-09 — REMEDIATION PLAN

**Datum:** 2026-12-12 · **Geclassificeerd:** P0–P3 volgens WP-WEB-09 §9.
**Uitgangspunt:** auditbevindingen uit FINAL_AUDIT, ACCESSIBILITY,
INTERNATIONAL_READINESS en PRODUCT_CLAIMS_AUDIT.

## P0 — Critiek (blockt trustworthy publicatie)

**Geen P0 gevonden.** Geen onjuiste productclaims, geen dode links,
geen fake content, geen kapotte navigatie.

## P1 — Belangrijk (fix voor verdere groei)

### R1 — CSP-defects: inline styles + lightbox scroll-lock — **FIXED, wacht op release**

- **Wat:** `style-src 'self'` blokkeerde 4 inline `style=`-attributen én
  `document.body.style.overflow` (lightbox scroll-lock).
- **Waarom:** functioneel defect (scroll-lock) + console errors + genegeerde styling.
- **Bewijs:** console-errors op productie; `script.js:41,48`; `_headers` CSP.
- **Oplossing:** CSS-klassen (`micro-note--center`, `micro-note--tight`,
  `.callout .hero-actions`, `.eco-heading h2`, `body.no-scroll`) i.p.v. inline styles.
- **Bestanden:** `index.html`, `product.html`, `getting-started.html`,
  `styles.css`, `script.js` — **allemaal al lokaal aangepast**.
- **Regressierisico:** laag (additieve classes; scroll-lock her-test PASS).
- **Actie:** owner-besluit → commit op `preview/next-01` → push → merge → deploy.

### R2 — Screenreader-spreektest — **OWNER/EXTERN VEREIST**

- **Wat:** volledige NVDA/Narrator-test nooit uitgevoerd.
- **Waarom:** axe/AX-tree dekt structuren maar nietfeitelijke annotatie.
- **Oplossing (gratis):** Windows Narrator (Win+Ctrl+Enter) of NVDA Portable.
  Test: homepage navigatie, menu, lightbox, tab-volgorde, formulieren (n.v.t.).
- **Bestanden:** geen code-wijziging; evt. `WP_WEB_09_ACCESSIBILITY_REPORT.md` bijwerken.
- **Regressierisico:** geen.
- **Actie:** owner voert test uit of delegeert; ~15 min.

## P2 — Verbetering (nuttig, niet release-blokkerend)

### R3 — Screenshot-NL-UI in 3 van 5 captions — **OWNER-BESLISSING**

- **Wat:** whiteboard.png, math-studio.png, teacher-workspace.png tonen
  Nederlandse interface-strings.
- **Waarom:** eerste indruk voor de internationale doelgroep; product
  oogt "half vertaald".
- **Bewijs:** `docs/WEB_04_PRODUCT_SCREENSHOTS_AND_DOWNLOADS.md` §2.
- **Oplossing:** (a) accepteren — noot staat al op product.html;
  (b) desktop-i18n voltooien → screenshots opnieuw capturen (buiten
  website-repo, apart WP).
- **Bestanden:** `assets/screenshots/*` + eventueel product.html-noot.
- **Regressierisico:** geen bij (a); verwaarloosbaar bij (b) — alleen screenshot-vervanging.
- **Actie:** owner kiest (a) of plant (b).

### R4 — Display Guard consistentie — **kleine content-fix**

- **Wat:** Getting-started noemt Display Guard (beta); ecosystem-grids
  op index/product niet.
- **Waarom:** onvolledige productmapping; kleine inconsistentie.
- **Bewijs:** `PRODUCT_CLAIMS_AUDIT.md` C1.
- **Oplossing:** eco-card toevoegen aan beide grids (1 regel per pagina)
  of label consistent maken.
- **Bestanden:** `index.html`, `product.html` (+ optioneel `styles.css` — geen, grid is generiek).
- **Regressierisico:** verwaarloosbaar.
- **Actie:** bij R1-release meesturen of apart.

## P3 — Optioneel

| ID | Bevinding | Voorstel |
|---|---|---|
| P3-1 | Geen concrete use-case-zin voor eerste-time-docent | Optionele hero-/educators-aanvulling |
| P3-2 | "Proprietary"-licentie zonder link naar terms | Link naar repo LICENSE |
| P3-3 | Touch-targets niet exhaustief gemeten | Optionele 44px-check |
| P3-4 | `og:image` ALT-tekst generiek | Optioneel specifieker |

## Beslismatrix voor de eigenaar

| Beslissing | Opties | Mijn advies |
|---|---|---|
| R1 release? | Nu committen vs later | **Nu** — fixes zijn klein, getest, verifieren een echte defect |
| R3 screenshots | Accepteren vs i18n-eerst | Accepteren nu; i18n als apart desktop-WP |
| R4 Display Guard | Toevoegen vs weglaten | **Toevoegen** — 5 minuten, consistentie |
| R2 screenreader | Owner test vs accepteren-not-run | Eerlijk NOT RUN laten + optionele Narrator-check |

## Voorgestelde WP-WEB-10 (optioneel)

Indien R1+R4 worden goedgekeurd: "WP-WEB-10 — Final polish release"
→ commit van fixes + Display Guard-card → push → merge → deploy →
productie-revalidatie (zelfde checklist als WP-WEB-08 Fase 2).

*Einde REMEDIATION PLAN — WP-WEB-09.*
