---
status: backlog
priority: P3
area: accessibility, ui
agent_claimed: null
claimed_at: null
updated: 2026-12-17
---

# Remove the empty <img src=""> from the lightbox

> **Repo:** PROJECT-PORTFOLIO
> **Area:** accessibility, ui
> **Why:** Every page ships `<img src="" alt="">` in the dialog; empty src is invalid HTML and flagged by validators.

---

## Context

MediaGallery's lightbox fills the src on open.

---

## Acceptance Criteria

- [ ] Lightbox img has no src attribute until opened (or is created on open)
- [ ] Lightbox still opens/closes with keyboard and returns focus
