# Findings & house rules

What we learned in the review, cleanup and design passes, kept for the next time
someone (human or agent) works on this repo. `CHANGELOG.md` records *what*
changed; this file records the rules and gotchas behind those changes.

> Keep this file at the repo root, **not in `docs/`**: `scripts/sync-content.mjs`
> publishes every `docs/*.md` except `_TEMPLATE.md`, `_INDEX.md` and `README.md`
> as a case study.

Last updated: 2026-12-06

---

## Identity & contact

- **Default email on every page is `alex@alexbutterfield.com`.** That includes the
  footer, `/contact/` and the `/photography/` closing CTA.
- **Canonical domain is `https://alexbutterfield.com`** (`site` in
  `portfolio-site/astro.config.mjs`). An old Replit URL there once pointed every
  canonical/OG/sitemap link at a 404. See the CHANGELOG entry from 2026-10-31.
- **alexbutterfield.com is the landing place: don't reference or link to
  `workwithla.media`** (neither the site nor its email addresses), including in
  `docs/` case-study text, which gets published. LA Media is still named as
  the business, but booking CTAs on `/photography/` go to `/contact/` (the
  `BOOK` constant), and the footer, contact list and `/business/` don't link out.
  Check with: `grep -rni workwithla docs portfolio-site/src`.

## Contact form

- `/contact/` has a message form. Settings live in `portfolio-site/src/data/contact.ts`
  (`CONTACT_EMAIL`, `CONTACT_ENDPOINT`, `TOPICS`). Use `CONTACT_EMAIL` rather than
  hard-coding the address. Keep `TOPICS` labels in sync with `TOPICS` in
  `server/server.mjs`.
- **Delivery is our own server, not a third-party form service.** The site is a
  Replit **Autoscale** deployment running `portfolio-site/server/server.mjs`
  (zero dependencies). It serves `dist/` and handles `POST /api/contact`, which
  sends two emails through **AgentMail**: the inquiry to
  `alex@alexbutterfield.com` (with `reply_to` set to the visitor, so Reply just
  works) and a short auto-reply to the visitor.
- Env: `AGENTMAIL_KEY` (required, Replit secret, set on the deployment),
  `AGENTMAIL_INBOX_ID` (optional; defaults to the first active inbox),
  `CONTACT_TO`, `PORT` (default 5000). Without the key the route returns 503
  and the form shows "The form isn't configured yet" with the direct address.
- **`/api/contact` only exists under `npm run serve`.** Under `astro dev` or
  `astro preview` the form shows its error state. That's expected.
- The auto-reply goes to an address a stranger typed, so it echoes nothing they
  wrote except a sanitized first name; it's rate-capped per address and per IP.
  Don't add their message to the auto-reply, or the form becomes a spam relay.
- Spam: a hidden `botcheck` honeypot; bots get a fake success.
- Rate limits: 5/hour per IP, taken from the **rightmost** `X-Forwarded-For`
  entry (the left part is client-supplied and forgeable), plus a global cap
  of 30/hour and 100/day across all senders. If Replit's proxy ever adds a
  second hop, the rightmost entry becomes a proxy IP and everyone shares
  one bucket: check the logs if the form starts returning 429s.
- `?topic=hiring|shoot|project|hello` preselects the reason. Photography's
  `BOOK` uses `shoot`; Next Chapter's links use `hiring`.
- When changing the form, rerun the headless test pattern (topic preselect,
  validation, mocked success/error, honeypot, no-JS post). Mock `window.fetch`
  or unset `AGENTMAIL_KEY` so nothing real gets sent.
- **Global CSS gotcha:** `global.css` pads every `<section>`. A `<section>` used
  as a grid column (like `.cform`) needs `padding: 0`, or it drops ~80px below
  its neighbour.

## Repo hygiene

- **Replit agents leave debris.** A file literally named `your` (containing
  `export PATH="$HOME/.local/bin:$PATH" shell config file`) has appeared at
  the root three times: removed in `228cc84`, on 2026-12-05 and on 2026-12-06. An
  unrelated `generated/` folder of Unpackerr/\*arr config docs came in the same
  agent commit (`45d0e5e`). If either shows up again, delete it.
- **Replit edits `.replit` on its own.** Starting a server on a new port (e.g.
  `astro preview --port 4329`) makes Replit append a `[[ports]]` block. Revert
  it (`git checkout -- .replit`) unless you meant to add a port.
- `.replit` used to list `unpackerr` under `[nix] packages` (same agent
  mix-up). Removed 2026-12-06; if it comes back, delete it.
- **Deployment is Autoscale, not Static.** `.replit` `[deployment]` builds the
  site and runs `node server/server.mjs`. Don't flip it back to Static: the
  contact form would stop working.
- `PLAN.md` drifts. It said "26 case studies, not deployed" months after
  launch. Update it when the roadmap actually moves.

