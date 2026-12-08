# Digital Clock

Seven-segment digital clock in pure HTML / CSS / JS — with alarm, 12/24-hour toggle, hide-seconds, live date, and share buttons.

## Files

| File | What it does |
|---|---|
| `index.html` | Structure — clock, controls, alarm, share buttons |
| `style.css` | Seven-segment styling, responsive layout, glow |
| `script.js` | Clock logic, segment map, colon blink, alarm |
| `README.md` | This file |

## Run it

Just open `index.html` in a browser. No build step, no server needed.

Or: `python -m http.server 8000` then visit `http://localhost:8000`

## Features

- Real seven-segment digits (segments built by JS from a map, not 42 copy-pasted divs)
- Colons blink every second
- 12-hour / 24-hour toggle, show/hide seconds
- Alarm saved in `localStorage` — survives refresh, fires once (no alert spam)
- Alarm sound via WebAudio beep (no `alarm-sound.mp3` file needed). Click once on the page first — browsers block autoplay audio.
- Share on Facebook / X / WhatsApp / LinkedIn
- Accessible: live-region time text, labels, responsive on mobile

## What was fixed vs the original paste

1. **Colons never blinked** — `getMilliseconds()` was checked inside a 1-second interval, so it was always ~0. Now blinks on seconds parity, interval 250ms.
2. **Alarm spammed** — old `checkAlarm()` called `alert("Wake up!")` + `play()` every second for a full minute. Now fires once per alarm per day.
3. **Missing audio file** — `new Audio("alarm-sound.mp3")` would 404. Replaced with a WebAudio beep, no file needed.
4. **Huge fixed sizes** — `90rem` clock broke on mobile. Replaced with `clamp()` / `vw` sizing.
5. **Bloated HTML** — 42 hand-written segment divs → JS builds 7 segments per digit from `SEGMENTS` map.
6. **Twitter icon** — updated to X, fixed LinkedIn share URL to `sharing/share-offsite/`.

## Customise

- Colour: change `--active-color` in `style.css` (`#efba1e` → e.g. `#00e5ff` cyan, `#ff4d6d` pink)
- Alarm: pick a time → Set Alarm → keep the tab open.

## Caption for Instagram

> Built a seven-segment Digital Clock in pure HTML, CSS & JS
> Alarm, 12/24h toggle, blinking colons & share buttons — no frameworks.
> Day X of #100day100websites
> #HTML #CSS #JavaScript #Frontend #WebDevelopment #Coding #100day100websites
