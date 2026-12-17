---
status: done
priority: P2
area: ui
agent_claimed: null
claimed_at: null
updated: 2026-12-17
branch: fix/portfolio-batch-two
commit: f95bfe5
---

# Strip raw *italic* / **bold** from project one-liners

> **Repo:** PROJECT-PORTFOLIO
> **Area:** ui
> **Why:** Raw asterisks in the hero lede look broken to a reader.

---

## Context

Wine's one-liner showed `*or a glass*` in the hero, cards, meta descriptions and alt text.

---

## Acceptance Criteria

- [x] `extractOneLiner` returns plain text
- [x] Build + astro check clean
- [x] CHANGELOG line added

---

## Work Log

- 2026-12-17: commit f95bfe5 on fix/portfolio-batch-two (PR #20), pushed by Alex via Sync.
