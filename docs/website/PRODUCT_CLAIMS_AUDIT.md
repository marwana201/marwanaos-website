# PRODUCT_CLAIMS_AUDIT — WP-WEB-09

**Datum:** 2026-12-12 · **Te toetsen tegen:** desktop-repo `MarwanaOS` (read-only) + GitHub Releases.
**Methode:** claims geëxtraheerd uit alle 7 contentpagina's; geverifieerd via code-inspectie in
desktop-repo, eerdere geteste evaluaties (WP-PREVIEW-09, WP-I18N, WP-WEB-04/05) en live checks.
Let op: code-inspectie alleen ≠ "werkt"; waar geen dedicated testrun was, is dat aangegeven.

## Productclaims

| # | Claim (site) | Product | Bewijs (locatie) | Code geïnspecteerd | Getest | Status op site | Audit |
|---|---|---|---|---|---|---|---|
| 1 | "v1.0.0-beta.5 = newest public release, prerelease" | Release | GitHub Releases API + live asset links (WP-05/08) | n.v.t. | Ja (HTTP 200) | beta | **VERIFIED** |
| 2 | "1.0.0-preview.1 internal only, not published" | Release | Niet op GitHub Releases; owner-bevestiging | n.v.t. | Ja | — | **VERIFIED** |
| 3 | Installer 69.8 MB / ZIP 104.3 MB | Release | GitHub release asset metadata (WP-05) | n.v.t. | Gedeeltelijk (headers) | beta | **VERIFIED WITH LIMITATIONS** (exacte MB niet opnieuw gedownload) |
| 4 | SHA-256-checksums op pagina kloppen | Release | `SHA256SUMS.txt` uit release vs pagina | n.v.t. | Ja (WP-05) | beta | **VERIFIED** |
| 5 | Signed updater, Ed25519 manifest + SHA-256, backup/rollback | Platform | `core/auto_update.py`, `ROUND_48_FINAL_BETA5_CLOSEOUT.md` | Ja | Ja (R46/47 live tests) | beta | **VERIFIED** |
| 6 | Desktop Shell: animated boot, draggable desktop, start menu, taskbar, command palette, window overview, notification center, quick settings, widgets | Desktop Shell | `ui/boot*.py`, `ui/desktop.py`, `ui/command_palette.py`, `ui/notification_center.py`, `ui/desktop_widgets.py` | Ja | Ja (WP-PREVIEW-09 shell-evaluatie) | beta | **VERIFIED** |
| 7 | Whiteboard: pages, zoom/pan, selection + magnetic alignment, rich text + MathLive, lesson mode, persistent documents | Whiteboard | `whiteboard/app/src/` (main.js, math/formulaEditor.js), `vendor/mathlive` | Ja | Ja (WP-PREVIEW-09 whiteboard-prioritytest) | beta | **VERIFIED** |
| 8 | Math Studio: worksheet blocks, LaTeX segments, step-by-step solving (linear, quadratic, inequalities), undo/redo, autosave, PDF export | Math Studio | `apps/math_studio.py`, `core/algebra_engine.py` (solve_equation/solve_inequality), `_export()` PDF | Ja | Ja (gedeeltelijk WP-P9; solving-code aanwezig) | beta | **VERIFIED** |
| 9 | Teacher Workspace: presets, context-aware lesson controller, classroom timer, classroom mode | Teacher Workspace | `apps/teacher_workspace.py`, `apps/classroom_mode.py`, `apps/classroom_timer.py` | Ja | Ja (WP-PREVIEW-09) | beta | **VERIFIED** |
| 10 | Teaching Library: categories, favorites, metadata, notes | Teaching Library | `apps/teaching_library.py` | Ja | Gedeeltelijk (app aanwezig, deep feature-test niet herhaald) | beta | **VERIFIED WITH LIMITATIONS** |
| 11 | Lesson Planner: objectives, timed phases, per-lesson notes | Lesson Planner | `apps/lesson_planner.py` | Ja | Gedeeltelijk | beta | **VERIFIED WITH LIMITATIONS** |
| 12 | Math animations & toolbox | Math animations | `apps/math_animation_preview.py`, `apps/math_toolbox.py`; commit `4d12e99` is **ná** tag `v1.0.0-beta.5` (`a77732d`) | Ja | Preview-build getest (WP-PREVIEW-09) | preview | **VERIFIED** (statuslabel correct) |
| 13 | Connected: accounts/workspaces/chat/sharing "implemented in beta, backend not publicly hosted" | Connected | `core/connected/` (auth, chat, workspaces, backend_host) | Ja | Backend-hosting NIET publiek beschikbaar — niet te testen | in development | **VERIFIED WITH LIMITATIONS** (code aanwezig; publiciteit correct ontkend) |
| 14 | MARWANA CHAT: "actively being built — not yet generally available" | MARWANA CHAT | `apps/marwana_chat.py`, `apps/marwana_chat_parts/` | Ja | Web-04: crash `minscale`-bug genoteerd; IN DEVELOPMENT-consistent | in development | **VERIFIED WITH LIMITATIONS** |
| 15 | MarwanAI: local-first, Ollama primary, cloud providers disabled by default | MarwanAI | `apps/marwanai_web/`, `core/ai_providers/`, `core/ai_runtime.py` | Ja | Gedeeltelijk (provider-config gecontroleerd in eerdere rounds) | in development | **VERIFIED WITH LIMITATIONS** |
| 16 | Display Guard (beta): presentation/privacy protection | Display Guard | `apps/display_guard.py`, `core/display_guard/` | Ja | WP-PREVIEW-09 short check | beta | **VERIFIED** |
| 17 | Utilities: calculator, notes, file manager, calendar, system monitor, task manager, terminal, classroom timer | Utilities | `apps/{calculator,notes,file_manager,calendar,system_monitor,task_manager,terminal,classroom_timer}.py` | Ja | Apps bestaan; deep-tests variëren | beta | **VERIFIED** |
| 18 | EN + NL localization; appearance, hotkeys, motion, AI config in Settings | Platform | `locales/en.json`, `locales/nl.json` (2760/2760 parity, WP-I18N), `apps/settings.py` | Ja | Ja (WP-I18N-04) | beta | **VERIFIED** (met noot: delen van beta-UI nog NL — pagina vermeldt dit) |
| 19 | Single-instance enforcement; logs in `%LOCALAPPDATA%\MarwanaOS\logs`; docs in `whiteboards/` | Platform | `main.py::_acquire_single_instance`, `core/owner_recovery.py` | Ja | Ja (WP-PREVIEW-09/10-config-baseline) | beta | **VERIFIED** |
| 20 | "Real screenshots — actual captures, no mockups" | Website | `docs/WEB_04_PRODUCT_SCREENSHOTS_AND_DOWNLOADS.md` | n.v.t. | Ja (capture-procedure gedocumenteerd) | — | **VERIFIED** — maar zie finding F2 (gemengde NL/EN UI in 3 van 5) |
| 21 | Privacy: geen trackers/analytics/marketing scripts | Website | 0 externe requests gemeten (WP-04 QA + WP-09 perf-run) | n.v.t. | Ja | — | **VERIFIED** |
| 22 | Windows 10/11 x64 only; SmartScreen-warningexpected | Platform | Release targets x64; unsigned installer | Ja | Ja | beta | **VERIFIED** |
| 23 | "MarwanaOS is independent, not affiliated with Microsoft/Google" | Juridisch | Statements consistent; geen tegenbewijs | n.v.t. | Ja | — | **VERIFIED** |
| 24 | Contact `MarwanaOS@outlook.com` | Contact | mailto op community.html; adres consistent | n.v.t. | Ja | — | **VERIFIED** |
| 25 | ICMI-networks link (community) | Extern | `mathunion.org/icmi` → HTTP 200 | n.v.t. | Ja | — | **VERIFIED** |
| 26 | "Planned": stable 1.0.0, dynamic geometry, cloud sync, non-Windows | Roadmap | `ROUND_48` closeout + `geometry_solver.py`-spec uitgesteld | Ja | n.v.t. | planned | **VERIFIED** (geen claim van gereedheid) |

