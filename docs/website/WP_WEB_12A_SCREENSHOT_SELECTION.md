# WP-WEB-12A — SCREENSHOT SELECTION

**Datum:** 2026-12-12 · **Status:** shortlist voor WP-WEB-13 · **Publiek:** owner + WP-WEB-13

Alle paden relatief t.o.v. `MarwanaOS/docs/localization/screenshots_i18n06/`.

## Aanbevolen shortlist (16 EN + 10 NL)

### Kern-product (EN primair, NL voor i18n-pagina's)

| # | Bestand | Bestemming | Reden |
|---|---|---|---|
| 1 | `en_shell_win00_MarwanaOS.png` | Homepage hero / product-overview | Enige echte 1920×1080 desktop-shell EN; toont widgets + Floating Glass |
| 2 | `nl_shell_win00_MarwanaOS.png` | NL-variant homepage / i18n-showcase | Enige NL shell; directe EN↔NL vergelijking |
| 3 | `en_whiteboard_win00_MarwanaOS Whiteboard.png` | Product → Whiteboard | 1800×1102 app-venster, EN UI in webview |
| 4 | `nl_whiteboard_win00_MarwanaOS Whiteboard.png` | NL-variant | Bevestigt NL-injectie in webview |
| 5 | `en_math_studio_win02_MarwanaOS __ Math Studio.png` | Product → Math Studio | Post-fix capture, correcte EN-titel |
| 6 | `nl_math_studio_win02_MarwanaOS __ Math Studio.png` | NL-variant | — |
| 7 | `en_marwanai_win04_MarwanAI.png` | Product → MarwanAI | 1600×1000 MarwanAI-venster |
| 8 | `nl_marwanai_win04_MarwanAI.png` | NL-variant | — |
| 9 | `en_teacher_workspace_win00_MarwanaOS __ TEACHER WORKSPACE.png` | Educators | 1400×900, volledig EN |
| 10 | `nl_teacher_workspace_win00_...Teacher Workspace.png` | NL-variant | Titel blijft "Teacher Workspace" (productnaam) — correct |
| 11 | `en_teaching_library_win00_MarwanaOS __ LESMATERIAAL.png` | Educators | **LET OP:** titelbalk NL (pre-fix shot); inhoud EN. Post-fix EN-titel "Teaching Library" runtime-geverifieerd. Optioneel retake aanvragen |
| 12 | `nl_teaching_library_win00_MarwanaOS __ Lesmateriaal.png` | NL-variant | Correcte NL-titel |
| 13 | `en_file_manager_win00_MarwanaOS __ FILE MANAGER.png` | Educators / Product utilities | Volledig EN |
| 14 | `nl_file_manager_win00_MarwanaOS __ Bestandsbeheer.png` | NL-variant | Correcte NL-titel |
| 15 | `nl_calendar_win00_MarwanaOS __ Agenda.png` | Educators NL | EN-variant ontbreekt (pre-fix crash) — retake aanvragen |
| 16 | `en_settings_win00_MarwanaOS __ SETTINGS.png` | Product / documentatie | ToontVend SETTINGS-UI EN |
| 17 | `nl_settings_win00_MarwanaOS __ INSTELLINGEN.png` | NL-variant | Correcte NL-titel |
| 18 | `en_lesson_planner_win00_MarwanaOS __ LESSON PLANNER.png` | Educators | Volledig EN |
| 19 | `nl_lesson_planner_win00_MarwanaOS __ Lesplanner.png` | NL-variant | Correcte NL-titel |
| 20 | `en_math_toolbox_win00_MarwanaOS __ MATH TOOLS.png` | Educators (wiskunde) | Volledig EN |
| 21 | `nl_math_toolbox_win00_MarwanaOS __ WISKUNDE-TOOLS.png` | NL-variant | Correcte NL-titel |

### Optioneel / secundair

| Bestand | Opmerking |
|---|---|
| `en_display_guard_win00_MarwanaOS Display Guard.png` | Display Guard = utility; NL-titel niet gelokaliseerd (productnaam) — beide talen bruikbaar, Lage prioriteit |
| `nl_display_guard_win00_...png` | idem |
| `en_terminal_win00_MarwanaOS __ TERMINAL.png` | Terminal EN; NL-titel "Terminal" identiek — één variant volstaat |
| `nl_terminal_win00_MarwanaOS __ Terminal.png` | identiek |
| `en_connected_win00_Connected.png` | 19KB, bijna leeg venster — **zwak**; Connected functioneel maar visueel oninteressant. Liever een gevulde-pane-screenshot opvragen |
| `nl_connected_win00_Connected.png` | idem |
| `en_calculator_win00_MarwanaOS __ REKENMACHINE.png` | EN-run pre-fix: NL-titelbalk. Inhoud EN. Laag risicovol voor publicatie maar mismatch zichtbaar |
| `nl_calculator_win00_MarwanaOS __ Rekenmachine.png` | Correcte NL-titel |

## Afgewezen categorieën

- **Alle `win01` shell-backdrops** (35 stuks) — duplicaten van dezelfde
  desktop; `en_shell`/`nl_shell` volstaan.
- **Alle browser/Edge captures** (6 stuks: `...Devin.png`,
  `...Whiteboard _7_ and 5 more page.png`) — browser-chrome + Edge-tab
  strip, geen product-UI.
- **`en_win00_MarwanAI.png` / `en_win00_MarwanaOS Connected...png`** —
  legacy captures uit eerdere sessie; de systematische `en_marwanai_win04`
  is recenter en consistenter.
- **Dubbele captures** (bv. `math_studio_win00` vs `win02`,
  `marwanai_win01` vs `win03` vs `win04`) — zelfde venster,
  verschillende blur/moment; ééntje per oppervlak.

## Ontbrekende beelden (retake-verzoeken aan desktopworkstream)

1. **Calendar EN** — `en_calendar_win00` ontbreekt (crash pre-fix).
2. **Post-fix EN/NL app-shots** voor `teaching_library` en `calculator`
   (huidige EN-shots tonen NL-titelbalk uit pre-fix run).
3. **Connected met gevulde panes** — huidige shots zijn 19KB lege
   vensters; een screenshot met chat/teams/activity-inhoud is nodig
   voordat Connected op de site wordt getoond.
4. **Whiteboard met inhoud** — huidige shots tonen lege canvas;
   een les-/bordvoorbeeld zou sterker zijn (deskretionair).
5. **system_monitor, task_manager, notes, classroom_mode,
   classroom_timer** — geen screenshots; alleen relevant als de
   website deze features نامént.
6. **Math Animations** — expliciet excluded; geen shots gepresenteerd
   als finished product.

## Beeldstrategie-voorstel

- `assets/images/products/{app}/en|nl/` — alleen shortlisted shots
  kopiëren (WP-WEB-13), geoptimaliseerd naar WebP/JPEG ≤200KB,
  2x voor retina waar zinvol.
- Alt-teksten tweetalig in `en.json`/`nl.json` (`img.alt.*` keys).
- `loading="lazy"`, `<picture>` met EN-default; NL-pagina's verwijzen
  naar nl-varianten via routes.json-sectie.
- Geen tracking/pixels; screenshots zijn static assets onder dezelfde
  CSP (`img-src 'self'`).

## Geschiktheid voor WP-WEB-13

**PASS WITH LIMITATIONS** — de set dekt 12 van 14 surfaces in beide
talen met echte runtime-beelden; calendar-EN en twee pre-fix
EN-titelbalken zijn de enige gaten. Selectie is PUBLICATIE-GEREED
na visuele QC; geen blocker voor WP-WEB-13 om de infrastructuur te
bouwen.
