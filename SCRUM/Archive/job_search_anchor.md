---
status: done
priority: P2
area: ux
agent_claimed: claude-code
claimed_at: 2026-12-18T00:50:00Z
updated: 2026-12-18
---

# Fix the dead #job-search anchor on /builder/

> **Repo:** PROJECT-PORTFOLIO
> **Area:** ux
> **Why:** The Job Hunter page (the portfolio's most on-thesis project) links to `/builder/#job-search`, which lands at the top of Builder instead of the job-search cluster.

---

## Context

Found by build_time_link_check (warning). /builder/ has section ids for lifting, weddings, photo, deal-hunting, life-admin, civic, infra but none for `job-search`, though the cluster exists in `content.config.ts` (job-hunter, indiana-jobs-data).

---

## Acceptance Criteria

- [x] The link lands on the right section (add the section/id, or point the link at /next-chapter/ if that's where job-search lives)
- [x] `npm run build` prints no check-links warnings

---

## Work Log

- 2026-12-18: the breadcrumb in `ProjectLayout.astro` always built `/builder/#<cluster>`, but the job-search cluster's pillar is `next`. It now links `/next-chapter/#job-search`, and the Job Hunter proof section on /next-chapter/ has `id="job-search"`. Build prints no warnings; in Chromium the link lands with the section heading at the top (the nav hides on scroll-down). PR #20 changes only the end of ProjectLayout.astro, so this merges cleanly. Branch fix/review-findings.
