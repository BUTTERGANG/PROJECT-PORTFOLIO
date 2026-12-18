---
status: backlog
priority: P2
area: ui
agent_claimed: null
claimed_at: null
updated: 2026-12-18
---

# Check every gallery capture against its caption

> **Repo:** PROJECT-PORTFOLIO
> **Area:** ui
> **Why:** Two galleries showed captures that did not match their captions (a 404 page, an empty page); others may too.

---

## Context

A low-variance scan of all screenshots plus first frames of every video flagged the WeddingOS and Strain Catalog shots (removed in [ui_review_fixes](../Archive/ui_review_fixes.md)). The romaleos-2-tracker video shows an "eBay API not configured" banner and "No listings found".

---

## Acceptance Criteria

- [ ] Each gallery item on a public page shows what its caption says
- [ ] Recapture WeddingOS timeline and Strain Catalog strain detail (needs the apps running)
- [ ] romaleos-2-tracker: recapture with data, or drop the video

---

## Technical Notes

Needs Alex for recaptures (`scripts/media-capture/`).
