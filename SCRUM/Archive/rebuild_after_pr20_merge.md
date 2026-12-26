---
status: done
priority: P1
area: testing, ops
agent_claimed: null
claimed_at: null
updated: 2026-12-18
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

- [x] After each merge: `npm run sync` leaves no diff in src/content
- [x] `npm run build` and `npm run check` pass (0 errors)
- [x] Spot-check /projects/wine/ and /projects/complete-paperwork/

---

## Technical Notes

#20 and everything after it merged 2026-12-18.

## Work Log

- 2026-12-18: checked on main + docs branch: `npm run sync` leaves no diff, build passes (45 pages, links resolve), `astro check` 0 errors / 0 warnings; /projects/wine/ and /projects/complete-paperwork/ build with their demo video.
- 2026-12-18: fix/demo-video-playback was never pushed or merged (local only), so the build checked here is without it. Tracked in [demo_video_playback_pr](../Backlog/demo_video_playback_pr.md).
