# WP-WEB-14 — SCREENSHOT QC REPORT

**Datum:** 2026-12-12 · **Bron:** `MarwanaOS/docs/localization/screenshots_i18n06/` (84 PNG's)
**Eindoordeel: BLOCKED voor publicatie** — zie §4.

## 1. Wat is geverifieerd (automatisch + capture-bewijs)

| Controle | Methode | Resultaat |
|---|---|---|
| PNG-integriteit | PIL verify + full decode, alle 84 | ✅ 84/84 geldig, 0 corrupt |
| Resolutie/formaat | PIL metadata | ✅ 588×825 t/m 1938×1098 |
| Venster-TITEL (taalbewijs) | Win32 `GetWindowText` live tijdens capture, logs `_verify_en/nl.log`, `_titles_en.log` | ✅ per bestand vastgelegd |
| Bestandsnaam ↔ run-consistentie | inventarisatie WP-12A | ✅ 40 EN / 42 NL / 2 legacy |
| Dubbele/lege captures | metadata + bestandsgrootte | ✅ 35 backdrop-dupes, 6 browser-captures, 2×19KB lege Connected |

## 2. Wat NIET kan worden geverifieerd in deze omgeving

**Pixel-inhoud.** Het model achter deze agent ondersteunt geen
beeldweergave (`read` op PNG → "Images not shown"). Daardoor is
het **onmogelijk om daadwerkelijk te inspecteren**:

- of de getoonde UI-taal correct is (behalve titelbalk via API);
- of er debug--elementen, clutter of error-states zichtbaar zijn;
- of er **persoonsgegevens** in beeld zijn (file manager-filelijsten,
  terminal--output, desktop-widgets met echte data,.browser-tabs);
- of de beeldkwaliteit/publistiek Presentabel is.

De spec (@3, "Bestandsnamen en capture-logs zijn onvoldoende als
enige publicatiebewijs"; @12 BLOCKED-criterium) eistfeitelijke
inspectie. Die is hier **technisch niet beschikbaar** — geen
OCR-tooling (pytesseract/easyocr/tesseract afwezig), geen
beeldmodel.

## 3. Risicobeoordeling per shortlisted oppervlakte

| Oppervlak | Privacy-risico | Opmerking |
|---|---|---|
| `en/nl_shell` (desktop) | **MIDDEN** | Toont echte desktop: widgets/taskbar kunnen persoonlijke data bevatten |
| `whiteboard`, `math_studio`, `marwanai` (webview) | LAAG-MIDDEN | Frisse app-starte, lege canvas; webview-UI is product-UI, maar inhoud niet pixel-geverifieerd |
| `teacher_workspace`, `teaching_library` | LAAG-MIDDEN | Lege/default states waarschijnlijk; NL-versie van teaching_library getiteld "Lesmateriaal" |
| `file_manager` | **HOOG** | Toont per definitie het filesystem van de gebruiker — namen paden |
| `terminal` | **HOOG** | Toont shell-Output/paden |
| `settings`, `lesson_planner`, `math_toolbox`, `calculator`, `calendar`, `display_guard` | LAAG | Standaardvensters, minimale data |
| `connected` | LAAG (maar leeg) | 19KB lege vensters — publicatie zinloos |

## 4. Goedgekeurd vs afgewezen

**Goedgekeurd voor publicatie:** *géén* — de QC-gate is niet gehaald.

**Afgewezen/gebened: alle 84** voor directe publicatie, conform spec.

**Klaar voor owner-QC** (kleinsterisico-eerst, zie
`WP_WEB_12A_SCREENSHOT_SELECTION.md` voor de volledige shortlist):

1. `en_settings` / `nl_settings` —_laagste risico_
2. `en_lesson_planner` / `nl_lesson_planner`
3. `en_math_toolbox` / `nl_math_toolbox`
4. `nl_calendar` (EN ontbreekt → retake)
5. `en_display_guard` / `nl_display_guard`
6. `en/nl_whiteboard`, `en/nl_math_studio`, `en/nl_marwanai` (webview-productbeelden)
7. `en/nl_teacher_workspace`, `nl_teaching_library`
8. `en/nl_shell` (eerst controleren op widget-inhoud)
9. `en/nl_file_manager`, `en/nl_terminal` — **eerst retake met
   neutrale demo-inhoud aanvragen** (huidige shots te privacy-gevoelig)

## 5. Alternatieven om de gate te passeren

1. **Owner-QC (aanbevolen):** eigenaar leest de shortlist-map visueel
   (15–30 min) en keurt per bestand goed/af. Snelste, veiligste weg.
2. **Vision-capable agent-pass:** herhaal WP-WEB-14 in een
   omgeving waar beeldmodellen beschikbaar zijn.
3. **OCR-hulp:** Windows.Media.Ocr of Tesseract installeren om in
   elk geval de zichtbare UI-taal te verifiëren — privacy-oordeel
   blijft dan nog steeds bij de owner.

## 6. Conclusie

De screenshots zijn **authentiek en intact**, maar
**publicatie is geblokkeerd** omdat taal-inhoud en privacy niet
feitelijk visueel zijn vastgesteld — exact zoals de spec §12
voorschrijft (BLOCKED).

---

## 7. OWNER-QC UITKOMST (2026-12-12) — publicatie-gate HAALBAAR

Eigenaar heeft de 27-kandidaat shortlist visueel beoordeeld.

**GOEDGEKEURD (23 bestanden):**
settings, lesson-planner, math-toolbox, display-guard, whiteboard,
math-studio, teacher-workspace, desktop-shell, file-manager, terminal
(EN+NL waar beschikbaar) + nl_calendar, nl_calculator,
nl_teaching_library.

**AFGEKEURD (4):**
- `en_marwanai_win04` + `nl_marwanai_win04` — bleken Whiteboard-
  vensters, geen MarwanAI → MarwanAI-beeld ontbreekt (retake).
- `en_teaching_library_win00` — NL-titelbalk (pre-fix).
- `en_calculator_win00` — NL-titelbalk (pre-fix).

**Opmerking desktop-shell:** owner bevestigde dat de shell-shot de
feitelijke desktop is — correct, het is de flagship-productafbeelding.

**Gepubliceerd:** 23 bestanden in `assets/images/products/{app}/{en,nl}/`
(desktop als geoptimaliseerde JPEG 1600px/~143KB; overige PNG's
17–91KB). EN-productpagina: 10 captures; NL-productpagina: 13
(catalogus is per taal volledig voor wat de app in die taal toont).
