# PROJECT ECLIPSE — Product Truth Audit

**Source of truth:** `marwana201/MarwanaOS` desktop repo (read-only) — `RELEASE_NOTES.md` (v1.0.0, Dec 2026), `CHANGELOG.md`, `apps/` source, `docs/` reports, `assets/`.

## Release status: MarwanaOS 1.0.0 Stable (Windows x64)

Installer + portable; signed in-app updates (Ed25519 + SHA-256, backup + rollback). System requirements: Win10 1903+/Win11 x64, 4 GB RAM, ~300 MB. **Windows only** — no macOS/Linux/mobile.

## App inventory (evidence: RELEASE_NOTES + apps/ source)

### Stable in 1.0.0

| App | Source | Purpose / audience | Key capabilities | Integration | Known limits |
|---|---|---|---|---|---|
| **Desktop Shell** | shell/ | Environment: boot, draggable desktop, start menu, taskbar, command palette, widgets, quick settings | Window management for all apps | Hosts everything | — |
| **Digital Whiteboard** | `whiteboard.py`, `whiteboard_window.py` | Live lesson canvas | Pages, zoom/pan, object select + magnetic alignment, rich text, MathLive formulas, concept maps, GeoGebra Studio integration, persistent docs, true fullscreen | GeoGebra Studio, math input server | Dynamic construction geometry planned post-1.0.0 |
| **Math Studio** | `math_studio.py` | Content creation/prep | Function explorer, expressions, visuals, lesson material | Feeds whiteboard/lessons | — |
| **Settings** | `settings.py` | App/language/appearance config | Language EN/NL, app warning resets | Global | — |
| **Calculator** | `calculator.py` | Utility | Standard calc | — | — |
| **Terminal** | `terminal.py` | Utility | Shell access | — | — |
| **File Manager** | `file_manager.py` | Files | Browse/manage local files | — | — |
| **System Monitor** | `system_monitor.py` | OS utility | Resource monitoring | — | — |
| **Task Manager** | `task_manager.py` | OS utility | Process management | — | — |
| **Display Guard** | `display_guard.py` | Classroom utility | Protects screen during lessons | — | — |
| **Calendar** | `calendar.py` | Scheduling | Calendar view | Lesson Planner data | — |
| **Classroom Timer** | `classroom_timer.py` | Lesson timing | Timed activities | Classroom Mode | — |
| **Teacher Workspace** | `teacher_workspace.py` | Lesson hub | Presets, context-aware lesson controller, classroom mode/timer in one hub | Whiteboard, Planner, Library | — |
| **Notes** | `notes.py` | Note-taking | Notes app | — | — |
| **Teaching Library** | `teaching_library.py` | Materials | Categorized teaching materials | Lesson Planner | — |
| **Lesson Planner** | `lesson_planner.py` | Prep | Lesson planning workflow | Teaching Library, Whiteboard | — |
| **Math Toolbox** | `math_toolbox.py` | Math utilities | Toolbox of math helpers | Whiteboard/Studio | — |

### Beta in 1.0.0

| App | Status | Notes |
|---|---|---|
| **MarwanAI** (ex-MARWANA CHAT) | Beta | Regular app window; local AI direction; `marwanai_web`, `marwana_chat_parts/` (providers, commands, lesson_flow, attachments) |
| **MarwanaCraft** | Beta | Sandbox survival game; update-safe world saving; tangential to teaching but ships in product |
| **AI Math Animations** | Beta/integration | `math_animation_preview.py`; docs show playback/state integration reports — animation objects persist as `MarwanaMathAnimation` |

### In development (ships labeled, backend NOT public)

- **Connected** — accounts/sync; "Connect backend is not publicly hosted yet" (RELEASE_NOTES explicit)
- **My Account, MarwanaOS Share, Notifications, Chat, Workspaces**

### Planned / not shipped

- Dynamic construction geometry in whiteboard (post-1.0.0)
- macOS/Linux/mobile versions
- Public Connect backend

## Evidence assets available for website use

Real screenshots exist in desktop repo `docs/`: `wp_u2/overview_{light,dark}.png` (desktop), `wp_u3/settings_*.png`, `taskbar_8_0_proto*.png`, `marwanai/preview_01_screen.png`, `_craft_shots/`, `installer_shots*/`. **Owner must approve which are cleared for web use** (check for student data/PII before publishing).

## Website-claim risks to fix in redesign

- Homepage lists apps with statuses — verify "Math Studio = Function Explorer" naming consistency.
- Connected/Share must remain "in development" — never imply live sync.
- MarwanAI = beta, not stable.
- No macOS/Linux claims.
