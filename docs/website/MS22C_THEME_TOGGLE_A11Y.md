# MS-22C — Theme Toggle Accessibility Fix

**Status: `READY FOR REVIEW`** — local commit only; no push, no merge, no deploy.
**Branch:** `visual-polish-ms22` (base `80527ec`)

## Changed files

| File | Change |
|---|---|
| `assets/eclipse.js` | `sync()` now sets dynamic `aria-label` + `title` from i18n; re-syncs when `MarwanaI18n.ready` resolves |
| `assets/i18n/en.json` | `+common.theme_switch_to_dark` = "Switch to dark theme", `+common.theme_switch_to_light` = "Switch to light theme" |
| `assets/i18n/nl.json` | `+common.theme_switch_to_dark` = "Schakel naar donker thema", `+common.theme_switch_to_light` = "Schakel naar licht thema" |
| `docs/website/MS22C_THEME_TOGGLE_A11Y.md` | This report |

## Exact change

The theme-toggle already had `aria-pressed` and a `.theme-label` span, but the label is `display:none` in the compact/icon-only presentation — removing it from the accessibility tree and leaving the button **nameless**. `sync()` (which already ran on load and on every toggle) now also computes the *action* label from the existing `documentElement.dataset.theme` state — no second theme state introduced:

- light active → `aria-label`/`title` = "Switch to dark theme" / "Schakel naar donker thema"
- dark active → "Switch to light theme" / "Schakel naar licht thema"

Strings come from the existing i18n catalogs (`window.MarwanaI18n.t`), keyed off `<html lang>` — no hardcoded Dutch in shared JS. Fallback (i18n unavailable) is English only. `i18n.ready.then(sync)` re-applies localized labels once catalogs finish loading. `title` was added because the icon-only button otherwise gives mouse users no affordance hint; CDP confirms `aria-label` wins the accessible-name computation (`title` superseded, no double naming).

## Verification (Playwright + CDP, real Chromium)

| Check | Result |
|---|---|
| Light theme EN/NL aria-label | "Switch to dark theme" / "Schakel naar donker thema" — PASS |
| Dark theme EN/NL aria-label | "Switch to light theme" / "Schakel naar licht thema" — PASS |
| Label flips on click | immediate (`aria-pressed` + label + theme all sync) — PASS |
| Keyboard reachable | reached via Tab (11th stop), `BUTTON.theme-toggle` — PASS |
| Focus indicator | `outline: solid 3px rgb(123,167,221)` on `:focus-visible` — PASS |
| AX tree (CDP `Accessibility.getPartialAXTree`) | role=button, computed name **"Switch to light theme"** from `aria-label` — PASS |
| Visual regression | toggle rect identical (40×34 icon-only ≥1241px; 36×34 mobile; labelled variant in wrap zone unchanged); wrapH 68/70/118 identical to MS-22 after-state; 0 overflow — PASS |
| `check_i18n.py` | **49/49 PASS** (key parity EN/NL maintained) |
| JS errors | none (only expected blocked Cloudflare RUM beacon offline) |

## Before / after accessible names

- **Before:** `aria-label` absent; `.theme-label` `display:none` → computed name **empty** (button announced as unnamed "button").
- **After:** computed name = action label, localized, live-updating.

## Remaining notes

- `title` tooltip now also appears in the wrapped-header zone where the text label is visible — slight redundancy, harmless and accurate.
- PR #9, production, and all MS-22 styling untouched. Only the 3 code files + this report changed.
