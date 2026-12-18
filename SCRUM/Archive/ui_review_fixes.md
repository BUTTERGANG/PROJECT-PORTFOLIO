---
status: done
priority: P2
area: accessibility, ui
agent_claimed: claude-code
claimed_at: 2026-12-18T00:30:00Z
updated: 2026-12-18
branch: fix/review-findings
---

# Fixes from the 2026-12-17 desktop/mobile walkthrough

> **Repo:** PROJECT-PORTFOLIO
> **Area:** accessibility, ui
> **Why:** A walkthrough of all 45 pages at 320–1920px found a 404 screenshot on WeddingOS, blank Strain Catalog captures, 4px-tall carousel dots and unreadable hero text on phones.

---

## Context

Walkthrough ran headless Chromium over every page at 320, 375, 414, 768, 1024, 1280 and 1920 (this branch merged with PR #20). No horizontal overflow, console errors, failed requests, missing alt text or broken images anywhere. Everything below is what it did find.

---

## Acceptance Criteria

- [x] WeddingOS gallery: drop `shot-04.webp` (a capture of the app's own 404 page, captioned "Wedding-day timeline")
- [x] Strain Catalog gallery: drop `shot-03.webp` and `shot-04-full.webp` (the same near-black empty "Strain Comparison" page, captioned as strain detail)
- [x] `/photography/` carousel dots: 32px-tall tap targets (were 4px); the bar is drawn by `::before`
- [x] `/photography/` hero: darker scrim under 720px so the lede and note read over the bright veil
- [x] Stat bands (photography, business, live-execution): an odd last tile spans the row on phones instead of sitting alone

---

## Technical Notes

Recapturing the timeline (WeddingOS) and strain detail (Strain Catalog) screens needs the apps running: see [media_caption_audit](../Backlog/media_caption_audit.md).

---

## Work Log

- 2026-12-18: fixes above on `fix/review-findings` (stacked on chore/build-link-check). Verified in headless Chromium: dots measure 26x32 / 46x32 and still switch panels; stat tiles 158/158/335 at 375px; no overflow, console errors or failed loads on home, photography, business, live-execution, weddingos, strain-catalog at 320/375/414/768/1280. Build and link check pass.
- 2026-12-18: merged to main as PR #23.
