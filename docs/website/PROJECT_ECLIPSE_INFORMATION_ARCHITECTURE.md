# PROJECT ECLIPSE — Information Architecture Proposal

## Current IA problems

- "Platform" page mixes product story + app ecosystem + status list.
- "For educators" is audience-marketing, not a destination with tools.
- No dedicated Applications/Features page — the 18-app inventory is compressed into homepage cards.
- No Roadmap page — ECLIPSE has nowhere credible to live.
- Learn vs Lessons vs Tutorials boundary is fuzzy (learn=guides, lessons=classroom units — good, but naming confuses).
- Community exists but is buried; GitHub Discussions is the real community.

## Proposed IA (target)

```
/  Home — ecosystem promise + flagship visuals + paths for 3 audiences
/en/product/        → Product overview: what MarwanaOS is, honest status model
/en/apps/           → NEW: Applications showcase (the 18 apps, grouped, status-filtered)
/en/features/       → optional merge into /apps/ — prefer ONE apps page with anchors
/en/educators/      → For teachers: use-cases, lesson library entry, classroom stories
/en/learn/          → Learning Center (tutorials — keep)
/en/lessons/        → Lesson Library (classroom units — keep)
/en/getting-started/→ onboarding (keep)
/en/download/       → downloads + requirements (keep)
/en/roadmap/        → NEW: version status + ECLIPSE phases E1–E5 (honest, no dates)
/en/community/      → community + GitHub Discussions (keep, strengthen)
/en/about/          → NEW small: independent project, mission, contact — or fold into community
/en/privacy/        → legal (keep)
```

### Grouping logic

- **Product vs Apps**: `/product` = the story (why, for whom, status model); `/apps` = the inventory (what ships, grouped by domain: Create / Teach / Classroom / System / Beta). Avoid duplicating app descriptions on both.
- **Learn vs Lessons**: keep distinct — Learn = "how to use MarwanaOS"; Lessons = "math content you can teach". Rename nav labels for clarity: "Learn MarwanaOS" vs "Lesson Library"? Or keep Learn/Lessons but clarify subtitles.
- **Educators** stays audience-facing; it should *route* to apps+lessons, not duplicate them.

## Navigation proposals

### Desktop (top nav, ≤7 items)

`Product · Apps · For educators · Learn · Lessons · Community · Download` (+ GitHub ↗ CTA, language switcher)

- Merge current "Our approach" into About or footer — it's philosophy content that doesn't need prime nav.
- "Platform" → rename "Product" (clearer internationally).
- "Apps" new item justified once showcase page exists.

### Mobile

Same items in drawer; order by audience priority: Product → Download → Learn → Lessons → Apps → For educators → Community. Add sticky "Download" CTA? Optional — test.

## Footer

Columns: Product (Product, Apps, Download, Roadmap) · Learn (Learning Center, Lesson Library, Getting Started) · Community (Community, GitHub Discussions, GitHub repo) · Legal (Privacy, Contact). Adds Roadmap + Discussions links site-wide.

## Migration notes

- `/en/platform` doesn't exist — current nav "Platform" points to `/en/product`. Just relabel.
- New routes need: HTML×2, routes.json, sitemap, _redirects, check_i18n, nav/footer on all pages (generator approach as before).
- Keep all existing URLs — no removals.
