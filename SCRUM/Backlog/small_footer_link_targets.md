---
status: backlog
priority: P3
area: accessibility
agent_claimed: null
claimed_at: null
updated: 2026-12-18
---

# Footer and breadcrumb links are 22–24px tall on phones

> **Repo:** PROJECT-PORTFOLIO
> **Area:** accessibility
> **Why:** Footer links (Home, Photography, …) are 24px tall and project breadcrumbs 22px, at or under the WCAG 2.2 minimum target size.

---

## Context

Measured at 375px on every page.

---

## Acceptance Criteria

- [ ] Footer and breadcrumb links at least 32px tall on phones (padding, not font size)

---

## Technical Notes

Breadcrumbs live in ProjectLayout.astro (changed by PR #20).
