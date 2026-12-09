# Mood Calendar — Upgraded

Vanilla HTML / CSS / JS mood tracker. No dependencies, no build step.

## Files

- index.html — Calendar, mood picker, notes, stats
- styles.css — Layout, mood colours, dark theme, responsive grid
- script.js — Calendar generation, persistence, stats
- README.md — This file

## How to run

    open index.html
    # or
    python3 -m http.server 8000

## How to use

1. Click a day to select it.
2. Pick a mood (Happy / Sad / Neutral / Excited / Tired).
3. Write a note and click Save Note.
4. Use Prev / Next to change month. Theme toggles dark / light.

## Features

- 5 moods (was 3), with a dot on days that have a note
- Today is outlined, selected day is highlighted
- Stats: Most common mood, trend, days logged, bar chart
- Notes are per-day and shown when you reselect that day
- Export JSON, Clear all data, Copy summary
- Theme + moods + notes persist in localStorage

## What was fixed vs. the original

| Bug | Fix |

|---|---|
| index.html linked to style.css, repo file was style.css / styles.css mismatch | Linked to styles.css consistently |
| Clicking a day with no mood selected crashed: querySelector(...).value on null | Guard: alert "Select a day first", moods only set on radio change |
| updateMoodStats crashed on empty data: reduce() on empty array | Early return for 0 days logged |
| Moods and notes were lost on refresh — never saved | Saved to localStorage, loaded on start with safe JSON parse |
| Date key was 2026-1-5 (no zero padding) — inconsistent keys | Zero-padded YYYY-MM-DD keys |
| Only one day could ever have .active, never removed, note saved to wrong day | selectedDate state, active cleared on reselect |
| saveNote used .day.active which could be stale / missing | Uses selectedDate |
| Theme reset on refresh | Theme persisted |
| Fake FontAwesome kit URL (your-fontawesome-kit.js) | Removed, emoji / text labels, zero external deps |
| Share buttons opened Facebook / Twitter / LinkedIn sharers with no content | Replaced with Copy summary using clipboard API |
| Calendar used divs, no today / has-note indicator | Buttons, today outline, note dot, weekday headers |
| No way to clear a mood | Clear mood button |

## Privacy note

Data stays in your browser (localStorage). Export JSON to back it up. Clear all data wipes it.

## Customise

- Moods: edit MOODS in script.js + .legend / colours in styles.css
- Storage keys: moodCalendarMoods / moodCalendarNotes / moodCalendarTheme
