# Changelog

All notable changes to PROJECT-PORTFOLIO. Newest first.

## 2026-12-18 — Docs and privacy catch-up

- `/privacy/` no longer says "No cookies": the site sets none, but Replit's
  Google front end sets a routing cookie (`GAESA`). The page now says so;
  updated date December 18, 2026.
- replit.md, both READMEs, PLAN.md and FINDINGS.md brought up to date: the
  Run button, the link check, view transitions, the venue wall. Removed the
  "make the light theme the default" idea, which contradicted dark only.

## 2026-12-18 — Footer collaboration line (#27)

- Every page's footer now has "Open to collaborations: software to build,
  events to run, shoots to plan, or a project that needs a bit of each.
  Email me at alex@alexbutterfield.com" under "Thanks for reading".

## 2026-12-18 — Smooth page changes (#26)

- Clicking a menu link painted the new page without its menu bar, slid the
  menu in, then faded in on-screen content and popped in the hero photo.
  The menu's slide-in now plays only on the first page of a visit.
- Cross-document view transitions: a 180ms crossfade with the menu held
  still. Off under reduced motion; Firefox navigates as before.
- Content on screen at load shows in its final state; below-the-fold
  sections still animate in. Hero photos decode before first paint.
- Replit's Run button now builds and serves the production site on port
  5000. `astro dev` moved to a "Dev server (live reload)" workflow.

## 2026-12-18 — Venue wall (#25)

- `/live-execution/` gets "Where I've played": 159 DJ events at 68 venues
  from Alex's event export, a "Most played" ranked bar list (4+ events,
  dated "As of December 2026") and every venue grouped by area. Data in
  `src/data/venues.ts`.
- Stats: 120+ → 160+ DJ events, a new 1,100+ hours tile and an hours-per-year
  line; a venues-played tile. The home chapter card matches. "40+ live
  weddings and events a year".
- The "Selected events" line naming couples is replaced with an anonymous
  line about the range of events.
- Stat rows on prose pages no longer sit 20px right of the text; five-tile
  rows lay out 3 over 2 on desktop.

## 2026-12-18 — Walkthrough fixes (#23)

- Removed three bad captures: WeddingOS's own 404 page and two near-black
  Strain Catalog shots.
- `/photography/` carousel dots are 32px-tall tap targets (were 4px); a
  darker hero scrim on phones so the text reads.
- Stat bands: an odd last tile spans the row on phones.
- Job Hunter's breadcrumb links to `/next-chapter/#job-search`.

## 2026-12-18 — Link check in the build (#22)

- `scripts/check-links.mjs` runs after every `npm run build` (and as
  `npm run check:links`). A missing page or asset, or a raw `slug.md` link,
  fails the build, so the Replit deploy and CI stop before shipping a 404.
  A missing `#anchor` is a warning.

## 2026-12-18 — Cross-project links (#21)

- Case studies link to each other as `[Name](slug.md)`, which on the site
  became `/projects/<page>/slug.md`: a 404 on 34 pages. `sync-content` now
  points them at `/projects/<slug>/` (or the site page), or keeps only the
  text when the target has no page. "Why I built it" renders links instead
  of raw markdown. Fixed an unclosed `**` in business-recon's origin.

## 2026-12-18 — semver 7.8.6 (#24)

- Dependabot bump of a build-time dependency.

## 2026-12-17 — 404 page, compression, one h1, typecheck in CI

- New `/404` page (noindex), served by `server.mjs` with status 404.
- `server.mjs` serves text assets with brotli or gzip (per `Accept-Encoding`,
  q-values honored), compressed once and cached in memory. Homepage 27 KB →
  6 KB; images, video and fonts are untouched.
- Project pages have one `<h1>`: `sync-content.mjs` drops each doc's
  `# Title` (the layout renders it), replacing a CSS `display: none`.
- Meta, Open Graph and Twitter descriptions are trimmed to 160 characters at
  a word boundary (longest was 348).
- One-liners no longer show raw `*italic*` / `**bold**` markers (e.g. Wine's
  "snap a bottle \*or a glass\*") in the hero, cards, meta or alt text.
- CI runs `astro check` before the build; fixed its 7 type errors and removed
  the debug logging in `projects/[slug].astro`.
- READMEs, PLAN.md, replit.md and the `astro.config` comment updated: 48 case
  studies (35 with pages), Autoscale deploy, dark only, current TODOs.

