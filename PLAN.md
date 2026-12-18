# Alex Butterfield — Portfolio Site

> **Alias**: PROJECT-PORTFOLIO
> **Last Updated**: 2026-12-18

An Astro portfolio site (static build plus a tiny Node server for the contact form) that organizes 48 project case studies around the
**Build Loop** narrative. Live at **https://alexbutterfield.com**.

---

## Current State

**Live in production** on a Replit Autoscale deployment. CI (GitHub Actions: typecheck + build on Node 24) is green.

### What's Built
- **48 case studies** in `docs/` (the source of truth), organized into 4 narrative
  pillars + origin clusters. 35 are anchor/advanced tier with a full
  `/projects/<slug>/` page; the other 13 render as expandable cards.
- **Pages:** home, `/live-execution/`, `/photography/`, `/builder/`, `/business/`,
  `/next-chapter/`, `/contact/`, `/privacy/`, `/terms/`, and a 404 page.
- **`/photography/`**: the LA Media photo/video portfolio, with a cover carousel
  (weddings / sports / portraits / travel) that drives the gallery below it.
  Works without JS and under reduced motion.
- **Content pipeline:** `scripts/sync-content.mjs` copies `docs/*.md` into the
  content collection on every build and seeds a per-project media manifest.
- **Media:** real screenshots/recordings captured by `scripts/media-capture/`,
  re-encoded to WebP/WebM by `scripts/optimize-media.mjs`. Lightbox on galleries.
- **Meta:** canonical URLs, Open Graph/Twitter tags, generated OG image
  (`scripts/make-og.mjs`), sitemap.
- **Contact form** on `/contact/`: `server/server.mjs` handles `POST /api/contact`
  and emails the inquiry plus a visitor auto-reply through AgentMail.
- **UX:** dark only (black "HUD" look), scroll reveals and count-ups gated
  on `prefers-reduced-motion`, skip link, visible focus rings. Page changes
  crossfade (cross-document view transitions) with the menu held still.
- **`/live-execution/` venue wall:** "Where I've played", 68 venues and a
  "Most played" bar list, from `src/data/venues.ts`.
- **Footer** on every page: a collaboration invite with the email.

### Test Health
- No test suite. CI runs `astro check` (typecheck) and `npm run build`, which fails
  on schema/content mismatch and on broken internal links (`scripts/check-links.mjs`);
  interactive pieces are verified by hand in a real browser.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Astro 7 |
| **Language** | TypeScript |
| **Content** | Markdown + frontmatter (content collection, Zod schema) |
| **Styling** | Hand-written CSS with design tokens (`src/styles/global.css`), self-hosted fonts |
| **Server** | `server/server.mjs`: zero-dependency Node; serves `dist/` (gzip/brotli, 404 page) + `/api/contact` (AgentMail) |
| **Client JS** | A few small inline scripts only (logo boot, reveals, lightbox, carousel) |
| **Build** | `npm run build` → sync-content → `astro build` → `dist/`; `npm run serve` runs it |
| **Plugins** | `@astrojs/sitemap` |
| **CI** | GitHub Actions |

### Build Pipeline
```
docs/*.md  ──sync──▶  src/content/projects/*.md  ──astro build──▶  dist/
```

---

## Security Posture

Mostly static. The one server route, `POST /api/contact`, validates input, has a
honeypot, rate-limits per IP, per address and overall, and keeps visitor text out of the
auto-reply so it can't be used as a spam relay. `AGENTMAIL_KEY` lives in Replit
secrets only. No database or auth, and the site sets no cookies; one sessionStorage
flag (`ab-boot`, the logo intro) is the only thing stored. The host's Google front
end sets a routing cookie (`GAESA`); `/privacy/` says so. Dependencies patched 2026-10-23 (see CHANGELOG).

---

## Roadmap

### Done
- ✅ Production domain, canonical/OG/sitemap all on alexbutterfield.com
- ✅ Real media for most projects + lightbox
- ✅ Open Graph / social meta
- ✅ Accessibility basics (skip link, focus rings, AA contrast tokens, reduced motion)
- ✅ Black HUD design, dark only (2026-12-06)
- ✅ Automated screenshot capture pipeline
- ✅ Photography section
- ✅ Design pass: warmer, more personal (2026-12-05)
- ✅ Contact form with email delivery (AgentMail)
- ✅ Visitor guidance: path picker on home, "Where to next?" on every page, header CTA (2026-12-06)
- ✅ Custom 404 page, gzip/brotli, `astro check` in CI (2026-12-17)
- ✅ Build fails on broken internal links; cross-project links fixed (2026-12-18)
- ✅ Venue wall on `/live-execution/` (2026-12-18)
- ✅ Smooth page changes; Run button previews the production build (2026-12-18)

### Next
- [ ] Resume PDF (`resumeReady` flag on `/contact/`)
- [ ] Structured data (JSON-LD Person + projects); see `SCRUM/Backlog/seo_and_performance_optimization.md`
- [ ] Faster case-study authoring; see `SCRUM/Backlog/new_case_study_addition_workflow.md`

### Later
- [ ] Search/filter across projects
- [ ] Privacy-focused analytics (e.g. Plausible)
- [ ] Writing / blog section
- [ ] Preview deploys per branch
