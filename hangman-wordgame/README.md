# WordQuest — Hangman Game

A responsive, browser-based Hangman game built with **HTML, CSS and vanilla JavaScript**. This version replaces the broken/mixed desktop, socket and database setup in the original project with a self-contained web game that runs directly in a modern browser.

## Files

- `index.html` — page structure, game interface, settings, leaderboard and history.
- `styles.css` — responsive dark theme, layout, animations and accessibility focus styles.
- `script.js` — word selection, guesses, hints, scoring, timer, sound, local leaderboard and game history.
- `README.md` — this guide.

## Run the game

1. Extract the ZIP archive.
2. Keep all four files in the same folder.
3. Open `index.html` in a modern browser (Chrome, Edge, Firefox or Safari).

No installation, build step, server, API key or database is required. For local development, you can also serve the folder with VS Code Live Server or another static file server.

## Features

- Single-player Hangman with an on-screen and physical keyboard.
- Six-mistake limit and SVG hangman drawing.
- Five word categories plus a surprise/all-categories option.
- Easy, medium and hard word-length settings.
- Two hints per round; each hint reveals a letter and costs 5 points.
- Optional 30- or 60-second round timer.
- Score, remaining lives, win streak and round progress.
- Bonus points for fewer mistakes and remaining timer time.
- Optional synthesized sound effects (no audio files required).
- Player name, local leaderboard and recent game history.
- Responsive layout for desktop, tablet and mobile.
- Keyboard accessibility, visible focus indicators and reduced-motion support.

## Data and privacy

Scores, player name, leaderboard and game history are stored in the browser's `localStorage` on the current device/browser. They are not synced to other devices and are not sent to a server. Clearing browser site data may erase them.

## Important scope notes

This is a **front-end-only** version. The original ZIP also contained Python/Pygame files, socket client/server files and MongoDB code. Those components are not part of this four-file web build.

- Multiplayer over the internet requires a backend/server and shared game state; it is not implemented here.
- User accounts and secure login require a backend; the player name here is a local display name only.
- The leaderboard is local to this browser, not global.
- The word list is bundled in `script.js`, so no external word API is needed.

## Customization

- Add or change words in the `WORDS` object near the top of `script.js`.
- Add a category to `WORDS` and `CATEGORIES` to make it selectable.
- Change the mistake limit with `MAX_MISSES`.
- Adjust colors and spacing through the CSS variables at the top of `styles.css`.

## Troubleshooting

- If styles or behavior do not load, confirm all files are in the same folder and reload the page.
- If scores do not persist, check that browser storage is enabled.
- Sound is off by default; use the Sound button to enable it. The game creates simple tones in the browser and does not require audio files.
