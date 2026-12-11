# WP-WEB-05 — Product Status Matrix

Bronnen: GitHub Release `v1.0.0-beta.5` (public, 2026-12-03), desktop app_registry (read-only),
WP-PREVIEW-09 evaluatie van `1.0.0-preview.1`. Statussen volgens WP-taxonomie.

| Product | Status | Bewijs |
|---|---|---|
| **Desktop Shell** | Available in beta | beta.5 release notes: "Custom Windows shell: animated boot, draggable desktop, start menu, taskbar, command palette, window overview, notification center, quick settings" + widgets + en/nl |
| **Whiteboard** | Available in beta | beta.5 notes: pages, zoom/pan, magnetic alignment, MathLive, lesson mode, persistent docs. Dynamic geometry = post-beta.5 → Planned |
| **Math Studio** | Available in beta | beta.5 notes: structured blocks, LaTeX, step-by-step solving, undo/redo, autosave, PDF export |
| **Teacher Workspace** | Available in beta | beta.5 notes: presets, lesson controller, classroom timer/mode |
| **Teaching Library** | Available in beta | beta.5 notes: categorized materials, favorites, metadata, notes |
| **Lesson Planner** | Available in beta | getting-started + app registry; onderdeel van Teacher Workspace-suite |
| **Math animations & toolbox** | Available in preview | Commit `eb80456` (2026-12-11, ná beta.5) — alleen in `1.0.0-preview.1`, nog niet gepubliceerd |
| **Connected** | In development | beta.5 notes "Connected Accounts (Preview)": sign-in/workspaces/chat/share geïmplementeerd + security-reviewed, maar **backend not publicly hosted**; WP-09: auth-gate correct, login vereist |
| **MARWANA CHAT** | In development | Owner: "bewust in ontwikkeling, wordt vernieuwd"; WP-05/09: NOT TESTED — IN DEVELOPMENT |
| **MarwanAI** | In development | beta.5 notes: AI-features optioneel, vereisen lokale Ollama of API key; owner herbouwt |
| **Stable 1.0.0** | Planned | Geen stable release uitgebracht; beta.5 is prerelease |
| **Whiteboard dynamic geometry** | Planned | beta.5 notes: "planned for a post-beta.5 enhancement" |
| **Cloud document sync** | Planned | beta.5 notes: "Whiteboard documents persist locally; cloud sync is not available" |
| **macOS / Linux** | Planned | beta.5 notes: Windows x64 only (ARM64 via emulation, beperkt getest) |

## Gebruikte statuslabels op de site

- `Available in beta` (amber `.status-beta`) — in beta.5.
- `Available in preview` (groen `.status-preview`) — in `1.0.0-preview.1`, nog niet als release gepubliceerd.
- `In development` (blauw `.status-dev`) — actief, niet algemeen beschikbaar.
- `Planned` (grijs `.status-planned`) — roadmap zonder voltooiingsclaim.
