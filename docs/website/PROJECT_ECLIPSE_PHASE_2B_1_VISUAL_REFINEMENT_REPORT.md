# PROJECT ECLIPSE — Phase 2B.1 Visual Refinement Report

Local correction pass on the Phase 2B homepage only. No git actions. Verified by rendered-DOM measurement (Playwright/Chromium) across all 3 routes × 2 themes × 4 viewports, plus targeted probes.

## Defects found → root cause → fix

| # | Defect | Root cause | Fix |
|---|---|---|---|
| 1 | **Hero accent word lost its blue gradient** ("reimagined."/"heruitgevonden." rendered solid ink — the "incorrect colors") | `.hero h1 .serif-accent{color:inherit}` overrode `.gradient-text`'s `color:transparent`, breaking `background-clip:text` | Removed all color rules from `.serif-accent` — it now sets font only; gradient restored in both themes (verified: `color:rgba(0,0,0,0)` + `background-clip:text` + gradient image) |
| 2 | **Floating chip overlapped FIG. 01 caption** | `.hero-chip.chip-b{bottom:-16px}` was relative to `.hero-shot`, whose box includes the fig row | Chips moved inside new `.hero-frame-wrap` (positioned to the screenshot frame only); fig gets `margin-top:24px`; overlap now 0px² measured |
| 3 | **Dark-theme status pills unreadable** (contrast ~1.6) | `.status-stable/beta/dev/planned` kept light pastel backgrounds; dark override changed only text color | Added dark translucent pill backgrounds + matching text/border colors per status |
| 4 | **Screenshot cards collapsed before lazy-load → pills overlapped card text** ("Beta" pill over "MarwanAI" heading) | `loading="lazy"` images below fold render 0-height until scrolled | `.shot-card{min-height:120px}` reserves layout space; verified no pill/text overlap after full-page scroll |
| 5 | **Dark-theme hero chips stayed white** | Hardcoded `rgba(255,255,255,.92)` glass | Added `[data-theme="dark"]` chip/chip-icon/text colors (deep glass `#16222f`-family) |
| 6 | **Perspective tilt applied to frame only, chips stayed flat** | Transform on `.hero-frame`, chips were siblings | Transform moved to `.hero-frame-wrap` so frame + chips share one plane; disabled ≤1024px as before |
| 7 | **Mobile header crowding risk** (theme toggle + lang switch vs hamburger) | New `.nav-theme-slot` had no mobile spacing rules | ≤640px: `.menu-toggle{margin-left:auto}`, `.nav-theme-slot{margin-left:12px}` — verified positions: hamburger right edge 325px, slot ends at 373px (viewport 390) |
| 8 | **FIG. caption overflow risk on narrow screens** | Long mono string in flex row | `.hero-fig` caption gets ellipsis truncation + `min-width:0`; `.fig-line` gets `min-width:12px` |

## Palette review (vs. existing site)

No token values changed — corrections were *application* bugs, not palette drift:

- Light: unchanged `#f6f8fb` bg, `#fff` surfaces, `#568dd1/#316eaf` blue, `#e4eaf1` lines — identical to production.
- Dark: `#0f1824` bg / `#16222f` surfaces / `#7fa8dd→#9cc0ec` accent — deep neutral, no cyan/neon. Pill translucency now consistent (`rgba(accent,.12)` bg + accent text + accent border).
- All colors flow through `--ecl-*` / shared `--*` tokens in `eclipse.css`; the only remaining hardcoded colors are inside screenshot letterbox backgrounds (`#0d1520`, intentional) and the light-theme glass chip (now paired with a dark variant).

## Files changed (2B.1)

- `assets/eclipse.css` — all fixes above
- `index.html`, `en/index.html`, `nl/index.html` — hero markup wrapped in `.hero-frame-wrap` (chips now children of the frame plane)

Nothing else touched. `styles.css`, `script.js`, i18n, functions/, headers, sitemap — unmodified.

## Test results (re-run after fixes)

| Check | Result |
|---|---|
| `python tools/check_i18n.py` | **47 PASS / 0 FAIL** |
| Horizontal overflow | **0px** — 3 routes × 2 themes × {390,768,1024,1440} = 24 combos |
| Text-element overlap audit (all text nodes, >30px² threshold) | **0 overlaps** all combos (after lazy-load scroll-through) |
| Hero chip ↔ FIG. caption | 0px² intersection (was ~500px²) |
| Hero accent gradient | restored, both themes |
| Status-pill contrast (dark) | fixed — light accent text on dark translucent pill over `#16222f` card |
| Mobile menu (dark, open) | bg `#0c141f`, text `#8fa1b6` ≈ 7:1 |
| Console/page errors | 0 (Cloudflare beacon CORS on localhost only — environmental, pre-existing) |
| Images/fonts | all load; hero img 1600×900 displayed ~16:9, no distortion |
| Theme toggle + persistence + system default | verified earlier, unchanged |

## Screenshots

- **Before (2B as-shipped):** `C:\Users\marwa\AppData\Local\Temp\eclipse-proto\shots2b\`
- **After (2B.1):** `C:\Users\marwa\AppData\Local\Temp\eclipse-proto\shots2b1\` — `*-top.png` (viewport) + `*-full.png` (full page), EN+NL, light+dark, 1440+390, incl. `en-dark-390-menu.png` (open mobile nav)

## Remaining limitations (honest)

- Automated overlap/contrast checks are geometric + computed-style based; I cannot visually judge aesthetics — **your eyes on the screenshots are the real gate**. Please review `shots2b1` before approving.
- Dark-mode contrast verified for key pairs, not every element machine-audited.
- MarwanAI platform card still uses math-toolbox capture (documented capture gap).
- Decorative orbit rings intentionally overlap each other (excluded from defect count).

## Preview

http://127.0.0.1:8931/en/ · /nl/ · / — toggle top-right. **Stopped — awaiting owner approval before Phase 2C.**
