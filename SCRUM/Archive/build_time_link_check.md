---
status: done
priority: P1
area: testing
agent_claimed: claude-code
claimed_at: 2026-12-17T05:00:00Z
updated: 2026-12-18
branch: chore/build-link-check
---

# Fail the build on broken internal links

> **Repo:** PROJECT-PORTFOLIO
> **Area:** testing
> **Why:** Tonight's 34-page 404 shipped because nothing checks links; a check at build time catches the next one before Sync.

---

## Context

No automated check of internal links or assets exists. CI changes need `.github/`, which Replit Sync cannot push, so the check must run inside `npm run build`.

---

## Acceptance Criteria

- [x] `npm run build` runs a link check after `astro build` (no new dependencies)
- [x] Fails on any internal href/src that has no file in dist/, and on relative `.md` links
- [x] Ignores mailto:, tel:, external and pure #anchor links
- [x] Documented in FINDINGS.md (README line deferred to changelog_catchup: PR #20 rewrites the README)

---

## Work Log

- 2026-12-17: `scripts/check-links.mjs` runs as npm `postbuild` (and `npm run check:links`). Checks href/src/srcset/poster in every dist page; missing files and raw `.md` links fail the build (exit 1), missing `#anchors` are warnings. Also runs in CI, since CI already calls `npm run build`; no `.github/` change.
- Verified: real build passes (44 pages, 1 warning); a dist copy with a planted `/nope/`, `thrift-lens.md` and missing image fails with all three listed.
- Branch stacks on fix/cross-project-links: on plain main the check would (correctly) fail on the 34 `.md` links. Merge after fix/cross-project-links.
- New find logged, not fixed: [job_search_anchor](../Backlog/job_search_anchor.md).
- 2026-12-18: merged to main as PR #22.
