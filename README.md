# MarwanaOS International Website

A standalone, static website for the MarwanaOS project. It is intentionally separate from the MarwanaOS desktop application repository.

## Contents

- `index.html` — landing page
- `product.html` — product overview
- `educators.html` — page for mathematics educators
- `community.html` — community and feedback
- `privacy.html` — initial privacy notice
- `styles.css`, `script.js`, `assets/` — design and interaction (fonts are self-hosted in `assets/fonts/`)
- `_headers` — security headers for Cloudflare Pages (including a Content Security Policy)

## Run locally

No build step or package manager is required.

1. Extract the project.
2. Open `index.html` in a browser, or serve this directory with any static HTTP server.
3. Check all pages and links before publishing.

## Free deployment with Cloudflare Pages

1. Create a **separate, public or private GitHub repository** for this website: `marwana201/marwanaos-website`.
2. Push the contents of this folder to the repository root.
3. In Cloudflare, open **Workers & Pages** and create a Pages project connected to that repository.
4. Choose **Direct Upload** only if you prefer manual deployments, or connect Git for automatic deployments.
5. For this plain static site, use the repository root as the build directory, leave the build command empty, and use `/` as the output directory.
6. Deploy. Cloudflare will provide a `*.pages.dev` address and HTTPS.
7. Add a custom domain later only if you decide to purchase one.

Cloudflare's free-plan limits and terms can change. Check the current plan before relying on any particular quota.

## Before public launch

- Review every product statement against the actual current release.
- Replace the generic project contact route with a project-controlled contact address if one is created.
- Review the privacy notice and hosting provider's data practices.
- Check external links, accessibility, mobile layout and spelling.
- Add screenshots from the actual application only when they are current and approved for public use.
- Do not claim school, university, association or teacher endorsements without explicit permission.
- Do not add analytics, mailing-list forms or embedded third-party media without reviewing privacy implications.

## Design direction

Elegant Floating Glass meets Scientific Minimalism: cool off-white surfaces, restrained MarwanaOS blue (`#568DD1`), calm typography, mathematical visual cues and low-motion interactions. The site uses CSS-drawn conceptual product previews rather than fabricated screenshots. DM Sans and Manrope are self-hosted (latin and latin-ext subsets) so the site makes no third-party font requests.

## Project status

This is a first website implementation. It is not yet deployed and does not create or configure a GitHub repository or Cloudflare account.
