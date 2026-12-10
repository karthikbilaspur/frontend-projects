# Timer Studio - Countdown, Dashboard & Tetris

One combined project from 3 originals:
1. Countdown Timer - single timer + Lap + EN/FR/ES
2. Timer Dashboard - add unlimited independent timers
3. Tetris Game - playable Tetris, score, high score (localStorage), timer, pause

## Files
```
Timer-Studio/
- index.html
- styles.css
- script.js
- README.md
- output-images/  (empty - put screenshots here)
```

## How to run
1. Unzip the folder.
2. Double-click index.html - no build step, no server needed.
3. Use the top tabs: Countdown Timer / Timer Dashboard / Tetris Game.

## Controls
- Countdown: enter seconds, Start / Stop / Reset / Lap
- Dashboard: Add Timer, each card has its own Start / Stop / Reset
- Tetris: Arrow keys move, Up / Space rotate, P pause. Buttons work on mobile too.
- Line clear = +100. High score saved in localStorage.

## Fixes vs originals
- Removed duplicate footers / CSS and unused libs (moment.js, jQuery, axios, Vue)
- Fixed Tetris: no gravity loop and no Game Over - now drops, locks, clears, ends correctly
- Fixed Tetris colours persisting on board, fixed broken footer tag
- Fixed Dashboard card CSS class mismatch, prevented double intervals on Start
- Single shared language selector instead of two conflicting ones

## output-images/
Empty on purpose. Add screenshots e.g. countdown.png, dashboard.png, tetris.png
