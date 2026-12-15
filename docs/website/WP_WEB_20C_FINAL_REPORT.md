# WP-WEB-20C — Final Report: Practical Mathematics Lesson Library

Date: 2026-12-14 · Repo: `marwana201/marwanaos-website` · Branch: `preview/next-01`

## Verdict: **GO** (implementation complete, pending release authorization)

## Delivered

- `/en/lessons/` + `/nl/lessons/` hub grouped by domain (Algebra / Geometry / Functions & statistics)
- 6 bilingual, classroom-ready lessons with the full 11-part didactic structure:
  1. **Linear relationships** — taxi fares → table/graph/formula, slope & intercept in context
  2. **Solving linear equations** — balance model, step justification, error clinic
  3. **Pythagorean theorem** — see/explain/calculate progression, 3-4-5 grid proof, ladder context
  4. **Angles and geometric reasoning** — discover-then-argue-then-name cycle
  5. **Functions and graphs** — input/output machine, three representations, critical graph reading
  6. **Exploring data** — mean/median/spread, outlier effect, misleading displays, claim evaluation
- Integration: learn-hub card, footer links site-wide, lesson cross-links, sitemap 22→36, `_redirects`, routes.json (18 slugs)

## Verification summary

| Check | Result |
|---|---|
| check_i18n --strict | **47 PASS / 0 FAIL** |
| New routes local HTTP | 14/14 files 200 |
| Responsive overflow | 0 issues @1440/@390 (1 NL h1 fixed) |
| Language switcher | correct on all pages |
| Internal links | verified (hub↔lessons↔learn chain) |
| Math accuracy | verified; 1 minor cosmetic inconsistency noted |
| Screenshots | 28 in `docs/website/screenshots/wp20c/` |
| WP-20B regression | learn routes + existing pages all 200 |

## Files

- **Added:** 14 HTML pages, 28 screenshots, 5 report docs
- **Modified:** `routes.json`, `sitemap.xml`, `_redirects`, `en|nl/learn/index.html` (hub card), 22 existing HTML (footer link only)
- **Untouched:** `functions/`, GSC file, WP-20B tutorial content, desktop repo

## Git state

Nothing staged, committed, pushed, merged or deployed.

## Limitations

- Screen-reader pass not run (same as WP-16/20B).
- Functions lesson uses two example rules (2x+3 machine, 2x+1 graph) — valid but harmonizable later.
- Lessons are text-first; diagrams are described, not illustrated (consistent with site style; future: annotated figures).

## Recommended release order

1. **Release WP-20B + WP-20C together** — they form one coherent Learning Center; splitting would ship a hub card pointing at nothing.
2. Single commit covering both phases, or two commits on `preview/next-01` then one merge to `main`.
3. Post-release: resubmit sitemap in GSC; expect indexing of 14 new URLs within days–weeks.

## Next phase candidates

- **WP-WEB-20D** — community model & moderation design (per WP-20A roadmap)
- **WP-WEB-20E** — international outreach & measurement plan
- Content expansion: more lessons per domain, worksheet PDFs, video embeds
