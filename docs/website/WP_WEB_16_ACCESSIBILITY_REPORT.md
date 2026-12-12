# WP-WEB-16 — ACCESSIBILITY REPORT (WCAG 2.2 AA-richtlijn)

**Datum:** 2026-12-12 · **Scope:** alle 14 pagina's EN+NL.

## Resultaten

| Controle | Resultaat | Bewijs |
|---|---|---|
| Keyboard-navigatie | **PASS** | Tab-volgorde logisch: skip-link → brand → nav → CTA → switcher; 15/15 focus-stops |
| Zichtbare focus | **PASS** | 15/15 tabbable elementen tonen focus-state (`:focus-visible`/outline) |
| Skip-to-content | **PASS** | aanwezig op alle 14 pagina's (EN "Skip to content", NL "Direct naar de inhoud") |
| Heading-hiërarchie | **PASS** | H1→H2→H3, **0 skips** op alle 14 pagina's; exact 1× H1 |
| Semantische HTML | **PASS** | header/nav/main/footer/section/figure/figcaption correct |
| Afbeeldingsalternatieven | **PASS** | alle content-imgs hebben beschrijvende alt; decoratief `alt=""` |
| Linknamen | **PASS** | 0 lege links; aria-labels op icon-only elementen |
| `lang`-attributen | **PASS** | `<html lang>` correct per locale |
| Formulieren | **N/A** | site heeft geen formulieren (contact = mailto) |
| Tekstcontrast | **PASS** | gemeten: body 5.35:1, nav 5.94:1, buttons 4.76:1, headings 14.9:1 — allemaal ≥4.5:1 (AA) |
| Focuscontrast | **PASS** | focus-ring zichtbaar op lichte achtergrond |
| Reflow 320px | **PASS** | 0 overflow op 320px (WCAG 1.4.10) |
| Zoom 200% | **PASS** | na WP-16-fix: 0 overflow op ~683px-effective breedte |
| Prefers-reduced-motion | **PASS** | media query aanwezig in styles.css |
| Screenreader | **NOT RUN** | geen screenreader in deze omgeving — handmatigecontrole vereist |
| Lighthouse a11y-score | **NOT MEASURED** | geen aparte tooling gedraaid |

## Opmerking

Contrast is gemeten op representatieve selectors (h1, body-tekst,
nav, footer, button, switcher) — niet elke tekstvariant apart,
maar design tokens zijn consistent (`--ink` op `--bg`).

## Conclusie

**PASS met NOT RUN** op screenreader — alle automatisch en
handmatig controleerbare WCAG 2.2 AA-punten slagen.
