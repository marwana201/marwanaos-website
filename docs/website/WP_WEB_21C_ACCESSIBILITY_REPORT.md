# WP-WEB-21C — Accessibility Report

## Checks performed (local Playwright/Edge)

| Page | Viewport | Horizontal overflow | Console errors | Forum section | Discussions links |
|---|---|---|---|---|---|
| `/en/community.html` | 390px | None | 2* | Present | 2 |
| `/nl/community.html` | 390px | None | 2* | Present | 2 |
| `/en/community.html` | 1440px | None | 2* | Present | 2 |
| `/nl/community.html` | 1440px | None | 2* | Present | 2 |
| `/community.html` (legacy) | 390px | None | 2* | Present | 2 |

\* The 2 "errors" are Cloudflare Web Analytics beacon CORS rejections **on localhost only** — expected; beacon is domain-bound and will not error on `marwanaos-website.pages.dev` (verified 0 errors on production earlier).

## Accessibility specifics

- New section uses existing semantic structure: `<section>`, `.section-heading`, real `<a>` links — no div-buttons.
- External links have `target="_blank" rel="noopener noreferrer"` — consistent with existing convention.
- Button styling reuses `.button button-primary/secondary` — existing focus-visible outline applies (global `a:focus-visible` rule).
- No new color contrasts introduced; text uses existing `--muted`/ink palette.
- Mobile: `.hero-actions` wraps (`flex-wrap:wrap`); `.container narrow` constrains width; verified no overflow @390px.
- `.hero-actions.centered` only adds `justify-content:center` — no layout risk.

## Limitations

- Screen-reader pass not performed (no AT available); markup is standard semantic HTML so risk is low.
- Visual screenshot diff not captured; layout uses only pre-existing components.
