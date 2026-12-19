# PROJECT ECLIPSE — Application Showcase Plan

New `/en/apps/` + `/nl/apps/` page: the definitive product inventory. This is where ECLIPSE's honesty model becomes a feature.

## Page structure

1. **Header** — "Everything MarwanaOS ships — and what's coming." Status legend: Stable / Beta / In development.
2. **Filterable grid** (or anchored groups) by domain:

### Group: Create & Prepare (Stable)
- **Math Studio** — function explorer, expressions, visuals → feeds lessons
- **Math Toolbox** — math utility helpers
- **Lesson Planner** — lesson prep workflow
- **Teaching Library** — categorized materials
- **Notes** — note-taking

### Group: Teach & Present (Stable)
- **Digital Whiteboard** — pages, MathLive, concept maps, GeoGebra, fullscreen
- **Teacher Workspace** — lesson hub: presets + controller + classroom mode/timer
- **Classroom Timer** + **Classroom Mode** — lesson timing/classroom control
- **Display Guard** — screen protection during lessons

### Group: System & Utility (Stable)
- Desktop Shell, Calculator, Terminal, File Manager, System Monitor, Task Manager, Settings, Calendar

### Group: Beta
- **MarwanAI** — AI-assisted teaching workflows (labeled beta)
- **AI Math Animations** — animated math explanations
- **MarwanaCraft** — sandbox game (labeled beta; explain it's a bonus, not core)

### Group: In development
- Connected, My Account, MarwanaOS Share, Notifications, Chat, Workspaces — "ships labeled; backend not yet public"

3. **Each app card/spec:** name, status pill, 1–2 sentence purpose, audience, key features (3–5), integration notes, screenshot where available.

## Showcase mechanics

- **Screenshot policy:** use real captures from desktop repo `docs/` after owner approval + PII check. Priority shots: desktop overview (light+dark), whiteboard with formula, Math Studio, Teacher Workspace, MarwanAI.
- **Fallback:** apps without cleared screenshots get a styled "spec plate" (icon + status + specs) — never fake UI.
- **Status is the differentiator:** the honest Stable/Beta/In-dev labeling IS the brand; present it as a trust feature ("we tell you exactly what works").

## Relationship to other pages

- `/product` links to `/apps` for inventory; `/apps` links back for story.
- Homepage ecosystem section → `/apps` (don't duplicate full inventory on home).
- `/educators` links to relevant app anchors (e.g., `#whiteboard`).

## Content volume estimate

~18 app entries × ~80 words EN + NL = manageable single-page or 3 sub-pages (Create / Teach / System) if it gets long. Recommend single page with sticky group nav.
