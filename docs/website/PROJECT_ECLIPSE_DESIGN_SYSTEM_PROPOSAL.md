# PROJECT ECLIPSE — Design System Proposal (Blueprint/Scientific + Floating Glass)

Foundation for the redesign. Tokens are proposals — final values set after concept selection.

## 1. Color

### Light theme ("Paper")
| Token | Value | Use |
|---|---|---|
| `--paper` | `#f6f5f0` | Page background (warm paper, not pure white) |
| `--paper-2` | `#efede6` | Alt sections |
| `--ink` | `#1b2334` | Primary text |
| `--ink-2` | `#4a5470` | Secondary text |
| `--muted` | `#6d7690` | Meta/labels |
| `--cobalt` | `#2b4fd8` | Primary accent, links, eyebrow |
| `--cobalt-soft` | `#e4eafb` | Accent surfaces |
| `--signal` | `#e8702a` | CTA/highlight (used sparingly — download, ECLIPSE) |
| `--hair` | `#d8d4c8` | Hairline borders |
| `--grid` | `rgba(35,60,120,.07)` | Blueprint grid lines |
| Status | stable `#1a7f4b` / beta `#a06a00` / dev `#6d7690` | Status pills |

### Dark theme ("Blueprint dark")
| Token | Value |
|---|---|
| `--paper` | `#0c1120` |
| `--paper-2` | `#111a2e` |
| `--ink` | `#e9edf7` |
| `--ink-2` | `#b9c2d8` |
| `--cobalt` | `#7aa2ff` |
| `--signal` | `#ff9a5c` |
| `--grid` | `rgba(140,170,255,.08)` |
| `--hair` | `#232c48` |
| Status | stable `#4cc38a` / beta `#e0a83c` / dev `#8b96b3` |

**Contrast check required:** cobalt-on-paper ~4.6:1 estimated (verify); signal-on-dark needs check for CTA text.

## 2. Typography

- **Display/serif:** Newsreader (or Source Serif 4 fallback Georgia) — headlines, app names, big numbers. Weights 500–700, tight tracking (−0.02em), line-height ~1.05–1.15.
- **Body/UI:** Inter — paragraphs, nav, buttons. 15–17px body, 1.65 line-height.
- **Spec/labels:** JetBrains Mono — eyebrows, status pills, figure captions, stat labels, formulas. 10–12px, letter-spacing .08–.18em, uppercase for eyebrows.
- **Formulas:** Georgia/serif italic or dedicated math font where needed (whiteboard context only).
- **Scale:** hero clamp(42–84px); h2 clamp(30–48px); h3 20–24px; body 15–16px; small 13px; micro 11–12px mono.

## 3. Blueprint visual language

- **Grid backgrounds:** two-layer CSS gradient grids — major 56px + fine 14px, `--grid` color; used on hero/feature fields, never behind body text blocks.
- **Math motifs:** SVG construction diagrams (parabola, circles, axes), formula annotations in mono — decorative `aria-hidden`, opacity ≤.5, never competing with content.
- **Figure numbering:** `FIG. 01`, `STEP 01`, spec labels — scientific-documentation convention.
- **Hairlines:** 1px `--hair` rules instead of heavy borders; section dividers fade at edges.
- **Dimension/crosshair marks:** optional corner ticks on screenshot plates (subtle).

## 4. Floating Glass surfaces

- `background: rgba(255,255,255,.58)` light / `rgba(17,25,44,.55)` dark; `backdrop-filter: blur(14–18px) saturate(1.2)`; border `1px solid` translucent white/light-blue.
- Used for: nav bar, app cards, screenshot plates, stat strips, floating chips.
- **Fallback:** `@supports not (backdrop-filter)` → solid `--paper-2`.
- Border-radius: 14px cards, 999px pills/buttons, 10px screenshot frames.

## 5. Depth & motion

- Shadows: soft diffuse `0 18px 50px rgba(27,35,52,.10)` light / `.45` dark; hover lift `translateY(-2px)` + shadow deepen.
- Tilted cards (±0.5°) allowed sparingly for "layered blueprint" effect — Concept B signature; keep ≤3 per viewport.
- Motion: `prefers-reduced-motion` respected; transitions 200–300ms ease; scroll-reveal optional via IntersectionObserver (progressive enhancement).
- No parallax-heavy effects; product clarity first.

## 6. Components

- **Status pill:** mono uppercase + dot; Stable/Beta/In-development colors; always text-labeled (never color-only).
- **App card:** glass card → screenshot (or spec-plate) → name + status + 1-line purpose.
- **Buttons:** pill; primary = ink (light) / paper (dark) or signal for download-CTA; secondary = hairline border.
- **Nav:** sticky glass bar; brand mark = squared "M" with inner cobalt square (blueprint motif); links + lang chip + Download CTA.
- **Screenshot plate:** image + mono caption row (name — status — [approval pending] internally).

## 7. Responsive

- Breakpoints: 1240 container, 860 (nav collapse), 640 (single column, grids→1fr).
- Hero: split→stacked under 860px; screenshot scales `width:100%`.
- App grids: 3→1 columns; stat strip 4→2→1.
- All fixed grids must collapse — prototype `eclipse.css` media queries demonstrate pattern.

## 8. Dark mode mechanics

- `data-theme` attribute on `<html>` + `prefers-color-scheme` default; toggle in nav (moon/sun icon button, `aria-label`).
- All tokens flip via `[data-theme="dark"]` overrides; images get consistent treatment (screenshots inside plates keep own theme — label which theme shown).
- Persist choice in `localStorage` (progressive, no cookies — consistent with privacy posture).

## 9. Accessibility guardrails

- Min body contrast 4.5:1; eyebrow cobalt on paper verify ≥3:1 for large text only.
- Focus-visible ring 3px cobalt offset 3px (existing pattern).
- Decorative SVG/grid `aria-hidden="true"`.
- Status always text+color.
