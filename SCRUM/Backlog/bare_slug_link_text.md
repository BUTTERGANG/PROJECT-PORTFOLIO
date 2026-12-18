---
status: backlog
priority: P2
area: ui, docs
agent_claimed: null
claimed_at: null
updated: 2026-12-17
---

# Replace bare-slug link text in docs

> **Repo:** PROJECT-PORTFOLIO
> **Area:** ui, docs
> **Why:** Unlinked targets now show text like "romaleos-2-tracker" or "api-access" mid-sentence, which reads like a file name.

---

## Context

Since cross_project_links, links to projects without a page keep only their text, and some docs used the slug as the text.

---

## Acceptance Criteria

- [ ] Every `[slug](slug.md)` in docs/ uses the project's display name as its text
- [ ] Visible text scan finds no bare slugs in sentences