## 2026-12-17 — Hide authoring notes, honest repo/demo labels, contact limits

- Project pages no longer show the docs' internal sections: "What to show"
  (shot lists, TODOs, blur/PII reminders), "Case-study angle", and the
  "> Note:" asides. `sync-content.mjs` strips them when copying `docs/` into
  the content collection; the docs keep them. The gallery also stops
  rendering placeholder items, whose captions came from that shot list.
- All 25 docs marked `visibility: public` now say `private`, matching GitHub,
  so no page links to a repo visitors can't open. Body text and `_INDEX.md`
  no longer call those repos public.
- The "live demo" chip only shows when a project has a `demo_url` (2 do).
  Others show "case study". mindgames.fit was briefly returning 500; it is
  back up, so its button stays.
- `robots.txt` points at the alexbutterfield.com sitemap, not the old
  replit.app host.
- Contact form: the per-IP limit uses the rightmost `X-Forwarded-For` entry
  (the left part can be forged), and a global cap of 30 accepted inquiries an
  hour / 100 a day stops a sender rotating IPs.

## 2026-12-06 — New tab icon

- Favicon redrawn as the header's AB reticle: black tile, amber badge,
  coral and amber arcs, "AB" as Chakra Petch Bold outlines (no font needed).
- Added `favicon.ico` (16/32/48) for older browsers and tools that request it,
  and a 180px `apple-touch-icon.png` for iOS home screens.

## 2026-12-06 — Butterfield LLC, privacy and terms

- Footer copyright is now Butterfield LLC, with links to new `/privacy/` and
  `/terms/` pages. The contact form note links to privacy.

## 2026-12-06 — Menu highlight fixes

- Folded menu (tablet/phone): hover now animates, with a coral bar that grows
  in plus a slight nudge. Before, it snapped with no animation.
- Desktop: the highlight box no longer slides in from the left edge on every
  load or resize. It no longer doubles up with the link's own hover
  background, and the current-page underline matches the word width.

## 2026-12-06 — "Builder" renamed "Software"

