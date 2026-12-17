---
status: backlog
priority: P2
area: ux
agent_claimed: null
claimed_at: null
updated: 2026-12-17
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

- [ ] The link lands on the right section (add the section/id, or point the link at /next-chapter/ if that's where job-search lives)
- [ ] `npm run build` prints no check-links warnings
