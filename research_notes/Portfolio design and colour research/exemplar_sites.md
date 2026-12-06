# Exemplar Portfolio Sites: Multi-Hyphenate Creatives, Developer-Photographers, Designer-Engineers

How I checked these: on 2026-12-06 every site below was fetched with curl and returned HTTP 200, with the owner's name in the `<title>` unless noted otherwise. Colour data comes from counting the hex/rgb/hsl/oklch values (and Tailwind classes) declared in each homepage's HTML and its linked CSS. These counts are a strong hint about the palette, but they are not a screenshot. Award dates come from the site's own Awwwards listing page (awwwards.com/sites/<slug>), fetched on the same day. Navigation labels are anchor texts scraped from the homepage HTML. Sites built entirely in JS/WebGL expose few labels, so their entries say less about navigation.

## Which personal portfolios by developer-photographers, designer-engineers or multi-disciplinary creatives are award-recognized or widely cited?

### Takeaway
Most of the award-recognized personal sites (Awwwards SOTD/HM) belong to creative developers: Bruno Simon, Cyd Stumpel, Dennis Snellenberg, Robin Noguier, Nathan Smith. The photographer/videographer sites that win are honorable mentions (Kaat DM, Hannah Miles, Brady Perron). The engineer-designer sites that get cited most (Brittany Chiang, Lynn Fisher, Josh Comeau, Rauno, Paco, Emil Kowalski) are known for restraint and craft, not awards. The developer-photographer hybrids closest to the brief (Tom MacWright, Paul Stamatiou, Greg Rickaby, Craig Mod, Tobias van Schneider) are rarely awarded, but they are long-running, well-known personal sites.

### Cited Findings

#### A. Developer / designer-engineer sites (award-recognized or widely cited)