## Astro gotchas

- **Whitespace next to inline tags gets eaten.** A line break before or after a
  `<strong>`/`<em>` in a `.astro` template can render with no space at all
  ("pattern:every…"). That bug was live on the homepage since launch. Use an explicit
  `{' '}` where text meets an inline element across a line break, and check the
  built HTML in `dist/` rather than trusting the source.
- `.reveal` elements start at `opacity: 0` until an IntersectionObserver marks
  them visible. Since 2026-12-18 the BaseLayout script shows anything already
  on screen at load in its final state (`html.reveal-instant`: no fade, no
  count-up) and only observes what's below the fold. Still **don't put
  `.reveal` on the hero photo**: it would wait for JS, delaying the LCP image.
- **Page changes:** `@view-transition { navigation: auto }` in global.css
  (180ms crossfade, off under reduced motion); `.nav` has
  `view-transition-name: site-nav` so the menu holds still. The menu's
  slide-in (`nav-in`) runs on `html.boot` only. Never animate the nav on
  every page load: that was the "loads funky then fully loads" flash. Hero
  images use `fetchpriority="high"` and `decoding="sync"`.
- **Judge loading on the production build**, not `astro dev`: dev loads CSS
  and fonts piecemeal and looks glitchy on every click. The Replit Run button
  serves the production build on port 5000 (see `replit.md`).

## Content & accessibility

- **Doc sections that never publish:** "What to show", "Case-study angle"
  and "> Note:" lines are stripped by `scripts/sync-content.mjs`. Put
  authoring notes there, not in the published sections. Placeholder media
  items (seeded from "What to show") aren't rendered either.
- **Link between docs as `[Name](slug.md)`.** `sync-content.mjs` points it at
  `/projects/<slug>/` (or `/<page>/` for a site page) and drops the link,
  keeping the text, when the target has no page (standard tier, `_INDEX.md`).
  Never hand-write `/projects/...` URLs in docs; they break on GitHub.
- **`npm run build` checks links.** `scripts/check-links.mjs` runs as
  `postbuild`: a link or asset missing from `dist/`, or a raw `slug.md` link,
  fails the build, and so the Replit deploy build and CI. A missing `#anchor`
  is only a warning. Re-run alone with `npm run check:links`.
- **`visibility` must match GitHub.** `public` makes the site link the repo;
  a private repo linked from the site is a 404 for visitors. Check with
  `gh repo view <owner/name> --json visibility`. The "live demo" chip needs a
  `demo_url`, not just `demo_type: live`.

- **Check alt text against the actual image.** The wedding `hero.webp` was
  described as "outdoor wedding at golden hour"; it's a black-and-white couple on
  a stone balcony. The alt text lives in two places:
  `src/data/photography.ts` and the hero in `src/pages/photography.astro` (also
  reused on the homepage).
- Every text color token is checked against WCAG AA (4.5:1). If you change a
  token, re-check it against both `--bg` and `--bg-raised`. Current dark values:
  text 15.2:1, dim 8.3:1, faint 5.3:1, accent-text 11.1:1.

## Design system (2026-12-06: black "HUD" pass)

Alex's direction: **dark mode only, black background, a digital sci-fi feel**
(he named The Matrix, Ex Machina, Dead Space, Mass Effect). Evoke the genre,
never copy any of them (no Matrix rain, no game logos, fonts or UI).

- **Dark only.** No light theme, no theme toggle, no `data-theme`.
  `color-scheme: dark`, `theme-color #030405`. Don't bring light mode back.
