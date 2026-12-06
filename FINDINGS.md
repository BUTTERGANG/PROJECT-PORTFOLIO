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
  them visible. **Never put `.reveal` on above-the-fold content** (e.g. the hero
  photo). It delays the LCP image, and headless screenshots show it as an empty box.

## Content & accessibility

- **Check alt text against the actual image.** The wedding `hero.webp` was
  described as "outdoor wedding at golden hour"; it's a black-and-white couple on
  a stone balcony. The alt text lives in two places:
  `src/data/photography.ts` and the hero in `src/pages/photography.astro` (also
  reused on the homepage).
- Every text color token is checked against WCAG AA (4.5:1). If you change a
  token, re-check it against both `--bg` and `--bg-raised`. Current dark values:
  text 15.2:1, dim 8.3:1, faint 5.3:1, accent-text 11.1:1.

## Design system (after the 2026-12-05 "humanistic" pass)

The goal: read like a person talking, not a dashboard.

- **Palette (2026-12-06): "deep ink".** Blue-black in dark mode (`--bg
  #0c1220`, `--text #e9eef4`), cool off-white in light mode. Alex found the
  earlier warm charcoal/cream read as brown, so keep brown/tan tones out of
  backgrounds, borders and greys. Don't use `#0d1117` either: that's GitHub's
  dark, the "dashboard" look the 12-05 pass moved away from.
- **Amber in light mode is orange `#c2410c`, not dark amber.** Any amber dark
  enough for 4.5:1 on white reads brown.
- **Type:** `--font-serif` (book serif) for h1–h3, eyebrows, origin
  blocks and asides; `--font-sans` (humanist) for body. Both are system
  stacks, with **no web-font download**, which keeps the zero-dependency build.
- **Monospace is for real technical labels only:** chips, code, prices. Don't
  use it for section labels.
- **Labels speak in sentence case.** `.eyebrow` is serif italic, never
  UPPERCASE MONO. Pillars are "Chapter one…four" (`chapterWord()` in
  `src/data/pillars.ts`), not "Pillar 01".
- **Origin ("Why I built it") emphasis is color, not weight.** The docs bold
  most of each origin sentence (it's a fill-in template), so `<strong>` there is
  full ink at normal weight and the glue words are dim. Bold at that density
  reads as shouting.
- **First person.** Footer, contact and homepage copy speak as Alex ("Hi, I'm
  Alex.", "I read and answer everything myself"). Avoid third-person taglines
  like "the operator who builds his own tools" in visible copy.
- **Show a person.** The homepage hero carries one of Alex's own photos with a
  short italic caption. Prefer real work over stock or decorative imagery.

### Open design ideas (not yet done)

1. A portrait of Alex himself on the homepage. This would help most; we need the photo.
2. Make the light ("paper") theme the default. It reads the warmest.
3. Plainer nav/pillar names ("Live Execution", "Business Growth" sound like a résumé).
4. Hide the internal "★ anchor" chip publicly; keep count-up animations only
   where the number is the point.

## How to verify visually

There's no test suite. After a change:

```bash
cd portfolio-site
npm run build                          # schema mismatches fail here
npx astro preview --port 4329          # backgrounds itself; revert .replit after
chromium --headless=new --no-sandbox --hide-scrollbars \
  --window-size=1280,1100 --virtual-time-budget=4000 \
  --screenshot=/path/to/out.png http://localhost:4329/
```

Check widths 390 and 1280 at least, plus the light theme (set
`localStorage.theme = 'light'` before loading). Astro 7's preview runs itself in
the background: stop it with `npx astro preview stop`. Don't use `pkill -f
"astro preview…"`: the pattern matches the shell running the command, and the
shell kills itself.
