# Alex Butterfield — Portfolio Site

An Astro site (static build plus a small Node server for the contact form)
organizing 48 project case studies around the **Build Loop**
narrative. Repos stay private; projects are shown via media (screenshots/GIFs/
recordings) and, where deployed, public demo URLs.

## How it works

- **Content source of truth:** `../docs/*.md` (the 48 case-study docs). They are NOT
  edited by the site. `scripts/sync-content.mjs` copies them into
  `src/content/projects/` on every `dev`/`build`, minus each doc's `# Title` and its
  internal "What to show" / "Case-study angle" sections, and seeds a media manifest
  per project.
- **Schema:** `src/content.config.ts` mirrors the docs' frontmatter exactly.
- **Narrative structure:** `src/data/pillars.ts` (4 pillars) + `src/data/clusters.ts`
  (8 origin clusters). Nav order = narrative arc, not alphabetical.
- **Tiering:** `anchor` + `advanced` projects (35) get a full page at `/projects/<slug>/`;
  `standard` projects (13) render as compact expandable cards only.

## Commands

```bash
npm install
npm run dev        # sync docs + Astro dev server (localhost:4321)
npm run build      # → dist/  (static HTML + media), then the link check
npm run check      # astro check (typecheck; CI runs it too)
npm run check:links  # re-run the broken-link check on dist/ alone
npm run serve      # production server: dist/ + POST /api/contact
npm run preview    # serve the built dist/ (no /api/contact)
npm run sync       # re-copy docs → content (also runs automatically)
```

## Adding media (the main ongoing task)

Each project has a drop-zone: `public/media/<slug>/`.

1. Drop your file(s) there — `.png/.jpg/.webp` (image), `.gif` (gif), or
   `.mp4/.webm` (video; autoplays muted+looped, far smaller than a GIF).
2. Edit `public/media/<slug>/manifest.json` — set each item's `file`, `caption`,
   and `type` (`image` | `gif` | `video`). Anything left as `type: "placeholder"`
   isn't rendered: its caption is the internal shot list.
3. The per-project `README.md` in each media folder lists exactly what to capture
   (auto-derived from the doc's "What to show" section).

Video tip for screen recordings: export short `.mp4` (H.264, muted) or `.webm` —
they loop like a GIF at a fraction of the size.

## Deploying on Replit

Autoscale Deployment (not Static: the contact form needs the server):

- **Build command:** `npm install && npm run build`
- **Run command:** `node server/server.mjs` (serves `dist/`, gzip/brotli, the 404
  page and `POST /api/contact`; needs the `AGENTMAIL_KEY` secret)

`.replit` already encodes this. In the workspace, the Run button builds and
serves the same production site on port 5000; a separate "Dev server (live
reload)" workflow runs `npm run dev` on that port (see `../replit.md`). `site:` in `astro.config.mjs` stays
`https://alexbutterfield.com` so sitemap/OG tags use the canonical domain.

## Filling in demo URLs

When you deploy an individual app (Mind Games, Job Hunter, etc.) to its own public
URL, set `demo_url:` in that project's `docs/<slug>.md` frontmatter. The site picks
it up on the next build and shows an "Open live demo ↗" button.

## Open TODOs

- Resume PDF → `public/assets/resume.pdf`, then flip `resumeReady` in
  `src/pages/contact.astro`.
- Real media for the projects that still have none (their galleries say
  "being added").
