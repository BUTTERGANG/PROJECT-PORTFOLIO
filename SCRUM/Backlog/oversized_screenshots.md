---
status: backlog
priority: P2
area: performance
agent_claimed: null
claimed_at: null
updated: 2026-12-17
---

# Resize full-page screenshots and add responsive sizes

> **Repo:** PROJECT-PORTFOLIO
> **Area:** performance
> **Why:** infra-metals-dashboard downloads 2.3 MB on scroll; single `shot-03-full-*` webps are 0.6–1.4 MB for a ~700 px slot.

---

## Context

Gallery images are served at original size with no srcset.

---

## Acceptance Criteria

- [ ] No gallery image over 300 KB at its display size
- [ ] srcset/sizes or a resized display copy, with the original kept for the lightbox

---

## Technical Notes

Overlaps "SEO and Performance Optimization" (image pipeline criterion).
