# PROJECT ECLIPSE — Phase 2B Owner Review

## What to review

The evolved homepage is live on the local preview. Compare against production https://marwanaos-website.pages.dev/ to judge the "evolution, not replacement" requirement.

### Preview URLs (local server on port 8931)

- English: http://127.0.0.1:8931/en/
- Dutch: http://127.0.0.1:8931/nl/
- Legacy root: http://127.0.0.1:8931/

If the server stopped: `python -m http.server 8931` from the repo root.

### Theme toggle

Top-right "◐ Light/Dark theme" button next to the language switch. First visit follows your OS setting; manual choice persists.

### Automated screenshots (Playwright, light+dark, 1440px + 390px)

`C:\Users\marwa\AppData\Local\Temp\eclipse-proto\shots2b\` — `en-1440-top.png`, `en-dark-1440-top.png`, `en-1440.png` (full page), `en-390*.png`, `nl-*.png`, `root-dark-1440.png`.

## Checklist for your review

- [ ] Does it still feel like **MarwanaOS** (identity retained)?
- [ ] Does the real desktop screenshot in the hero read as premium, not stock?
- [ ] NL copy length/layout acceptable everywhere?
- [ ] Dark theme pleasant — no neon/glow issues?
- [ ] Mobile (390px) deliberately composed, not compressed?
- [ ] Status labels honest (Stable/Beta/In development)?
- [ ] ECLIPSE preview appropriately humble (no fake roadmap)?
- [ ] Anything that feels generic-SaaS and should be dialed back?

## Known items needing your decision

1. **MarwanAI card image** — currently shows math-toolbox capture. Keep, or wait for a dedicated MarwanAI screenshot?
2. **Fonts** — Newsreader italic accents + JetBrains Mono labels: keep both, or reduce to one?
3. **Status strip** (17/3/6 numbers) — accurate per audit; keep on homepage?
4. **Workflow section** — is the 4-step narrative (Plan→Build→Present→Organize) the right story?
5. **Release path** — after approval: commit on preview branch → Cloudflare preview → your visual check → merge to main?

## Verification summary

47/47 i18n+SEO checks PASS · 0 overflow @390/768/1024/1440 ×3 routes ×2 themes · toggle+persist verified · all 7 images load · fonts loaded · only localhost beacon CORS noise · **no git actions taken**.

**STOP — awaiting your review before Phase 2C.**
