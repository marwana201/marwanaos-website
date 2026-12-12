# WP-WEB-12A — SCREENSHOT INVENTORY

**Datum:** 2026-12-12 · **Bron:** `MarwanaOS/docs/localization/screenshots_i18n06/`
(desktop-repo, read-only) · **Totaal:** 84 PNG's + 5 logbestanden (89 files)

## Methode & eerlijke beperkingen

- Taal is afgeleid uit bestandsnaam **plus** de werkelijke window titles
  uit de capture-logs (`_verify_en/nl.log`, `_titles_en.log`) — de
  titelbalk is visueel bewijs van de actieve taalweergave.
- Beeldinhoud is **niet** pixel-voor-pixel geïnspecteerd (geen
  beeldherkenning in deze omgeving); beoordeling is op basis van
  metadata, resolutie, bestandsgrootte, capture-context en titels.
  Selectie vereist visuele QC door de owner of WP-WEB-13.
- `win00` = app-venster; `win01` = 1920×1080 shell-backdrop (de desktop
  achter het venster); `win02+` = additional/duplicate captures.

## Taal-verdeling

| Taal | Aantal |
|---|---|
| EN (en_*) | 40 |
| NL (nl_*) | 42 |
| Onbekend (2 legacy `en_win00_*`) | 2 |

## Bekende taal-anomalieën in de set

1. `en_calculator_win00_...REKENMACHINE.png` en
   `en_teaching_library_win00_...LESMATERIAAL.png` — EN-run **vóór** de
   titel-fixes: titelbalk toont NL-hardcode, app-inhoud is EN.
   Post-fix titels runtime-geverifieerd (`MarwanaOS // Calculator`,
   `MarwanaOS // Teaching Library`) maar zonder nieuwe screenshot.
2. `en_calendar_*` — **ontbreekt** (calendar crashte pre-fix in EN-run;
   NL-shot bestaat wél: `nl_calendar_win00_...Agenda.png`).
3. Browser/Edge-vensters (`...Devin.png`, `...Edge.png`) zijn
   browser-chrome, geen product-UI → consistent afgewezen.
4. `system_monitor`, `task_manager`, `notes`, `classroom_mode`,
   `classroom_timer` — **geen screenshots** (alleen titel-verificatie).

## Volledige inventaris (84 bestanden)

