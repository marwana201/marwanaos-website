# PROJECT ECLIPSE — Three Visual Design Directions

Context: current "Elegant Floating Glass" is pleasant but homogeneous — soft blues, rounded cards, gradient text, no product imagery. The redesign must let the *product* be the visual, not just the copy. All three directions preserve the honest-status system and EN/NL infrastructure.

---

## Direction A — "Mission Control" (evolution of current)

- **Philosophy:** refined version of existing identity; product screenshots become the hero, glassmorphism retained for UI chrome.
- **Palette:** keep `--blue` family (#568dd1→#3f79bd) as primary; add deep ink navy `#0e1a2b` for dark sections; warm paper `#f7f8fa` background; status colors unchanged (beta=amber, dev=grey).
- **Typography:** Manrope (headings) + DM Sans (body) retained; add tabular numerals for spec sheets; larger hero scale (clamp 56–88px).
- **Homepage concept:** full-width hero with real desktop screenshot (light+dark toggle), headline left / product right, status pills on app cards, "ecosystem" section becomes a filterable app grid with screenshots.
- **App showcase:** grid of app cards each with screenshot thumbnail + status badge + 1-line purpose; click → anchor detail on same page or `/apps/`.
- **Nav:** same top bar, slightly more contrast; mega-dropdown optional for Apps.
- **Light/dark:** add real dark theme via `prefers-color-scheme` + toggle (tokens already centralized).
- **Pros:** lowest migration cost; brand continuity; screenshots slot in naturally.
- **Cons:** less dramatic differentiation; still "soft SaaS" feel.

## Direction B — "Blueprint / Scientific" 

- **Philosophy:** mathematics IS the brand — grid paper, precise lines, LaTeX-inspired details, engineering-drawing aesthetics. Think "beautiful math notebook meets Linear.app precision."
- **Palette:** paper white `#fbfaf7` / ink `#1a1f2b`; accent cobalt `#2b4fd8` + signal orange `#e8702a` for CTAs; grid lines `#e8e4da`; dark mode = deep slate `#10141d` with phosphor-blue accents.
- **Typography:** serif display (e.g., Newsreader/Source Serif) for headlines + Inter/IBM Plex Sans for UI + JetBrains Mono for formulas/specs — three-family system expressing "math + tool + precision."
- **Homepage concept:** hero on graph-paper background with a live-looking function curve SVG; headline "Mathematics teaching, made visible."; below, asymmetric split: narrative left, annotated product screenshot right with measurement-line motifs.
- **App showcase:** "spec sheet" style — each app as a technical plate: name, status stamp (STABLE/BETA/DEV), screenshot, spec list. Filters by status.
- **Nav:** minimal top bar, thin rules, uppercase micro-labels; sidebar optional on /apps/.
- **Light/dark:** both themes core to the concept (paper vs. blueprint-dark).
- **Pros:** most distinctive, ownable identity; math-teacher audience resonates; screenshots framed like exhibits.
- **Cons:** highest design effort; serif+mono risks feeling academic-cold if not balanced; more CSS work.

## Direction C — "Showroom / Product-first"

- **Philosophy:** the software is the hero — Apple-keynote-style product pages, big cinematic screenshots, minimal chrome, bold typography.
- **Palette:** near-monochrome `#0a0a0f` dark-first with electric accent `#6ea8ff`→`#9a7bff` gradient; light theme = warm off-white. Status pills glow subtly.
- **Typography:** single geometric sans (e.g., Space Grotesk) for everything; huge display weights; tight tracking.
- **Homepage concept:** dark cinematic hero — desktop screenshot with soft glow, floating app windows parallax; scroll sections: "One workspace" → app filmstrip → honest-status table → community CTA.
- **App showcase:** horizontal scroll filmstrip or stacked cards with large screenshots; each expands to detail modal/section.
- **Nav:** floating pill nav over hero; minimal.
- **Light/dark:** dark-first (product looks best dark), light theme secondary.
- **Pros:** most dramatic product presentation; best screenshot showcase; modern SaaS feel.
- **Cons:** biggest departure from current identity; dark-first may feel less "classroom warm"; screenshot quality becomes critical (needs excellent real captures); accessibility care needed for low-contrast dark UI.

---

## Recommendation (for owner decision)

- **A** if continuity + speed matter (recommended baseline — can absorb B/C elements later).
- **B** if brand distinctiveness is the priority (strongest long-term identity for a math-ed product).
- **C** if product screenshots are excellent and you want maximum polish.

Mockups should be produced for the chosen direction before implementation. No decision made here — owner approval required.
