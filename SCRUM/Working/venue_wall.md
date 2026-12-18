---
status: review
priority: P2
area: ui, content
agent_claimed: claude-code
claimed_at: 2026-12-18T02:00:00Z
updated: 2026-12-18
branch: feat/venue-wall
---

# Venue wall on /live-execution/

> **Repo:** PROJECT-PORTFOLIO
> **Area:** ui, content
> **Why:** The DJ section named four venues in passing; a full list backs up "120+ events" and lets couples spot their own venue.

---

## Context

Alex supplied 16 venues on 2026-12-18; Regions Tower, The Barn at Bay Horse Inn and Three Fat Labs were already named on the page. Data lives in `src/data/venues.ts`, grouped by kind of space; the count updates itself.

---

## Acceptance Criteria

- [x] "Where I've played" section with venues grouped by type, city where known
- [x] "venues played" stat tile, computed from the data
- [x] No overflow at 320–1280; build and check-links pass
- [ ] Alex confirms groupings, cities, and the three venues taken from existing page copy
- [ ] Cities for The Wilds, Three Fat Labs, The Barn at Bay Horse Inn (left blank rather than guessed)
- [ ] Optional later: event counts per venue, to feature the top 6–8

---

## Work Log

- 2026-12-18: built on `feat/venue-wall`. Groups pack as CSS columns (2 on desktop/tablet, 1 on phones). Also fixed the stat row on prose pages sitting 20px right of the text (`.prose ul` padding).
- 2026-12-18: per Alex, Bash (Carmel) and Industry (Indianapolis) are two venues; added Black Iris Estate (Fishers). 21 venues.
- 2026-12-18: added The Crystal Coop (Anderson, barn-style; city confirmed from its listings). Alex confirmed Regions Tower (Indianapolis). 22 venues.
