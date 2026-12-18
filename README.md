# PROJECT-PORTFOLIO

Source for my portfolio site — a static [Astro](https://astro.build) site that
organizes 48 project case studies around one idea, the **Build Loop**: I start
by *doing* something (running an event, cutting a photo gallery, hitting a lift,
hunting a job), hit the same friction twice, and build the tool the second time.

Live site: **https://alexbutterfield.com**

`site` in `portfolio-site/astro.config.mjs` must stay on that domain — canonical
tags, `og:url` and the sitemap are all generated from it.

## Layout

```
docs/            # Case-study source of truth (one markdown file per project)
portfolio-site/  # The Astro site — reads docs/ at build time
```

`docs/` is the single source of truth. `portfolio-site/scripts/sync-content.mjs`
copies each doc into the Astro content collection at build time, so the two
directories are one unit — the site won't have its case studies without `docs/`
beside it.

## Build

```bash
cd portfolio-site
npm install
npm run build      # sync-content, astro build → dist/, then the link check
npm run dev        # Astro dev server with live reload
npm run serve      # the production server on dist/ (what the live site runs)
```

In Replit, the Run button builds and serves the production site on port 5000;
see [`replit.md`](replit.md).

Ships zero client JavaScript beyond a few tiny inline scripts (logo boot
sequence, scroll reveals, a lightbox, the photo carousel). Page changes use
CSS cross-document view transitions (no router). Self-hosted fonts, no
framework runtime. Media is
committed as optimized WebP/WebM; `scripts/optimize-media.mjs` downscales and
re-encodes anything the capture harness produces.

## Notes

- **Before changing things, read [`FINDINGS.md`](FINDINGS.md)**: house rules
  (contact email, design system) and gotchas found in earlier passes.

- **Pages:** `/live-execution/`, `/photography/`, `/builder/`, `/business/`,
  `/next-chapter/`, `/contact/`, `/privacy/`, `/terms/`, a 404 page, plus a
  `/projects/<slug>/` page for each of the 35 anchor/advanced case studies.
- `/photography/` is the LA Media photo/video portfolio. Its images are
  committed WebP under `portfolio-site/public/photography/`, resized and
  re-encoded from the live LA Media site's own photo set (see
  `portfolio-site/scripts/build-photography.sh`); the curated list, alt text
  and real pixel dimensions live in `portfolio-site/src/data/photography.ts`.
- Most of the underlying project repos are private; they're shown here via
  screenshots, recordings, and — where deployed — public demo links.
- This repo tracks the portfolio itself over time, not the individual projects.
