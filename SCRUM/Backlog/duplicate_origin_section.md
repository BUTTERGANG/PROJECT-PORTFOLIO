---
status: backlog
priority: P2
area: ui
agent_claimed: null
claimed_at: null
updated: 2026-12-18
---

# Project pages print the Origin paragraph twice

> **Repo:** PROJECT-PORTFOLIO
> **Area:** ui
> **Why:** Every project page shows the Origin text in the "Why I built it" box and again under "## Origin (the Build Loop)"; the One-liner also repeats the lede.

---

## Context

Seen on /projects/weddingos/, and 49 docs have an `## Origin` section, so all 35 project pages are affected. `OriginBlock.astro` renders it at the top; the body renders the same section from the doc.

---

## Acceptance Criteria

- [ ] The Origin text appears once per page (keep the box, drop the body section)
- [ ] The "One-liner:" line does not repeat the lede
- [ ] docs/ keep both (strip on the way into the content collection, like "What to show")

---

## Technical Notes

Fix in `sync-content.mjs` `stripInternal` or `ProjectLayout.astro`; both change in PR #20, so do this after #20 merges. Check where the box gets its text first: stripping the section must not empty the box. A comment at the end of ProjectLayout.astro says the duplicate One-liner and Origin quote are hidden "via prose styling below", but no such rule exists: the intended fix was never finished.
