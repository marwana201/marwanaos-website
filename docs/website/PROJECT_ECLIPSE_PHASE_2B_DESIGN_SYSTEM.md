# PROJECT ECLIPSE — Phase 2B Design System (as implemented)

Homepage-only layer. Loaded **only** on `index.html`, `en/index.html`, `nl/index.html` via `/assets/eclipse.css` — no other page is affected.

## Retained vs. refined vs. replaced (owner addendum)

| Element | Status | Notes |
|---|---|---|
| Elegant Floating Glass surfaces, blue accent, DM Sans/Manrope base, calm spacing | **Retained** | `styles.css` untouched; all original classes reused |
| Hero headline "Mathematics teaching, reimagined." / NL equivalent | **Retained** | Same H1; accent word now Newsreader italic serif |
| CSS-drawn mock app windows in hero | **Replaced** | Real `desktop` screenshot in a floating glass frame (`hero-frame`) — the core C+ improvement |
| Product cards with CSS mini-windows | **Refined** | Mini-windows replaced by real per-language screenshots (`shot-card`); status pills, icons, links kept |
| Eco-grid honest-status cards | **Retained + refined** | Same content; MarwanAI corrected to **Beta** (matches RELEASE_NOTES) |
| Philosophy / teacher / closing sections | **Retained** | Unchanged markup, now theme-aware via dark overrides |
| Footer, nav routes, lang switch, analytics beacon, JSON-LD, hreflang, canonical | **Retained** | Only nav gained `#workflow`/`#showcase` anchors + theme toggle |
| Blueprint/scientific details | **Added, restrained** | Hero coordinate-grid mask, `FIG. 01/02` mono captions, ECLIPSE orbit rings, mono spec labels |

## New tokens (`assets/eclipse.css`)

- Color tokens `--ecl-*` + `[data-theme="dark"]` overrides of the shared `styles.css` vars (`--bg --paper --ink --muted --blue --blue-dark --line --soft --shadow`) so retained components theme correctly.
- Typography: **Manrope** (headings/UI, unchanged) · **DM Sans** (body, unchanged) · **Newsreader** 500/600/700 (serif italic accents only: hero word, ECLIPSE name) · **JetBrains Mono** 400/500/700 (FIG captions, step numbers, spec labels, status strip).
- All fonts self-hosted woff2 in `assets/fonts/` — **SIL OFL 1.1** (Newsreader, JetBrains Mono; DM Sans & Manrope already OFL). No runtime font fetches; `font-display:swap`.

## Theme behavior

- `assets/theme.js` — synchronous head script (external file, CSP-safe): reads `localStorage["marwanaos-theme"]`, falls back to `prefers-color-scheme`, sets `<html data-theme>` **before first paint** → no flash of wrong theme.
- `assets/eclipse.js` — wires `.theme-toggle` (`aria-pressed`, localized label via `data-label-light/dark`), persists choice to localStorage, updates `meta[name=theme-color]`.
- Manual choice persists for the browsing session (localStorage) — per spec "respect that choice during the current browsing experience"; storage is first-party, no new trackers.
- Dark palette: deep neutral `#0f1824` bg, `#16222f` surfaces, muted blue `#7fa8dd` accent — no neon/cyan glow.

## New components

`.hero-frame` (perspective glass frame, sheen overlay, disabled <1024px) · `.hero-chip` (floating glass chips) · `.hero-fig` (mono figure caption) · `.shot-card` (screenshot + status pill + mono caption, hover zoom) · `.workflow-grid/.workflow-step` (4-step teacher workflow, mono STEP numbers) · `.showcase-grid/.showcase-card` (large+side screenshot composition) · `.status-strip` (17 stable / 3 beta / 6 in-dev / Win 10-11) · `.eclipse-card` (non-clickable ECLIPSE preview with orbit motif) · `.theme-toggle` · `.nav-theme-slot` · utilities `.ecl-note-center .ecl-mt .ecl-narrow` · `.serif-accent`.

## Responsive

Breakpoints inherited + added: workflow 4→2→1 col at 1024/560px; showcase 2col→1col at 1024px; status-strip→column at 640px; hero chips repositioned; toggle label hides <640px (icon remains). Verified 0px horizontal overflow at 390/768/1024/1440 in EN, NL, dark, root.

## Motion

Only existing transitions + `.shot-card img` hover zoom (0.5s). `prefers-reduced-motion` disables transitions and smooth-scroll.
