---
status: done
priority: P1
area: ux, docs
agent_claimed: null
claimed_at: null
updated: 2026-12-17
branch: fix/cross-project-links
commit: 25c6616
---

# Fix 404 cross-project links and raw markdown in Origin quotes

> **Repo:** PROJECT-PORTFOLIO
> **Area:** ux, docs
> **Why:** 34 case-study pages had related-project links that 404; a hiring manager clicking through hits dead ends.

---

## Context

Docs link as `[Name](slug.md)`, which resolved to /projects/<page>/slug.md.

---

## Acceptance Criteria

- [x] sync-content rewrites doc links to /projects/<slug>/ or /<page>/; unlinks targets with no page
- [x] "Why I built it" renders links; business-recon unclosed `**` fixed
- [x] No relative .md hrefs in dist; every internal link resolves
- [x] FINDINGS.md house rule added

---

## Work Log

- 2026-12-17: commit 25c6616 on fix/cross-project-links (off main). Not pushed.
