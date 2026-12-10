# Timer + Tower Studio

One combined project from 3 originals + Timer Studio:

1. **Timer Studio** - Countdown Timer + Timer Dashboard
2. **Tower Defense Game** - Bullet / Enemy / Tower / Game classes
3. **Tower Builder (Stack)** - Tower Game stacking blocks

## Files
```
Timer-Tower-Studio/
- index.html
- styles.css
- script.js
- README.md
- output-images/  (empty - put screenshots here)
```

## How to run
1. Unzip.
2. Double-click `index.html` - no build step, no server, no modules needed.
   (Original used ES modules + `require()` which breaks in a plain browser - this version is one plain script.)
3. Use top tabs: Timer Studio / Tower Defense / Tower Builder.

## Timer Studio (added to both games)
- **Countdown**: enter seconds, Start / Stop / Reset, Lap list, EN / FR / ES (display, lap text, finish alert)
- **Dashboard**: Add Timer creates unlimited independent timers - use one as a match timer for Tower Defense / Builder
- **Game timers**: Tower Defense shows Wave Time, Tower Builder shows match Time

## Tower Defense - how to play
1. Pick Sniper / Machine Gun / Splash.
2. Click the canvas to place a tower (blue square + range circle).
3. Press Start Wave. Enemies spawn, towers auto-fire.
- Sniper: dmg 5, range 150, slow fire. Machine Gun: dmg 1, range 50, very fast. Splash: dmg 3, range 100.
- Enemy escapes right edge = -10 health. Kill = +10 score. Clear a wave = Level up, next wave has more enemies.

## Tower Builder - how to play
1. Press Start / Restart - block slides left-right at the top.
2. Press Add Block to drop it.
3. Land on the tower: overhang is cut off, tower gets narrower.
4. Miss completely: tower falls, game over. Score every 10 = Level up.
5. Block Color picker changes the moving + new blocks. High score saved in localStorage.

## Fixes vs original code
- Tower.shoot() used `require('./bullet.js')` inside an ES-module file - replaced with one plain `script.js`, no imports/require.
- Game loop spliced arrays while iterating forwards (skipped hits / crashes) - now iterates backwards.
- Level increased EVERY frame when `enemies.length === 0`, even before wave 1 - now level only rises when a started wave is actually cleared.
- Bullets aimed at a stale snapshot and never re-targeted - now hit-tested against enemy centre each frame, with dead-bullet cleanup.
- Tower Builder: `backgroundMusic.play()` would throw with no file, tutorial / power-up / obstacle code did nothing - removed, replaced with a real sliding-block + overlap-trim mechanic and a match timer.
- Tower Builder block used random X placement so stacking was luck - now skill-based timing.
- Removed duplicate / broken footer, unused Font Awesome, unused audio tag.
- Single shared language selector, single footer, tab navigation.

## output-images/
Empty on purpose. Add e.g. timer.png, defense.png, builder.png
