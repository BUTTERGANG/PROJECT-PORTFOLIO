---
status: backlog
priority: P1
area: testing, ops
agent_claimed: null
claimed_at: null
updated: 2026-12-17
---

# Rebuild and recheck after PR #20 merges

> **Repo:** PROJECT-PORTFOLIO
> **Area:** testing, ops
> **Why:** fix/demo-video-playback and fix/cross-project-links were built against main without #20; git says they merge cleanly, but the combined code was never built.

---

## Context

Merge order: #20, then fix/demo-video-playback, then fix/cross-project-links (and this board branch).

---

## Acceptance Criteria

- [ ] After each merge: `npm run sync` leaves no diff in src/content
- [ ] `npm run build` and `npm run check` pass (0 errors)
- [ ] Spot-check /projects/wine/ and /projects/complete-paperwork/

---

## Technical Notes

Blocked on Alex merging #20.
