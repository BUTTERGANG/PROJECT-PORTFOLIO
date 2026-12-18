---
status: backlog
priority: P3
area: security
agent_claimed: null
claimed_at: null
updated: 2026-12-18
---

# Decide on the contact form global cap

> **Repo:** PROJECT-PORTFOLIO
> **Area:** security
> **Why:** The 30/hour, 100/day global cap stops the auto-reply being used as a mailer, but a sender with a few dozen IPs can use it up and block real visitors for an hour.

---

## Context

When the cap trips, visitors see "please email me directly", so mail still has a way in. This is a trade-off, not a bug.

---

## Acceptance Criteria

- [ ] Alex decides: keep as is, or keep accepting inquiries past the cap and only stop the auto-reply
- [ ] If changed: tests in [server_contact_tests](server_contact_tests.md)

---

## Technical Notes

Needs Alex. server.mjs changes in PR #20.
