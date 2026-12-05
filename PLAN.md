# Alex Butterfield — Portfolio Site

> **Alias**: PROJECT-PORTFOLIO
> **Last Updated**: 2026-12-05

A static Astro portfolio site that organizes 48 project case studies around the
**Build Loop** narrative. Live at **https://alexbutterfield.com**.

---

## Current State

**Live in production.** CI (GitHub Actions: typecheck + build on Node 24) is green.

### What's Built
- **48 case studies** in `docs/` (the source of truth), organized into 4 narrative
  pillars + origin clusters. 36 are anchor/advanced tier with a full
  `/projects/<slug>/` page; the rest render as expandable cards.
- **Pages:** home, `/live-execution/`, `/photography/`, `/builder/`, `/business/`,
  `/next-chapter/`, `/contact/`.
- **`/photography/`**: the LA Media photo/video portfolio, with a cover carousel
  (weddings / sports / portraits / travel) that drives the gallery below it.
  Works without JS and under reduced motion.
- **Content pipeline:** `scripts/sync-content.mjs` copies `docs/*.md` into the
  content collection on every build and seeds a per-project media manifest.
- **Media:** real screenshots/recordings captured by `scripts/media-capture/`,
  re-encoded to WebP/WebM by `scripts/optimize-media.mjs`. Lightbox on galleries.
- **Meta:** canonical URLs, Open Graph/Twitter tags, generated OG image
  (`scripts/make-og.mjs`), sitemap.
- **UX:** dark (default) + light theme toggle, scroll reveals and count-ups gated
  on `prefers-reduced-motion`, skip link, visible focus rings.

### Test Health
- No test suite. `astro build` fails on schema/content mismatch, which acts as a
  compile-time check; interactive pieces are verified by hand in a real browser.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Astro 7 |
| **Language** | TypeScript |
| **Content** | Markdown + frontmatter (content collection, Zod schema) |
| **Styling** | Hand-written CSS with design tokens (`src/styles/global.css`), system fonts |
| **Client JS** | A few small inline scripts only (theme, reveals, lightbox, carousel) |
| **Build** | `npm run build` → sync-content → `astro build` → static `dist/` |
| **Plugins** | `@astrojs/sitemap` |
| **CI** | GitHub Actions |

### Build Pipeline
```
docs/*.md  ──sync──▶  src/content/projects/*.md  ──astro build──▶  dist/
```

---

## Security Posture

Static site: no server, database, auth, forms, or cookies. Theme preference is
the only thing stored (localStorage). Dependencies patched 2026-10-23 (see
CHANGELOG).

---

## Roadmap

### Done
- ✅ Production domain, canonical/OG/sitemap all on alexbutterfield.com
- ✅ Real media for most projects + lightbox
- ✅ Open Graph / social meta
- ✅ Accessibility basics (skip link, focus rings, AA contrast tokens, reduced motion)
- ✅ Dark/light theme toggle
- ✅ Automated screenshot capture pipeline
- ✅ Photography section

### Next
- [ ] Design pass: make the site feel more personal and less like a dashboard
- [ ] Custom 404 page
- [ ] Resume PDF (`resumeReady` flag on `/contact/`)
- [ ] Structured data (JSON-LD Person + projects); see `SCRUM/Backlog/seo_and_performance_optimization.md`
- [ ] Faster case-study authoring; see `SCRUM/Backlog/new_case_study_addition_workflow.md`

### Later
- [ ] Search/filter across projects
- [ ] Privacy-focused analytics (e.g. Plausible)
- [ ] Writing / blog section
- [ ] Preview deploys per branch