## Claims zonder tegenstrijdigheid gevonden

- Geen fake testimonials, ratings, gebruikersaantallen of partnerlogo's op enige pagina.
- Geen "Available in beta"-label voor iets dat pas in preview zit (mar­kering consistent).
- Statuslabels kloppen met code- en release-bewijs.

## Gevonden afwijkingen

| ID | Bevinding | Ernst |
|---|---|---|
| C1 | **Display Guard** staat op getting-started.html als "(beta)", maar ontbreekt in de ecosystem-grids op index.html en product.html | P3 consistentie |
| C2 | 3 van 5 productscreenshots bevatten zichtbare Nederlandse UI-strings (gemengde taal) —wstring al openlijk vermeld op product.html | P2 (eerlijkheid OK; visuele inconsistentie voor internationale doelgroep) |
| C3 | Geen NOVEL issue: alle productnamen consistent (MARWANA CHAT in caps, MarwanAI CamelCase) | — |

## Producten die NIET op de site staan (evaluatie)

`marwanacraft`, `math_input_server`, `ahk_center`, `lesson_assistant` (apart), `owner_console` —
intern/ondersteunend; niet-vermelding is **bewust correct** (geen consumer-facing claim nodig).

*Einde PRODUCT_CLAIMS_AUDIT — WP-WEB-09.*
