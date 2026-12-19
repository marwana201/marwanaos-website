# PROJECT ECLIPSE — Owner Decisions Required

Phase 1 ends here. Implementation cannot start until these are decided.

## Blocking decisions

### 1. Visual direction (VISUAL_DIRECTIONS.md)
Choose **A** (Mission Control/evolution), **B** (Blueprint/Scientific), or **C** (Showroom/dark-first).
- Recommendation: A for speed+continuity, B for distinctiveness, C if screenshots are excellent.
- Next step after choice: I produce a homepage mockup for approval before any code.

### 2. Information architecture (INFORMATION_ARCHITECTURE.md)
Approve/reject proposed IA: new `/apps/` + `/roadmap/` pages, "Platform"→"Product" relabel, "Our approach" demoted, footer restructure.
- Any pages to add/remove/rename?

### 3. Dark theme
Yes/no/which-direction — affects CSS architecture significantly.

### 4. Screenshot assets
Which real MarwanaOS screenshots are cleared for web use? Candidates in desktop `docs/`: `wp_u2/overview_{light,dark}.png`, `wp_u3/settings_*`, `taskbar_8_0_proto*`, `marwanai/preview_01_screen.png`, `_craft_shots/`, `installer_shots*/`. **PII/student-data check required before publishing.**
- If none cleared: proceed with styled spec-plates only, or commission new captures.

### 5. Scope of implementation phase
- Full redesign (new CSS + all pages) vs. incremental (new pages first, restyle later)?
- New pages only (`/apps/`, `/roadmap/`) vs. homepage redesign too?

## Non-blocking / later

- Second language beyond EN/NL — defer (WP-22).
- Investor page — separate track.
- Product Hunt / big launch — defer.
- Structured data implementation — recommended, low risk, include in scope.

## Suggested decision sequence

1. Pick visual direction → mockup approval.
2. Approve IA.
3. Clear screenshots.
4. Authorize implementation phase with chosen scope.
