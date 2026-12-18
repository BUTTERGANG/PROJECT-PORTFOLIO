---
status: done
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

- [x] "Where I've played": a "Most played" ranked bar list (venues with 4+ events) and every venue grouped by area
- [x] Data from Alex's event export: 68 venues, 159 events; residences and the corporate office left out; Ritz Charles + Pavilion and both Visionloft locations merged
- [x] "venues played" stat tile and the totals computed from `src/data/venues.ts`
- [x] No overflow at 320/375/768/1280; build, check-links and astro check pass
- [x] Events stat: 120+ → 160+ (export: 162 DJ events); new 1,100+ hours tile and a per-year hours line (Alex's booked-DJ spreadsheet: 387 service rows, ~1,121 hours). Home chapter card updated to match
- [x] Black Iris Estate: Carmel (confirmed by Alex)
- [x] Area groupings approved

---

## Work Log

- 2026-12-18: built on `feat/venue-wall`. Groups pack as CSS columns (2 on desktop/tablet, 1 on phones). Also fixed the stat row on prose pages sitting 20px right of the text (`.prose ul` padding).
- 2026-12-18: per Alex, Bash (Carmel) and Industry (Indianapolis) are two venues; added Black Iris Estate (Fishers). 21 venues.
- 2026-12-18: added The Crystal Coop (Anderson, barn-style; city confirmed from its listings). Alex confirmed Regions Tower (Indianapolis). 22 venues.
- 2026-12-18: rebuilt from Alex's full event export (72 lines). Grouped by area instead of venue type, since the export gives every city but type would have been guessed for ~15 venues. Most played = 10 venues with 4+ events. The Renaissance (Carmel) kept from Alex's earlier list with no count.
- 2026-12-18: counts are DJ events only (heading says so). The Mill Top's 4 undercounts Alex's work there: he also works events on staff (security, back of house, setup/tear-down) that the export doesn't track, so its row carries a note. Counts dated "As of December 2026".
- 2026-12-18: stats from Alex's booked-DJ sheet: ~1,121 hours (131 in 2023, 345 in 2024, 338 in 2025, 308 in 2026 to date). 387 is service rows, not events, so it isn't published. Five-tile stat rows lay out 3 over 2 from 541px up.
- 2026-12-18: "25–40 live weddings and events a year" → "40+" (162 events since 2023, ~45 a year in full years). Alex approved; merged as PR #25.
