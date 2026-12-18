---
status: done
priority: P3
area: docs
agent_claimed: null
claimed_at: null
updated: 2026-12-18
---

# CHANGELOG and README catch-up after PR #20

> **Repo:** PROJECT-PORTFOLIO
> **Area:** docs
> **Why:** Both branches skipped CHANGELOG to avoid conflicting with PR #20.

---

## Context

Add after #20 merges.

---

## Acceptance Criteria

- [x] One entry per fix under the right date (cross-project links, build link check). Demo videos: not merged, see [demo_video_playback_pr](../Backlog/demo_video_playback_pr.md)
- [x] portfolio-site/README.md Commands: add `npm run check:links` and note that `npm run build` runs it (left out of chore/build-link-check to avoid a README conflict with #20)
- [x] PLAN.md "Test Health": the build now fails on broken internal links (scripts/check-links.mjs)
- [x] FINDINGS.md "How to verify visually": "There's no test suite" / "schema mismatches fail here" now also covers links
- [x] FINDINGS.md "Open design ideas" #2 (make the light theme the default) contradicts "Dark only": delete it
- [x] replit.md: mention the deploy run (`node server/server.mjs`, `npm run serve`) and the contact form's AGENTMAIL_KEY, or point to PLAN.md
- [x] CHANGELOG: also the 2026-12-18 review fixes (fix/review-findings)

## Work Log

- 2026-12-18: done on `docs/drift-2026-12-18`, together with the #21–#27 changelog entries, replit.md's new Run/dev workflows and the privacy page's cookie line (the host sets `GAESA`).
