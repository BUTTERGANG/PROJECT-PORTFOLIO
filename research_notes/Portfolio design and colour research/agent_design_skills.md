# Design skills and design-guidance packs for AI coding agents (2025-2026)

Research date: 2026-12-06. Star counts and dates were read from the GitHub REST API on that date. The skill files were read from raw.githubusercontent.com `main`. Nothing was installed or run.

## What official Anthropic skills exist for design/front-end work, and what do they instruct?

### Takeaway
Anthropic publishes several design-related skills in `anthropics/skills`: frontend-design, canvas-design, theme-factory, brand-guidelines, web-artifacts-builder and algorithmic-art. frontend-design is also a plugin in the official Claude Code marketplace. The original Nov 2025 frontend-design skill pushed "bold" choices: distinctive fonts, atmospheric backgrounds and staggered motion. It was rewritten in 2026 (June and Sept updates) to push **restraint and avoidance of named AI clichés** instead. The current version explicitly lists "near-black background with a single bright acid-green or vermilion accent", "tinted near-black (#0B0B0B, #111)", ALL-CAPS eyebrow labels, monospace data labels and "→" on links as generated-page tells. Several of these sit very close to a dark, serif-heading, single-accent portfolio.

### Cited Findings
**Repository and installation**
- `anthropics/skills` was created 2025-09-22 and last pushed 2026-12-04. It had about 204,783 stars. Its `skills/` folder contains algorithmic-art, brand-guidelines, canvas-design, frontend-design, theme-factory, web-artifacts-builder, webapp-testing, skill-creator, docx/pdf/pptx/xlsx and others. — [GitHub API: anthropics/skills](https://github.com/anthropics/skills)
- Install in Claude Code with `/plugin marketplace add anthropics/skills`, then `/plugin install example-skills@anthropic-agent-skills` or `document-skills@anthropic-agent-skills`. You then use a skill by mentioning it. Each skill is a folder containing a `SKILL.md`. — [anthropics/skills README](https://github.com/anthropics/skills)
- frontend-design also appears as a plugin in `anthropics/claude-plugins-official` (about 49,232 stars, created 2025-11-20), Anthropic's "Official, Anthropic-managed directory of high quality Claude Code Plugins". The older path `anthropics/claude-code/plugins/frontend-design` now returns 404, so the plugin appears to have moved. — [claude-plugins-official](https://github.com/anthropics/claude-plugins-official)

**frontend-design history**
- The commit history for `skills/frontend-design` shows three dated commits:
  - 2025-12-01 (initial)
  - 2026-06-09 "Update frontend-design skill (#1293)"
  - 2026-09-03 "Update frontend-design skill to avoid generic design defaults (#1713)"
  — [commit history](https://github.com/anthropics/skills/commits/main/skills/frontend-design)
- A dev.to post claims the rewrite "named 3 AI design clichés with hex codes". I did not verify its exact date. — [dev.to](https://dev.to/kenimo49/anthropic-rewrote-frontend-design-skill-3-ai-design-cliches-named-with-hex-codes-22m4)

**Anthropic blog, "Improving frontend design through Skills" (Nov 12, 2025)**
- Its core idea is "distributional convergence": "Safe design choices–those that work universally and offend no one–dominate web training data." Unguided output tends toward Inter, purple gradients on white, and minimal animation. — [Anthropic blog](https://claude.com/blog/improving-frontend-design-through-skills)
- Typography guidance:
  - Avoid Inter, Roboto, Open Sans, Lato and system fonts.
  - Example fonts: JetBrains Mono, Fira Code, Space Grotesk, Playfair Display, Crimson Pro, IBM Plex, Source Sans 3, Bricolage Grotesque, Newsreader.
  - Pair for high contrast, such as serif with geometric sans, or display with mono.
  - "Use extremes: 100/200 weight vs 800/900, not 400 vs 600."
  - "Size jumps of 3x+, not 1.5x."
  - "Pick one distinctive font, use it decisively."
  — [Anthropic blog](https://claude.com/blog/improving-frontend-design-through-skills)
- Colour guidance: "Dominant colors with sharp accents outperform timid, evenly-distributed palettes." Use CSS variables, and draw on IDE themes and cultural aesthetics for inspiration. — [Anthropic blog](https://claude.com/blog/improving-frontend-design-through-skills)
- Process: the final skill is a compact prompt of about 400 tokens. It ends with a reminder to vary choices because models still converge, for example on Space Grotesk. — [Anthropic blog](https://claude.com/blog/improving-frontend-design-through-skills)

**Original skill text (Dec 2025 version)**
- Typography: "Avoid generic fonts like Arial and Inter… Pair a distinctive display font with a refined body font."
- Colour: "Commit to a cohesive aesthetic. Use CSS variables."
- Motion: "one well-orchestrated page load with staggered reveals (animation-delay) creates more delight than scattered micro-interactions."
- Backgrounds: "Create atmosphere and depth rather than defaulting to solid colors… gradient meshes, noise textures… grain overlays."
- "NEVER converge on common choices (Space Grotesk, for example)."
- "Minimalist or refined designs need restraint, precision, and careful attention to spacing, typography, and subtle details."
— [SKILL.md @ef74077](https://github.com/anthropics/skills/blob/ef740771ac901e03fbca3ce4e1c453a96010f30a/skills/frontend-design/SKILL.md)

**Current skill text (Sept 2026 version), read in full**

*Grounding and the hero*
- Ground the design in the subject: "The subject's industry, subject matter, materials, and vernacular are where distinctive visual choices come from."
- The hero should "Open with the most characteristic thing in the subject's world". The "big number with a small label, supporting stats, and a gradient accent is the default treatment."

*Typography*
- "use one family or two, and if two, make them clearly distinct."
- "Choose your typefaces deliberately, not the default families you would reach for on any other project, and set a clear type scale following the default guidance of The Elements of Typographic Style."
- "Default to line lengths of less than 80 characters. Serif typefaces can have slightly longer line lengths; give serif body text slightly more line-height than a sans-serif."
- Tells to avoid: "Accenting just a single word or phrase in a headline… Using all caps for labels… Adding unnecessary typographic labels above content."

*Structure and motion*
- "Visual structure is information." Numbered markers (01/02/03) are only for real sequences.
- Motion: "fade-and-slide-up entrances on each section and hover transitions on every card are the generic default and read as AI-generated. Motion that answers a person's action… is welcome."

*Named AI clusters to avoid*
- (1) A cream background (#F4F1EA) with a high-contrast serif display and terracotta accent (#D97757).
- (2) "a near-black background with a single bright acid-green or vermilion accent".
- (3) A broadsheet layout with hairline rules and zero radius.
- (4) The SaaS-card kit with identical rounded cards and an `rgba(0,0,0,.1)` shadow.
- (5) Template chrome: "a tracked-out ALL-CAPS eyebrow label above every heading; meta strings joined with middle dots ('A · B · C'); labels built as 'WORD — fragment'…; tinted near-black (#0B0B0B, #111) standing in for black; a monospace face for small data labels; a '→' appended to link and button text."
- "All traits are legitimate for some briefs, but they are defaults rather than choices."

*Process and restraint*
- Process: plan a token system first, with 4–6 named hex values, typefaces and roles, ASCII-wireframe layout, alignment, and principles. Then "review that plan against the brief" and revise anything generic before coding. Watch for CSS specificity conflicts in section padding and margin.
- "Spend your boldness in one place. Let one element be the memorable thing, keep everything around it quiet and disciplined."
- Quality floor: "responsive down to mobile, visible keyboard focus, reduced motion respected, visually accessible, harmonious color palettes."
- Critique with screenshots, and apply "Chanel's advice… remove one accessory".

*Copy*
- Use plain, active, sentence-case copy: "Save changes," not "Submit."

— [frontend-design SKILL.md (main)](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)

**Other Anthropic design skills**
- **web-artifacts-builder** (claude.ai, React + Tailwind + shadcn/ui bundled to a single HTML file): "To avoid what is often referred to as 'AI slop', avoid using excessive centered layouts, purple gradients, uniform rounded corners, and Inter font." — [web-artifacts-builder SKILL.md](https://github.com/anthropics/skills/blob/main/skills/web-artifacts-builder/SKILL.md); [Anthropic blog](https://claude.com/blog/improving-frontend-design-through-skills)
- **theme-factory** offers 10 preset themes, each with "a cohesive color palette with hex codes" and "complementary font pairings for headers and body text". Examples are Ocean Depths, Modern Minimalist, Arctic Frost and Midnight Galaxy. It can also generate a custom theme and then "ensure proper contrast and readability". It targets slides, docs and HTML pages. — [theme-factory SKILL.md](https://github.com/anthropics/skills/blob/main/skills/theme-factory/SKILL.md)
- **canvas-design** works in two steps. It first writes a "design philosophy" (a named aesthetic movement in 4–6 paragraphs), then expresses it as a PNG or PDF that is "90% visual design, 10% essential text". It is for posters and art, not web UI. — [canvas-design SKILL.md](https://github.com/anthropics/skills/blob/main/skills/canvas-design/SKILL.md)

### Inferences
- The current frontend-design skill effectively flags the portfolio's archetype (dark, serif headings, one accent) as a cluster to treat with suspicion. That does not make the archetype forbidden: "the brief's own words always win". But the teal accent should be chosen for a reason tied to the subject, and so should true black versus a tinted near-black.
- The skill also flags template chrome to audit for: ALL-CAPS eyebrows, "A · B · C" meta lines, mono labels and → arrows.
- The guidance shifted between 2025 and 2026 from "be bold: grain, gradients, staggered reveals" to "one memorable element, quiet elsewhere, remove one accessory". For a minimal-JS Astro site, the 2026 guidance fits better: a single orchestrated load moment or none, with no per-section fade-ups.

### Gaps
- I did not read the brand-guidelines or algorithmic-art skill text. brand-guidelines is believed to encode Anthropic's own brand, which is not relevant to a personal site.
- The exact contents of the claude-plugins-official frontend-design plugin were not diffed against the anthropics/skills version.

## Notable community skill packs, plugins and marketplaces (reputation and adoption)

### Takeaway
The largest community design packs by stars are:
- nextlevelbuilder **ui-ux-pro-max** (about 159k stars): a searchable database of styles, palettes and font pairings.
- pbakaus **Impeccable** (about 123k): design commands plus a deterministic "slop detector".
- Vercel's **web-interface-guidelines** and **agent-skills** (about 35k for agent-skills, with a `web-design-guidelines` skill).
- ibelick **ui-skills** (about 12k).
- Dammyjay93 **interface-design** (about 6k).

Awesome lists (ComposioHQ about 81k, VoltAgent about 38k, travisvn about 16k) catalogue these.

### Cited Findings
**Impeccable** (`pbakaus/impeccable`)
- Repo facts: about 122,543 stars, created 2025-11-16, pushed 2026-12-06. — [GitHub](https://github.com/pbakaus/impeccable)
- Install with `npx impeccable install`, or in Claude Code with `/plugin marketplace add pbakaus/impeccable`. Run `/impeccable init`, which writes `PRODUCT.md`; `/impeccable document` writes `DESIGN.md`. — [README](https://github.com/pbakaus/impeccable)
- It offers 24 commands, for example bolder, quieter, distill, colorize, typeset, layout, animate, critique, audit, polish and harden. — [README](https://github.com/pbakaus/impeccable)
- A "slop detector" has "62 deterministic rules" and needs no LLM. It runs via `npx impeccable detect`, has a live mode that supports Astro, and ships a Chrome extension. — [README](https://github.com/pbakaus/impeccable)
- Its motivation: "Inter for everything. Purple-to-blue gradients. Cards nested in cards, gray text on colored backgrounds, a rounded-square icon tile above every heading." — [README](https://github.com/pbakaus/impeccable)
- The README's "without" example is the "tasteful default: cream page, thin serif, italic accent, pill buttons." — [README](https://github.com/pbakaus/impeccable)

**ui-ux-pro-max** (`nextlevelbuilder/ui-ux-pro-max-skill`)
- Repo facts: about 159,438 stars, created 2025-11-30, pushed 2026-12-05. — [GitHub](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- Contents: "80 Searchable UI Styles (51 active)", "194 Color Palettes", "74 Font Pairings", "141 UX Guidelines" and "194 Reasoning Rules". A "Design System Generator" outputs a pattern, style, colours, typography, effects, anti-patterns and a pre-delivery checklist. — [README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- Install with `/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill`, or `npm install -g ui-ux-pro-max-cli` then `uipro init --ai claude`. — [README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- Its example checklist: "No emojis as icons (use SVG: Heroicons/Lucide)", "Focus states visible for keyboard nav", "prefers-reduced-motion respected", "Responsive: 375px, 768px, 1024px, 1440px", and text contrast of at least 4.5:1. — [README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)

**Vercel**
- `vercel-labs/web-interface-guidelines`: about 1,344 stars, created 2025-09-10. `vercel-labs/agent-skills`: about 35,494 stars, created 2025-12-08. The latter includes `web-design-guidelines`, `writing-guidelines`, `react-view-transitions` and `react-best-practices`. — [web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines); [agent-skills](https://github.com/vercel-labs/agent-skills)

**ibelick ui-skills**
- `ibelick/ui-skills`: about 11,743 stars, created 2026-01-07. It is a registry with a CLI (`npx ui-skills get baseline-ui`), an MCP endpoint and a "playbook". — [GitHub](https://github.com/ibelick/ui-skills)
- The skills themselves live in `ibelick/skills`: baseline-ui, fixing-accessibility, fixing-motion-performance, fixing-metadata, create-design-md, extract-taste and others. — [ibelick/skills](https://github.com/ibelick/skills)

**Others**
- `Dammyjay93/interface-design`: "Design engineering for Claude Code. Craft, memory, and enforcement for consistent UI". About 6,090 stars, created 2026-01-05. — [GitHub](https://github.com/Dammyjay93/interface-design)
- `raphaelsalaja/userinterface-wiki`: "A Living Manual for Better Interfaces". About 969 stars. — [GitHub](https://github.com/raphaelsalaja/userinterface-wiki)

**Awesome lists**
- ComposioHQ/awesome-claude-skills: about 81,063 stars.
- VoltAgent/awesome-agent-skills: about 37,839 stars, "1000+ agent skills… compatible with Claude Code, Codex, Gemini CLI, Cursor".
- travisvn/awesome-claude-skills: about 16,015 stars, last pushed 2026-04.
— [ComposioHQ](https://github.com/ComposioHQ/awesome-claude-skills); [VoltAgent](https://github.com/VoltAgent/awesome-agent-skills); [travisvn](https://github.com/travisvn/awesome-claude-skills)

### Inferences
- Star counts are very high and may be inflated by viral or star-farming dynamics. Treat them as a signal of attention, not of quality. Anthropic's and Vercel's packs are the most authoritative by provenance.
- Impeccable is the best fit for auditing an existing Astro site, because it has Astro live mode, a URL-based detector and a focus on critiquing existing pages. ui-ux-pro-max leans toward generating industry templates. Its database approach, for example "Cormorant Garamond / Montserrat" for luxury, tends to produce the stock pairings the Anthropic skill warns against.

### Gaps
- I found no independent quality benchmarks comparing these packs. Developer reviews (tailkits, paddo.dev, wmedia.es) surfaced in search but were not read.
- I could not verify download or install counts beyond stars.

## Design-system and tooling integrations for agents (Figma MCP, tokens)

### Takeaway
Figma's official MCP server comes in two forms: a remote one at `https://mcp.figma.com/mcp` and a desktop one. It is installed in Claude Code via the official plugin, which bundles Agent Skills. It exposes design context, variables (tokens) and Code Connect, and the remote server can now write to the canvas. It is only relevant if the portfolio has a Figma source of truth.

### Cited Findings
- Install with `claude plugin install figma@claude-plugins-official`, or manually with `claude mcp add --transport http figma https://mcp.figma.com/mcp`. — [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) (about 2,402 stars, created 2025-08-05)
- The remote server can "Write to the canvas… build and update frames, components, variables, and auto layout". Code Connect: "Link components to your codebase via Code Connect… Without it, the model is guessing." The `get_design_context` tool is named in the setup docs. — [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide)
- Rate limits: "Users on the Starter plan or with View or Collab seats on paid plans will be limited to up to 6 tool calls per month." — [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide)
- Token-aware output requires variables to be defined and applied in Figma. The server then passes variable names and values to the agent. — [Figma: Design systems and AI](https://www.figma.com/blog/design-systems-ai-mcp/); [LogRocket](https://blog.logrocket.com/ux-design/design-to-code-with-figma-mcp/)
- A third-party write-capable option exists: southleft/figma-console-mcp, with `figma_import_tokens`. — [figma-console-mcp](https://github.com/southleft/figma-console-mcp)
- Repo-local design-context files are an emerging pattern: Impeccable's `PRODUCT.md` and `DESIGN.md`, and ibelick's `create-design-md` skill. — [Impeccable](https://github.com/pbakaus/impeccable); [ibelick/skills](https://github.com/ibelick/skills)

### Inferences
- For a hand-built Astro portfolio without Figma, the lighter integration is a `DESIGN.md` file plus CSS custom-property tokens in the repo. That gives any agent the same "source of truth" benefit without a Figma seat.

### Gaps
- I did not fetch the full current Figma MCP tool list from developers.figma.com.
- Design Tokens Community Group (DTCG) tooling, such as Style Dictionary, was not researched.

## Recurring, actionable principles (distilled for a dark, serif, single-accent, minimal-JS Astro portfolio)

### Takeaway
Across Anthropic, Impeccable, Vercel and ibelick, the principles converge on six points:
- Choose type and colour from the subject, not by habit.
- Use one or two clearly distinct families with a real scale and a 65–80ch measure.
- Let one accent own a role and use it rarely.
- Use one authored motion moment, or none, done with CSS transform and opacity, and honour reduced motion.
- Theme the browser surfaces: focus ring, selection, scrollbar, `color-scheme`, `theme-color`.
- Remove template chrome: eyebrows, numbered sections, card grids, gradient text, → arrows.

### Cited Findings
**Typography**
- Anthropic (current skill):
  - Use one or two families, "clearly distinct".
  - Use a type scale per *The Elements of Typographic Style*.
  - Keep lines under 80ch.
  - Give serif body text slightly more line-height.
  - No single-word headline accent, no all-caps labels.
  — [frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)
- Impeccable craft floor: "body measure 65–75ch, display max 6rem, tracking floor -0.04em, balanced headings, obvious scale and weight steps." It bans "A system display face… the closest installed font is a failure, not a fallback". Source and self-host a face instead. — [Impeccable craft-floor.md](https://github.com/pbakaus/impeccable/blob/main/.agent/skills/impeccable/reference/craft-floor.md)
- ibelick baseline-ui: "MUST use `text-balance` for headings and `text-pretty` for body", "MUST use `tabular-nums` for data", and "NEVER modify letter-spacing… unless explicitly requested". — [baseline-ui](https://github.com/ibelick/skills/blob/main/skills/baseline-ui/SKILL.md)
- Vercel: use curly quotes, the "…" character, `tabular-nums`, and "Avoid widows/orphans". "Preload fonts" and "Subset fonts… via unicode-range". — [web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines)

**Colour**
- Anthropic 2025: "Dominant colors with sharp accents outperform timid, evenly-distributed palettes." — [blog](https://claude.com/blog/improving-frontend-design-through-skills)
- Anthropic 2026: define 4–6 named hex values. Warns about near-black plus a single bright accent, and about tinted near-black standing in for black. — [frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)
- Impeccable colorize:
  - "prefer OKLCH because lightness and chroma can be adjusted predictably."
  - "Let the strongest color own a deliberate region or role instead of scattering tiny accents."
  - "Rarity gives an accent force."
  - "Tint neutrals only when the brand hue genuinely creates cohesion. Neutral gray is valid."
  - "In dark mode, design surface elevation and contrast explicitly; do not invert the light theme mechanically."
  - When deriving ramps, "reduce chroma near white and black."
  — [colorize.md](https://github.com/pbakaus/impeccable/blob/main/.agent/skills/impeccable/reference/colorize.md)
- Impeccable: "Light or dark picked by category" is a default to refuse. "Pick it from the use scene: who, where, under what ambient light." It also says: "On colored surfaces tint secondary text from that hue… never gray." — [craft-floor.md](https://github.com/pbakaus/impeccable/blob/main/.agent/skills/impeccable/reference/craft-floor.md)
- ibelick: "SHOULD limit accent color usage to one per view", "NEVER use gradients unless explicitly requested", "NEVER use glow effects as primary affordances". — [baseline-ui](https://github.com/ibelick/skills/blob/main/skills/baseline-ui/SKILL.md)
- Vercel:
  - "Set the appropriate color-scheme… `color-scheme: dark` in dark themes so that scrollbars… have proper contrast."
  - Set `<meta name="theme-color">` to match the page background.
  - "Interactions increase contrast" (hover, active and focus have more contrast than the rest state).
  - Prefer APCA to WCAG 2 for contrast.
  - "Hue consistency… tint borders/shadows/text toward the same hue."
  — [web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines)

**Motion**
- Anthropic 2026: "A single orchestrated moment… lands better than scattered effects; fade-and-slide-up entrances on each section and hover transitions on every card… read as AI-generated." — [frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)
- Impeccable: "one authored moment… Exponential ease-out from an already-visible default." — [craft-floor.md](https://github.com/pbakaus/impeccable/blob/main/.agent/skills/impeccable/reference/craft-floor.md)
- Vercel: honour `prefers-reduced-motion`. Prefer "CSS > Web Animations API > JavaScript libraries". Animate `transform` and `opacity`. "Never `transition: all`." — [web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines)
- ibelick: "NEVER add animation unless it is explicitly requested", "NEVER exceed 200ms for interaction feedback", "SHOULD use ease-out on entrance". — [baseline-ui](https://github.com/ibelick/skills/blob/main/skills/baseline-ui/SKILL.md)

**Spacing, layout and structure**
- Impeccable: "tight groups, generous separation, more space above a heading than below it." — [craft-floor.md](https://github.com/pbakaus/impeccable/blob/main/.agent/skills/impeccable/reference/craft-floor.md)
- Vercel: "Deliberate alignment. Every element aligns with something intentionally", plus optical ±1px adjustment, "Nested radii", "Layered shadows", and "Anchored headings" via `scroll-margin-top`. — [web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines)
- Anthropic: "Visual structure is information"; use 01/02/03 markers only for real sequences. — [frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)

**Accessibility and the quality floor**
- Vercel focus guidance: "Every focusable element shows a visible, unobscured focus ring. Prefer `:focus-visible`." — [web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines)
- Impeccable contrast: body text at least 4.5:1, large text at least 3:1. — [craft-floor.md](https://github.com/pbakaus/impeccable/blob/main/.agent/skills/impeccable/reference/craft-floor.md)
- Anthropic quality floor: responsive, visible focus, reduced motion respected, accessible, harmonious colour. — [frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)
- Impeccable on browser surfaces: "Text selection, the caret, custom scrollbars, focus rings, underline offset, and the numerals in tabular data all ship with browser defaults… Theme them from the palette. This is the cheapest signal that a page was built rather than assembled." — [craft-floor.md](https://github.com/pbakaus/impeccable/blob/main/.agent/skills/impeccable/reference/craft-floor.md)

**Avoiding generic looks: the consolidated "refuse" list**
- From Impeccable:
  - Same-size icon cards as page structure, and nested cards ("always wrong").
  - The hero-metric template.
  - An eyebrow or kicker above a heading ("a ban, not a default").
  - Gradient text.
  - Decorative glass or blur.
  - A one-sided accent bar on a rounded box.
  - Hard offset shadows.
  - "Monospace as a costume for 'technical'".
  - Emoji or Unicode glyphs as icons.
  — [craft-floor.md](https://github.com/pbakaus/impeccable/blob/main/.agent/skills/impeccable/reference/craft-floor.md)
- From Anthropic: middle-dot meta strings, "WORD — fragment" labels, and "→" appended to links. — [frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md)
- Common to all sources: Inter, Roboto and Arial as defaults, and purple gradients on white. — [Anthropic blog](https://claude.com/blog/improving-frontend-design-through-skills); [web-artifacts-builder](https://github.com/anthropics/skills/blob/main/skills/web-artifacts-builder/SKILL.md)

**Process**
1. Write a token plan.
2. Critique it against "would I produce this for any similar page?"
3. Build.
4. Screenshot and critique.
5. "remove one accessory".
— [frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md). Impeccable runs the equivalent as `critique`, `audit` and `polish`. — [Impeccable](https://github.com/pbakaus/impeccable)

### Inferences
Concrete checks for the portfolio, which is described as having a "deep ink palette, teal accent":
- **Accent and black.** Is the teal accent rare and role-bound (links and focus, for example)? Is it reduced in chroma enough to avoid reading as the "near-black plus one bright accent" cluster? Decide deliberately between true black and a tinted ink, and record the reason in a `DESIGN.md`.
- **Typography.** Self-host and subset the serif. Set the body measure to about 65–75ch, with slightly more line-height if the body is serif. Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs. Use a clear scale with obvious steps.
- **Browser surfaces.** Set `color-scheme: dark` and `<meta name="theme-color">`. Style `::selection`, `caret-color`, `:focus-visible` rings, `text-underline-offset` and scrollbars from the palette.
- **Motion.** Use at most one CSS-only load moment, gated by `prefers-reduced-motion`. Animate only `transform` and `opacity`. Never use `transition: all`, and drop per-section fade-ups.
- **Template chrome.** Audit for all-caps tracked eyebrows, "A · B · C" meta lines, mono metadata labels, "→" on links, 01/02 numbering and identical project cards. Keep only the ones that encode real information.
- **Details.** Use curly quotes and "…", `tabular-nums` for dates and years, and `scroll-margin-top` on anchored headings under the sticky header.

### Gaps
- None of the sources give specific serif pairings recommended for dark portfolios. Anthropic deliberately avoids prescribing fonts in its 2026 version.
- I found no source-backed guidance specific to Astro beyond Impeccable's live-mode support.
