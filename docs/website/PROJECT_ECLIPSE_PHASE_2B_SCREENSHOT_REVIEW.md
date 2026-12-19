# PROJECT ECLIPSE — Phase 2B Screenshot Review

## Policy applied

Only images **already published on the production website** were used — they passed review when added to `en/product.html` / `nl/product.html` ("REAL CAPTURES" gallery, EN+NL localized variants). No desktop-repo candidates were copied; all Tier-1 inventory items remain `OWNER REVIEW REQUIRED` and unused.

## Images used on the new homepage

| Location | File | App | Status shown | Notes |
|---|---|---|---|---|
| Hero (all 3 pages) | `assets/images/products/desktop/{en,nl}.jpg` | Desktop | v1.0.0 Stable | Already live on product page; localized variants used per language |
| Platform card — Math Studio | `assets/images/products/math-studio/{en,nl}.png` | Math Studio | Stable | Same asset as product gallery |
| Platform card — Whiteboard | `assets/images/products/whiteboard/{en,nl}.png` | Whiteboard | Stable | Same asset as product gallery |
| Platform card — MarwanAI | `assets/images/products/math-toolbox/{en,nl}.png` | MarwanAI (card) | **Beta** | Toolbox/animation tools visual; honest Beta pill. MarwanAI has no dedicated product-page capture in `images/products/` — flagged below |
| Showcase main | `assets/images/products/whiteboard/{en,nl}.png` | Whiteboard | Stable | FIG. 02 caption |
| Showcase side | `assets/images/products/math-studio/{en,nl}.png` | Math Studio | Stable | — |
| Showcase side | `assets/screenshots/marwanai.png` | MarwanAI | Beta | Already live on product page `#screenshots` gallery (language-neutral capture) |

## Known limitation (honest)

The MarwanAI platform card uses the **math-toolbox** screenshot rather than a MarwanAI window, because no dedicated MarwanAI capture exists under `assets/images/products/`. The showcase section does use the real `assets/screenshots/marwanai.png`. Recommendation: a dedicated MarwanAI capture session (see capture-gap list) to replace the card visual.

## Capture gaps (unchanged from Phase 2A inventory — still need owner-approved new captures)

- Dedicated **MarwanAI** window shot per language.
- **Lesson Planner**, **Teaching Library**, **Teacher Workspace** have `images/products/` captures already published — usable on future `/apps/` page.
- Desktop-repo Tier-1 candidates (`taskbar_8_0_proto_full.png`, `wp_u2/overview_*`, `marwanai/preview_01_screen.png`, QA animation shots) — **all still OWNER REVIEW REQUIRED**; none used.
- Classroom Mode / Timer / Display Guard captures — none found.

## Verdict

No new PII exposure introduced: every raster on the homepage was already publicly served. No screenshot fabricated; all captions name the real app + real status.
