# PROJECT ECLIPSE Phase 2A — Design Exploration

**Approved direction:** B — Blueprint / Scientific, on Elegant Floating Glass foundation.
**Owner approvals (design exploration only):** visual direction B; Floating Glass base; `/apps/` + `/roadmap/` pages; light+dark themes; screenshots subject to PII check; phased redesign.

## Three homepage concepts (all within Blueprint/Scientific)

Live prototypes (isolated, NOT in repo, NOT deployed):
`C:\Users\marwa\AppData\Local\Temp\eclipse-proto\`
- `concept-a.html` — Scientific Editorial
- `concept-b.html` — Interactive Blueprint
- `concept-c.html` — Modern Teacher Workspace
- Rendered screenshots: `…\eclipse-proto\shots\concept-{a,b,c}-{d,m}.png` (1440px + 390px, verified 0 overflow)

All three share: Newsreader serif display + Inter body + JetBrains Mono spec-labels; blueprint grid backgrounds; cobalt `#2b4fd8` / signal `#e8702a` accents; Floating Glass cards (`backdrop-filter`, translucent borders); stable/beta/dev status pills; EN/NL language chip.

## Concept summaries

### A — Scientific Editorial
Long-form magazine layout: huge serif hero, numbered app list (01–04+), "FIG. 01/02" screenshot plates with captions, 3-step workflow cards, dark CTA. **Strength:** most credible/editorial, best readability, easiest NL fit. **Weakness:** least "product-first" — screenshots are plates, not heroes.

### B — Interactive Blueprint
Full-bleed coordinate grid + SVG math diagrams (parabola, axes, formulas), tilted floating-glass app panels, system-map layout, spec-stat strip. **Strength:** most distinctive Blueprint expression; memorable identity. **Weakness:** busiest; tilted cards + dense grid risk visual noise; hardest to keep calm on mobile.

### C — Modern Teacher Workspace
Product-first: large desktop screenshot hero beside headline, 4-step lesson workflow (Plan→Prepare→Present→Manage), big screenshot app cards, honest-status + ECLIPSE cards. **Strength:** best product showcase, clearest teaching-story; screenshots do the work. **Weakness:** least "scientific" flavor — Blueprint details are restrained (labels, hairlines only).

## Recommendation

**Concept C as base + A's editorial discipline + selective B motifs.** Rationale: the site's #1 gap is "you can't see the product" — C solves it most directly; A's numbered-list/status honesty is worth keeping; B's math-diagram accents can appear sparingly (hero background, section eyebrows) without the full tilted-panel complexity. Pure B is highest-risk visually; pure A undersells the product.

Trade-off note: C needs the best screenshots — if approved shots are weak, A's spec-plate approach is the fallback.

## Bilingual check

All prototypes use flexible layouts (flex/grid + clamp typography); NL text runs ~10–15% longer — verified layouts tolerate it (no fixed-height text blocks). Language switcher position consistent across concepts.

## Strict boundaries honored

No repo files changed; prototypes in Temp only; screenshots copied to Temp for review but NOT committed/published; no git actions.
