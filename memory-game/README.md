# Memory Card Game — Upgraded

Vanilla HTML / CSS / JS memory game. No Bootstrap, no build step.

## Files

- `index.html` — Hero, difficulty picker, board, stats, win screen
- `styles.css` — Grid board, 3D flip, responsive layout
- `script.js` — Game logic, timer, scoring, persistence
- `README.md` — This file

## How to run

    open index.html
    # or
    python3 -m http.server 8000

## How to play

1. Click **New Game**
2. Flip two cards. If they match, they stay face-up and your multiplier goes up.
3. If they don't match, they flip back and the multiplier resets to 1x.
4. Match all pairs to win.

## Features

- Difficulty: Easy (6 pairs), Medium (8 pairs), Hard (12 pairs)
- Emoji pairs instead of plain numbers — easier to remember
- Score: `+10 x multiplier` per match, multiplier chains on consecutive matches
- Peek button: reveals all unmatched cards for 1 second
- Timer starts on first flip, not on page load
- Stats: Score, Multiplier, High Score, Moves, Pairs, Time, Total Flips
- Persistence: High Score, Best Moves, Best Time saved in `localStorage`
- Win screen shows final score / moves / time

## What was fixed vs. the original

| Bug | Fix |

|---|---|
| `index.html` linked to `style.css`, file was `styles.css` (in repo) | Linked to `styles.css` |
| `startGame()` ran on page load while board was hidden, timer started immediately | Game only starts on New Game / Restart; timer starts on first flip |
| `restartGame()` never reset `card.flipped` — old matched cards stayed matched, `shuffle(cards)` mutated the same array | Fresh deck built every game, all state reset |
| `timerInterval` was never declared — implicit global, could double-start timers | Declared, cleared on restart / win |
| `highScore` from `localStorage` was a string — `score > highScore` did string comparison | `Number(...)` conversion |
| Low-score logic was broken: `lowScore` / `score` params confused moves vs points, two different `.low-score` elements updated inconsistently | Split into Best Moves + Best Time, single source of truth |
| Clicking a third card / same card twice during the 500ms check could corrupt `flippedCards` | `lockBoard` + ignore already-flipped / matched cards |
| Win screen used a CSS class + `visibility` but inner stats were duplicated / stale | Single win screen with `hidden` + live `win-stats` |
| Cards were plain numbers `1-6` | Emoji pairs, `button` elements with `aria-label` |
| Bootstrap 4 CDN for one button | Removed — pure CSS, works offline |

## Customise

- Pairs / emojis: edit `EMOJIS` in `script.js`
- Scoring: edit `score += 10 * multiplier` in `checkMatch()`
- Flip speed: edit the `500ms` / `400ms` timeouts in `script.js`
