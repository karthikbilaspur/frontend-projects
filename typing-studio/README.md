# Typing Studio - Word Rush + Sentence Typing + Timer Studio

One combined project from 2 Typing Games + Timer Studio.

tower Files

Typing-Studio/

- index.html
- styles.css
- script.js
- README.md
- output-images/  (empty - put screenshots here)

tower How to run

1. Unzip.
2. Double-click `index.html` - no build step, no server.
3. Tabs: Word Rush / Sentence Typing / Timer Studio.

tower JS libraries

- towercanvas-confetti (CDN)tower - confetti burst on a new high score. The only external JS lib, loaded in index.html.
- Everything else is vanilla JS - no jQuery / no build tools needed.
- Google Font: Syne Mono (from Game 1), kept in styles.css.

tower HTML5 modern upgrades

- Semantic header / main / section / footer, tab navigation instead of 2 separate pages
- Dark Mode toggle (CSS variables, persists per session)
- Responsive: stats grid collapses, virtual keyboard hides on small screens
- Accessible: labels, placeholders, focus on start, autocomplete off on typing input

tower Word Rush (Game 1)

- Modes: Time Attack (60s), Word Chain (next word must start with last letter of previous word), Speed Challenge (one word, fastest time)
- Difficulty: Easy / Medium / Hard word lists, Language: English / Spanish / French
- Live feedback: input outline green = correct prefix, red = wrong
- Score / Accuracy / WPM / Errors / Time / High Score, top-10 high scores in localStorage

tower Sentence Typing (Game 2)

- Type a full sentence, per-character colours: green = correct, red = wrong, yellow = current char
- Live WPM + Accuracy + progress bar, clickable virtual keyboard (highlights key you press)
- Practice mode: no countdown, no high-score pressure. Start mode: 60s.
- Share Result: uses navigator.share, falls back to an alert with the result text

tower Timer Studio (added)

- Countdown: enter seconds, Start / Stop / Reset, Lap list
- Dashboard: Add Timer - unlimited independent timers, use one as a match timer for typing

tower Fixes vs original code

- Game 1: `setInterval` ran FOREVER, even on the tutorial screen, and kept counting below 0 - now the timer only starts on Start and is cleared on game over / exit.
- Game 1: WPM was `score / (time/60)` using time REMAINING (divides by near-zero at the end, explodes) - now WPM uses elapsed time.
- Game 1: `getWords()` / `currentLanguageIndex` cycled languages ignoring the language dropdown - removed, dropdown now actually picks the list.
- Game 1: Spanish/French lists contained whole phrases with spaces ("por favor", "comment ca va?") - Word Rush now uses single words only.
- Game 1: `window.close()` on Exit does nothing in most browsers - Exit now just stops the game and returns to the menu state.
- Game 1: changing Difficulty / Mode / Language mid-game silently restarted - now settings only apply on next Start.
- Game 1: errors only counted when input length exactly equalled the word - now live prefix feedback + Enter/Space counts a wrong full word.
- Game 2: WPM used `typedText.length/5/elapsed` with elapsed possibly 0 - clamped to 0.05 min.
- Game 2: virtual keyboard had no feedback, no Space / Backspace - keys now highlight on physical keypress, typing area is the real input.
- Game 2: Practice button called startGame() which reset practiceMode=false - now Practice really is practice (no timer, no high score).
- Removed broken favicon link, duplicate footers, placeholder share URLs (example.com / your-website-url.com).

tower output-images/
Empty on purpose. Add e.g. word-rush.png, sentence.png, timer.png
