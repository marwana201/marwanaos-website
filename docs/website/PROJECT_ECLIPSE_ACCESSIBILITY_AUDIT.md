# PROJECT ECLIPSE — Accessibility Audit

## Current state (verified)

- Skip-link on every page; semantic landmarks (`header`, `nav`, `main`, `section`); `aria-label`/`aria-expanded`/`aria-controls` on nav toggle; `role` usage appropriate.
- Focus-visible outlines defined globally; keyboard-navigable nav + links; mobile menu toggle works.
- Color palette: `--ink` on light backgrounds — contrast likely AA for body text; **gradient-text headings** (`background-clip:text` with light-blue gradient) may fall below 4.5:1 — **flag for contrast check**.
- `prefers-reduced-motion` NOT explicitly handled — smooth scroll + hover transforms exist; check `scroll-behavior:smooth` should be gated.
- Images: mostly CSS/SVG mock visuals; when real screenshots arrive, alt text required.
- Status pills rely on color+text (good — text label present).

## Gaps for redesign

1. **Dark theme (if Direction B/C chosen)** — must maintain AA contrast; dark-first designs risk failing; budget contrast testing.
2. **Screenshot galleries** — every image needs descriptive alt; decorative mocks need `alt=""`.
3. **App grid filters** (if interactive) — must be keyboard-operable, `aria-pressed` on filter buttons, results announced.
4. **Font scaling** — clamp() typography is fine; ensure 200% zoom doesn't break cards.
5. **Motion** — add `prefers-reduced-motion` media query disabling smooth scroll/parallax.
6. **Form elements** — language switcher and any future forms need labels.
7. **Touch targets** — mobile nav links and pills ≥44px.

## Testing plan for implementation phase

- axe-core or Lighthouse a11y pass on key templates (home, apps, lessons, community) at 1440/390px.
- Keyboard-only traversal test.
- Contrast audit of new palette before adoption (both themes if dual).
- Screen-reader spot check (NVDA/VoiceOver) on homepage + apps page.

## Quick wins now

- Add `prefers-reduced-motion` guard.
- Verify gradient-text contrast; darken gradient stops if below AA.
- Ensure new pages inherit skip-link + landmarks (they will via shared template pattern).
