# PROJECT ECLIPSE Phase 1 — Website Audit

**Repo:** `marwana201/marwanaos-website` @ `preview/next-01` (`3d02ef2`) · **Production:** marwanaos-website.pages.dev

## Inventory

**Pages per locale (EN + NL, 9 each):** index, product, educators, community, download, getting-started, privacy + learn/ (hub + 3 tutorials) + lessons/ (hub + 6 lessons). Root legacy copies of the 9 core pages also exist (older EN variants, publicly reachable via clean-URL redirects).

**Not present:** Roadmap page, About page, Terms/legal beyond privacy, investor page (designed only), screenshots gallery, changelog page.

## Architecture

- **HTML:** 45 static files, hand-optimized single-line markup, no framework, no build step. Pages are self-contained; shared chrome duplicated per file (nav/footer inline in each).
- **CSS:** single `styles.css` (~250 lines, minified-ish), design tokens via CSS vars (`--bg`, `--ink`, `--blue-*`, `--line`, `--radius`, `--shadow`), "Elegant Floating Glass" aesthetic: frosted header, gradient text, soft shadows, Manrope/DM Sans/Georgia mix.
- **JS:** `script.js` (mobile nav, lang-switch mount) + `assets/i18n/` route map powering the language switcher; Pages Functions only for `/les/<token>` (WP-SHARE) — untouched.
- **i18n:** `routes.json` canonical route map; NL slugs are translated (e.g. `data-ontdekken`); checker `tools/check_i18n.py --strict` = 47 PASS.

## SEO & infra

- sitemap.xml: 36 URLs with hreflang alternates; canonical per page; OG/Twitter meta; robots.txt; `_redirects` clean-URL + `/learn`/`/lessons` 301s; `_headers` strict CSP + security headers; GSC verification file; Cloudflare Web Analytics beacon on all pages.

## Strengths

1. Honest-status content culture ("beta", "in development" labels) — rare and trustworthy.
2. Complete bilingual parity with real translated slugs.
3. Didactic content depth (12 lessons/tutorials) most edtech sites lack.
4. Zero-build static site = fast, cheap, resilient.
5. SEO/i18n infrastructure is genuinely solid.

## Weaknesses / gaps

1. **No product visuals** — zero real screenshots of MarwanaOS anywhere on the site; visitors cannot see the product. Biggest gap.
2. **Duplicated chrome** — nav/footer copied into 45 files; any redesign = 45-file sweep (mitigated by generators used previously, but fragile).
3. **Legacy root pages** — 9 older EN files still publicly reachable; drift risk vs. `en/` versions.
4. **No Roadmap/About/Changelog** — ECLIPSE needs a credible place to live.
5. **Homepage is text-card heavy** — good structure but visually uniform; no hero product shot, no app showcase.
6. **Mobile nav** is a simple toggle list — works, but no mega-menu potential for a larger IA.
7. **No structured data** (SoftwareApplication/FAQ schema) — missed rich-result opportunity.
8. Dark mode: none (light-only theme).

## Outdated/risky content

- Homepage ecosystem section already lists apps with honest statuses — good, but verify each claim against PRODUCT_TRUTH_AUDIT before redesign copy.
- "View the project on GitHub" points to desktop repo; website repo/community not linked in nav (community page links Discussions, but nav GitHub CTA goes to `MarwanaOS` repo issues context).
