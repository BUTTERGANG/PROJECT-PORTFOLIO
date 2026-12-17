---
status: backlog
priority: P2
area: testing, security
agent_claimed: null
claimed_at: null
updated: 2026-12-17
---

# Tests for server.mjs contact route

> **Repo:** PROJECT-PORTFOLIO
> **Area:** testing, security
> **Why:** The rate limits and rightmost X-Forwarded-For logic protect the inbox, and nothing tests them.

---

## Context

No test runner in the repo. `node:test` needs no dependency.

---

## Acceptance Criteria

- [ ] `npm test` with node:test covering: validation 400, per-IP 429 using rightmost XFF, global cap, 503 when AGENTMAIL_KEY unset, static 404 page
- [ ] No network calls (AgentMail stubbed)
