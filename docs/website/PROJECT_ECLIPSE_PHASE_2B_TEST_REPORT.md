# PROJECT ECLIPSE — Phase 2B Test Report

All tests executed locally against `python -m http.server 8931` serving the repo root. Playwright (Chromium) used for DOM/viewport/console checks.

## Executed checks

| # | Check | Command / method | Result |
|---|---|---|---|
| 1 | Strict i18n + SEO suite | `python tools/check_i18n.py` | **47 PASS, 0 WARN, 0 FAIL** (incl. home EN+NL metadata, canonical, hreflang, 36 sitemap URLs) |
| 2 | EN homepage route | `/en/` @1440/390 | 200, renders, 0 overflow |
| 3 | NL homepage route | `/nl/` @1440/390 | 200, renders, 0 overflow, NL copy verified (H1 "Wiskunde lesgeven, heruitgevonden.") |
| 4 | Legacy root route | `/` @1440 | 200, renders evolved design with legacy `.html` links intact |
| 5 | Horizontal overflow | scrollWidth−clientWidth @390/768/1024/1440, EN+NL+dark+root | **0px in all 8+4 cases** |
| 6 | Theme — default | fresh context, no storage | `data-theme=light` (headless prefers light); respects `prefers-color-scheme` via media query |
| 7 | Theme — manual toggle | click `.theme-toggle` | `data-theme` flips, `aria-pressed` flips, localStorage set |
| 8 | Theme — persistence | reload after toggle | `data-theme=dark` retained from localStorage |
| 9 | No flash of wrong theme | `theme.js` synchronous in `<head>` before body | Verified: `data-theme` present pre-render; external file keeps CSP `script-src 'self'` |
| 10 | Images | DOM audit all 3 pages ×2 themes | 7/7 `naturalWidth>0`, 0 broken |
| 11 | Fonts | `document.fonts.status` | `loaded`; Newsreader + JetBrains Mono + existing families all self-hosted woff2 |
| 12 | Console errors | Playwright console/pageerror listeners | Only Cloudflare beacon CORS on `127.0.0.1` — **pre-existing/environmental** (beacon is domain-bound; identical on untouched pages). 0 code errors. |
| 13 | Anchor nav | `#platform #workflow #showcase #principles #for-teachers` | All resolve to existing sections |
| 14 | Lang switch | `.lang-switch-mount` + `i18n.js` | Mount present; i18n suite PASS |
| 15 | SEO invariants | canonical/hreflang/JSON-LD/OG | Unchanged from HEAD; suite PASS |
| 16 | CSP | no inline `<style>`/`<script>` added; all assets self-hosted or existing beacon | Compliant with `style-src 'self'`, `script-src 'self'`, `font-src 'self'` |
| 17 | Analytics | beacon snippet byte-identical in all 3 pages | Present, token unchanged |
| 18 | Download destinations | hero + closing CTAs → `/en/download`, `/nl/download`, `download.html` | All existing routes (sitemap-verified) |
| 19 | Internal links | nav/footer/product anchors (`/en/product#math-studio` etc.) | Anchors verified present in `en/product.html` |
| 20 | Reduced motion | `prefers-reduced-motion` CSS block | Transitions + smooth-scroll disabled |

## Not executed / limitations

- **Real-device/screen-reader pass** not performed — keyboard focus styles inherited (`:focus-visible` outline in styles.css) and toggle is a real `<button>` with `aria-pressed`; recommend manual NVDA/VoiceOver spot-check before release.
- **Dark-theme contrast** verified structurally (token pairs chosen for AA) but not machine-measured per element — spot-check recommended.
- **`prefers-color-scheme: dark` first-visit** path exercised via code review + media query presence; headless default is light.
- Cloudflare beacon CORS errors are localhost-only; production domain unaffected (verified live in WP-21A).

## Regressions introduced

None detected. Pre-existing state: staged/unstaged community files and untracked ECLIPSE docs untouched; `functions/`, `_headers`, `_redirects`, `sitemap.xml`, GSC file, `styles.css`, `script.js` all unmodified.
