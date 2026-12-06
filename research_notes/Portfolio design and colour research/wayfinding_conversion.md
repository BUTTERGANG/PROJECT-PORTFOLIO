# Wayfinding, navigation and conversion for a multi-audience personal portfolio

Context: one person's site serving (1) employers and recruiters, (2) photo and video clients (weddings, portraits, sports), (3) people browsing 48 software case studies. The site currently has a hero thesis, a "What brings you here?" three-card path picker, nav labels "Live Execution / Photography / Builder / Business / Next Chapter", a filled "Get in touch" header button, a "Where to next?" block at the end of each page, and a contact form with a topic selector.

## 1. Audience-based ("I am a...") vs task/topic-based navigation, and homepage audience splitters

### Takeaway
NN/g advises that audience-based navigation is "usually problematic". Topic or task navigation should be primary, with audience entry points as a secondary aid. It works only when each audience's content is genuinely distinct, the categories don't overlap, and users can switch freely. A dismissible three-card picker under the hero, sitting alongside a full topic nav, fits that advice. A gate that blocks the site does not.

### Cited Findings
- NN/g (Katie Sherwin, 2015, foundational and older) lists five problems with audience-based navigation. Users may belong to several groups or none. Labels don't say whether a section is *about* a group or *for* it. Self-identifying adds effort and pulls users out of their task. Users worry that other groups get different or better content. Overlapping content leads to duplication, doubts about accuracy, and "pogo-sticking" between sections. — [NN/g: Audience-Based Navigation: 5 Reasons to Avoid It](https://www.nngroup.com/articles/audience-based-navigation/)
- The same article says audience navigation works when content is unique to an audience and warrants its own section. Its recommendations: make audience categories mutually exclusive and plain-language; use "For ..." in labels (e.g. "For Medical Professionals"); show what each section contains early (e.g. subcategories in a mega menu); let users switch audiences easily with no locked portals; and keep topic or task navigation primary, with audience categories as secondary or tertiary navigation. The article reports no quantitative data; its findings are qualitative. — [NN/g](https://www.nngroup.com/articles/audience-based-navigation/)
- NN/g's video summary: splitting navigation by audience "will often degrade usability, either because users belong in multiple categories, or because they feel the need to look at content targeted at several segments." — [NN/g video: Audience-Based Website Navigation](https://www.nngroup.com/videos/audience-based-website-navigation/)
- NN/g's homepage guidelines (foundational) report that in "countless user studies" users stare at a homepage unable to answer "What is the purpose of this site?" The homepage must make the site's purpose clear immediately. — [NN/g: 113 homepage guidelines](https://www.nngroup.com/articles/113-design-guidelines-homepage-usability/)
- GOV.UK frames user needs as "As a [who] I need to [what] so that [why]" and says needs must be based on actions or tasks. The audience is context for the task, not the organising axis. — [GOV.UK: User needs](https://gov.uk/guidance/content-design/user-needs)
- A GDS design note says GOV.UK "isn't for any particular audience or particular 'type' of user". Its first design principle is "Start with user needs". — [GOV.UK Government Design Principles](https://www.gov.uk/guidance/government-design-principles); GDS blog posts surfaced via search ([gds.blog.gov.uk exploring user needs](https://gds.blog.gov.uk/2012/10/09/exploring-user-needs))
- NN/g's "3 IA mistakes" (2023) criticises conversational "I want to..." labels. They signal only that task options exist, not what those options are. — [NN/g: 3 Common IA Mistakes](https://www.nngroup.com/articles/3-ia-mistakes/)

### Inferences
- The three audiences here overlap. A recruiter may want to see the photography and business work as evidence of range, and a client may look at the software work. That is the overlap case NN/g warns about. The path picker should be a shortcut, not the only route: the topic nav must stay visible and complete, and each card should go to content that is also reachable from the nav.
- "What brings you here?" is conversational, which NN/g says is acceptable in headings but not in labels. The card labels themselves should be specific and use the "For ..." pattern or a task phrase, e.g. "Hiring? See experience and CV", "Book a shoot (weddings, portraits, sports)", "Browse 48 software case studies". Each card should show what is inside, which mirrors NN/g's "show subcategories early" advice.
- The picker sits under the hero, so the hero itself must still state who he is and what he does for all three audiences. Per the NN/g homepage guidance, a thesis statement on its own may not answer "what is this site?".

### Gaps
- I found no NN/g article dedicated to homepage "audience splitter" cards. The guidance above is extrapolated from its audience-navigation and homepage articles.
- I found no quantitative study (A/B or usability metrics) comparing audience splitters with topic navigation on personal or portfolio sites.
- The GOV.UK sources support task-first thinking in general. I didn't find a GOV.UK statement that explicitly says "don't navigate by audience".

## 2. Navigation labels: clever or metaphorical vs plain; information scent; number of items

### Takeaway
NN/g's guidance is consistent: clear beats clever. Users skip low-scent labels even when those labels lead to what they need. Metaphorical labels such as "Builder", "Next Chapter" and "Live Execution" carry weak scent for outsiders. Plain labels (e.g. "Software projects", "Photography & video", "About / CV", "Hire me" or "Work with me") should be used, and the brand voice can go in page headings and descriptions.

### Cited Findings
- "Don't be tempted by the allure of clever names." Made-up or branded names confuse users, who tend to skip words they don't understand. NN/g's example: Live Nation's "Life at LN". In NN/g usability studies users skip weak-scent categories even when they lead to the needed content. (Published 2013, reviewed Oct 2024; qualitative, no stats.) — [NN/g: Category Names Suck](https://www.nngroup.com/articles/category-names-suck/)
- Same article: designers forget that audiences don't share their internal vocabulary. Overlapping categories confuse (Delish: "Recipes" / "Dinner" / "Summer"). Test labels with card sorting and tree testing. — [NN/g](https://www.nngroup.com/articles/category-names-suck/)
- Information scent is the user's imperfect estimate of what a link will deliver, judged against their own goal. — [NN/g: Information Scent](https://nngroup.com/articles/information-scent/)
- NN/g (Laubheimer, Apr 2023) names three low-scent mistakes. (1) Vague action verbs as category labels ("Explore", "Discover", "Engage", "Partner"). (2) Forcing parallel grammar at the cost of clarity. (3) Conversational labels, which belong in headers and descriptive text, not in navigation. — [NN/g: 3 Common IA Mistakes](https://www.nngroup.com/articles/3-ia-mistakes/)
- NN/g menu-design guidelines (June 2024): "Menus are not the place to get cute with made-up words, internal jargon." Use familiar, specific terms and front-load key words. Keep navigation visible on desktop ("out of sight means out of mind"); hamburger menus are a compromise for small screens. Avoid more than two tiers. The article gives no fixed limit on the number of items. — [NN/g: Menu Design Checklist](https://www.nngroup.com/articles/menu-design/)
- For vague labels that can't be changed, NN/g recommends previews, descriptions or section overviews as workarounds. — [NN/g: Fixing bad intranet navigation](https://www.nngroup.com/articles/fixing-bad-intranet-navigation/)

### Inferences
- Label-by-label scent assessment (my judgement, untested):
  - "Photography" is high scent. "Photography & Video" would cover the video offer.
  - "Builder" is low scent: it could mean construction, a site builder, or a maker. "Software" or "Projects" is clearer.
  - "Live Execution" is very low scent. It reads like event-ops jargon, so visitors can't predict what's inside.
  - "Business" is ambiguous. It could be his business, business services, or business experience.
  - "Next Chapter" is very low scent. It could mean a job search, plans or a blog. If it signals availability for hire, "Hire me", "Work with me" or "CV / Experience" says that directly.
- Five top-level items plus a CTA is fine; NN/g gives no hard cap. The priority is clarity and non-overlap, not count. "Business" and "Live Execution" may overlap in a recruiter's mind.
- The metaphors can move into page H1s and hero copy (e.g. a nav label "Software" leading to a page titled "Builder: 48 projects..."). NN/g endorses that split: plain nav label, expressive heading.
- A quick tree test or 5-second test with a few people from each audience would settle the labels cheaply. NN/g recommends this.

### Gaps
- I found no study measuring the conversion cost of clever labels specifically on personal portfolio sites. The evidence comes from general web and intranet usability.

## 3. What recruiters and hiring managers look for in portfolios; time spent; case-study structure

### Takeaway
Reviewers skim. Most spend under about 3–4 minutes on a first pass and read deeply only once a candidate is shortlisted. They open the project most relevant to the role, want 3–4 strong case studies rather than many, and judge case studies on clarity of role, decisions, process and outcomes. With 48 case studies, the important thing is to surface a curated 3–5 featured set and an at-a-glance summary for recruiters.

### Cited Findings
- NN/g surveyed 204 UX professionals who hire (article Aug 2019, older but foundational). Hiring managers want to see process, not only final output: the problem, your role, constraints, timeline, iterations, and how research shaped the work. Show real value delivered and explain what was left out and why. They rarely read a portfolio in full, so keep it scannable. — [NN/g: UX Design Portfolios](https://www.nngroup.com/articles/ux-design-portfolios/)
- NN/g recommends picking 3–5 projects that match the target jobs. For each, cover the problem; your role and collaboration; how you arrived at the solution; how it solved the problem; challenges and concepts you dropped; impact on users and the business; and what you learned. — [NN/g](https://www.nngroup.com/articles/ux-design-portfolios/)
- UXfolio "State of UX Portfolios 2026" (vendor survey of 100+ hiring decision-makers plus 8 interviews, published Nov 2026; vendor-run, methodology only lightly described):
  - 65% spend under four minutes on a first look. One director screening 300–500 applicants spends 1–2 minutes per portfolio. Shortlisted candidates can get up to 30 minutes.
  - 78% use portfolios and case studies to judge fit, ahead of CV or past employers.
  - 73% open the project closest to the role and about a third open the first one listed.
  - 71% say 3–4 case studies is the right number. 72% prefer a portfolio website.
  - 64% value clear explanations of thinking, decisions and iterations.
  - Reasons reviewers give up: broken links (75% stop), passwords not provided (61%), heavy animation or scroll effects (35% stop reading), broken mobile layouts (5 of 8 interviewees review on phones), and generic AI-sounding writing (buzzwords 68%).
  - Recommended structure: an overview up front (problem, role, team, timeline, outcome); about three key decisions, each with what, why, validation and result; options not chosen; outcome metrics; 5–6 scannable sections.
  - [UXfolio blog](https://blog.uxfol.io/?p=632413)
- Older or less rigorous figures: "80% of recruiters spend 3 minutes or less on a portfolio" ([UX Collective / uxdesign.cc](https://uxdesign.cc/ever-wonder-how-recruiters-look-at-your-design-portfolio-cc8dd1ecb698)); "54% of hiring managers take 5–10 minutes" ([ADPList blog](https://adplist.org/blog/what-is-a-hiring-manager-looking-for-in-a-design-portfolio)). These conflict with each other and their methods are unclear. Treat them as indicative only (opinion or blog sources).
- Resume context: ResumeGo surveyed 418 recruiters and hiring managers (Jan–Mar 2024) and found most spend under a minute on an initial resume screen. — [ResumeGo](https://resumego.net/research/how-much-time-spend-resume). The widely quoted "7.4 seconds" comes from a 2018 Ladders eye-tracking study and has been disputed. — [ClearanceJobs](https://news.clearancejobs.com/2024/09/23/the-7-second-resume-review-stat-is-a-lie/)

### Inferences
- 48 case studies is far beyond the 3–4 that reviewers say they want. The employer path should lead to a short "featured" set (3–5, chosen to match target roles), with the full archive filterable behind it. Put the most role-relevant project first, because a third of reviewers open the first item.
- Each case study should open with a TL;DR block (problem, role, stack/tools, timeline, outcome or metric) so that a 1–4 minute skim gets the story.
- Recruiters need a fast route to CV/LinkedIn, location and availability, and contact details, ideally visible from the employer card and the "Next Chapter" (or renamed) page.
- Keep animation light and check mobile, since heavy scroll effects and broken mobile layouts are cited reasons for abandoning a portfolio.

### Gaps
- Most portfolio evidence is from UX and design hiring. I found no equivalent research for software engineering or ops roles specifically, though the skim behaviour likely transfers.
- No independent, peer-reviewed data on portfolio dwell time. The UXfolio survey is vendor-run.

## 4. What photography and video clients look for before booking

### Takeaway
The hard evidence is thin. Large surveys (The Knot) show couples weigh personality, communication speed and reviews, and are price-conscious. Responsiveness is a documented deciding factor. Showing at least "starting from" pricing is widely recommended by photography business educators, but that advice is opinion, not controlled data.

### Cited Findings
- The Knot Real Weddings Study (2026 edition; ~10,474 US couples married in 2025): personality was a top deciding factor for 45% of couples choosing a photographer. A vendor-facing summary of the 2022 study cited "quick and easy communication" as a selection factor. — reported via search summaries of [The Knot Real Weddings Study facts](https://www.theknot.com/content/real-weddings-study-facts) (page returned 403 to direct fetch, so figures not verified first-hand) and [WeddingPro](https://pros.weddingpro.com/?p=35118)
- The Knot reports average US wedding photographer cost of about $3,000 (quartiles of roughly $1,500 / $2,800 / $4,700). Another summary of the 2025 study gives $2,900, with regional ranges from $2,649 to $3,574. These figures differ by edition. — [The Knot: average cost wedding photographer](https://www.theknot.com/content/average-cost-wedding-photographer); [AOL summary of 2025 study](https://www.aol.com/lifestyle/big-day-big-bucks-why-145700315.html)
- The Knot says reviews are "one of the most common features couples use when researching vendors" (2023 study page). No percentage is given. — [The Knot 2023](https://www.theknot.com/content/wedding-data-insights/weddings-in-2023)
- HoneyBook and Harris Poll (2026): 50% of clients rank responsiveness among their non-negotiables when choosing a small business. 36% of clients who leave a small business do so because it was hard to reach or slow to respond. HoneyBook (a vendor) recommends replying within 30 minutes and never later than 24 hours; that recommendation is not backed by cited data. — [HoneyBook: customer responsiveness](https://www.honeybook.com/blog/customer-responsiveness); [HoneyBook press](https://news.honeybook.com/news/honeybook-research-poor-communication-top-reason-customers-leave-small-businesses)
- A claim that "86% of clients book the first vendor to respond" circulates on HoneyBook-related pages, but I couldn't trace its source and it isn't on the HoneyBook article above. Treat it as unverified.
- Pricing visibility (all OPINION or practitioner sources, no controlled studies). Fstoppers and Easy Weddings argue that posting prices, or at least a "starting from" price, filters out mismatched budgets and builds trust. Junebug lists pros and cons, including the fear of looking transactional. One photographer reported a big rise in inquiries after changing how pricing was displayed (single anecdote). — [Fstoppers: Should wedding photographers post prices](https://fstoppers.com/education/should-wedding-photographers-post-their-prices-online-904890); [Easy Weddings pro education](https://www.easyweddings.com.au/pro-education/prices-on-your-website); [Junebug Weddings](https://junebugweddings.com/wedding-photo-blog/photobug/pros-cons-listing-wedding-photography-rates-website/); [Fstoppers: 13 signs your website is costing you clients](https://fstoppers.com/business/13-signs-your-photography-website-costing-clients-900709)
- A WeddingPro article cites a "2025 Real Weddings Vendor Report" figure that 78% of couples treat pricing as the top factor in choosing which vendors to contact. I couldn't verify it: the WeddingPro vendor-report page I fetched didn't contain it. — [WeddingPro](https://pros.weddingpro.com/?p=35190)

### Inferences
- The photography path should show:
  - curated galleries per shoot type (weddings, portraits, sports, video), with a few full-story sets rather than one huge grid;
  - "starting from" prices or package tiers;
  - testimonials or reviews;
  - service area and availability or booking lead time;
  - a stated reply time (e.g. "I reply within 24 hours"), which speaks directly to the documented weight on responsiveness;
  - a short "about me" with a face, since personality is a top deciding factor.
- The contact form's topic selector should pre-select "Photo/video booking" when reached from photography pages. For photo inquiries it should ask for the date, location and shoot type up front, which saves a round trip and speeds the reply.

### Gaps
- I found no rigorous data on optimal gallery size, or on whether visible pricing increases or decreases qualified inquiries.
- I couldn't access the full The Knot or WeddingPro vendor reports, so no verified stats on booking lead time, number of photographers contacted, or the share of couples reading reviews.
- No evidence was found specific to sports or portrait (non-wedding) clients.

## 5. CTA best practice: header CTAs, number of CTAs, end-of-page next steps, contact-form friction

### Takeaway
A single, persistent, specific primary CTA in the header is consistent with best practice. The bigger issues are label scent ("Get in touch" is generic but well understood) and making the contact form cheap to complete. Evidence on form length is mixed: dropdowns hurt more than plain text fields, and cutting fields doesn't always help. End-of-page "next step" blocks are reasonable, provided their link labels are specific rather than vague verbs.

### Cited Findings
- NN/g (2023) warns against vague action verbs such as "Explore", "Discover", "Learn more" and "Read more" for links. Specific task verbs such as "Build Your Plan" carry strong scent. — [NN/g: 3 Common IA Mistakes](https://www.nngroup.com/articles/3-ia-mistakes/)
- HubSpot's analysis of 40,000+ customer landing pages found that conversion fell only slightly as text fields were added, while multiple dropdown fields were associated with lower conversion. (Older; HubSpot blog, vendor data.) — [HubSpot: Which types of form fields lower landing page conversions](https://blog.hubspot.com/blog/tabid/6307/bid/6746/which-types-of-form-fields-lower-landing-page-conversions.aspx)
- CXL documents a counter-example: Michael Aagaard cut a contact form from 9 to 6 fields and conversions dropped 14%, because removing relevant fields can reduce perceived relevance. Field quality matters, not only count. — [CXL: Should you really reduce form fields?](https://cxl.com/blog/reduce-form-fields/)
- An NP Digital (Neil Patel) analysis of 404 landing pages reports the steepest conversion losses after the first two fields (vendor blog; methodology not detailed). — [Neil Patel](https://neilpatel.com/marketing-stats/conversion-rate-by-form-fields/)
- A widely repeated claim that "3–5 fields convert at 20% vs 6+ at 15%", attributed to Unbounce, could not be verified against the original. Treat it as unconfirmed.
- A secondary source suggests using radio buttons rather than a dropdown when there are fewer than about five options, so all options are visible at once. — via [Venture Harbour](https://ventureharbour.com/how-form-length-impacts-conversion-rates/) / search summary (practitioner opinion)
- NN/g menu guidance: keep navigation, including key actions, visible on desktop. — [NN/g Menu Design](https://www.nngroup.com/articles/menu-design/)

### Inferences
- Keep one filled header CTA. Consider a more specific label than "Get in touch", for example "Contact" or "Work with me", or let the CTA change by section (e.g. "Check availability" on photography pages, "Download CV" or "Contact" on employer pages). This is untested; an A/B test or analytics would confirm it.
- Contact form: the topic selector has only three options (Hiring / Photo & video booking / Something else), so radio buttons or segmented chips are better than a dropdown. Pre-fill the topic from the page the visitor came from, and show only the fields relevant to that topic (conditional fields). Keep required fields minimal: name, email, message, plus date and location for shoots.
- Add trust and expectation microcopy near the submit button: reply time, and what happens next.
- "Where to next?" blocks: limit them to 2–3 specific, audience-relevant options with descriptive labels (e.g. "See wedding packages", "Read the X case study", "Contact me about a role"), not generic "Explore" links. Each should include the primary contact CTA as the final option.
- Avoid competing primary CTAs on one screen. Use one primary style per view and secondary styles for alternatives. (General convention; I didn't find a specific research citation.)

### Gaps
- I found no rigorous research on header CTA button wording ("Get in touch" vs "Contact" vs "Hire me") for personal sites.
- I found no Baymard research on portfolio or service contact forms; Baymard's form research is about e-commerce checkout and wasn't fetched here.
- The Unbounce field-count figure and the HBR "respond within an hour, 60x" lead-response claim were found only second-hand and were not verified.