| Bestand | Oppervlak | Taal | Type | Res. | Grootte |
|---|---|---|---|---|---|
| en_calculator_win00_MarwanaOS __ REKENMACHINE.png | en | Calculator | app-window | 588x825 | 22 |
| en_calculator_win01_MarwanaOS.png | en | Calculator | shell-backdrop | 1920x1080 | 1501 |
| en_connected_win00_Connected.png | en | Connected | app-window | 1475x950 | 19 |
| en_connected_win01_MarwanaOS.png | en | Connected | shell-backdrop | 1920x1080 | 270 |
| en_display_guard_win00_MarwanaOS Display Guard.png | en | Display Guard | app-window | 900x712 | 31 |
| en_display_guard_win01_MarwanaOS.png | en | Display Guard | shell-backdrop | 1920x1080 | 1358 |
| en_file_manager_win00_MarwanaOS __ FILE MANAGER.png | en | File Manager | app-window | 1225x800 | 37 |
| en_file_manager_win01_MarwanaOS.png | en | File Manager | shell-backdrop | 1920x1080 | 909 |
| en_lesson_planner_win00_MarwanaOS __ LESSON PLANNER.png | en | Lesson Planner | app-window | 1200x825 | 29 |
| en_lesson_planner_win01_MarwanaOS.png | en | Lesson Planner | shell-backdrop | 1920x1080 | 842 |
| en_marwanai_win00_MarwanaOS.png | en | MarwanAI | shell-backdrop | 1920x1080 | 2152 |
| en_marwanai_win00_Whiteboard MarwanaOS - Devin.png | en | MarwanAI | browser/edge | 1938x1098 | 223 |
| en_marwanai_win01_MarwanaOS Whiteboard _7_ and 5 more page.png | en | MarwanAI | app-window | 1168x1081 | 146 |
| en_marwanai_win02_MarwanaOS.png | en | MarwanAI | shell-backdrop | 1920x1080 | 202 |
| en_marwanai_win03_MarwanaOS Whiteboard.png | en | MarwanAI | app-window | 1800x1102 | 91 |
| en_marwanai_win04_MarwanAI.png | en | MarwanAI | app-window | 1600x1000 | 77 |
| en_math_studio_win00_MarwanAI.png | en | Math Studio | app-window | 1600x1000 | 130 |
| en_math_studio_win00_MarwanaOS __ MATH STUDIO.png | en | Math Studio | app-window | 1700x1005 | 29 |
| en_math_studio_win01_MarwanaOS Whiteboard.png | en | Math Studio | app-window | 1800x1102 | 91 |
| en_math_studio_win01_MarwanaOS.png | en | Math Studio | shell-backdrop | 1920x1080 | 105 |
| en_math_studio_win02_MarwanaOS __ Math Studio.png | en | Math Studio | app-window | 1700x1005 | 27 |
| en_math_studio_win03_MarwanaOS.png | en | Math Studio | shell-backdrop | 1920x1080 | 118 |
| en_math_studio_win04_MarwanaOS Whiteboard _7_ and 5 more page.png | en | Math Studio | app-window | 1168x1081 | 149 |
| en_math_studio_win05_Whiteboard MarwanaOS - Devin.png | en | Math Studio | browser/edge | 1938x1098 | 224 |
| en_math_toolbox_win00_MarwanaOS __ MATH TOOLS.png | en | Math Toolbox | app-window | 1025x800 | 25 |
| en_math_toolbox_win01_MarwanaOS.png | en | Math Toolbox | shell-backdrop | 1920x1080 | 1124 |
| en_settings_win00_MarwanaOS __ SETTINGS.png | en | Settings | app-window | 1175x825 | 59 |
| en_settings_win01_MarwanaOS.png | en | Settings | shell-backdrop | 1920x1080 | 977 |
| en_shell_win00_MarwanaOS.png | en | Desktop shell | shell-backdrop | 1920x1080 | 2149 |
| en_teacher_workspace_win00_MarwanaOS __ TEACHER WORKSPACE.png | en | Teacher Workspace | app-window | 1400x900 | 40 |
| en_teacher_workspace_win01_MarwanaOS.png | en | Teacher Workspace | shell-backdrop | 1920x1080 | 501 |
| en_teaching_library_win00_MarwanaOS __ LESMATERIAAL.png | en | Teaching Library | app-window | 1250x825 | 21 |
| en_teaching_library_win01_MarwanaOS.png | en | Teaching Library | shell-backdrop | 1920x1080 | 845 |
| en_terminal_win00_MarwanaOS __ TERMINAL.png | en | Terminal | app-window | 1075x700 | 17 |
| en_terminal_win01_MarwanaOS.png | en | Terminal | shell-backdrop | 1920x1080 | 1121 |
| en_whiteboard_win00_MarwanaOS Whiteboard.png | en | Whiteboard | app-window | 1800x1102 | 91 |
| en_whiteboard_win00_MarwanaOS.png | en | Whiteboard | shell-backdrop | 1920x1080 | 2207 |
| en_whiteboard_win01_MarwanaOS.png | en | Whiteboard | shell-backdrop | 1920x1080 | 122 |
| en_whiteboard_win02_MarwanaOS Whiteboard _7_ and 5 more page.png | en | Whiteboard | app-window | 1168x1081 | 163 |
| en_whiteboard_win03_Whiteboard MarwanaOS - Devin.png | en | Whiteboard | browser/edge | 1938x1098 | 223 |
| en_win00_MarwanAI.png | ? | ? | ? | 1280x800 | 80 |
| en_win00_MarwanaOS Connected _9_ _22_ _1_ and 5 m.png | ? | ? | ? | 934x865 | 121 |
| nl_calculator_win00_MarwanaOS __ Rekenmachine.png | nl | Calculator | app-window | 588x825 | 22 |
| nl_calculator_win01_MarwanaOS.png | nl | Calculator | shell-backdrop | 1920x1080 | 1525 |
| nl_calendar_win00_MarwanaOS __ Agenda.png | nl | Calendar | app-window | 1100x800 | 25 |
| nl_calendar_win01_MarwanaOS.png | nl | Calendar | shell-backdrop | 1920x1080 | 1042 |
| nl_connected_win00_Connected.png | nl | Connected | app-window | 1475x950 | 19 |
| nl_connected_win01_MarwanaOS.png | nl | Connected | shell-backdrop | 1920x1080 | 376 |
| nl_display_guard_win00_MarwanaOS Display Guard.png | nl | Display Guard | app-window | 900x712 | 32 |
| nl_display_guard_win01_MarwanaOS.png | nl | Display Guard | shell-backdrop | 1920x1080 | 1276 |
| nl_file_manager_win00_MarwanaOS __ Bestandsbeheer.png | nl | File Manager | app-window | 1225x800 | 38 |
| nl_file_manager_win01_MarwanaOS.png | nl | File Manager | shell-backdrop | 1920x1080 | 877 |
| nl_lesson_planner_win00_MarwanaOS __ Lesplanner.png | nl | Lesson Planner | app-window | 1200x825 | 27 |
| nl_lesson_planner_win01_MarwanaOS.png | nl | Lesson Planner | shell-backdrop | 1920x1080 | 892 |
| nl_marwanai_win00_MarwanaOS.png | nl | MarwanAI | shell-backdrop | 1920x1080 | 2152 |
| nl_marwanai_win00_Whiteboard MarwanaOS - Devin.png | nl | MarwanAI | browser/edge | 1938x1098 | 269 |
| nl_marwanai_win01_MarwanaOS Whiteboard _7_ and 5 more page.png | nl | MarwanAI | app-window | 1168x1081 | 138 |
| nl_marwanai_win02_MarwanaOS.png | nl | MarwanAI | shell-backdrop | 1920x1080 | 231 |
| nl_marwanai_win03_MarwanaOS Whiteboard.png | nl | MarwanAI | app-window | 1800x1102 | 80 |
| nl_marwanai_win04_MarwanAI.png | nl | MarwanAI | app-window | 1600x1000 | 67 |
| nl_math_studio_win00_MarwanAI.png | nl | Math Studio | app-window | 1600x1000 | 123 |
| nl_math_studio_win00_MarwanaOS __ Math Studio.png | nl | Math Studio | app-window | 1700x1005 | 28 |
| nl_math_studio_win01_MarwanaOS Whiteboard.png | nl | Math Studio | app-window | 1800x1102 | 78 |
| nl_math_studio_win01_MarwanaOS.png | nl | Math Studio | shell-backdrop | 1920x1080 | 100 |
| nl_math_studio_win02_MarwanaOS __ Math Studio.png | nl | Math Studio | app-window | 1700x1005 | 28 |
| nl_math_studio_win03_MarwanaOS.png | nl | Math Studio | shell-backdrop | 1920x1080 | 87 |
| nl_math_studio_win04_MarwanaOS Whiteboard _7_ and 5 more page.png | nl | Math Studio | app-window | 1168x1081 | 140 |
| nl_math_studio_win05_Whiteboard MarwanaOS - Devin.png | nl | Math Studio | browser/edge | 1938x1098 | 270 |
| nl_math_toolbox_win00_MarwanaOS __ WISKUNDE-TOOLS.png | nl | Math Toolbox | app-window | 1025x800 | 26 |
| nl_math_toolbox_win01_MarwanaOS.png | nl | Math Toolbox | shell-backdrop | 1920x1080 | 1071 |
| nl_settings_win00_MarwanaOS __ INSTELLINGEN.png | nl | Settings | app-window | 1175x825 | 60 |
| nl_settings_win01_MarwanaOS.png | nl | Settings | shell-backdrop | 1920x1080 | 888 |
| nl_shell_win00_MarwanaOS.png | nl | Desktop shell | shell-backdrop | 1920x1080 | 2149 |
| nl_teacher_workspace_win00_MarwanaOS __ Teacher Workspace.png | nl | Teacher Workspace | app-window | 1400x900 | 40 |
| nl_teacher_workspace_win01_MarwanaOS.png | nl | Teacher Workspace | shell-backdrop | 1920x1080 | 587 |
| nl_teaching_library_win00_MarwanaOS __ Lesmateriaal.png | nl | Teaching Library | app-window | 1250x825 | 21 |
| nl_teaching_library_win01_MarwanaOS.png | nl | Teaching Library | shell-backdrop | 1920x1080 | 777 |
| nl_terminal_win00_MarwanaOS __ Terminal.png | nl | Terminal | app-window | 1075x700 | 17 |
| nl_terminal_win01_MarwanaOS.png | nl | Terminal | shell-backdrop | 1920x1080 | 1183 |
| nl_whiteboard_win00_MarwanaOS Whiteboard.png | nl | Whiteboard | app-window | 1800x1102 | 80 |
| nl_whiteboard_win00_MarwanaOS.png | nl | Whiteboard | shell-backdrop | 1920x1080 | 2149 |
| nl_whiteboard_win01_MarwanaOS.png | nl | Whiteboard | shell-backdrop | 1920x1080 | 265 |
| nl_whiteboard_win02_MarwanaOS Whiteboard _7_ and 5 more page.png | nl | Whiteboard | app-window | 1168x1081 | 154 |
| nl_whiteboard_win03_Whiteboard MarwanaOS - Devin.png | nl | Whiteboard | browser/edge | 1938x1098 | 269 |

## Productie-relevante subsets

- **App-vensters (publiceerbaar):** 41 bestanden, 17–60KB,
  588×825 t/m 1800×1102.
- **Shell-backdrops:** 35 bestanden, ~0.1–2.2MB, 1920×1080 — grotendeels
  duplicaten van dezelfde desktop; alleen `en_shell`/`nl_shell` hebben
  independently value.
- **Browser/Edge:** 6 bestanden — afgewezen.
- **Legacy/unknown:** 2 bestanden (`en_win00_MarwanAI.png`,
  `en_win00_MarwanaOS Connected...png`) — earlier-session captures,
  bruikbaar maar verouderd t.o.v. de systematische set.
