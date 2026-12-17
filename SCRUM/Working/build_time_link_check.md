---
status: in-progress
priority: P1
area: testing
agent_claimed: claude-code
claimed_at: 2026-12-17T05:00:00Z
updated: 2026-12-17
---

# Fail the build on broken internal links

> **Repo:** PROJECT-PORTFOLIO
> **Area:** testing
> **Why:** Tonight's 34-page 404 shipped because nothing checks links; a check at build time catches the next one before Sync.

---

## Context

No automated check of internal links or assets exists. CI changes need `.github/`, which Replit Sync cannot push, so the check must run inside `npm run build`.

---

## Acceptance Criteria

- [ ] `npm run build` runs a link check after `astro build` (no new dependencies)
- [ ] Fails on any internal href/src that has no file in dist/, and on relative `.md` links
- [ ] Ignores mailto:, tel:, external and pure #anchor links
- [ ] Documented in portfolio-site/README.md
