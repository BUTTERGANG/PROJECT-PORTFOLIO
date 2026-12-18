---
status: backlog
priority: P3
area: security
agent_claimed: null
claimed_at: null
updated: 2026-12-18
---

# Clear the 5 moderate npm audit advisories

> **Repo:** PROJECT-PORTFOLIO
> **Area:** security
> **Why:** `npm audit --omit=dev` reports 5 moderate advisories (svgo, css-select, css-what via astro; semver).

---

## Context

All are build-time tooling. The production server has zero dependencies, so nothing reaches visitors. `npm audit fix --force` proposes downgrading astro to 5.x: do not run it.

---

## Acceptance Criteria

- [ ] Take the fix when an astro 7.x release pulls patched svgo/css-what
- [ ] `npm audit fix` (non-breaking) for semver, then build and check-links pass
