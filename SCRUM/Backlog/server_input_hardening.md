---
status: backlog
priority: P3
area: security
agent_claimed: null
claimed_at: null
updated: 2026-12-18
---

# Return 400 on malformed URLs; strip newlines from the contact subject

> **Repo:** PROJECT-PORTFOLIO
> **Area:** security
> **Why:** A malformed request URL makes `new URL()` throw and the server answers 500; the visitor name goes into the email subject with any line breaks it has.

---

## Context

`GET /\evil.com%2F..%2Fprivacy` → 500 (`TypeError: Invalid URL`, server.mjs:256). Caught, so no crash. `clean()` keeps `\n`, and `name` is interpolated into `subject`. AgentMail takes JSON, so header injection is unlikely, but a subject should be one line. Probed and found safe: path traversal (encoded and plain), redirect to another host via `//`, backslash and encoded-slash paths.

---

## Acceptance Criteria

- [ ] Bad request URL → 400, not 500
- [ ] `name` has CR/LF collapsed before it goes into `subject`
- [ ] Cases added to [server_contact_tests](server_contact_tests.md)

---

## Technical Notes

server.mjs changes in PR #20; do this after #20 merges.
