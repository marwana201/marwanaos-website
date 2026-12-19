# PROJECT ECLIPSE Phase 2A — Owner Decisions

Prototypes ready for review at `C:\Users\marwa\AppData\Local\Temp\eclipse-proto\` (open `concept-a/b/c.html` in browser; screenshots in `shots\`).

## Blocking decisions

### 1. Homepage concept selection
- **A — Scientific Editorial**: safest, most readable, least product-forward.
- **B — Interactive Blueprint**: most distinctive, busiest, highest risk.
- **C — Modern Teacher Workspace**: best product showcase, subtle Blueprint.
- **My recommendation: C as base** + A's numbered-list discipline + B's math-diagram accents sparingly. Alternative: pure A if screenshot quality is uncertain.

### 2. Dark theme execution
Approved in principle — confirm: `prefers-color-scheme` default + manual toggle? Both themes fully designed or dark as secondary?

### 3. Screenshot clearance (inventory: `PROJECT_ECLIPSE_SCREENSHOT_INVENTORY.md`)
- Which Tier-1 files pass PII review? (`taskbar_8_0_proto_full`, `overview_light/dark`, `marwanai preview`, `p3_animatie`, `04d_label_layout`)
- Are NEW staged captures acceptable (demo content, no real students)? Needed for Math Studio/Planner/Library gaps.

### 4. Typography
Approve Newsreader + Inter + JetBrains Mono trio? (Google Fonts = external request — alternative: self-hosted fonts to keep CSP `font-src 'self'` strict; decision needed.)

### 5. Scope of Phase 2B
After concept selection: homepage-only redesign first, or homepage + `/apps/` + `/roadmap/` together? Recommend: design system + homepage first, then apps/roadmap reusing tokens.

## Non-blocking

- Tilted-card motif (B signature) — approve/limit quantity.
- ECLIPSE naming on site — "Design Generation 2" subtitle OK?
- Whether `/about/` page is wanted (currently folded into community/educators).

## What happens next (on approval)

1. I refine chosen concept into a detailed homepage spec (sections, copy EN+NL, component list).
2. Design tokens finalized → `styles.css` architecture proposal (likely split: tokens + components).
3. Implementation proposal: phased — homepage first on preview branch.
