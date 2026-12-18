# Running the portfolio

This repository's Astro site lives in `portfolio-site/`; the top-level `docs/`
directory supplies its case-study content during each build.

- **Run button / preview pane (`Start application` workflow):**
  `cd portfolio-site && npm run build && PORT=5000 node server/server.mjs`.
  It serves the production build on port 5000, the same server and files as
  alexbutterfield.com, so page changes and loading look like the live site.
  Code edits show up after Stop → Run (it rebuilds each start).
- **Live reload while editing (`Dev server (live reload)` workflow):**
  `cd portfolio-site && npm run dev -- --host 0.0.0.0 --port 5000`. Astro's dev
  server loads pages in pieces, so page changes look rougher than the real site;
  judge loading and transitions on the Run button instead. Both use port 5000:
  run one at a time. `npm run dev` sets `ASTRO_DEV_BACKGROUND=0` so the workflow
  stays in the foreground.
- **Production build:** `cd portfolio-site && npm run build` (syncs `docs/`,
  builds, then fails on broken internal links via `scripts/check-links.mjs`).
- **Deployment (Autoscale):** builds with `npm run build`, then runs
  `node server/server.mjs`, which serves `portfolio-site/dist` and the contact
  form's `POST /api/contact` (needs the `AGENTMAIL_KEY` secret on the
  deployment). See `PLAN.md` and `FINDINGS.md` for details.
- **Ports in `.replit`:** 5000 (preview), 5001 and 3999 (spare, for local test
  servers). Use one of those rather than a new port, or Replit adds a mapping.
