---
status: done
priority: P1
area: accessibility, performance
agent_claimed: null
claimed_at: null
updated: 2026-12-17
branch: fix/demo-video-playback
commit: 29c9990
---

# Demo videos: controls, play only on screen, respect reduced motion

> **Repo:** PROJECT-PORTFOLIO
> **Area:** accessibility, performance
> **Why:** Looping autoplay with no pause fails WCAG 2.2.2 (Level A) and downloaded every demo (up to 2.3 MB) on page load.

---

## Context

15 project pages had `<video autoplay loop>` with no controls.

---

## Acceptance Criteria

- [x] Native controls on every demo video
- [x] Plays only while ≥50% on screen; pauses when it leaves
- [x] A visitor pause sticks; nothing autoplays under prefers-reduced-motion
- [x] Verified in headless Chromium at 1280 and 390 wide

---

## Work Log

- 2026-12-17: commit 29c9990 on fix/demo-video-playback (off main). Not pushed.
