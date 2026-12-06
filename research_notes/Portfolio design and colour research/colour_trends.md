# Colour trends and colour practice for dark-themed portfolio sites, 2025-2026

Context checked in the repo: `/home/runner/workspace/portfolio-site/src/styles/global.css` defines dark `--bg #0c1220`, `--accent #4fb3a5` (teal), `--accent-text #8fd6c9`, `--accent-label #f2b161` (amber italic asides, wordmark, current page), status colours `--live #3fb950`, `--info #58a6ff`, `--warn #d29922`, `--private #a371f7`. A light theme exists, using `--accent #1f7a6f` and `--accent-label #c2410c` (orange). The contrast and colour-blindness numbers below are **my own calculations** (WCAG 2.x relative-luminance formula; Machado et al. 2009 CVD simulation matrices at full severity; CIELAB ΔE76). They are not taken from a source, and they can be reproduced.

Source-type legend: **[Forecast]** = trend-forecasting body (WGSN/Coloro, Pantone): proprietary and qualitative, with no public data. **[Guideline]** = platform or standards documentation. **[Opinion]** = blog or agency commentary. **[Case]** = brand or agency case study.

---

## Q1. What do 2025-2026 sources say about lime/chartreuse, coral, teal, and Pantone 2025/2026?

### Takeaway
None of the sources found call any of the three candidates "dated" for web/UI work. Teal is the colour the forecasters back most directly (WGSN/Coloro's Colour of the Year 2026 is "Transformative Teal"), but those forecasts mean a *deep* teal, not the owner's mid-tone #4fb3a5. Pantone's 2025 (Mocha Mousse) and 2026 (Cloud Dancer, a white) picks have little bearing on choosing a dark-site accent. Electric lime is a current pattern, "one neon accent on a dark/neutral base". Its best-known digital owner is Robinhood, rebranded in 2024. Coral has no 2025-26 trend support under that name. Nearby red-orange/orange tones (Persimmon, WGSN "Energy Orange") are being forecast.

### Cited Findings
**Pantone**
- Pantone's 2026 Color of the Year is PANTONE 11-4201 Cloud Dancer, a white, announced 4 Dec 2025. It is the first white Pantone has picked. The 2025 colour was Mocha Mousse, a warm brown. [Forecast] — [NPR](https://www.npr.org/2025/12/04/nx-s1-5632651/pantones-color-of-the-year-2026-white); [Pantone press release](https://www.pantone.com/articles/press-releases/pantone-announces-color-of-the-year-2026-cloud-dancer) (403 when fetched; details come from coverage)
- Pantone's stated rationale for Cloud Dancer is a reaction against feeling "overcommitted and overstimulated in our 24/7 hustle culture". [Forecast/opinion] — [NPR](https://www.npr.org/2025/12/04/nx-s1-5632651/pantones-color-of-the-year-2026-white)
- Pantone 2019 Color of the Year was Living Coral (PANTONE 16-1546), announced 5 Dec 2018, described as a "life-affirming coral hue with a golden undertone". *(2018 source, used only for the association.)* — [Creative Boom](https://www.creativeboom.com/resources/pantones-2019-colour-of-the-year-is-living-coral/); [Print Mag](https://www.printmag.com/color/pantone-names-living-coral-2019-color-of-the-year/)

**WGSN/Coloro (teal and adjacent)**
- WGSN and Coloro named **Transformative Teal** their Colour of the Year 2026. It was announced in 2024 and described as a blend of dark blue and aquatic green. WGSN's head of colour calls it "a new dark shade", positioned as an "alternative dark" for the season. [Forecast] — [MR Magazine](https://mr-mag.com/wgsn-and-coloro-announce-colour-of-the-year-2026-transformative-teal-and-the-key-colours-for-a-w-26-27); [Cosmetics Design Europe, Sept 2024](https://cosmeticsdesign-europe.com/Article/2024/09/16/WGSN-Transformative-Teal-super-relevant-for-the-beauty-industry); [WGSN blog](https://www.wgsn.com/en/blogs/colour-year-2026-transformative-teal) (403 when fetched)
- A/W 26/27 key colours: Transformative Teal, Wax Paper, Fresh Purple, Cocoa Powder, Green Glow. [Forecast] — [MR Magazine](https://mr-mag.com/wgsn-and-coloro-announce-colour-of-the-year-2026-transformative-teal-and-the-key-colours-for-a-w-26-27)
- WGSN/Coloro Colour of the Year **2027 is Luminous Blue** (Coloro 125-28-38), announced 29 Apr 2025. The S/S 27 key colours are Luminous Blue, **Energy Orange** ("high-vibrancy orange"), Pop Pink, Meadowland Green and Clay. FashionUnited notes the release gives no methodology, sample sizes or data. [Forecast] — [FashionUnited](https://fashionunited.com/news/fashion/wgsn-and-coloro-name-luminous-blue-colour-of-the-year-2027/2025042965718); [WGSN press release](https://www.wgsn.com/en/wgsn/press/press-releases/wgsn-and-coloro-reveal-colour-year-2027-luminous-blue-and-s/s-27-key)

**Brand/web trend commentary**
- Davey & Krista (Krista Jones, 2026, date inferred) name three 2026 brand-colour trends:
  - "Airy Mineral Neutrals", tied to Cloud Dancer.
  - "Deep Teal and Organic Earth Contrast": Transformative Teal #1F5C63 with olive, cocoa and clay. They say teal works in light and dark layouts.
  - "Digital Bright Accents on a Soft Neutral Base": one bold accent. Breakout tones are plum, **persimmon (#E85D3F)** and **electric green**, citing Pinterest trend data. Apple Green #7ED957 is the nearest match to lime.

  The piece calls no colour dated, but says "brands that have leaned cold and digital are starting to feel dated". [Opinion] — [Davey & Krista](https://daveyandkrista.com/2026-brand-color-trends/)
- Figma's web-design-trends page (written late 2025, date inferred from "with 2026 around the corner") says "bright, saturated color palettes are making a comeback", driven by Y2K nostalgia and "dopamine design". It says neon and high-contrast pairings are replacing muted tones, especially for lifestyle, beauty and youth brands, and treats dark mode as standard. [Opinion/vendor] — [Figma](https://www.figma.com/resource-library/web-design-trends/)
- Lounge Lizard (agency blog) describes neon returning "smarter": micro-glow accents, focus states, small badges and CTA outlines on dark surfaces. Its sample palette includes Neon Lime #B6FF3B. It says the best 2026 sites treat dark mode "as an intentional brand expression, not a toggle". [Opinion] — [Lounge Lizard](https://www.loungelizard.com/blog/web-design-color-trends/)
- In interiors and fashion, lime/chartreuse is described as reviving rather than fading for 2025-26. One designer warns against "dousing" a space in lime as overwhelming. These are not web sources. [Opinion] — [Livingetc green trends 2026](https://www.livingetc.com/ideas/green-color-trends-2026); [House Digest](https://www.housedigest.com/1888891/home-design-trends-becoming-outdated-2025)
- Made Good Designs: chartreuse suits "daring, design-forward brands" but its intensity "can overwhelm and hurt legibility if overused". On the web it advises using it as an accent with dark text or on dark backgrounds. [Opinion] — [Made Good Designs](https://madegooddesigns.com/?p=6079)
- The Drum (May 2025): in green-tech branding "everyone is green", so brands need to be "specific". This is a sameness warning about green generally, not lime specifically. [Opinion] — [The Drum](https://www.thedrum.com/opinion/2025/05/08/brands-need-step-up-embattled-green-tech-sector)

### Inferences
- **Teal**: The forecasts make teal *on-trend*, not dated, in 2026. They point at deep, inky teal (#1F5C63-ish) used as a *dark/ground* colour, not a mid-saturation teal used as the accent. A mid teal (#4fb3a5, HSL ~172°/40%/51%) on navy is a very common dark-UI and developer-tool combination, which is probably why the owner hears it as "classic". The risk is *genericness*, not datedness. Teal-on-navy also sits in the same cool blue-green family as the background, so the accent creates little hue contrast.
- **Lime/chartreuse**: Current. It matches the "one electric accent on a neutral/dark base" formula several 2025-26 sources describe. The risk is association: Robinhood (fintech), and the general "neon on black" tech/crypto aesthetic. Lime also reads as tech-product rather than photographic or editorial.
- **Coral (#ff6b4a)**: No 2025-26 source calls coral dated, and none promotes it by name either. The 2019 Living Coral association is now seven years old. Pantone's Living Coral was pinker and softer than #ff6b4a, which is closer to a red-orange (hue ~11°). That puts #ff6b4a near the forecast "Persimmon" (#E85D3F) and WGSN "Energy Orange", so calling it "persimmon/vermilion" is more accurate than "coral". Warm accents also run against the "cold and digital is dated" remark.
- **Pantone 2025/2026**: Mocha Mousse and Cloud Dancer don't argue for any of the three accents. Cloud Dancer argues, if anything, for a softer warm-white text colour and for calm, which is compatible with a dark site and a single restrained accent.

### Gaps
- No primary-source *data* (usage counts, Awwwards/Godly palette statistics) was found on how often lime, coral or teal accents appear on award-winning sites in 2025-26. All the trend material is forecaster or opinion.
- I found no source explicitly calling coral "dated" or "post-2019 cliché". The dated claim is unsupported either way.
- I could not fetch the full text of the Pantone or WGSN primary pages (HTTP 403). Details come from press coverage.
- I found no Smashing Magazine, It's Nice That, Eye on Design or Awwwards colour-trend roundup for 2025-26 within the search budget.

---

## Q2. Which accent strategies make a dark UI distinctive?

### Takeaway
Platform guidance converges on three rules: dark surfaces dominate, accents are few and used sparingly, and on dark grounds accents should be lighter or desaturated tones rather than fully saturated ones. Distinctiveness in current commentary comes from *one* committed, specific accent plus a carefully tinted neutral system, rather than from multiple competing accents. Practitioners recommend tinting neutrals toward the brand hue.

### Cited Findings
- Android/Material (Wear M2.5 guidance, derived from Material 2 dark theme):
  - Saturated colours "don't meet WCAG's accessibility standard of at least 4.5:1 for body text against dark surfaces" and "produce optical vibrations against a dark background, which can cause eye strain"; use desaturated colours instead.
  - Material's baseline dark theme uses the 200 tone of the primary colour, and recommends "lighter tones (200-50), rather than saturated tones (900-500)".
  - "Use accent colors sparingly to accent key elements, such as text or buttons."
  - Accents "are typically light (desaturated pastels) or bright (saturated, vivid colors)".

  [Guideline] — [Android Developers, Wear color](https://developer.android.com/design/ui/wear/guides/m2-5/styles/color); see also [Material 2 Dark theme](https://m2.material.io/design/color/dark-theme) (page not machine-readable when fetched)
- Zeplin: "choose just one bright brand color and use it as an accent" in a dark palette. When more emphasis is needed, use a lighter but still desaturated shade rather than raising saturation. [Opinion] — [Zeplin blog](https://blog.zeplin.io/dark-mode-color-palette) (via search snippet)
- Robinhood's 2024 identity (Porto Rocha) uses "a focused palette of black, white and mature neutrals that make room for pops of Robin Neon: a new electric yellow green unique to Robinhood". This is the single-vivid-accent strategy in practice. [Case] — [Porto Rocha](https://www.portorocha.com/robinhood)
- Davey & Krista: "a calm base plus an expressive accent" is the dominant 2026 brand formula, and bright accents should be used with restraint. [Opinion] — [Davey & Krista](https://daveyandkrista.com/2026-brand-color-trends/)
- Tinted neutrals:
  - Practitioner guidance adds a small chroma (OKLCH C ≈ 0.005-0.015) to all neutrals, hued toward the brand colour ("if your brand color is teal, your neutrals lean toward teal").
  - Dark surfaces should never be pure black; ~12-18% lightness is suggested.

  [Opinion] — [color-and-contrast reference (impeccable/nqui docs)](https://cdn.jsdelivr.net/npm/@nqlib/nqui@0.6.3/docs/nqui-skills/impeccable/reference/color-and-contrast.md); OKLCH tooling — [Evil Martians: OKLCH in CSS](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl), [Evil Martians Harmony](https://github.com/evilmartians/harmony)
- Lounge Lizard: neon belongs in focus states, badges and CTA outlines, not large fills. [Opinion] — [Lounge Lizard](https://www.loungelizard.com/blog/web-design-color-trends/)

### Inferences
- The current site already follows the "tinted neutral" principle. #0c1220 and its raised/inset/border steps are blue-tinted, not grey. Its feeling of genericness more likely comes from the accent's hue being close to the ground (blue-green on blue-black), plus a split between two accents (teal for actions, amber for labels/wordmark). That split is a *duotone* strategy, and it dilutes ownership of either colour.
- Options that follow the evidence:
  - **(a) Commit to one owned accent** (lime *or* warm red-orange), keep it rare (CTAs, focus, current page), and retire or mute the second.
  - **(b) Keep teal but make it specific**: shift toward the forecast deep teal for surfaces or the ground, and use a contrasting warm accent.
  - **(c) Keep amber as the sole "voice" colour and drop teal.** Amber already does the identity work (wordmark, badge).
- Complementary contrast: a warm accent (amber, coral/persimmon) on a blue-black ground gives hue contrast. Teal on blue-black doesn't. This is basic colour theory, not a sourced trend claim.
- Drawing the accent from the owner's photography is a defensible differentiator for a photographer. I found no source evaluating it (see Gaps).
- At 85% HSL saturation, lime #c5f04a is exactly the kind of "saturated colour on dark" Material warns can vibrate. Its luminance is very high (14:1 on the bg), so it should be confined to small areas. The teal (40% saturation) is already in Material's "desaturated" zone, which helps comfort but also makes it quieter and more generic.

### Gaps
- I found no authoritative source on deriving a UI palette from one's own photography (e.g., extracting a signature hue from a portfolio). That recommendation is inference only.
- I found no quantitative study on duotone vs single-accent distinctiveness or memorability.

---

## Q3. Accessibility: light mode, WCAG contrast, colour-vision deficiency

### Takeaway
All three accents pass WCAG AA as text on #0c1220. On a light background, though, lime has to darken to olive (#5d7a0a) to reach 4.5:1, so it effectively stops being "electric lime" in light mode. Coral and teal translate more gracefully. Under red-green colour-vision deficiency, coral collapses toward the site's existing amber, while lime stays the most distinct from amber.

### Cited Findings
- WCAG AA minimums are 4.5:1 for body text and 3:1 for large text and UI components. Android/Material applies the 4.5:1 body-text minimum to dark-theme colours on all elevation surfaces. [Guideline] — [Android Developers](https://developer.android.com/design/ui/wear/guides/m2-5/styles/color); [W3C WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/)
- Made Good Designs: bright yellow-greens can fail with light (white) type, so check contrast and pair them with dark text. [Opinion] — [Made Good Designs](https://madegooddesigns.com/?p=6079)
- Wise's 2023 rebrand to an "energetic and electric green" (agency Ragged Edge) was tested against WCAG with consumer feedback. Wise uses green sparingly to highlight key actions. [Case] — [Tearsheet](https://tearsheet.co/marketing/from-safe-blue-to-citrus-green-how-wise-rebranded-to-an-identity-that-is-exciting-and-good-for-its-bottom-line/)

**My calculations (WCAG 2.x contrast ratios):**

| Accent | On dark bg #0c1220 | On white | Dark ink #0c1220 on accent fill | White text on accent fill | Darkest same-hue variant reaching 4.5:1 on light bg #f6f8fb | 3:1 variant (UI/large) |
|---|---|---|---|---|---|---|
| Teal #4fb3a5 | 7.41 | 2.52 | 7.41 | 2.52 (fails) | #367d73 | #449d90 |
| Lime #c5f04a | 14.19 | 1.32 | 14.19 | 1.32 (fails badly) | #5d7a0a (olive) | #769b0d |
| Coral #ff6b4a | 6.64 | 2.82 | 6.64 | 2.82 (fails) | #db2800 (red) | #ff542e |
| Amber #f2b161 (current label) | 10.01 | — | — | — | — | — |

**My calculations (CVD simulation, Machado 2009, full severity; CIELAB ΔE76 between simulated colours, higher = more distinct; ΔE below ~20 is risky for small text-sized marks):**

| Pair | Normal vision | Protanopia | Deuteranopia | Tritanopia |
|---|---|---|---|---|
| Teal vs amber #f2b161 | 70.9 | 45.4 | 57.0 | 78.1 |
| Lime vs amber | 57.3 | 37.8 | **19.6** | 47.9 |
| Coral vs amber | 41.4 | **21.1** | **11.0** | 39.7 |
| Teal vs `--live` #3fb950 | 50.1 | 49.7 | 43.0 | **6.8** |
| Lime vs `--live` | 41.3 | 36.0 | 37.6 | 38.9 |
| Coral vs `--live` | 109.8 | **21.0** | **12.8** | 114.2 |

Simulated appearance: under deuteranopia, teal becomes a neutral grey (#9c9ea6), lime a yellow (#f8e058) and coral an olive-tan (#b8a646). Under protanopia, coral becomes dark olive (#938646).

### Inferences
- **Lime in light mode**: the 4.5:1 variant (#5d7a0a) is a muddy olive, so the "electric" identity exists only in dark mode. Two workable approaches:
  - Use lime only as a *fill* with dark ink text (14:1), plus a dark outline in light mode.
  - Accept a separate light-mode olive token, like the current `#1f7a6f` teal.
- **Coral**:
  - It loses distinctiveness against the amber notes for ~6-8% of men with red-green CVD (deutan ΔE 11). Coral plus amber would effectively read as one warm hue to them.
  - In light mode the 4.5:1 coral (#db2800) is a pure red that reads as "error". It would also clash with the existing light-mode orange `--accent-label #c2410c`.
  - Choosing coral probably means removing or retuning the amber.
- **Teal**:
  - It is the safest choice for CVD against amber, which is part of why teal + amber is a "classic" accessible pairing.
  - Under deuteranopia it reads as grey, so its *accent* function relies on luminance, not hue.
  - Under tritanopia it nearly matches the `--live` green status colour.
- **White text on any of the three fills fails AA.** The site already uses dark ink (`--accent-ink`) on fills, which stays correct for all three.

### Gaps
- I didn't fetch the WebAIM contrast guidance or WCAG 3/APCA material within budget. APCA would rate lime-on-dark differently, since very-high-luminance colours on dark can be harsh. No sourced numbers are available.
- I did not verify CVD prevalence figures in this session (the commonly cited ~8% of men / ~0.5% of women with red-green CVD is from general knowledge).

---

## Q4. How do well-known brands use electric lime or coral successfully?

### Takeaway
Electric lime is well established in fintech and tech: Robinhood (2024, "Robin Neon", #CCFF00) and Wise (2023, citrus "Bright Green"). Both use it as a rare, high-energy pop against black, white or neutrals, not as a fill everywhere. I found no strong 2024-26 case studies of coral as a primary digital accent.

### Cited Findings
- **Robinhood** (Porto Rocha, 2024 evolution, fully rolled out by early 2025): "Robin Neon: a new electric yellow green unique to Robinhood", used as "pops" within "a focused palette of black, white and mature neutrals". [Case] — [Porto Rocha](https://www.portorocha.com/robinhood)
- Robinhood's lime is commonly cited as #CCFF00 and is used primarily for main CTAs. The sources are unofficial design-reference sites and less reliable. [Opinion/reference] — [Refero style reference](https://styles.refero.design/style/48ba2283-13b5-423a-8742-390ea4e53c36)
- **Wise** (2023 rebrand, Ragged Edge): it moved from a "safe blue" to a "citrusy", "electric" green to escape the fintech "sea of sameness". Green highlights key actions. Company-reported results include personal multi-product customers rising from 36% to 48% (FY2024), but these aren't attributable to colour alone. [Case] — [Tearsheet](https://tearsheet.co/marketing/from-safe-blue-to-citrus-green-how-wise-rebranded-to-an-identity-that-is-exciting-and-good-for-its-bottom-line/)
- Spotify, Xbox and Monster Energy are also cited as electric or acid-green brands conveying energy. These come from a low-quality aggregator. [Opinion] — [Adobe Express green logos](https://www.adobe.com/express/learn/blog/green-logo-ideas); [Fabrik Brands](https://fabrikbrands.com/branding-matters/logofile/famous-green-logos-companies-with-green-logos/)

### Inferences
- Lime's most prominent current association is *fintech and money apps* (Robinhood, Wise). For a photographer and event producer, that association could pull the site toward "trading app" or "SaaS" unless the accent is used very sparingly.
- Both successful lime cases pair lime with *neutral* black, white or grey, not with a tinted navy. Lime on #0c1220 will look more "night-mode dev tool" than Robinhood's black.
- Warm red-orange accents are well represented in editorial and creative brands generally, but I found no sourced examples within the budget.

### Gaps
- No sourced 2024-26 examples of coral or persimmon as a primary accent on notable portfolio, agency or editorial sites.
- No Awwwards/Godly examples of photographer portfolios using lime, coral or teal accents were found in the search budget.
