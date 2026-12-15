# WP-WEB-20B-R — Release Readiness & Independent Validation

Date: 2026-12-15 · Repo: `marwana201/marwanaos-website` · Branch: `preview/next-01`
Scope: validation only — **no staging, commits, pushes, merges or deployments performed**.

## Verdict: **READY WITH LIMITATIONS**

The WP-20B (and WP-20C) content is technically sound and fully verified. Two owner-level items must be resolved before release: (1) a `functions/` divergence on `main` vs the local untracked copy, and (2) a scope decision — release 20B alone or 20B+20C together.

---

## 1. Git preflight

| Item | State |
|---|---|
| Active branch | `preview/next-01` |
| preview HEAD | `f99f87f` (GSC verification file) |
| main HEAD | `09a7fa2` — **moved ahead since WP-20B** |
| merge-base(preview, main) | `f99f87f` = preview HEAD → preview has **no unpushed commits**; all 20B/20C work is uncommitted |
| Working tree | 18 modified + 39 untracked entries |

### ⚠️ Critical finding: `main` advanced via WP-SHARE (2026-12-13)

Two merge commits landed on `main` **directly**, not via preview:

- `13d318c` merge(share): Cloudflare Pages functions for MarwanaOS Share
- `09a7fa2` merge(share): Render cold-start waking page (WP-SHARE-20)

`main` now **tracks `functions/`** (3 files). The local working tree has an **untracked, stale `functions/`** copy:

| File | vs `main` |
|---|---|
| `functions/les-api/[[path]].js` | identical (CRLF only) |
| `functions/les-app/[[path]].js` | identical (CRLF only) |
| `functions/les/[token].js` | **DIFFERS** — local is pre-WP-SHARE-20 (191 lines); main has waking-page logic (248 lines) |

**Consequence:** `git checkout main` / `git merge` in *this* working tree will fail with "untracked working tree files would be overwritten". The stale local file must not be committed (it would revert WP-SHARE-20).

**Mitigation (no `functions/` changes needed):** perform the release merge in a separate `git worktree` — the working tree and its `functions/` stay untouched.

### Diff preview↔main (website files)

`git diff main...HEAD` on website content = **empty** (preview is ancestor). All website changes live in the working tree only.

## 2. File inventory

### Modified (18) — all within 20B+20C scope

`_redirects`, `assets/i18n/routes.json`, `sitemap.xml`, `tools/check_i18n.py`, and 14 locale HTML files (`en|nl/{index,product,educators,community,download,getting-started,privacy}.html`) — nav `Learn` link + footer `Learn`/`Lessons` links only.

### New (untracked, in scope)

- `en/learn/` (4 files), `nl/learn/` (4 files) — WP-20B
- `en/lessons/` (7 files), `nl/lessons/` (7 files) — WP-20C
- `docs/website/WP_WEB_20B_*.md` (5), `WP_WEB_20C_*.md` (5)
- `docs/website/screenshots/` — **44 files, 15 MB** (QA evidence; recommend excluding from repo)

### Untracked, OUT of release scope

- `functions/` — must never be staged
- `docs/website/WP_WEB_{17B,18*,19A*,20A*}_*.md` — earlier-phase docs, owner decision whether to commit
- `google2a1856eb07fe3356.html` — already released (tracked on main via f99f87f/e8e47a1)

### Unexpected changes

None detected. Every modified file maps to the 20B/20C plan.

## 3. Independent code review

| Check | Result |
|---|---|
| routes.json | valid JSON, 18 slugs, correct file/url pairs |
| check_i18n.py | `rglob` fix correct — nested paths map to clean URLs |
| _redirects | `/learn`, `/learn.html`, `/lessons`, `/lessons.html` → 301, appended after existing rules (order safe) |
| sitemap.xml | well-formed XML, 36 unique HTTPS URLs, hreflang alternates on all |
| Internal links | **0 broken** across all locale HTML (automated check) |
| Duplicate metadata | none — canonicals unique per page |
| Unused code | none introduced |
| i18n integration | `data-page` + routes.json mechanism verified live |

## 4. Preview/local validation

Cloudflare preview branch still at `f99f87f` — **does not contain 20B/20C** (uncommitted). Validation therefore ran on a local static server (`python -m http.server`); clean-URL resolution was verified by file existence + the proven Pages mechanism (`.html` → extensionless 200, same as existing pages).

| Test | Result |
|---|---|
| All 30 non-index page files | 200 (`.html` form) |
| `/en/learn/`, `/nl/learn/`, `/en/lessons/`, `/nl/lessons/` (index) | 200 |
| check_i18n --strict | **47 PASS / 0 FAIL** |
| Console errors (8-page sample) | **0** |
| Nav `Learn` link | present on all pages |
| Footer links | 10 per page incl. Learn + Lessons |
| Language switcher | populated, reciprocal hrefs verified |

## 5. SEO validation

- Sitemap: **36 unique URLs**, valid `urlset`, `application/xml`, alternates en/nl/x-default on every entry, `lastmod=2026-12-14` on new entries.
- Canonicals: self-referencing per locale, verified on learn + lessons samples.
- hreflang: reciprocal pairs confirmed (`/en/learn/start` ↔ `/nl/learn/start`).
- robots.txt: unchanged, `Allow: /` + sitemap reference.
- `/learn` + `/lessons` root redirects configured.
- BreadcrumbList JSON-LD present on all new pages.