- **Palette:** `--bg #030405` (black with a hair of cool), raised `#0a0d10`,
  borders `#1a2027` / `#2b333d`, text `#e6edf3`, dim `#9aa5b1`, faint
  `#7b8794` (AA). Keep brown/tan out. Not `#0d1117` (GitHub's dark).
- **Accent: coral** `#ff6b4a` for actions/links/focus (`--accent-text
  #ff9b82`), dark ink `#1a0c08` on coral fills (white fails). **Amber**
  `#f2b161` for labels, wordmark, current page, AB badge. Coral and amber
  look alike to red-green colour-blind visitors: never let colour alone tell
  them apart. `--glow` is a soft coral bloom for hover and stat numbers.
- **Type (self-hosted via @fontsource, imported in BaseLayout, latin only):**
  Chakra Petch = `--font-display` for headings, nav, buttons (nav and
  buttons uppercase, tracked); IBM Plex Sans = `--font-sans` for body;
  JetBrains Mono = `--font-mono` for eyebrows, captions, labels, chips.
- **Eyebrow** is a terminal readout: mono, `// ` prefix, blinking block
  cursor (static under reduced motion). Pillars stay "Chapter one…four".
- **HUD touches:** `.hud` adds coral corner brackets to a box (path cards,
  pillar cards; `.stat` gets them too). A faint fixed scanline overlay sits on
  `body::after` (`pointer-events: none`). Radii are sharp: 6px / 4px.
- **Logo (`.logo` in Nav.astro):** an SVG reticle around the AB badge: ticked
  outer ring, two chasing arcs (coral, amber), hover "target lock" brackets,
  idle ping every 7s, rare one-frame glitch. **Boot sequence** on the first
  page of a visit only (`html.boot`, set from sessionStorage `ab-boot` in
  BaseLayout): rings draw in, CRT power-on, scan bar, letters decode from
  noise (JS, `[data-scramble]`), ping. A 2.5s fallback always restores the
  real text. All motion off under reduced motion.
- **Headless can't show it:** headless Chrome never starts the composited
  animations or rAF here, so the boot looks frozen. To check frames, inject
  `animation-play-state: paused` with negative `animation-delay` per element.
  Use `.logo *{animation:none}` for the rest state.
- **Menu highlight:** desktop (>1080) uses the sliding `.nav__indicator`
  box. It snaps (`.no-anim`) on load, resize and font load, and only slides
  between links; with JS, links draw no hover background of their own. The
  folded menu (≤1080) uses a coral left bar that grows in (`::before`). Its
  transition list must keep colour/background/padding alongside the
  slide-in opacity/transform, or hover stops animating.
- **Nav fit:** five uppercase links + CTA just fit at 1081px. Adding a link or
  widening tracking means re-checking the 1080 breakpoint. The sliding
  indicator re-measures on `document.fonts.ready`.
- **`compressHTML: false`** in astro.config: Astro 7's compression glued words
  across line breaks ("tool in<a>Builder" became "inBuilder").
- **Origin ("Why I built it") emphasis is color, not weight.** The docs bold
  most of each origin sentence (it's a fill-in template), so `<strong>` there is
  full ink at normal weight and the glue words are dim. Bold at that density
  reads as shouting.
- **First person.** Footer, contact and homepage copy speak as Alex ("Hi, I'm
  Alex.", "I read and answer everything myself"). Avoid third-person taglines
  like "the operator who builds his own tools" in visible copy.
- **Show a person.** The homepage hero carries one of Alex's own photos with a
  short mono caption. Prefer real work over stock or decorative imagery.

### Open design ideas (not yet done)

1. A portrait of Alex himself on the homepage. This would help most; we need the photo.
2. Plainer nav/pillar names ("Live Execution", "Business Growth" sound like a résumé).
3. Hide the internal "★ anchor" chip publicly; keep count-up animations only
   where the number is the point.

## How to verify visually

There's no test suite; the build's schema and link checks are the automated
part. After a change:

```bash
cd portfolio-site
npm run build                          # schema mismatches and broken links fail here
npx astro preview --port 4329          # backgrounds itself; revert .replit after
chromium --headless=new --no-sandbox --hide-scrollbars \
  --window-size=1280,1100 --virtual-time-budget=4000 \
  --screenshot=/path/to/out.png http://localhost:4329/
```

Check widths 390 and 1280 at least. Astro 7's preview runs itself in
the background: stop it with `npx astro preview stop`. Don't use `pkill -f
"astro preview…"`: the pattern matches the shell running the command, and the
shell kills itself.

## Legal pages (2026-12-06)

- The site is owned by **Butterfield LLC**. The footer reads "© 2026
  Butterfield LLC · Privacy · Terms".
- `/privacy/` describes what the site really does: contact form via
  AgentMail, in-memory IP rate limit (1h, never saved), host (Replit)
  logs, no analytics, no tracking cookies (the site sets none; Replit's
  Google front end sets a routing cookie, `GAESA`, which the page names),
  one sessionStorage flag (`ab-boot`), self-hosted fonts. **If you add analytics, cookies, embeds or a new
  service, update `/privacy/` and its date in the same change.**
- `/terms/` covers photo/content copyright (no reuse, including AI
  training, without written permission), bookings governed by a separate
  written agreement, an as-is disclaimer, and Indiana law. These are plain-language
  drafts, not lawyer-reviewed.

## npm lockfile and CI (2026-12-06)

- Replit's npm registry is its internal mirror
  (`http://package-firewall.replit.internal/npm/`), and `npm install` here
  writes that host into `package-lock.json`. GitHub Actions can't resolve it,
  so `npm ci` fails with ENOTFOUND. CI now rewrites it to
  `https://registry.npmjs.org/` before installing. Committing the lockfile
  with public URLs is still preferred:
  `sed -i 's#http://package-firewall.replit.internal/npm/#https://registry.npmjs.org/#g' portfolio-site/package-lock.json`
- Pushing from Replit: plain `git push` fails auth. Use
  `git -c credential.helper= -c credential.helper='!gh auth git-credential' push`.

