---
status: backlog
priority: P2
area: security
agent_claimed: null
claimed_at: null
updated: 2026-12-18
---

# Confirm the per-IP contact limit sees real visitor IPs in production

> **Repo:** PROJECT-PORTFOLIO
> **Area:** security
> **Why:** `clientIp()` trusts only the rightmost X-Forwarded-For entry. If Replit adds more than one hop, every visitor shares one IP and one 5-an-hour limit.

---

## Context

Untested in production: no contact POST was sent during the review.

---

## Acceptance Criteria

- [ ] Log (temporarily) the XFF chain on one real submission and confirm the rightmost entry is the visitor
- [ ] If not, pick the entry by trusted hop count and document it in FINDINGS.md

---

## Technical Notes

Needs Alex: a real form submission and the deploy logs.
