---
status: backlog
priority: P3
area: ops
agent_claimed: null
claimed_at: null
updated: 2026-12-17
---

# Discard the .replit port auto-edit

> **Repo:** PROJECT-PORTFOLIO
> **Area:** ops
> **Why:** Replit added `[[ports]] 5077→3002` when an agent ran a local test server; committing it would expose a stray port.

---

## Context

Uncommitted change in .replit.

---

## Acceptance Criteria

- [ ] `git checkout .replit` (Alex to confirm)
- [ ] Future local test servers reuse an existing port or note the edit