## 6. Didactic control (independent re-check of the 3 tutorials)

| Tutorial | Verdict | Notes |
|---|---|---|
| Getting Started | **PASS** | Accurate scope (verified features only), honest "in development" labels, realistic first scenario |
| Whiteboard Basics | **PASS** | Pages-as-phases structure sound; MathLive/concept maps are real features; taxi example mathematically consistent (€3+€2x, y=2x+3) |
| Visualizations | **PASS** | Full didactic frame; predict→reveal→contextualize is sound pedagogy; exit ticket €10+€0.50/GB → y=0.5x+10 correct; misconceptions accurate |

No ungrounded product claims; MarwanAI marked in-development. Math content consistent with WP-20C accuracy report.

## 7. Visual/technical tests

- Playwright/Edge screenshots: 16 (20B) + 28 (20C) in `docs/website/screenshots/`.
- Overflow @1440px: 0 issues on all new pages.
- Overflow @390px: 0 issues after NL h1 fix (`data-ontdekken` reworded).
- Regression: all 14 original routes + learn/lessons routes serve correctly; existing pages only gained nav/footer links.

## 8. Release plan (proposal — NOT executed)

### Recommended scope: **WP-20B + WP-20C together**

Rationale: learn-hub card + footer links reference `/lessons/`; shipping 20B alone leaves the card pointing at a 404 until 20C lands. If owner prefers strict 20B-only, the lessons files can be excluded — but footer/hub references to `/lessons/` must then also be reverted (not recommended).

### Files in release

- `en/learn/`, `nl/learn/`, `en/lessons/`, `nl/lessons/` (28 HTML)
- `assets/i18n/routes.json`, `sitemap.xml`, `_redirects`, `tools/check_i18n.py`
- 14 top-level locale HTML (nav/footer links only)
- `docs/website/WP_WEB_20{B,C}_*.md` (10 reports) — optional but consistent with prior phases

### Files excluded

- `functions/` (never)
- `docs/website/screenshots/` — 15 MB QA artifacts; recommend keeping out of the site repo (or move to a docs/assets location later)
- Older untracked docs (17B/18/19A/20A) — separate owner decision
- Desktop repo — untouched

### Commit structure (on `preview/next-01`)

1. `feat(website): add Learning Center with bilingual tutorials (WP-20B)`
2. `feat(website): add practical mathematics lesson library (WP-20C)`
3. `docs(website): WP-20B/20C reports` (optional, or fold into 1–2)

Then: `git push origin preview/next-01` → validate preview URL → merge to `main`.

### Merge method — REQUIRED workaround for `functions/`

Do **not** `git checkout main` in this working tree. Instead:

```
git worktree add ../marwanaos-main-merge main
cd ../marwanaos-main-merge
git merge --no-ff preview/next-01
git push origin main
git worktree remove ../marwanaos-main-merge   (after push)
```

This keeps the local `functions/` untouched and avoids the untracked-file conflict entirely. Alternatively the owner may first reconcile `functions/les/[token].js` (update to main's version) — owner's call, not ours.

### Preview validation (after push)

Test on `https://preview-next-21.marwanaos-website.pages.dev/`… correction: `https://preview-next-01.marwanaos-website.pages.dev/`:

- All 36 clean URLs → 200
- `/learn`, `/lessons` → 301 → `/en/...`
- sitemap.xml → 36 URLs
- Spot-check hreflang + lang switcher

### Production validation

Same 36 URLs on `https://marwanaos-website.pages.dev/` + regression on `/`, `/en/`, `/nl/`.

### Rollback strategy

- Cloudflare Pages keeps previous deployments → instant rollback via dashboard "Rollback" or redeploy of prior commit.
- Git-level: `git revert -m 1 <merge-sha>` on main restores prior state cleanly.
- Risk of rollback ≈ zero: additive static content only; no backend, no redirects removed.

### Risk analysis

| Risk | Level | Mitigation |
|---|---|---|
| `functions/` untracked divergence blocks main checkout | **HIGH if ignored** | worktree merge (planned) |
| Clean-URL reliance for nested paths | LOW | proven Pages mechanism; `.html` fallback 200 |
| Sitemap growth 14→36 URLs | LOW | valid XML verified; GSC re-crawl normal |
|| Stale local functions file accidentally committed | LOW | explicit exclusion; pre-commit `git status` check |
| 15 MB screenshots bloating repo | LOW | excluded from release |

## 9. Open items for owner

1. **`functions/les/[token].js` divergence** — stale local copy vs WP-SHARE-20 on main. Decide: update local copy to main's version, or leave and always merge via worktree.
2. **Release scope** — 20B+20C together (recommended) or 20B only.
3. **Docs/screenshots policy** — commit reports? exclude screenshots?
4. **Older untracked docs** (17B/18/19A/20A) — commit for completeness or leave?

## 10. Status

**READY WITH LIMITATIONS** — content verified and releasable; release blocked only on the `functions/` divergence decision and scope confirmation. Awaiting explicit authorization.
