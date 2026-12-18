---
status: backlog
priority: P2
area: security
agent_claimed: null
claimed_at: null
updated: 2026-12-17
---

# Add CSP, frame-ancestors, Referrer-Policy, Permissions-Policy

> **Repo:** PROJECT-PORTFOLIO
> **Area:** security
> **Why:** Live responses carry only HSTS and nosniff; the site (with a contact form) can be framed and has no script policy.

---

## Context

`server/server.mjs` sets only Content-Type and Cache-Control.

---

## Acceptance Criteria

- [ ] CSP that allows the site's own scripts/styles (inline scripts need hashes or a reviewed `unsafe-inline`)
- [ ] `frame-ancestors 'none'`, Referrer-Policy strict-origin-when-cross-origin, minimal Permissions-Policy
- [ ] All pages and the contact form still work in a browser with no CSP console errors

---

## Technical Notes

server.mjs is also changed by PR #20 (compression); do this after #20 merges.
