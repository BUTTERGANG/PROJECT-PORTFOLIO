---
status: done
priority: P1
area: performance, ui
agent_claimed: claude-code
claimed_at: 2026-12-18T04:00:00Z
updated: 2026-12-18
branch: perf/page-transitions
---

# Menu clicks load "funky" for a moment

> **Repo:** PROJECT-PORTFOLIO
> **Area:** performance, ui
> **Why:** Alex: clicking the top menu, the page loads funky for a moment and then fully loads.

---

## Context

A frame-by-frame recording of a menu click (headless Chromium, home → Photography) showed: the new page painted with no menu bar, the menu then faded and slid in (`html.js .nav { animation: nav-in }` replayed on every page), the hero photo popped in ~60ms after the text (`decoding="async"`), and on-screen reveal sections faded in after load. Fonts and shared CSS were not the cause: they come from the browser cache (transferSize 0).

---

## Acceptance Criteria

- [x] The menu bar's slide-in plays with the first-visit boot sequence only
- [x] Cross-document view transitions (`@view-transition { navigation: auto }`, 180ms crossfade, nav as its own group so it holds still); off under reduced motion; browsers without support navigate as before
- [x] Content on screen at load shows in its final state (no fade, no count-up); content below the fold still animates on scroll
- [x] Hero photos (home, photography) use `decoding="sync"`: in the first frame, no measurable delay (~330ms to switch, sync and async alike, 3 runs each)
- [x] Verified at 1280 and 375: the menu never disappears, the new page arrives complete; build, check-links, astro check pass

---

## Work Log

- 2026-12-18: fixed on `perf/page-transitions`. Before: blank-menu frame at ~267ms, menu faded in by ~320ms, hero at ~324ms. After: old page holds, then a single crossfade into the finished page; stable from ~580ms with nothing popping in.
- 2026-12-18: the preview pane ran `astro dev`, which looked glitchy regardless; the Run button now serves the production build on port 5000 ("Dev server (live reload)" workflow kept for editing). Merged as PR #26.
