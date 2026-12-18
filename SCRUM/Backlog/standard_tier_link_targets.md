---
status: backlog
priority: P3
area: ux
agent_claimed: null
claimed_at: null
updated: 2026-12-17
---

# Link standard-tier projects to their card instead of dropping the link

> **Repo:** PROJECT-PORTFOLIO
> **Area:** ux
> **Why:** Mentions of projects without their own page are now plain text; a reader can't reach them.

---

## Context

Standard-tier projects render only as cards (business/photography pages).

---

## Acceptance Criteria

- [ ] Cards get an id; doc links to standard-tier projects point at `/<page>/#<slug>`
- [ ] Projects shown nowhere stay plain text
