# PROJECT ECLIPSE — i18n & SEO Audit

## Current state (verified healthy)

- **Parity:** 9 core pages × 2 locales + learn/lessons subtrees; `check_i18n --strict` = 47 PASS/0 FAIL.
- **Canonical:** per-page absolute canonical to `marwanaos-website.pages.dev`.
- **Hreflang:** en/nl/x-default alternates on every page.
- **Sitemap:** 36 URLs, valid XML, includes alternates.
- **Redirects:** `/` → `/en/`; `/learn`, `/lessons` → EN hubs; clean-URL `.html` handling via Pages.
- **Meta:** title/description/OG/Twitter per page; OG image shared.
- **robots.txt** + GSC verification file present.
- **Analytics:** cookieless beacon, CSP-clean.

## Gaps to fix in redesign

1. **No structured data** — add `SoftwareApplication` schema on product/download pages (name, OS=Windows, applicationCategory=EducationalApplication, offers price=0? — proprietary freeware? verify license before claiming price) and `FAQPage` on getting-started/download if Q&A format fits. `Course`/`LearningResource` schema on lessons is a stretch — skip unless genuinely course-like.
2. **OG images** — single shared `og-image.png`; per-page OG images (lesson-specific) would improve social shares. Low priority.
3. **Legacy root pages** — 9 older EN files publicly reachable; they have their own canonicals? Verify they canonicalize to `/en/` versions or risk duplicate content. **Action:** audit + either canonical-fix or redirect.
4. **NL slug inconsistency** — NL lessons use translated slugs (good for NL SEO) but means NL URLs aren't literal translations; already handled via routes.json — keep.
5. **New routes needed:** `/apps/`, `/roadmap/` (+ optional `/about/`) → routes.json, sitemap, _redirects, nav/footer all 45+ pages, check_i18n update.
6. **Language switcher** — verify it covers new routes (routes.json drives it).
7. **Trailing-slash consistency** — clean URLs enforced by Pages; ensure internal links use consistent form.

## SEO opportunities (redesign)

- Apps page targets "marwanaos apps / math whiteboard software" queries — write copy for search intent, not just showcase.
- Lesson pages already rank-worthy; add `Article` schema? Optional.
- Roadmap page targets "marwanaos roadmap / eclipse" branded queries — keep indexable.
- Ensure new pages get unique title/description EN+NL.

## Risks

- Don't break the 47-check i18n suite — run `--strict` after every content batch.
- Sitemap must stay in sync (validator checks this).
- Any new external links (screenshots/CDN) must respect CSP (`img-src 'self' data:` currently — self-hosted screenshots only, or extend CSP deliberately).
