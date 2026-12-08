# Fruit Silencer Game 🍉

Slice flying fruits, dodge bombs, grab power-ups, beat your high score in 60 seconds.

## Files — only these 4

| File | What it does |
|---|---|
| `index.html` | Structure — HUD, canvas, difficulty screen, game-over + share menu, how-to, footer |
| `styles.css` | Game theme, HUD, overlays, responsive canvas |
| `script.js` | All game logic — spawning, gravity, slicing, combo, lives, power-ups, share |
| `README.md` | This file |

## Run it

Just open `index.html` in a browser. No build, no server needed.

Or: `python -m http.server 8000` → visit `http://localhost:8000`

## How to Play

- Pick **Easy / Medium / Hard**, then **drag / swipe** across fruits to slice them.
- 🍎 10 • 🍌 20 • 🍊 30 • 🍇 40 • 🍉 50
- Combo grows as you slice without missing — every 5 combo adds a bonus multiplier.
- Let 3 fruits fall = lose a life. Slice a 💣 bomb = lose a life instantly. 3 lives total.
- Power-ups: 💙 Double Points (8s) • 🐢 Slow-Mo (6s) • ⏰ +5 seconds
- Best score is saved in `localStorage`.

## What was fixed vs the original paste

1. **Duplicate `#gameOver`** — two elements with the same id, so `getElementById` only found the first and the Share button never worked. Now one game-over screen.
2. **Double game loop** — Play Again called both `gameLoop()` and `requestAnimationFrame(gameLoop)`, running two loops and double-counting. Now one `raf` handle, cancelled properly.
3. **Broken collision** — fruits were “sliced” if they were near the *centre of the canvas*, not near your click. Now slicing follows your pointer / swipe.
4. **Fruits flew sideways** — they moved left-to-right at constant speed, no gravity. Now they launch up from the bottom like Fruit Ninja, with gravity.
5. **Timer was frame-dependent** — `timer -= 1/60` per frame, so it ran at different speeds on different screens. Now uses real delta time.
6. **Missing audio files** — `slice.mp3` / `powerup.mp3` would 404. Replaced with WebAudio beeps, no files needed.
7. **Missing features finished** — `extraLife` did nothing, share menu was dead HTML. Now share works (Web Share / Email / Facebook / X / WhatsApp), and power-ups actually work.
8. **Canvas not responsive** — fixed 800×600 broke on mobile. Now scales to screen width, with touch / pointer slicing.

## Footer

© KarthikCodingSolutions. All rights reserved. (year auto-updates)

## Caption for Instagram

> Built Fruit Silencer 🍉🔪 — slice fruits, dodge bombs, grab power-ups & beat your high score!
> Day X of #100day100websites
> #HTML #CSS #JavaScript #GameDev #Frontend #WebDevelopment #100day100websites
