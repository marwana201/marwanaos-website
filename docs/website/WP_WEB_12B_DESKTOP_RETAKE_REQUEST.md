# WP-WEB-12B — DESKTOP RETAKE REQUEST

**Aan:** desktopworkstream (MarwanaOS repo, eigen WP)
**Van:** website-repo, WP-WEB-12A/12B
**Datum:** 2026-12-12 · **Scope:** alleen screenshots; geen code-wijzigingen
vanuit de website. Desktop-worktrees zelf autoriseren hun eigen captures.

Context: WP-DESKTOP-I18N-06 leverde 84 runtime-screenshots
(`docs/localization/screenshots_i18n06/`). Drie gaten zijn Relevant voor
de website-publicatie (WP-12A-selection).

## Verzoek 1 — Calendar in EN

**Ontbreekt:** `en_calendar_*` — de EN-run crashte pre-fix (trailing-comma
tuple-bug, sindsdien gefixt in `apps/calendar.py`).

**Gevraagd:** app-venster-capture van Calendar in EN-mode
(analoog aan `nl_calendar_win00_MarwanaOS __ Agenda.png`).

## Verzoek 2 — Teaching Library & Calculator in EN (post-fix titels)

**Probleem:** `en_teaching_library_win00_...LESMATERIAAL.png` en
`en_calculator_win00_...REKENMACHINE.png` zijn pre-fix captures: de
venster-TITELBALK toont de oude hardcoded NL-titels; de app-inhoud is
wel EN. Post-fix titels zijn runtime-geverifieerd
(`MarwanaOS // Teaching Library`, `MarwanaOS // Calculator`) maar er is
geen screenshot van.

**Gevraagd:** verse app-venster-captures in EN-mode van beide apps.

## Verzoek 3 — Connected met representatieve inhoud

**Probleem:** `en_connected_win00_Connected.png` /
`nl_connected_win00_Connected.png` zijn 19KB nagenoeg lege vensters —
Connected was functioneel maar de panes waren niet gevuld.

**Gevraagd:** captures van Connected met echte, representatieve inhoud
in EN én NL — bijv. chat-pane met een les-gerelateerde thread,
teams/workspaces-lijst, activity/notifications-pad. **Zonder
persoonsgegevens** (geen echte namen, e-mails of privé-inhoud; desno
gepseudonimiseerd of met demo-data). Only functional panes; geen
claims over features die niet af zijn.

## Niet gevraagd

- Geen Math Animations-screenshots (expliciet excluded scope).
- Geen whiteboard-met-inhoud vereist — huidige shots volstaan;
  optioneel een les-voorbeeld is “nice to have”.
- Geen system_monitor/task_manager/notes/classroom-* vereist —
  alleen als de website ze later namént.

## Opvolging

Zodra nieuwe captures bestaan: desktopworkstream documenteert ze in
`screenshots_i18n06/` (of een opvolger-map); website takes ze over in
WP-WEB-14 met dezelfde selectiediscipline als WP-WEB-12A.
