# 🪲 Catch The Insect

A fun, fast, browser game. Choose an insect, then catch as many as you can before time runs out!

No build step. No backend. Just open `index.html`.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Start screen, HUD, game area, game-over screen, pause overlay |
| `script.js` | Game logic: spawning, scoring, combo, timer, pause, sound, high score |
| `styles.css` | Layout, insect animation, HUD, responsive design |

## How to run

Option 1 — Double-click

1. Unzip this folder.
2. Double-click `index.html`.

Option 2 — Local server (recommended)

```bash
python -m http.server 8000
# then open http://localhost:8000
```

Works on desktop + mobile (tap to catch). No internet needed — sound uses Web Audio, no audio files.

## How to play

1. Choose your insect — 8 to pick from: Butterfly, Ladybug, Bee, Ant, Beetle, Fly, Spider, Caterpillar.
2. Pick difficulty + time:
   - Easy — Big & Slow
   - Medium — Balanced
   - Hard — Fast & Tiny
   - Time: 30 / 45 / 60 seconds
3. Press ▶ Start Game.
4. Click / tap the insect to catch it. Clicking empty space = Miss.
5. Press P or ⏸ Pause to pause, Esc also pauses.

## Scoring

| Action | Points |
| --- | --- |
| Catch | +1 |
| Combo x3 (3 catches within 1.5s each) | +2 (1 + 1 bonus) |
| Combo x4 | +3 |
| Combo x5+ | +4, +5, … |
| Miss | 0, combo resets to x0 |

Combo only counts if you catch again within 1.5 seconds — so speed matters.

## Features

- ✅ 8 insects, each with its own size + base speed
- ✅ 3 difficulties (size + speed multipliers)
- ✅ Combo system with floating `+points` text
- ✅ Accuracy = Caught / (Caught + Missed)
- ✅ Rank at end: Insect Master / Amazing Hunter / Great Catching / Good Start / Keep Practicing
- ✅ Best Score + Best Combo saved in `localStorage` — survives refresh
- ✅ Pause / Resume / Quit (overlay + HUD button + `P` key)
- ✅ Sound on/off — catch / miss / game-over jingles via Web Audio (no files)
- ✅ Keyboard: `Enter` / `Space` on focused insect, `P` pause, `Esc` pause
- ✅ Responsive: 2-column picker + smaller game area on mobile
- ✅ Accessibility: insect is a focusable button with `aria-label`, game area has `role="application"`

## Game-over stats

Shows: Final Score, Caught, Missed, Accuracy, Best Combo, Rank, and `🎉 New Best Score!` if you beat your record.

## Customising (easy tweaks)

Open `script.js`:

```js
// Add a new insect:
{ id:'moth', emoji:'🦟', name:'Mosquito', desc:'Very Fast • Tiny', size:36, speed:380 },

// Make combo window longer/shorter:
combo = (now-lastCatchTime < 1500) ? combo+1 : 1; // 1500 = 1.5s

// Change difficulty:
hard: { sizeMul: 0.8, speedMul: 0.7, moveInterval: 550 },
```

Open `styles.css` to change colours, game-area height (`#game-area { height: 440px; }`), or insect wiggle animation.

## What was fixed vs. a naive version

| Bug in naive versions | Fix in this version |
| --- | --- |
| Insect can spawn half off-screen | `randomPos()` clamps to `gameArea - insect size` |
| Clicking game area also counts as catch (event bubbling) | `catchInsect` uses `stopPropagation()`, area click checks `e.target !== insect` |
| Timer keeps running while paused | `tick()` returns early if `paused` |
| Insect keeps moving while paused | `moveId` interval checks `!paused` |
| Score resets but HUD doesn't | `updateHUD()` called on start + every catch/miss/tick |
| No feedback on catch | Floating `+1 / +2 🔥` + pop animation + sound |
| High score lost on refresh | Saved to `localStorage` (`cti_best`, `cti_bestCombo`) |
| Hard to play on mobile | `touch-action: manipulation`, tap targets, responsive grid |

Browser support

Modern Chrome / Edge / Firefox / Safari. No frameworks required.

License
Free to use and modify for learning / portfolio projects.