1. **Bruno Simon — https://bruno-simon.com** (live, title "Bruno's")
   - Awwwards **Site of the Day, Jan 21, 2026** for the new "Bruno's Portfolio" — [Awwwards](https://www.awwwards.com/sites/brunos-portfolio). His earlier driveable-car portfolio was also **SOTD, Nov 11, 2019** — [Awwwards](https://www.awwwards.com/sites/bruno-simon-portfolio). A search-engine summary dated the 2026 SOTD to Mar 4, 2026, but the Awwwards page says Jan 21, 2026. Mar 4, 2026 is actually the date of Gavin Schneider Productions' SOTD (see #17).
   - Roundups regularly cite it as the playful, interactive developer portfolio — [Elementor](https://elementor.com/blog/best-web-developer-portfolio-examples/); [Hostinger](https://www.hostinger.com/ca/tutorials/web-developer-portfolio/).
   - Palette (from CSS): deep aubergine/near-black purple base (#251f2b, #1d1721, #46123b), **lime/chartreuse #d5ff95**, **soft coral/salmon #ffceca and coral #ff6a7c**, warm apricot #ffc67b, red #c21515. That's a lot of hues, so the site reads as a game, not a CV. Fonts: Amatic SC (hand-drawn), Nunito, Pally. The page credits Three.js, TSL, Rapier and Howler.js and links to his Three.js course and YouTube. The site is the product demo for his teaching business. — [bruno-simon.com](https://bruno-simon.com)

2. **Brittany Chiang — https://brittanychiang.com** (live)
   - Probably the most-cited developer portfolio in "best developer portfolio" roundups: a dark, minimal one-pager with a sticky left-hand nav — [Elementor](https://elementor.com/blog/best-web-developer-portfolio-examples/); [Twine](https://www.twine.net/blog/best-web-developer-portfolio-examples); [WeAreDevelopers](https://www.wearedevelopers.com/magazine/web-developer-portfolio-examples).
   - Palette: `theme-color` #0f172a (Tailwind slate-900). The most frequent utility classes are text-slate-200 (39), **text-teal-300 (38)** and **bg-teal-400/10 (37)**, which are teal text on a translucent teal pill for tech tags. So the site uses one dark navy base, slate greys and a single teal accent. Font: Inter. The footer credits Figma, VS Code, Next.js, Tailwind, Vercel and Inter. — [brittanychiang.com](https://brittanychiang.com)
   - Navigation: anchor sections **About / Experience / Projects**, plus "View Full Résumé" and "View Full Project Archive" CTAs. The homepage is a summary, and the archive and résumé are the deep links. — [brittanychiang.com](https://brittanychiang.com)

3. **Cyd Stumpel — https://cydstumpel.nl** (live, "Cyd Stumpel | Portfolio")
   - Awwwards **SOTD, May 28, 2022** (score 7.36) — [Awwwards](https://www.awwwards.com/sites/cyd-stumpel-portfolio-2022). Codrops profile (Jun 2026) describes her as a freelance creative developer, speaker and part-time teacher in Amsterdam — [Codrops](https://tympanus.net/codrops/2026/06/17/always-building-always-learning-cyd-stumpels-journey-through-the-modern-web/).
   - Palette: #111111 dominates (98 occurrences) as a near-black base, with **lime #e2fc91** as the main accent, plus lavender #ba9eff, sky #83cef6, warm cream #fff5ee and a red-orange #d9533f. Fonts: Bueno (display) and Geist. — [cydstumpel.nl](https://cydstumpel.nl)
   - Copy and navigation: "Copy email" button and a "Menu". The intro names client types ("small studio's… freelancers… large international companies, I create websites for all of them"), so one sentence speaks to several audiences. — [cydstumpel.nl](https://cydstumpel.nl)

4. **Dennis Snellenberg — https://dennissnellenberg.com** ("Freelance Designer & Developer")
   - Awwwards **SOTD, Apr 4, 2022** — [Awwwards](https://www.awwwards.com/sites/dennis-snellenberg). His earlier portfolio got an **Honorable Mention, Aug 15, 2019** — [Awwwards](https://www.awwwards.com/sites/dennis-snellenberg-portfolio).
   - Palette: charcoal #1c1d20 and #101010, white, warm greige #e0d9d1, grey #48494a. It is nearly monochrome and relies on photography and motion. Custom typeface "Dennis Sans". The preloader cycles greetings (Hello / Bonjour / Ciao / Hallå / Guten tag / Hallo), then shows Home / Work and a client list (TWICE, The Damai, FABRIC™, AVVR, One:Nil…). — [dennissnellenberg.com](https://dennissnellenberg.com)

5. **Robin Noguier — https://robin-noguier.com** ("Interactive Designer")
   - Awwwards **SOTD, Oct 27, 2020** — [Awwwards](https://www.awwwards.com/sites/robin-noguier-portfolio).
   - Palette: white dominates (#fff ×251), with a dusty blue #3d6681, pale aqua #d5dedd and small accents of **coral #ff6f64**, red #fe3448 and pale yellow #fff794. It's a light site that uses colour as small sparks. Font: Silka. The navigation renders in JS, so no labels could be scraped. — [robin-noguier.com](https://robin-noguier.com)

6. **Nathan Smith — http://www.nathansmith.design** (live)
   - Awwwards **SOTD, Jan 2, 2023**. Awwwards' description: "allows for non-linear ways to explore projects — from highlighting new work to riffling through the archive" — [Awwwards](https://awwwards.com/sites/nathan-smith).
   - Palette: black/white/greys with a **chartreuse #d9ff00** accent and a warm off-white #e2e1d9. Built on Webflow. — [nathansmith.design](http://www.nathansmith.design)

7. **Lynn Fisher — https://lynnandtonic.com** (live; the footer shows "v. XIX")
   - Widely cited for redesigning her portfolio every year from a blank CSS file and archiving every version. She has used the redesigns to learn responsive design, flexbox and CSS grid — [Adobe XD Ideas interview](https://xd.adobe.com/ideas/perspectives/interviews/lynn-fishers-annual-portfolio-redesign-skills-sharp/); [web.dev community highlight](https://web.dev/blog/community-highlights/lynn-fisher); [&yet case study](https://blog.andyet.com/2018/01/09/case-study-lynnandtonic-refresh/).
   - Current palette: **deep teal-navy #14303f**, red **#ff3b3b**, stone #e4e2d7, near-black #111. Type: Sydonia Atramentiqua (a decorative serif). Navigation: **About / Work / Thoughts / Archive / RSS / Gifs**. — [lynnandtonic.com](https://lynnandtonic.com)

8. **Josh W. Comeau — https://www.joshwcomeau.com** (live)
   - A widely followed educator-developer blog/portfolio. The primary nav is topical (CSS / React / Animation / JavaScript / Career / SVG / Next.js / General), with About / Contact / AI Policy in secondary positions. — [joshwcomeau.com](https://www.joshwcomeau.com)
   - Palette: dark mode near-black #0d0f12, **electric blue #4242fa**, **sunshine yellow #ffd500**, a magenta-pink hue (hsl 326°) and a pale blue #e8f1fc. Custom fonts Wotfard and Cartograph CF (mono). — [joshwcomeau.com](https://www.joshwcomeau.com)

9. **Rauno Freiberg — https://rauno.me** (live)
   - A frequently referenced design-engineer site (Vercel). The homepage is almost nothing: year links (2023, 2022), Twitter, GitHub and a copy-email button labelled "Copied", with the line "Make it fast." Palette: #000 / #fafafa with **red-coral #ff484c** as the only strong accent. Type: Georgia serif + JetBrains Mono. — [rauno.me](https://rauno.me)

10. **Paco Coursey — https://paco.me** (live; theme-color #1c1c1c dark / #fff light)
    - Design-engineer (Linear, previously Vercel). The homepage is plain text sections ("Building", "Craft", "Projects", "Writing"), with one-line project descriptions such as "Composable command menu React component" (cmdk). — [paco.me](https://paco.me)

11. **Emil Kowalski — https://emilkowal.ski** (live)
    - A design-engineer known for animation craft. The palette is almost entirely neutral (#f5f4f4, #0b0b09, translucent blacks at 2–8%), with serif, sans and mono font variables. The nav is just name / "AI for UI" / Twitter / GitHub. — [emilkowal.ski](https://emilkowal.ski)

12. **Jhey Tompkins — https://www.jhey.dev** (live; theme-color #000)
    - A creative-coder site. Nav labels: "prototypes", "Known for", "Wait, how did you do that?", "conferences", "Index", "Email", "AMA". The hero reads "Crafting interfaces". The palette uses an OKLCH neutral ramp on black/white. — [jhey.dev](https://www.jhey.dev)

#### B. Photographers / videographers (some also code or run a business)

13. **Kaat DM — https://kaatdm.com** (European elopement & wedding photographer)
    - Awwwards **Honorable Mention, Jul 4, 2025**: "A travel-inspired portfolio site for KaatDM, an adventurous European wedding photographer" — [Awwwards](https://www.awwwards.com/sites/kaat-dm).
    - Palette: **dark olive/moss #41453d** as the main colour (13 occurrences), white and black. Font: PP Neue Montreal. — [kaatdm.com](https://kaatdm.com)
    - Navigation (the best two-audience example found): **Stories / About / Pricing / For photographers / Say hi**. A top bar reads "Now taking bookings for 2026 & 2027". Service cards (Elopements + micro weddings, (Destination) weddings, Adventure sessions) each link to a pricing page. There's an "Upcoming travels" list, a four-step "Next steps" process (Say hello → Let's have coffee → Slay the paperwork monster → Enjoy the ride), and the closing CTA "Are you ready to do epic stuff together?". The Pricing dropdown includes "Brands & events". — [kaatdm.com](https://kaatdm.com) (structure read via fetch on 2026-12-06)

14. **Brady Perron — https://www.bradyperron.com** (Brooklyn videographer/director/editor/photographer)
    - Awwwards **Honorable Mention, Jun 4, 2026**: "Interactive portfolio for Brooklyn-based Videographer/Director/Editor/Photographer" — [Awwwards](https://www.awwwards.com/sites/brady-perron).
    - Strictly black/white (#000, #fff, translucent overlays). The serif is Fraunces. The hero stacks the slashed roles ("Videographer/ Director/ Editor/ Photographer.") and the nav is minimal (list / about / close). — [bradyperron.com](https://www.bradyperron.com)

15. **Hannah Miles — https://www.hannahmiles.com** (London photographer: menswear, people, commercial)
    - Awwwards **Honorable Mention, Sep 16, 2025** — [Awwwards](https://www.awwwards.com/sites/hannah-miles). The site is live (HTTP 200) but renders fully client-side, so no palette or navigation could be scraped.

16. **Peter McKinnon — https://www.petermckinnon.com** (photographer/videographer/YouTuber with a product business)
    - Nav sorts work by subject (**People / Portraits / Lifestyle / Places / Things**) and lists **Clients / About / Connect / Shop**, plus a visible sales@ email. A print-shop banner ("Order Prints In Time For Dec 24th Delivery") shows the commerce side. Palette: white with dark navy #123/#125, a **red #f23d3d** accent and blush #fed9db. Serif: Volkhov. — [petermckinnon.com](https://www.petermckinnon.com)

17. **Gavin Schneider Productions — https://www.gsproductions.co.za** (Cape Town film & stills production. **This is a company, not an individual**. It's included as the closest event/production reference.)
    - Awwwards **SOTD, Mar 4, 2026** — [Awwwards](https://www.awwwards.com/sites/gavin-schneider-productions).
    - Palette: off-white #fbfbfb and black, a grey ramp (#979797, #cfcfcf, #686868), no accent hue. Type: Suisse. — [gsproductions.co.za](https://www.gsproductions.co.za)

18. **Austin Mann — https://www.austinmann.com** ("Travel Photographer")
    - Known for his annual iPhone camera field reviews. Palette: Apple-like near-black #1d1d1f with a white and grey ramp. Theme-color is a **warm paper #f8f5ef**. Uses a mono + sans pairing. The homepage leads with "Field Notes" / "Read the entry →", so the writing is the front door. — [austinmann.com](https://www.austinmann.com)

#### C. Developer-photographers and multi-hyphenates (closest to the brief)

19. **Tom MacWright — https://macwright.com** (developer and founder of Placemark/Val Town; photographer; illustrator)
    - Nav: **Writing / Reading / Micro / Photos / Drawings / Projects / About**. Photos sit next to code projects as equals, under plain nouns. Palette: white/greys with a muted red #e6504f/#b44240, a periwinkle #b5b5ff and butter-yellow highlights (#fffde8). Display font: Century Supra. — [macwright.com](https://macwright.com)

20. **Paul Stamatiou — https://paulstamatiou.com** (designer-engineer: "Head of Design at" Sesame per the homepage; photographer)
    - "I've been building and running this site for over 20 years, writing about design, code, and just about anything." Recent posts include "Changing how I shoot after burning out from photography" and "Year in review: Limitless, Sesame, Claude Code, and more". Palette: OKLCH neutral ramp with an **olive-lime #65a30d** accent. Custom font "PSC". The homepage shows "10 of 1,225 posts / View all". — [paulstamatiou.com](https://paulstamatiou.com)

21. **Greg Rickaby — https://gregrickaby.com** (title: "Software engineer, photographer, and author")
    - Nav: **Blog / Contact / Photos / Resume / RSS**. "Photos" and "Resume" sit side by side in the top nav, which lets the two audiences find their part. Palette: warm paper #faf8f4 / #f2eee7 with ink #1e1c1a and pastel tints. Uses a pixel font variable plus Roboto and mono. — [gregrickaby.com](https://gregrickaby.com); also cited as a software engineer and self-taught photographer in [about page](https://gregrickaby.com/about)

22. **Craig Mod — https://craigmod.com** (title: "Writer + Photographer". Runs walking projects in Japan and a paid membership.)
    - Nav: **Books / Essays / Membership / Shop! / On Margins / SW945 / Newsletters / Ridgeline**. The meta description mentions "walks across Japan, pizza toast, books, photography". He combines books, photography, a membership business and walk-based projects (event-like experiences). Palette: white/greys (#333, #efefef) with a single link blue #3a7ac7. Typography mixes serif and sans with Japanese Hiragino fallbacks. — [craigmod.com](https://craigmod.com)

23. **Tobias van Schneider — https://vanschneider.com** (title: "Creative Direction – House of van Schneider")
    - A multi-hyphenate hub. Nav: **threerooms / essays / the weekly / mixtapes / books / quotes / the praxis / artifacts / photo archive**, plus a "JOIN MY NEWSLETTER" CTA. Palette: white and near-black (#020202, #1e1e1e) with a slate #3d3f40. Type: Maison Neue (Book/Demi/Bold). — [vanschneider.com](https://vanschneider.com)

24. **Steph Ango — https://stephango.com** (designer, CEO of Obsidian, maker of the Flexoki colour scheme)
    - Nav: **About / Now / Latest / Topics**, plus a tag cloud (advice, ai, design, evergreen…). The palette uses his own **Flexoki** variables: warm paper #fffcf0, peach and orange tints (#ffe1c5, #fed3af) and a **deep teal rgba(30,95,91)**. It's an "ink on paper" approach with a teal accent. — [stephango.com](https://stephango.com)

### Inferences
- Bruno Simon, Cyd Stumpel, Nathan Smith, Dennis Snellenberg and Robin Noguier have a lot of motion and WebGL and are built to win awards. Brittany Chiang, Rauno, Paco and Emil show restraint and get cited for being readable. A person whose site has to sell bookings and also show 48 case studies is closer to Kaat DM (booking funnel) plus Brittany Chiang (case-study index) than to Bruno Simon.
- The developer-photographer sites (MacWright, Stamatiou, Rickaby, Mod) all treat "Photos" as a top-level noun next to "Writing/Projects/Resume". None of them tries to merge the identities into one hero statement.

### Gaps
- I found no award-recognized personal site for someone who is an **event producer + photographer + developer** at once. Gavin Schneider Productions is a company, and Craig Mod's walks are the nearest "events" analogue.
- Henry Heffernan (https://henryheffernan.com, live, title "Henry Heffernan - Portfolio 2022", OCR-A monospace, retro 3D computer) is often cited. I couldn't confirm his Awwwards listing because the slug I guessed returned 404, so he is excluded from the award claims.
- Adham Dannaway (adhamdannaway.com) is well known for a designer/coder split-face hero. The site returned HTTP 202 with an empty body (bot protection), so I couldn't verify it. Not included.
- Chris Burkard (chrisburkard.com) returned HTTP 406 to automated fetches, so I couldn't verify it.
- Godly, Siteinspire, Bestfolios and One Page Love were not checked directly. The award evidence here is Awwwards only.

## How do sites that serve two audiences (clients booking creative services AND employers/collaborators viewing technical work) structure the homepage and navigation?

### Takeaway
The patterns that work give each audience its own plainly labelled nav item (Kaat DM: "Pricing" for couples vs "For photographers"; Rickaby: "Photos" vs "Resume"; MacWright: "Photos" vs "Projects"). They put the commercial CTA in a persistent banner or in the closing section, not the hero. Technical depth goes into an archive or index linked from a summary page, as in Brittany Chiang's "View Full Project Archive".

### Cited Findings
- Kaat DM puts the booking audience everywhere: a top announcement bar ("Now taking bookings for 2026 & 2027"), service cards linking to pricing, a 4-step process and a closing CTA. The second audience (other photographers) gets exactly one labelled nav and footer entry, "For photographers". Pricing also covers "Brands & events". — [kaatdm.com](https://kaatdm.com)
- Brittany Chiang uses a single scroll with a sticky left nav (About / Experience / Projects). The full résumé and the full project archive are separate deep links, so recruiters get a summary first and depth on demand. — [brittanychiang.com](https://brittanychiang.com); [Elementor](https://elementor.com/blog/best-web-developer-portfolio-examples/)
- Nathan Smith's SOTD-winning site was praised for "non-linear ways to explore projects — from highlighting new work to riffling through the archive", which suits large case-study counts — [Awwwards](https://awwwards.com/sites/nathan-smith).
- Peter McKinnon's photography nav uses subject categories (People / Portraits / Lifestyle / Places / Things), then Clients / About / Connect / Shop, with a direct sales@ email for commercial enquiries — [petermckinnon.com](https://www.petermckinnon.com).
- Greg Rickaby: Blog / Contact / Photos / Resume / RSS. Tom MacWright: Writing / Reading / Micro / Photos / Drawings / Projects. Both rely on flat noun labels and no audience gate — [gregrickaby.com](https://gregrickaby.com); [macwright.com](https://macwright.com).
- Craig Mod sends visitors to products and memberships through the main nav (Books / Membership / Shop!), so the business side and the creative side share one flat bar — [craigmod.com](https://craigmod.com).
- Cyd Stumpel's intro sentence lists the client types she serves (small studios, freelancers, large international companies), so one sentence segments the audience — [cydstumpel.nl](https://cydstumpel.nl).
- Jhey Tompkins uses conversational nav labels ("Known for", "Wait, how did you do that?", "AMA"). Labels with personality are possible if they stay scannable — [jhey.dev](https://www.jhey.dev).

### Inferences
- For a person who runs events, books photo/video work and has a software portfolio of about 48 case studies, the evidence points to three plain nav nouns (e.g. Events / Photo & Film / Software), a persistent booking CTA (Kaat DM pattern), and a filterable case-study index behind a curated "selected work" summary (Chiang/Nathan Smith pattern).
- None of the verified sites uses a "choose your path" splash gate. All of them route through the nav and section CTAs.

### Gaps
- No analytics or conversion data were found for any of these sites, so I can't say which structure converts best.

## What colour approaches do the strongest dark-themed portfolios use to feel distinctive?

### Takeaway
The distinctive dark sites pair a *tinted* near-black (navy slate #0f172a, aubergine #1d1721/#251f2b, teal-navy #14303f, olive #41453d, charcoal #1c1d20), not pure #000, with one saturated accent. That accent is usually teal (Chiang), lime/chartreuse (Cyd Stumpel #e2fc91, Bruno Simon #d5ff95, Nathan Smith #d9ff00) or coral/red (Rauno #ff484c, Bruno #ff6a7c, Lynn Fisher #ff3b3b). Lime + coral on aubergine (Bruno Simon) is the boldest award-winning combination found.

### Cited Findings
- Brittany Chiang: slate-900 #0f172a base, slate-200 text, **teal-300 accent, used about 38 times**, and teal-400 at 10% opacity for tag pills. That makes one accent hue in total — [brittanychiang.com](https://brittanychiang.com).
- Bruno Simon (SOTD 2026): aubergine #251f2b / #1d1721 / #46123b base, **lime #d5ff95**, **coral-pink #ffceca / #ff6a7c**, apricot #ffc67b — [bruno-simon.com](https://bruno-simon.com); [Awwwards](https://www.awwwards.com/sites/brunos-portfolio).
- Cyd Stumpel (SOTD 2022): #111111 base, **lime #e2fc91** primary accent, lavender #ba9eff and sky #83cef6 secondaries — [cydstumpel.nl](https://cydstumpel.nl); [Awwwards](https://www.awwwards.com/sites/cyd-stumpel-portfolio-2022).
- Nathan Smith (SOTD 2023): monochrome plus **chartreuse #d9ff00** — [nathansmith.design](http://www.nathansmith.design); [Awwwards](https://awwwards.com/sites/nathan-smith).
- Lynn Fisher: **deep teal-navy #14303f** with **red #ff3b3b** and stone #e4e2d7 — [lynnandtonic.com](https://lynnandtonic.com).
- Josh Comeau (dark mode): #0d0f12 base, electric blue #4242fa, yellow #ffd500, magenta (hsl 326°). A multi-accent, playful palette that suits a teaching brand — [joshwcomeau.com](https://www.joshwcomeau.com).
- Rauno: #000/#fafafa with a single **red-coral #ff484c** — [rauno.me](https://rauno.me).
- Dennis Snellenberg (SOTD 2022): charcoal #1c1d20 + warm greige #e0d9d1, no saturated accent; the photography carries the colour — [dennissnellenberg.com](https://dennissnellenberg.com).
- Photographer sites keep the UI neutral and let the images carry colour: Brady Perron is pure black/white, Gavin Schneider Productions uses #fbfbfb/#000 with greys, and Kaat DM uses a single earthy olive #41453d — [bradyperron.com](https://www.bradyperron.com); [gsproductions.co.za](https://www.gsproductions.co.za); [kaatdm.com](https://kaatdm.com).
- Warm "paper" light themes are the counter-trend among writer/photographer hybrids: Steph Ango's Flexoki #fffcf0 with deep teal, Austin Mann's #f8f5ef theme-color, Greg Rickaby's #faf8f4 — [stephango.com](https://stephango.com); [austinmann.com](https://www.austinmann.com); [gregrickaby.com](https://gregrickaby.com).

### Inferences
- Teal-on-deep-navy (Chiang) is the best-known developer-portfolio look, which makes it a safe choice but not a distinctive one. A teal accent stands out more on an ink that isn't slate (e.g. Lynn Fisher's #14303f) or next to a warm secondary (Steph Ango's teal + peach).
- For a site that is heavy on photography, the photographer exemplars suggest the dark UI should stay low-chroma. The single accent should go on interactive elements and labels, not on large fills that compete with the images.
- Lime/chartreuse is now common among award-winning creative developers (three of the five Awwwards SOTD developer sites here), so it signals "creative developer" but is starting to feel like a trend.

### Gaps
- Colours were taken from served CSS frequency, not rendered screenshots. Sites whose colours come from JS, WebGL or images (Hannah Miles, Henry Heffernan, Robin Noguier's canvas) may look different from what their CSS suggests.
- No contrast/accessibility audit was done on these palettes.
