---
status: backlog
priority: P2
area: performance
agent_claimed: null
claimed_at: null
updated: 2026-12-17
---

# Cache hashed /_astro/ assets for a year

> **Repo:** PROJECT-PORTFOLIO
> **Area:** performance
> **Why:** Hashed CSS/JS is re-validated daily (`max-age=86400`); repeat visitors re-download for no reason.

---

## Context

Astro fingerprints everything under /_astro/, so it can be `immutable`.

---

## Acceptance Criteria

- [ ] `/_astro/*` served with `public, max-age=31536000, immutable`
- [ ] HTML stays `no-cache`; media keeps 1 day

---

## Technical Notes

After PR #20 (server.mjs).