- Menu, footer, page heading, homepage chapter card and project breadcrumbs
  now say "Software". The URL stays `/builder/` so existing links work.
  The other section names stay as they are (Alex's call: no plainer labels).

## 2026-12-06 — Black HUD look, dark only

- Dark mode only: light theme and the theme toggle removed.
- Background is black (`#030405`); coral actions, amber labels.
- Self-hosted fonts: Chakra Petch (headings, nav, buttons), IBM Plex Sans
  (body), JetBrains Mono (eyebrows, captions, labels).
- Terminal-style eyebrows with a blinking cursor, HUD corner brackets on
  cards and stats, faint scanlines, coral glow on hover, sharper corners.
- Cinematic logo: HUD reticle with chasing arcs, hover lock-on brackets,
  idle ping and glitch, and a first-visit boot sequence (CRT power-on, scan,
  letters decode from noise).
- Fixed words glued together across line breaks site-wide (`compressHTML:
  false`).

## 2026-12-06 — Coral accent

- Teal retired. Coral is the action/link colour: dark `#ff6b4a` (text
  `#ff9b82`, dark ink on buttons), light `#c4302b` (text `#b02a22`, white on
  buttons). Amber stays for asides, the wordmark and the AB badge. All pairs
  pass WCAG AA.

## 2026-12-06 — Deep ink palette, visitor guidance, header button

- **Palette:** warm charcoal → "deep ink" blue-black (`#0c1220`); light mode
  is cool off-white. Brown is gone: borders, greys and shadows are cool, and
  amber in light mode is orange `#c2410c` instead of brown `#8f5600`. Teal
  accent unchanged. All text tokens rechecked for AA (dark: text 16:1, dim
  8.9:1, faint 5.8:1; light: faint 5.3:1, orange 4.9:1). Favicon recoloured.
- **"What brings you here?"** on the homepage under the hero: three cards
  (hiring / booking a shoot / seeing projects) with icons.
- **"Where to next?"** at the end of every page except home and contact: a
  "Get in touch" button plus the other two paths.
- **Header "Get in touch" button** (filled teal) replaces the Contact link.
  Below 560px it sits at the bottom of the open menu. The hamburger menu now
  starts at 1080px.
- **AB badge movement:** a teal→amber ring slowly turns around it, spins
  faster on hover, and the badge spins in on page load. Off under reduced
  motion.
- `aria-current="page"` on the current nav link.
- Fixed the footer's missing space before the email ("hear it.alex@…").

## 2026-12-06 — Header: wordmark + easier-to-read menu

- Name is now a wordmark: "AB" monogram in an amber disc, "Alex *Butterfield*"
  in the book serif (surname italic amber). Tilts slightly on hover.
- Menu links: full-contrast text instead of dim, 1rem instead of .9rem, 44px
  tap targets (48px in the phone menu). Current page = amber, bold, underlined.
- Theme and menu buttons 34px → 44px, with full-ink icons and stronger borders.
- Header accents are amber rather than teal (amber stays the colour of
  "notes and wayfinding"; teal is for actions and links).
- Phone menu now kicks in below 1000px (was 680). Between 680 and 1000 the
  bigger menu wrapped onto two or three lines.
- Fixed 24px of empty space under the closed phone menu.

## 2026-12-06 — "Film grade" accent

Accent moved from amber to teal (dark `#4fb3a5` / light `#1f7a6f`); amber stays
for the italic asides via `--accent-label`. New `--accent-ink` token for text on
accent fills (buttons, skip link): dark in dark mode, white in light. All pass
AA: link text 11.0:1 dark / 6.5:1 light, button text 7.3:1 / 5.2:1. This also
fixes the old light-theme link colour, which was 4.4:1. Checked in headless
Chromium at 1280 and 390, dark and light, on home, photography and contact.

## 2026-12-06 — Notes caught up with the AgentMail contact server

The contact form no longer uses Web3Forms. `portfolio-site/server/server.mjs`
serves the build and handles `POST /api/contact`, sending the inquiry to
`alex@alexbutterfield.com` and a short auto-reply to the visitor through
AgentMail. The Replit deployment moved from Static to Autoscale for this, and
`AGENTMAIL_KEY` is set as a deployment secret.

- `FINDINGS.md` and `PLAN.md` updated: they still described Web3Forms and a
  "no server, no forms" static site.
- Removed the stray `your` file (third time) and the unused `unpackerr` nix
  package from `.replit`.
- Photography's top "Book a shoot" button no longer opens `/contact/` in a new tab.

## 2026-12-05 — Design pass: warmer, more personal + repo cleanup

The site read like a GitHub dashboard (slate `#0d1117`, monospace uppercase
labels, "Pillar 01"). This pass makes it read like a person talking.

- **Palette:** slate → warm charcoal/cream in dark mode; amber accent softened.
  All text tokens re-checked for WCAG AA (faint text 5.3:1 on bg).
- **Type:** headings in a book serif, body in a humanist sans — system stacks
  only, no font download. Mono is now reserved for chips and code.
- **Labels speak:** eyebrows are serif italic in sentence case; "Pillar 01" →
  "Chapter one"; "The Build Loop" origin label → "Why I built it".
- **Origin blocks:** the docs bold most of each origin sentence, which in bold
  amber read as shouting. Emphasis is now color-only (glue words dim, substance
  full ink).
- **Homepage:** opens with "Hi, I'm Alex." and one of Alex's own wedding photos
  with a short caption, so there's a person on the first screen.
- **Voice:** footer and contact copy rewritten in first person.

Fixes found along the way:
- Missing spaces around the bold sentence in the homepage hero ("pattern:every",
  "doing.48"); Astro collapsed the line-break whitespace. Live since launch.
- The wedding hero's alt text said "outdoor wedding at golden hour"; it's a
  black-and-white balcony portrait. Corrected on both pages that use it.

Contact: alexbutterfield.com is now the only landing place. The site email is
`alex@alexbutterfield.com` everywhere, and nothing links out to workwithla.media
anymore. Photography booking CTAs go to `/contact/`, and the LA Media links were
dropped from the footer, the contact list and `/business/`.

Contact page rebuilt around a message form: pick a reason (hiring / shoot /
project / hi), name, email, message. (First wired to Web3Forms; replaced the
same day by our own server, see the 2026-12-06 entry.) Works without JS, has a honeypot, and
`?topic=` deep links preselect the reason (photography's "Book a shoot" →
`shoot`, Next Chapter → `hiring`). Direct channels and the resume note sit beside it.
Verified headless: 10/10 checks (preselect, validation, fallback, mocked
success/error, no HTML injection, honeypot, no-JS return).

Cleanup: removed the stray `your` shell artifact (again) and `generated/`
(Unpackerr config docs a Replit agent committed by mistake); rewrote `PLAN.md`,
which still described the August state of the site.

## 2026-10-31 — Own-site links, new address, inquiry form

The photography business used to live on its own domain. It no longer does, so
nothing on the site links out to it any more — and inquiries now have a real
form instead of a link off-site.

- **Every `workwithla.media` link is gone** from the built output. Footer entry
  "LA Media" → "Photography" (internal), `/business/` → "See the photography &
  video portfolio →" pointing at `/photography/`, and `/contact/`'s channel list
  links the portfolio instead of the retired domain.
- **Address is now `alex@alexbutterfield.com`** everywhere (contact page,
  photography page, the form's fallback and the mailto links).
- **`/photography/` booking CTAs route to `/contact/`** — "Book a shoot →" and
  "Start an inquiry →" are internal links now, no `target="_blank"`.
- **New inquiry form on `/contact/`** — name, email, shoot type, date and
  details, plus an off-screen honeypot. Server-rendered, native validation
  (`required` + typed inputs, `:user-invalid` styling), and it still works with
  JS off because the form's own `action`/`method` submit it.
- **`FORM_ENDPOINT` in `contact.astro` picks the transport.** Left empty it runs
  in **mailto mode**: the script composes the message and hands off to the
  visitor's mail client. Set it to a Formspree / Basin / Web3Forms / self-hosted
  URL and *both* paths switch over — the script POSTs via `fetch` with inline
  success/error, and the no-JS `action` becomes the endpoint instead of mailto.
- Fixed: the photography hero counted frames with `c.hero` — stale after the
  hero→cover rename — so it under-reported the set by 4.

Verified end-to-end in Brave with real mouse/keystroke input:
- **Endpoint mode** against a local POST echo: a 677-byte payload arrived
  containing the typed name, email and message; status flipped to success; form
  reset.
- **Honeypot:** a filled trap reports success and sends nothing.
- **Mailto mode:** empty submit blocked by native validation (handler never
  runs); a valid submit does not navigate away, keeps the values, and Chrome's
  own `Page.frameRequestedNavigation` event confirms the composed URL is
  `mailto:alex@alexbutterfield.com?subject=Photography%20inquiry…&body=…`.
- 0px horizontal overflow at 1280/900/640/390/320px; the field grid collapses to
  one column at 640px; with JS disabled the form still has a real action and its
  required fields.

## 2026-10-31 — Photography: cover carousel + dropping gallery

Replaces the stacked galleries with one cover photo per discipline in a
carousel, and the gallery for the selected cover drops in underneath it.

- **Four covers, one per discipline** (weddings / sports / portraits / travel),
  each carrying its label and photo count. Selecting one is what switches the
  gallery below.
- **Genuinely scrollable, not just clickable.** The strip is a real horizontal
  scroll container with scroll-snap, so swipe and trackpad work natively, plus a
  pointer-drag handler for a mouse. Cards are sized so ~3.2 show at desktop
  width — at the first sizing all four nearly fit in 1040px and the strip had
  only 80px of travel, which is not a carousel.
- **Motion on cycle:** the active cover lifts 4px, brightens (drops its dim
  filter), zooms from 1.05 to 1.01, warms its count to accent, and takes a sweep
  of accent light across it; inactive covers sit at 68% opacity and 96.5% scale.
  The indicator pill widens and slides.
- **The gallery drops in:** the new panel animates down from behind the carousel
  (`translateY(-18px)` → 0 with a fade), while the container eases between the
  old and new heights so nothing snaps.
- **Navigation:** click a cover, click a dot, use the ← → buttons (both wrap), or
  arrow-key through the strip with a proper roving tabindex and
  `aria-selected`. Deep links (`/photography/#portraits`) open that discipline.
- **Degrades cleanly:** with JS off every gallery renders stacked; under
  `prefers-reduced-motion` the panels switch with no animation.
- Stat tile corrected: **"2 shooters on the top tier" → "1 shooter, shoot to
  delivery"**, and the Legacy wedding package no longer claims a second shooter.

Two bugs found and fixed by testing rather than assuming:
- **Mouse drag died after ~40px.** `pointerleave` fired as soon as the strip
  shifted under the cursor and ended the gesture. Fixed with
  `setPointerCapture` on pointerdown, and the covers now carry
  `draggable="false"` + `user-drag: none` so a mouse drag can't start a native
  image drag instead.
- **The drag test itself was invalid at first** — it dispatched mouse events at
  y=1076 in a 1000px viewport, so nothing was ever hit. Re-run with the carousel
  scrolled into view, the drag tracks the cursor 1:1 and snaps on release.

Verified in Brave over raw CDP at 320/390/560/720/900/1100/1440px: strip
scrollable at every width, 0px horizontal overflow, cards 191–309px; click /
arrow / dot / keyboard all switch the panel and update `aria-selected` and the
roving tabindex; only one panel is ever visible; drag scrolls without selecting;
deep link works; reduced-motion and no-JS paths both behave.

## 2026-10-31 — Photography section + freshness pass

**The site was live but its links pointed at a dead host.** `astro.config.mjs`
still had `site: 'https://butterfield-portfolio.replit.app'`, a Replit URL that
404s ("This app isn't live yet"), while the real site has served
**https://alexbutterfield.com** the whole time. Every `<link rel=canonical>`,
`og:url`, `og:image` and sitemap entry on the live site was therefore pointing at
a 404. Fixed, plus CI, which had been red on `main` since 2026-10-24.

### Added
- **`/photography/`** — the LA Media photo/video portfolio as a top-level page
  and a nav item (after Live Execution). Four galleries (Weddings, Sports &
  Powerlifting, Portraits, Travel), the film/reel offering, the published
  package menu, and a booking CTA through to workwithla.media.
- **34 WebP frames** under `public/photography/` (1.7 MB total), resized and
  re-encoded from the LA Media site's own photo set. Curated list, alt text and
  real pixel dimensions in `src/data/photography.ts`; reproducible via
  `scripts/build-photography.sh` (verified byte-for-byte).
- **`docs/gear-rental.md`** — case study for the LA Media gear-rental platform
  (eBay-valued pricing, e-signed agreements with a SHA-256 audit trail, Stripe
  fee + damage hold, automated return chasing). Photography & LA Media cluster,
  tier `advanced`. Docs count 47 → 48.
- A photography teaser block on `/business/`, linking the pillar page through to
  the new gallery.

### Fixed
- **Canonical/OG/sitemap origin** — `site` now `https://alexbutterfield.com`;
  sitemap no longer emits a single `replit.app` URL.
- **CI red since 2026-10-24** — the workflow pinned `node-version: 22`, but
  Astro 7.4.2 requires `>=22.23.4`, so the build failed on every push
  (run 40136532038). Now `node-version: 24`. The artifact step also used
  `upload-pages-artifact` with no Pages deploy job consuming it; switched to a
  plain `upload-artifact` (`portfolio-dist`).
- **Wedding pricing drift on `/business/`** — the stat band and copy said
  weddings "from $2,000"; the studio's own current menu says **$1,800**
  (Ceremony), with portraits from $300 and the Signature session at $450.
  Aligned to the studio's published pricing.
- **README** — said "~27 project case studies" (it's 48) and advertised the dead
  Replit URL as the live site.

### Verified
- `npm run build` passes: **42 pages**.
- Driven in the persistent Brave over CDP at 1440/1100/900/720/390 px:
  3/3/3/2/1 masonry columns, **0 px horizontal overflow** at every width, all 34
  photography assets decode (`naturalWidth > 0`), lightbox opens on click with
  the right `src`, theme toggle round-trips dark → light → dark, nav marks
  `/photography/` active. One tab created, one tab closed.

## 2026-10-23 — Security: dependency vulnerability fixes

Known advisories (OSV) in lockfiles: **1 critical, 18 high, 17 moderate, 6 low → none**.

- `portfolio-site`: **Astro 7.2.4 → ^7.4.2** — fixes critical RCE via AVIF image optimization plus several highs; `npm audit fix` for the rest (audit now clean)
- Case study `bible-study-app.md` (docs + synced content copy): JWT auth is now PyJWT, not python-jose
- Critical/high advisories cleared in: `astro`, `devalue`, `http-cache-semantics`, `js-yaml`, `sharp`, `source-map-js`, `svgo`, `undici`, `vite`, `zod`
- Verified: `npm run build` passes (40 pages)
