# PROJECT MARWANA STORE — Website Update Report

**Status:** local implementation complete, awaiting owner review
**Scope:** website-only changes; no git actions, no deployment, no release assets touched.
**Date:** local session, Phase continuation after PROJECT ECLIPSE 2B/2B.1.

---

## 1. Files changed

| File | Change |
|---|---|
| `en/download.html` | New "Where MarwanaOS is heading next" section (Store vs GitHub compare cards + micro-note); FAQ "How do updates work?" + JSON-LD FAQ answer mention Store-managed updates |
| `download.html` (legacy EN) | Same changes as `en/download.html` |
| `nl/download.html` | Dutch mirror of the above ("Waar MarwanaOS heen gaat", NL copy, NL FAQ + JSON-LD) |
| `en/product.html` | New "On the horizon / Two projects, one product" section with ECLIPSE + Marwana Store eco-cards |
| `nl/product.html` | Dutch mirror ("In aanmars / Twee projecten, één product") |
| `product.html` (legacy EN) | Same as `en/product.html` |
| `index.html`, `en/index.html` | New "Marwana Store — In preparation" eco-card in the ecosystem grid |
| `nl/index.html` | Dutch mirror card ("In voorbereiding") |

No new files were created; all additions reuse existing components (`eco-card`, `compare-card`, `compare-grid`, `section-alt`, `status-pill status-planned`, `micro-note`).

## 2. Roadmap entries added

- **Product pages (EN + NL + legacy):** a dedicated "Two projects, one product" section presenting **MarwanaOS ECLIPSE** (design discovery) and **Marwana Store / PROJECT MARWANA STORE** (In preparation) as two parallel, clearly labeled tracks with no invented dependency or date.
- **Homepage ecosystem grids (EN + NL):** compact "Marwana Store — In preparation" card stating: planned MSIX-based Microsoft Store edition, future primary download channel, first release fully free, Windows x64 first, ARM64 later, GitHub remains the alternative, not yet available.
- **Download pages (EN + NL + legacy):** "Where MarwanaOS is heading next" compare section — Microsoft Store (Planned: MSIX, free first release, x64 first/ARM64 later, not yet available, certification + account prep required) vs GitHub (Available now: installer + portable ZIP, signed in-app updater with backup/rollback). Micro-note states the two channels use **different update processes** (Store-managed vs MarwanaOS updater) and commits to no release date.

## 3. NL/EN parity

- Titles: "Microsoft Store Distribution" (EN) / "Microsoft Store-distributie" concept carried as "Marwana Store / PROJECT MARWANA STORE" in both languages; status labels localized: Planned/In preparation → Gepland/In voorbereiding.
- All roadmap, download-section, FAQ and JSON-LD content exists in both languages with matching technical claims (MSIX, free, x64→ARM64, certification dependency, no date, no percentage).
- ECLIPSE remains a separate project entry in both languages — no invented relationship to Marwana Store.

## 4. Claims discipline (verified)

Every Store mention includes at least one guard phrase: "planned / in preparation", "not yet available", "no release date committed", or "depends on technical validation, organization and account preparation, and Microsoft certification." No badges, screenshots, dates, percentages, or "available in Store" claims were added. MarwanAI Beta and in-development markers untouched.

## 5. Tests performed

- `python tools/check_i18n.py` → **47 checks: 47 PASS, 0 WARN, 0 FAIL** (includes sitemap route validation).
- Rendered-DOM audit via Playwright on local server (`http://127.0.0.1:8931`): all 7 touched pages × 4 viewports (390/768/1024/1440) → **0px horizontal overflow everywhere**; Store content present on every page.
- Screenshots captured at `C:\Users\marwa\AppData\Local\Temp\store-proto\shots\` (12 PNGs, 1440 + 390 widths, EN + NL).

## 6. Evidence / screenshots

- `…\Temp\store-proto\shots\{en,nl}-{download,product,home}-{390,1440}.png` — viewport screenshots (top of page). Note: model could not visually inspect PNGs in this session; verification was DOM/overflow-based. Recommend owner eyeball pass.

## 7. Open points for owner

1. **Naming:** I used "Marwana Store" as the public-facing card title (project name "PROJECT MARWANA STORE" kept verbatim inside copy). If the owner prefers the literal "Microsoft Store Distribution" title on cards, it's a one-line change per file.
2. **Legacy pages:** `index.html`, `product.html`, `download.html` at repo root mirror the `en/` versions — kept in sync; confirm these are still served or slated for redirect.
3. **No Microsoft branding assets** were added (per guideline caution) — text-only presentation. If a compliant "Get it from Microsoft Store"-style badge is desired later, it needs the official badge asset + brand-guideline check, and only once the app is actually published.
4. **Roadmap page:** none exists as a dedicated route; roadmap content lives on product/homepage/download pages. If a `/roadmap` page is wanted, that's a separate IA decision.

## 8. Readiness

Changes are **ready for owner review**. All boundaries respected: local files only, no commits, no pushes, no deployments, no release/tag changes, no Store listing created.
