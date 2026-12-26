---
status: backlog
priority: P2
area: accessibility, performance
agent_claimed: null
claimed_at: null
updated: 2026-12-18
---

# Ship the demo-video fix (local branch, never pushed)

> **Repo:** PROJECT-PORTFOLIO
> **Area:** accessibility, performance
> **Why:** Commit 29c9990 on `fix/demo-video-playback` exists only in the Replit workspace: no remote branch, no PR. Project demo videos on the live site still autoplay and loop with no controls and download in full on load.

---

## Context

Found during the 2026-12-18 doc-drift pass. The commit (2026-12-17): native controls, `preload="metadata"` (`#t=0.001` for the first frame), play while at least half on screen, pause when it leaves, a visitor's pause sticks, nothing autoplays under reduced motion. Fixes WCAG 2.2.2 (Pause, Stop, Hide) and up to 2.3 MB per page of eager video download. `git merge-tree` says it still merges cleanly into main.

---

## Acceptance Criteria

- [ ] Rebase on main, build, `astro check`, check-links pass
- [ ] Verify in a real browser: plays on screen, pauses off screen, controls work, reduced motion stays paused
- [ ] Push, PR, CI green; CHANGELOG entry
