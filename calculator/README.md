# Advance Calculator

A modern, no-library calculator built with HTML, CSS & JavaScript.

## Files
- `index.html` — Structure, tabs, display, buttons, history panel
- `styles.css` — Dark/light theme, responsive layout, calculator grid
- `script.js` — Calculator logic, scientific functions, converter, history
- `README.md` — This file

## Features
- **Standard:** + − × ÷, %, ±, backspace, decimals
- **Scientific:** sin, cos, tan (DEG/RAD toggle), log, ln, √, π, e, x^y, x², 1/x, n!, parentheses, ANS
- **Converter:** Length, Weight, Temperature, Currency (approx demo rates)
- **History:** Last 50 calculations saved in `localStorage`, click to reuse, Clear button
- **Memory:** M+, MR, MC
- **Keyboard:** Type numbers/operators, `Enter` = equals, `Esc` = clear, `Backspace` = delete
- **Theme:** Dark / Light toggle, Copy result button, Fully responsive

## How to Run
1. Download / unzip this folder
2. Double-click `index.html`
   OR run: `npx serve .` / `python -m http.server 8000` and open `http://localhost:8000`
3. No build step, no internet needed.

## Examples to Try
- `12*8+5`
- `sin(30)` in DEG mode = 0.5
- `5!` = 120
- `2^10` = 1024
- `sqrt(144)+log(100)` = 14

## Note
Currency rates in the converter are approximate demo values, not live exchange rates.
