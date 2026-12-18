---
status: done
priority: P1
area: ops
agent_claimed: null
claimed_at: null
updated: 2026-12-17
branch: null
---

# Diagnose "site not loading" report

> **Repo:** PROJECT-PORTFOLIO
> **Area:** ops
> **Why:** A visitor-facing outage is the worst first impression.

---

## Context

Alex reported alexbutterfield.com not loading after PR #19 merged.

---

## Acceptance Criteria

- [x] Live domain, www and a project page return 200 (0.1–0.3s)
- [x] #19 server.mjs change (X-Forwarded-For, global caps) boots and serves locally; no boot-time code
- [x] Old `butterfield-portfolio.replit.app` 404 is the known dead host, not the deployment

---

## Technical Notes

Deployment status/logs are not reachable from the Repl shell; check the Deployments tab if it recurs. Likely an Autoscale cold start.

---

## Work Log

- 2026-12-17: diagnosis only, no change.
