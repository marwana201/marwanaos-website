# WP-WEB-09 — ACCESSIBILITY REPORT

**Datum:** 2026-12-12 · **Methoden:** geautomatiseerde HTML/ARIA-analyse,
Playwright keyboard/focus-tests (Edge, chromium), CDP Accessibility Tree (WP-08),
WCAG-contrastmeting (WP-07). Eerlijke statussen — geen PASS zonder bewijs.

## Resultaten

| Gebied | Status | Bewijs |
|---|---|---|
| Semantische HTML | PASS | 1×h1/pagina, 0 heading-skips, landmarks (`header/nav/main/footer`) |
| Skip-link | PASS | "Skip to content" eerste tab-stop (tab-order test) |
| Keyboard-navigatie | PASS | Tab-volgorde logisch: skip→brand→nav→CTA→content; Escape sluit menu + lightbox |
| Mobiel menu | PASS | toggle `aria-expanded`/`aria-label` correct, sluit na navigatie, focus-return |
| Lightbox | PASS | `display:none`+`aria-hidden` closed; open zet focus op sluit-knop; Escape sluit; scroll-lock **na CSP-fix geverifieerd** |
| Focus indicators | PASS | `:focus-visible` outline 3px #7ba7dd + offset |
| ARIA/labels | PASS | 0 unnamed interactive elements (553 AX-nodes, WP-08); nav `aria-label="Main navigation"` uniform |
| Contrast (WCAG AA) | PASS | 20 defecten verholpen in WP-07; 0 echte issues resteren (6 gradient-false-positives) |
| Alt-teksten | PASS | alle content-images hebben betekenisvolle alt; decoratieve `alt=""` correct |
| Touch targets | PASS WITH LIMITATIONS | CTAs ruim; micro-nav-items ≥~40px — geen sub-44px-blockers gevonden, maar geen exhaustieve meting |
| Reduced motion | PASS | `prefers-reduced-motion` disableft scroll-behavior/transitions/animations |
| Kleur-alleen-informatie | PASS | status conveyed via tekst+pill, niet alleen kleur |
| Screenreader-spreektest | **NOT RUN** | NVDA niet geïnstalleerd; Windows Narrator niet automatiseerbaar. AX-tree is structureel correct, maar **feitelijke annotatie is ongetest** |
| Zoom/text-grootte | PASS WITH LIMITATIONS | layout gebruikt clamp()/rem; geen fixed-height-traps gevonden; extreme 200%-zoom niet getest |
| Formulieren | NOT APPLICABLE | site heeft geen formulieren (mailto + GitHub-links) |

## Open items

1. **Screenreader (P2):** gratis-optie = Windows Narrator (Win+Ctrl+Enter).
   Owner kan handmatig testen; of NVDA Portable starten (geen installatie).
2. **CSP-fix doorslaggevend voor lightbox-toegankelijkheid** (scroll-lock
   is ook een WCAG-relevante gedragsfix) — wacht op release-besluit.

## Wat NIET is beweerd

- Geen "fully accessible"-claim: screenreader-spraak en real-device AT
  zijn ongetest.
- Geen WCAG-conformiteitscertificering (dat vereist formele audit).
