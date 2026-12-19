# PROJECT ECLIPSE — Screenshot Inventory

**Status:** INVENTORY ONLY — nothing copied to repo, nothing published. Candidates copied to `C:\Users\marwa\AppData\Local\Temp\eclipse-proto\assets\` solely for local design review.
**All items flagged OWNER REVIEW** — PII/student-data/content check required before any web use.

## Tier 1 — Homepage candidates

| File (desktop repo) | App/subject | Shows | Size | PII risk | Recommendation | Placement |
|---|---|---|---|---|---|---|
| `docs/taskbar_8_0_proto_full.png` | Full desktop | 1920×1080 full environment: wallpaper, icons, taskbar | High res | **Check:** wallpaper/icons could contain personal names/files | Hero main shot (C) or FIG.01 (A) | Homepage hero |
| `docs/wp_u2/overview_light.png` | Desktop overview | 775×800 light theme | Med | Low-med — verify no personal files | Hero alternative; pair with dark | Homepage hero |
| `docs/wp_u2/overview_dark.png` | Desktop overview | 775×800 dark theme | Med | Same | Dark-theme section / toggle demo | Homepage or dark section |
| `docs/marwanai/preview_01_screen.png` | MarwanAI | 1536×864 app window | High | **Check:** chat content could contain test prompts/names | MarwanAI showcase card | Apps page / homepage card |
| `tools/qa_artifacts/lesson24a/p3_animatie.png` | Whiteboard + animation | Lesson whiteboard mid-animation | Med | **Check:** lesson content/test data | Whiteboard showcase | Homepage showcase |
| `tools/qa_artifacts/animation_preview/04d_label_layout.png` | AI Math Animation | Animation labels/layout | Med | Low | AI Animations card | Homepage card / apps |

## Tier 2 — Apps page candidates

| File | App | Notes |
|---|---|---|
| `docs/wp_u3/settings_{light,dark}_*.png` (8 files, 1175×825) | Settings | Light+dark pairs — good for theme showcase; verify content |
| `tools/_accept_27/20_real_workspace.png`, `_accept_shot_desktop*.png` | Desktop/Workspace | Real workspace captures — check recency vs. 1.0.0 |
| `docs/_craft_shots/*.png` (4) | MarwanaCraft | Beta game — optional, only if MarwanaCraft gets showcase |
| `docs/installer_shots*/` | Installer | Could support download page — likely clean UI shots |
| `assets/wallpaper.png` | Wallpaper | 1536×1024 — brand asset, probably safe |
| `assets/boot/marwanaos_logo.png`, `icons/marwanaos_512.png` | Logo/icon | Safe brand assets |

## Tier 3 — Not recommended for web

- `tools/math_vision_battery/cases/*.png` (~76 files) — math recognition test inputs, not product UI.
- `tools/qa_artifacts/lesson24a/debug/*` — debug overlays, internal.
- `docs/connected/ui_dedup_*` — Connected is in-development; marketing it visually contradicts honest-status.

## Gaps requiring NEW captures (owner or I can attempt)

- **Math Studio** — no dedicated screenshot found; needed for apps page.
- **Lesson Planner / Teaching Library / Teacher Workspace** — no clear shots found.
- **Whiteboard clean states** (empty canvas, formula editing, concept map) — current shots are mid-lesson QA captures.
- **Classroom Mode / Timer / Display Guard** — no shots.
- Recommendation: a dedicated screenshot session post-1.0.0 with staged demo content (no real student data) would fill Tier-2 gaps. Owner decision whether to schedule.

## Rules for use

- Prefer light+dark pairs to demonstrate theme support.
- Crop to app window where possible; consistent aspect ratios.
- Caption every image on site with app name + status.
- Re-verify PII at publish time, not just inventory time.
